import request from 'supertest';
import { buildServer } from './server';
import { CanvasEngine } from './engine';

describe('Renderer API', () => {
  let server: any;
  let engine: CanvasEngine;

  beforeAll(async () => {
    engine = new CanvasEngine(100, 100);
    server = buildServer(engine);
    await server.ready();
  });

  afterAll(async () => {
    await server.close();
  });

  it('GET /health returns 200 and status ok', async () => {
    const response = await request(server.server).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});
