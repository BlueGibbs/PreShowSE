import { Canvas } from 'skia-canvas';
import { OutputManager } from './output';
import { PreviewServer } from './preview';
import { Overlay } from '@preshow/types';

export class CanvasEngine {
  private canvas: Canvas;
  private ctx: any;
  private running: boolean = false;
  private frameCount: number = 0;
  private lastLogTime: number = 0;
  private interval: NodeJS.Timeout | null = null;

  private backgroundColor: string = 'black';
  private overlays: Overlay[] = [];

  constructor(
    private width: number,
    private height: number,
    private output?: OutputManager,
    private preview?: PreviewServer
  ) {
    this.canvas = new Canvas(width, height);
    this.ctx = this.canvas.getContext('2d');
  }

  setColor(color: string) {
    this.backgroundColor = color;
    console.log(`background color updated to: ${color}`);
  }

  addOverlay(overlay: Overlay) {
    this.overlays.push(overlay);
    console.log(`added overlay: ${overlay.content}`);
  }

  clearOverlays() {
    this.overlays = [];
    console.log('cleared all overlays');
  }

  start() {
    this.running = true;
    this.lastLogTime = Date.now();
    if (this.output) {
      this.output.start();
    }
    this.loop();
  }

  private loop() {
    if (!this.running) return;

    this.render();
    
    const imageData = this.ctx.getImageData(0, 0, this.width, this.height);
    const frameBuffer = Buffer.from(imageData.data.buffer);

    if (this.output) {
      this.output.writeFrame(frameBuffer);
    }

    if (this.preview) {
      this.preview.writeFrame(frameBuffer);
    }

    this.frameCount++;

    const now = Date.now();
    if (now - this.lastLogTime >= 1000) {
      const fps = (this.frameCount * 1000) / (now - this.lastLogTime);
      console.log(`current fps: ${fps.toFixed(2)}`);
      this.frameCount = 0;
      this.lastLogTime = now;
    }

    if (this.running) {
      this.interval = setTimeout(() => this.loop(), 1000 / 60);
    }
  }

  private render() {
    // Clear with background color
    this.ctx.fillStyle = this.backgroundColor;
    this.ctx.fillRect(0, 0, this.width, this.height);
    
    // Draw overlays
    for (const overlay of this.overlays) {
      if (overlay.type === 'text') {
        this.ctx.fillStyle = overlay.color;
        this.ctx.font = `${overlay.fontSize}px sans-serif`;
        this.ctx.fillText(overlay.content, overlay.x, overlay.y);
      }
    }
    
    // Simple animation for verification
    this.ctx.fillStyle = 'red';
    this.ctx.fillRect((Date.now() / 10) % this.width, 50, 50, 50);
  }

  stop() {
    this.running = false;
    if (this.interval) {
      clearTimeout(this.interval);
    }
    if (this.output) {
      this.output.stop();
    }
    if (this.preview) {
      this.preview.stop();
    }
  }

  async exportFrame(): Promise<Buffer> {
    return await this.canvas.toBuffer('png');
  }
}
