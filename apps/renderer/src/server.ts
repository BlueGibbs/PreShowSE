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
  
  return app;
}
