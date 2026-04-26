import fastify from 'fastify';
import { CanvasEngine } from './engine';
import { Overlay } from '@preshow/types';

export function buildServer(engine: CanvasEngine) {
  const app = fastify();
  
  app.get('/health', async () => {
    return { status: 'ok' };
  });

  app.post<{ Body: { color: string } }>('/canvas', async (request, reply) => {
    const { color } = request.body;
    engine.setColor(color);
    return { status: 'updated', color };
  });

  app.post<{ Body: Overlay }>('/overlays', async (request, reply) => {
    const overlay = request.body;
    engine.addOverlay(overlay);
    return { status: 'added', overlay };
  });

  app.delete('/overlays', async () => {
    engine.clearOverlays();
    return { status: 'cleared' };
  });

  app.get('/preview', async (request, reply) => {
    reply.type('text/html').send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>Preshow Preview</title>
          <style>
              body { margin: 0; background: #000; display: flex; justify-content: center; align-items: center; height: 100vh; overflow: hidden; }
              img { max-width: 100%; max-height: 100%; object-fit: contain; }
          </style>
      </head>
      <body>
          <img id="view" />
          <script>
              const img = document.getElementById('view');
              const ws = new WebSocket('ws://' + window.location.hostname + ':8889');
              ws.binaryType = 'blob';
              ws.onmessage = (event) => {
                  const url = URL.createObjectURL(event.data);
                  const oldUrl = img.src;
                  img.src = url;
                  if (oldUrl.startsWith('blob:')) URL.revokeObjectURL(oldUrl);
              };
              ws.onclose = () => console.log('Preview socket closed');
              ws.onerror = (err) => console.error('Preview socket error', err);
          </script>
      </body>
      </html>
    `);
  });
  
  return app;
}
