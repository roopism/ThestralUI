import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execute = promisify(execFile)

export async function runReceiptCommand(command, args, options) {
  try {
    const result = execute(command, args, { ...options, encoding: 'utf8' })
    result.child.stdin.end()
    const { stdout } = await result
    return { ok: true, output: stdout }
  } catch (error) {
    return {
      ok: false,
      output: `${error.stdout ?? ''}${error.stderr ?? ''}`,
      signal: error.signal,
    }
  }
}
