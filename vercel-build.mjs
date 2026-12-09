import { execSync } from 'node:child_process'

try {
  execSync('npx vite build', { stdio: 'inherit' })
} catch (err) {
  console.error('Build failed:', err.message)
  process.exit(1)
}
process.exit(0)
