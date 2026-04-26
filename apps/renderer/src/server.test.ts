import { buildServer } from './server';
import { CanvasEngine } from './engine';

describe('Server', () => {
  let engine: CanvasEngine;
  let app: any;

  beforeEach(() => {
    engine = new CanvasEngine(100, 100);
    app = buildServer(engine);
  });

  it('responds to GET /health', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health'
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
  });

  it('accepts POST /canvas with color', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/canvas',
      payload: { color: '#ff0000' }
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'updated', color: '#ff0000' });
  });

  it('accepts POST /overlays', async () => {
    const overlay = {
      id: '1',
      type: 'text',
      content: 'Hello World',
      x: 10,
      y: 10,
      fontSize: 20,
      color: '#ffffff'
    };
    const response = await app.inject({
      method: 'POST',
      url: '/overlays',
      payload: overlay
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'added', overlay });
  });

  it('accepts DELETE /overlays', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: '/overlays'
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'cleared' });
  });
});
