import { spawnSync } from 'node:child_process'

const action = process.argv[2]
const composeArguments = action === 'up'
  ? ['compose', 'up', '-d', 'postgres']
  : action === 'down'
    ? ['compose', 'down']
    : null

if (!composeArguments) {
  throw new Error('Usa database.mjs con "up" o "down".')
}

const command = process.platform === 'win32' ? 'wsl.exe' : 'docker'
const args = process.platform === 'win32'
  ? ['-d', 'Ubuntu', '--', 'docker', ...composeArguments]
  : composeArguments
const result = spawnSync(command, args, { stdio: 'inherit' })

if (result.error) throw result.error
process.exitCode = result.status ?? 1
