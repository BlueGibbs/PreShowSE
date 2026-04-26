import { RendererConfig } from '@preshow/types';

describe('Types Package', () => {
  it('should export RendererConfig', () => {
    const config: RendererConfig = {
      id: 'renderer-1',
      port: 8080,
      width: 1920,
      height: 1080
    };
    expect(config.id).toBe('renderer-1');
    expect(config.port).toBe(8080);
  });
});
