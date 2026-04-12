/**
 * Vite plugin for SPA fallback
 */
export default function spaFallback() {
  return {
    name: 'spa-fallback',
    apply: 'serve',
    enforce: 'post',
    configureServer(server) {
      // Return post hook
      return () => {
        // Use post hook to handle 404s
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url || '/', 'http://localhost')
          // Skip for API calls and files with extensions
          if (req.url.startsWith('/api') || /\.\w+$/.test(url.pathname)) {
            return next()
          }
          // For all other navigation routes, serve index.html
          req.url = '/index.html'
          next()
        })
      }
    }
  }
}
