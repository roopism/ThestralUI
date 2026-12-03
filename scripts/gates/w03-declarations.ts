import { existsSync, readFileSync, rmSync } from 'node:fs'
import { mkdir, mkdtemp, readdir, realpath, rename, rm, symlink } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import ts from 'typescript-api'
import pMap from 'p-map'
import { discoverPublicWorkspacePackages } from '../v3-release-dry-run-lib'

export interface PackedPackage {
  name: string
  version: string
  dir: string
  packed: string
}

export interface DeclarationEntry {
  pkg: PackedPackage
  subpath: string
  conditions: string[]
  path: string
}

export const declarationOptions: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  jsx: ts.JsxEmit.ReactJSX,
  types: [],
  noEmit: true,
}

export interface PackedConsumer {
  packages: PackedPackage[]
  consumer: string
}

let commandSnapshot: { root: string; data: PackedConsumer } | undefined

export async function withPackedPackages<T>(
  inspect: (data: PackedConsumer) => Promise<T>
) {
  const root = process.cwd()
  if (commandSnapshot?.root === root) return inspect(commandSnapshot.data)
  const workspaces = (await discoverPublicWorkspacePackages(root)).filter(
    (pkg) => !pkg.relativeDir.split('/').includes('__tests__')
  )
  if (!workspaces.length) throw Error('No public workspace packages found')
  // TypeScript resolves re-exports by real path. Load their defining entries by the same path.
  const consumer = await mkdtemp(join(await realpath(tmpdir()), 'thestralui-w03-'))
  const modulesDir = join(consumer, 'node_modules')
  try {
    await mkdir(modulesDir)
    // Pack the complete candidate in one npm invocation. Directory specs never need the registry.
    const proc = Bun.spawn(
      [
        'npm',
        'pack',
        '--offline',
        '--silent',
        '--ignore-scripts',
        '--pack-destination',
        consumer,
        '--cache',
        join(consumer, '.npm'),
        ...workspaces.map((w) => './' + w.relativeDir),
      ],
      { stdout: 'ignore', stderr: 'pipe' }
    )
    const stderr = await new Response(proc.stderr).text()
    if (await proc.exited) throw Error('npm pack failed: ' + stderr)
    const packages = await pMap(
      workspaces,
      async (workspace, index) => {
        const packed = join(modulesDir, workspace.name)
        const stage = join(consumer, String(index))
        const archive = join(
          consumer,
          workspace.name.replace(/^@/, '').replace('/', '-') +
            '-' +
            workspace.version +
            '.tgz'
        )
        await mkdir(stage)
        const unpack = Bun.spawn(['tar', '-xf', archive, '-C', stage], {
          stdout: 'ignore',
          stderr: 'pipe',
        })
        const unpackError = await new Response(unpack.stderr).text()
        if (await unpack.exited)
          throw Error(`Unpacking ${workspace.name} failed: ${unpackError}`)
        await mkdir(resolve(packed, '..'), { recursive: true })
        await rename(join(stage, 'package'), packed)
        await rm(archive)
        return {
          name: workspace.name,
          version: workspace.version,
          dir: workspace.relativeDir,
          packed,
        }
      },
      { concurrency: 3 }
    )
    // Packed siblings resolve to one another. Only external dependencies come from the host.
    const deps = join(root, 'node_modules')
    if (existsSync(deps)) {
      for (const name of await readdir(deps)) {
        if (name.startsWith('.')) continue
        if (name.startsWith('@') && existsSync(join(modulesDir, name))) {
          for (const child of await readdir(join(deps, name))) {
            if (!existsSync(join(modulesDir, name, child)))
              await symlink(join(deps, name, child), join(modulesDir, name, child), 'dir')
          }
        } else if (!existsSync(join(modulesDir, name))) {
          await symlink(join(deps, name), join(modulesDir, name), 'dir')
        }
      }
    }
    const data = { packages, consumer }
    if (process.argv[1] && resolve(process.argv[1]) === join(import.meta.dir, 'run.ts')) {
      commandSnapshot = { root, data }
      process.once('exit', () => rmSync(consumer, { recursive: true, force: true }))
    }
    return await inspect(data)
  } finally {
    if (commandSnapshot?.data.consumer !== consumer)
      await rm(consumer, { recursive: true, force: true })
  }
}

export function declarationEntries(pkg: PackedPackage): DeclarationEntry[] {
  const manifest = JSON.parse(readFileSync(join(pkg.packed, 'package.json'), 'utf8'))
  const entries: DeclarationEntry[] = []
  function add(subpath: string, name: string, conditions: string[]) {
    if (name.includes('*') && subpath.includes('*')) {
      const pattern = name.replace(/^\.\//, '')
      const [before, after] = pattern.split('*')
      for (const file of new Bun.Glob(pattern).scanSync(pkg.packed)) {
        add(
          subpath.replace('*', file.slice(before.length, file.length - after.length)),
          file,
          conditions
        )
      }
      return
    }
    const lookup = name.startsWith('.') ? name : './' + name
    const path = ts.sys.directoryExists(resolve(pkg.packed, name))
      ? (ts.resolveModuleName(
          lookup,
          join(pkg.packed, 'package.json'),
          declarationOptions,
          ts.sys
        ).resolvedModule?.resolvedFileName ?? resolve(pkg.packed, name))
      : resolve(pkg.packed, name)
    if (relative(pkg.packed, path).startsWith('..'))
      throw Error(`Invalid declaration path ${name}`)
    if (
      conditions.includes('manifest-types') &&
      entries.some((e) => e.path === path && e.subpath === subpath)
    )
      return
    if (
      !entries.some(
        (e) =>
          e.path === path &&
          e.subpath === subpath &&
          e.conditions.join('/') === conditions.join('/')
      )
    ) {
      entries.push({ pkg, subpath, path, conditions })
    }
  }
  function visit(subpath: string, value: unknown, conditions: string[]) {
    if (typeof value === 'string') {
      if (conditions.includes('types') || /\.d\.[cm]?ts$/.test(value))
        add(subpath, value, conditions)
      else if (/\.[cm]?js$/.test(value)) {
        const adjacent = value.replace(/\.([cm]?)js$/, '.d.$1ts')
        if (existsSync(join(pkg.packed, adjacent))) add(subpath, adjacent, conditions)
      }
    } else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value))
        visit(
          k.startsWith('.') ? k : subpath,
          v,
          k.startsWith('.') ? conditions : [...conditions, k]
        )
    }
  }
  visit('.', manifest.exports, [])
  const main = manifest.types ?? manifest.typings
  if (
    main &&
    !entries.some((e) => e.subpath === '.' && e.path === resolve(pkg.packed, main))
  )
    add(
      '.',
      main,
      entries.some((e) => e.subpath === '.') ? ['manifest-types'] : ['types']
    )
  if (!main && !manifest.exports) {
    visit('.', manifest.main ?? './index.js', [])
  }
  return entries
}

export interface DeclarationModule extends DeclarationEntry {
  file: ts.SourceFile
  exports: ts.Symbol[]
}

export interface Declarations extends PackedConsumer {
  program: ts.Program
  checker: ts.TypeChecker
  modules: DeclarationModule[]
}

export function readDeclarations(data: PackedConsumer): Declarations {
  const entries = data.packages.flatMap(declarationEntries)
  const program = ts.createProgram(
    [...new Set(entries.map((e) => e.path))],
    declarationOptions
  )
  const checker = program.getTypeChecker()
  const modules: DeclarationModule[] = []
  for (const entry of entries) {
    const file = program.getSourceFile(entry.path)
    if (!file) continue
    const symbol = checker.getSymbolAtLocation(file)
    modules.push({
      ...entry,
      file,
      exports: symbol ? checker.getExportsOfModule(symbol) : [],
    })
  }
  return { ...data, program, checker, modules }
}

export function withPackedDeclarations<T>(inspect: (data: Declarations) => Promise<T>) {
  // The type printer's union ordering depends on which symbols a checker has visited.
  return withPackedPackages((data) => inspect(readDeclarations(data)))
}

export function bindingType(checker: ts.TypeChecker, exported: ts.Symbol) {
  const symbol =
    exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
  const declaration =
    symbol.valueDeclaration ?? symbol.declarations?.[0] ?? exported.declarations?.[0]
  if (!declaration) throw Error(`Unresolved export ${exported.name}`)
  const type =
    symbol.flags & ts.SymbolFlags.Value
      ? checker.getTypeOfSymbolAtLocation(symbol, declaration)
      : checker.getDeclaredTypeOfSymbol(symbol)
  return { symbol, declaration, type }
}

export function componentProps(checker: ts.TypeChecker, exported: ts.Symbol): ts.Type[] {
  if (!/^[A-Z]/.test(exported.name)) return []
  const { symbol, type, declaration } = bindingType(checker, exported)
  if (!(symbol.flags & ts.SymbolFlags.Value)) return []
  const props: ts.Type[] = []
  for (const signature of type.getCallSignatures()) {
    const result = signature.getReturnType()
    // JSX components can return a ReactNode union, JSX.Element, null, or legacy any.
    const reactType = (part: ts.Type) =>
      /^(?:React(?:Node|Element|Portal)|Element)$/.test(
        part.aliasSymbol?.name ?? part.getSymbol()?.name ?? ''
      )
    if (
      !(result.flags & (ts.TypeFlags.Any | ts.TypeFlags.Null)) &&
      !reactType(result) &&
      !(result.isUnion() && result.types.some(reactType))
    )
      continue
    const first = signature.getParameters()[0]
    if (first) props.push(checker.getTypeOfSymbolAtLocation(first, declaration))
    else props.push(checker.getVoidType())
  }
  for (const signature of type.getConstructSignatures()) {
    const instance = signature.getReturnType()
    const prop = instance.getProperty('props')
    if (prop && instance.getProperty('render'))
      props.push(checker.getTypeOfSymbolAtLocation(prop, declaration))
  }
  return props
}
