import chalk from 'chalk'

import type { ExtraSteps } from './types'

const packageManager = 'bun'

const runCommand = (scriptName: string) => `${packageManager} run ${scriptName}`

const main: ExtraSteps = async ({ isFullClone, projectPath }) => {
  if (isFullClone) {
    const quotedPath = /^[\w./-]+$/.test(projectPath)
      ? projectPath
      : "'" + projectPath.replaceAll("'", "'\\''") + "'"
    console.info(`
  ${chalk.green.bold('Done!')} created a new project under ${projectPath}

visit your project:
  ${chalk.green('cd')} ${quotedPath}
`)
  }
  console.info(`
  To start the Remix development server, run:
    ${chalk.green(runCommand('dev'))}
`)
}

export default main
