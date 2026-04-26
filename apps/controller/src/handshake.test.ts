import nock from 'nock';
import { checkRendererHealth } from './handshake';

describe('Controller Handshake', () => {
  const url = 'http://localhost:8080';

  it('returns true when renderer is healthy', async () => {
    nock(url)
      .get('/health')
      .reply(200, { status: 'ok' });

    const isHealthy = await checkRendererHealth(url);
    expect(isHealthy).toBe(true);
  });

  it('returns false when renderer is unhealthy', async () => {
    nock(url)
      .get('/health')
      .reply(500);

    const isHealthy = await checkRendererHealth(url);
    expect(isHealthy).toBe(false);
  });

  it('returns false when renderer is unreachable', async () => {
    nock(url)
      .get('/health')
      .replyWithError('connection refused');

    const isHealthy = await checkRendererHealth(url);
    expect(isHealthy).toBe(false);
  });
});
