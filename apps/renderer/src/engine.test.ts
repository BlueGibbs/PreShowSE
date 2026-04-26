import { CanvasEngine } from './engine';

describe('CanvasEngine', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('starts the render loop and logs framerate', () => {
    const engine = new CanvasEngine(1920, 1080);
    const logSpy = jest.spyOn(console, 'log').mockImplementation();
    
    engine.start();
    
    // Advance time by 1.1 seconds to trigger log
    jest.advanceTimersByTime(1100);
    
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('fps'));
    engine.stop();
  });

  it('can export a frame to PNG', async () => {
    const engine = new CanvasEngine(100, 100);
    const buffer = await engine.exportFrame();
    expect(buffer).toBeInstanceOf(Buffer);
    expect(buffer.length).toBeGreaterThan(0);
  });
});
