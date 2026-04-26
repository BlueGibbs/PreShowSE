import { PreviewServer } from './preview';
import { WebSocket } from 'ws';

describe('PreviewServer', () => {
  let server: PreviewServer;
  const port = 8889;

  beforeEach(() => {
    server = new PreviewServer(port);
  });

  afterEach(() => {
    server.stop();
  });

  it('accepts websocket connections', (done) => {
    const ws = new WebSocket(`ws://localhost:${port}`);
    ws.on('open', () => {
      ws.on('close', () => {
        done();
      });
      ws.close();
    });
  });

  it('broadcasts data to connected clients', (done) => {
    const ws = new WebSocket(`ws://localhost:${port}`);
    const testData = Buffer.from('test-frame');

    ws.on('open', () => {
      server.broadcast(testData);
    });

    ws.on('message', (data: Buffer) => {
      expect(data.toString()).toBe('test-frame');
      ws.on('close', () => {
        done();
      });
      ws.close();
    });
  });
});
