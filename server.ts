import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route for OAuth Callback
  app.get('/api/auth/callback', (req, res) => {
    const supabaseUrl = process.env.SUPABASE_URL || '';
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

    res.send(`
      <html>
        <head>
          <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
        </head>
        <body style="background: #000; color: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif;">
          <div style="text-align: center;">
            <p id="status">Finalizing authentication...</p>
            <div id="loader" style="border: 2px solid #fff; border-top: 2px solid #3b82f6; border-radius: 50%; width: 24px; height: 24px; animation: spin 1s linear infinite; margin: 10px auto;"></div>
          </div>
          <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
          <script>
            // Use the global 'supabase' object from the CDN
            const sbClient = window.supabase.createClient('${supabaseUrl}', '${supabaseAnonKey}');
            
            // Supabase will automatically pick up the session from the URL hash/query
            sbClient.auth.getSession().then(({ data: { session }, error }) => {
              if (window.opener) {
                if (error) {
                  console.error('Auth error:', error);
                  window.opener.postMessage({ type: 'SUPABASE_AUTH_ERROR', error: error.message }, '*');
                  document.getElementById('status').innerText = 'Error: ' + error.message;
                } else if (session) {
                  console.log('Auth success, sending message to opener');
                  window.opener.postMessage({ type: 'SUPABASE_AUTH_SUCCESS' }, '*');
                  document.getElementById('status').innerText = 'Success! Closing window...';
                  setTimeout(() => window.close(), 1000);
                } else {
                  console.log('No session found in URL');
                  document.getElementById('status').innerText = 'No session found. Please try again.';
                }
              } else {
                window.location.href = '/';
              }
            }).catch(err => {
              console.error('Unexpected error:', err);
              if (window.opener) {
                window.opener.postMessage({ type: 'SUPABASE_AUTH_ERROR', error: err.message }, '*');
              }
            });
          </script>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
