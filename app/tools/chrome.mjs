/* Which browser the check scripts drive. Set CHROME_PATH to use another one. */
import { existsSync } from 'node:fs'

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/opt/pw-browsers/chromium',
]

export const chromePath = candidates.find((p) => p && existsSync(p))
if (!chromePath) throw new Error('No Chrome found. Set CHROME_PATH to your browser.')
