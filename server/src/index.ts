import { botConfigured, config, emailConfigured } from './config'
import { createApp } from './app'

const app = createApp()

const onListening = () => {
  const yes = (v: boolean) => (v ? 'configured' : 'NOT configured (add it to server/.env)')
  console.log(`\nR&B API listening on http://${config.host || 'localhost'}:${config.port}`)
  console.log(`  Resend email : ${config.dryRun ? 'DRY RUN - enquiries are logged, not sent' : yes(emailConfigured)}`)
  console.log(`  RNB Bot      : ${yes(botConfigured)}`)
  console.log(`  static site  : ${config.serveStatic ? 'serving dist/' : 'off (Vite serves the frontend)'}`)
  console.log(`  CORS origins : ${config.allowedOrigins.join(', ') || '(none)'}\n`)
}

// LISTEN_HOST empty -> every interface (dev). LISTEN_HOST=127.0.0.1 -> only a reverse proxy on this machine can reach it.
if (config.host) app.listen(config.port, config.host, onListening)
else app.listen(config.port, onListening)
