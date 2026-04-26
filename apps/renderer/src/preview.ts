import { WebSocketServer, WebSocket } from 'ws';
import { spawn, ChildProcess } from 'child_process';

export class PreviewServer {
  private wss: WebSocketServer;
  private ffmpeg: ChildProcess | null = null;

  constructor(port: number) {
    this.wss = new WebSocketServer({ port });
    this.wss.on('connection', (ws: WebSocket) => {
      console.log('Preview client connected');
      if (this.wss.clients.size === 1) {
        this.startStreaming();
      }
      
      ws.on('close', () => {
        console.log('Preview client disconnected');
        if (this.wss.clients.size === 0) {
          this.stopStreaming();
        }
      });
    });
  }

  private startStreaming() {
    console.log('Starting preview stream...');
    const args = [
      '-f', 'rawvideo',
      '-pixel_format', 'rgba',
      '-video_size', '1920x1080',
      '-framerate', '30',
      '-i', '-',
      '-f', 'mjpeg',
      '-q:v', '5',
      '-'
    ];

    this.ffmpeg = spawn('ffmpeg', args);

    this.ffmpeg.stdout?.on('data', (data: Buffer) => {
      this.broadcast(data);
    });

    this.ffmpeg.stderr?.on('data', (data) => {
      // ffmpeg logs to stderr
    });

    this.ffmpeg.on('close', (code) => {
      console.log(`FFmpeg preview process exited with code ${code}`);
    });
  }

  private stopStreaming() {
    console.log('Stopping preview stream...');
    if (this.ffmpeg) {
      this.ffmpeg.stdin?.end();
      this.ffmpeg.kill();
      this.ffmpeg = null;
    }
  }

  writeFrame(buffer: Buffer) {
    if (this.ffmpeg?.stdin?.writable) {
      this.ffmpeg.stdin.write(buffer);
    }
  }

  broadcast(data: Buffer) {
    for (const client of this.wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }

  stop() {
    this.stopStreaming();
    this.wss.close();
  }
}
