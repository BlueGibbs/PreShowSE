import { OutputManager } from './output';
import { spawn } from 'child_process';

jest.mock('child_process', () => ({
  spawn: jest.fn().mockReturnValue({
    stdin: {
      write: jest.fn(),
      end: jest.fn()
    },
    on: jest.fn(),
    stderr: {
      on: jest.fn()
    },
    kill: jest.fn()
  })
}));

describe('OutputManager', () => {
  it('spawns ffmpeg with correct arguments', () => {
    const output = new OutputManager(1920, 1080, 60);
    output.start();
    
    expect(spawn).toHaveBeenCalledWith(
      expect.stringContaining('ffmpeg'),
      expect.arrayContaining([
        '-f', 'rawvideo',
        '-pixel_format', 'rgba',
        '-video_size', '1920x1080',
        '-framerate', '60'
      ])
    );
    
    output.stop();
  });
});
