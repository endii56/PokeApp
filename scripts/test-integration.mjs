import { spawnSync } from 'node:child_process'

const isWindows = process.platform === 'win32'
const npmCommand = isWindows ? process.env.ComSpec : 'npm'
const npmArguments = isWindows
  ? ['/d', '/s', '/c', 'npm exec vitest -- run --environment jsdom server/database.integration.test.js']
  : ['exec', 'vitest', '--', 'run', '--environment', 'jsdom', 'server/database.integration.test.js']
const result = spawnSync(
  npmCommand,
  npmArguments,
  {
    env: { ...process.env, RUN_INTEGRATION_TESTS: '1' },
    stdio: 'inherit',
  },
)

if (result.error) throw result.error
process.exitCode = result.status ?? 1
