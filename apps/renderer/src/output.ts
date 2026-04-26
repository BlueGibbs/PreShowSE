import { spawn, ChildProcess } from 'child_process';

export class OutputManager {
  private ffmpeg: ChildProcess | null = null;

  constructor(
    private width: number,
    private height: number,
    private fps: number
  ) {}

  start() {
    const args = [
      '-f', 'rawvideo',
      '-pixel_format', 'rgba',
      '-video_size', `${this.width}x${this.height}`,
      '-framerate', `${this.fps}`,
      '-i', '-',
      // Output to a local window using sdl for verification
      '-f', 'null',
      'Preshow Output'
    ];

    this.ffmpeg = spawn('ffmpeg', args);

    this.ffmpeg.stderr?.on('data', (data) => {
      // ffmpeg logs to stderr
      // console.log(`FFmpeg: ${data}`);
    });

    this.ffmpeg.on('close', (code) => {
      console.log(`FFmpeg process exited with code ${code}`);
    });
  }

  writeFrame(buffer: Buffer) {
    if (this.ffmpeg?.stdin?.writable) {
      this.ffmpeg.stdin.write(buffer);
    }
  }

  stop() {
    if (this.ffmpeg) {
      this.ffmpeg.stdin?.end();
      this.ffmpeg.kill();
      this.ffmpeg = null;
    }
  }
}
