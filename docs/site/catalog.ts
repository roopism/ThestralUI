import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript-api'
import { marked } from 'marked'
import { dependencies } from './package.json'

const docs = join(import.meta.dir, '..', 'components')
const privateDocs = join(docs, 'private')
const exampleDir = join(import.meta.dir, 'examples')
const metadata = ['summary', 'variants', 'accessibility'] as const

export function checkExamples(expected: string[], actual: string[]) {
  const missing = expected.filter((id) => !actual.includes(id))
  const extra = actual.filter((id) => !expected.includes(id))
  if (missing.length || extra.length) {
    throw Error(
      `Demo inventory mismatch. Missing [${missing.join(', ')}], extra [${extra.join(', ')}]`
    )
  }
}

function readExample(id: string, standalonePackage?: string) {
  const path = join(exampleDir, id + '.tsx')
  const source = readFileSync(path, 'utf8')
  const file = ts.createSourceFile(
    path,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const links: string[] = []
  function visit(node: ts.Node) {
    if (ts.isJsxAttribute(node) && ['href', 'src'].includes(node.name.getText(file))) {
      const value = node.initializer
      const text = value && ts.isJsxExpression(value) ? value.expression : value
      if (text && ts.isStringLiteralLike(text)) links.push(text.text)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  const notes = { summary: '', variants: '', accessibility: '' }
  const usage = []
  let demo = false
  for (const statement of file.statements) {
    if (ts.isImportDeclaration(statement)) {
      const specifier = statement.moduleSpecifier
      if (
        !ts.isStringLiteral(specifier) ||
        (!/^(react|thestralui(?:\/[\w-]+)?)$/.test(specifier.text) &&
          specifier.text !== standalonePackage)
      ) {
        throw Error(`${path}: examples must use public ThestralUI components`)
      }
    }
    if (ts.isVariableStatement(statement)) {
      const decl = statement.declarationList.declarations[0]
      const name = metadata.find((key) => key === decl.name.getText(file))
      if (name) {
        if (!decl.initializer || !ts.isStringLiteralLike(decl.initializer))
          throw Error(`${path}: expected ${name} text`)
        notes[name] = decl.initializer.text
        continue
      }
    }
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)
    )
      demo = true
    usage.push(statement.getFullText(file))
  }
  if (!demo || metadata.some((key) => !notes[key].trim()))
    throw Error(`${path}: incomplete example`)
  return { id, links, ...notes, usage: usage.join('').trim() }
}

export function declarationTable(id: string, directory = docs) {
  const markdown = readFileSync(join(directory, 'api', id + '.generated.md'), 'utf8')
  const body = markdown
    .replace(/^#[^\n]*\n/, '')
    .replace(
      /\((?:\.\.\/\.\.\/api\/)?(base-(?:view|text))\.generated\.md\)/g,
      '(/props/$1/)'
    )
  return marked.parse(body, { async: false })
}

function privatePackage(id: string) {
  const expected = '@thestralui/' + id
  const manifest = JSON.parse(
    readFileSync(join(docs, '../../code/ui', id, 'package.json'), 'utf8')
  )
  if (
    manifest.name !== expected ||
    manifest.private !== true ||
    !Object.hasOwn(dependencies, expected)
  ) {
    throw Error(`Private example ${id} requires a matching private workspace dependency`)
  }
  return expected
}

export function readCatalog() {
  const specs = [docs, privateDocs]
    .flatMap((directory) =>
      readdirSync(directory)
        .filter((name) => name.endsWith('.md'))
        .map((name) => ({ id: name.slice(0, -3), directory }))
    )
    .sort((a, b) => a.id.localeCompare(b.id))
  if (!specs.length) throw Error('Missing component contracts')
  checkExamples(
    specs.map(({ id }) => id),
    readdirSync(exampleDir)
      .filter((name) => name.endsWith('.tsx'))
      .map((name) => name.slice(0, -4))
  )
  return specs.map(({ id, directory }) => ({
    ...readExample(id, directory === privateDocs ? privatePackage(id) : undefined),
    props: declarationTable(id, directory),
  }))
}
