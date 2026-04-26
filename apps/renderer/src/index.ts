import { buildServer } from './server';
import { CanvasEngine } from './engine';
import { OutputManager } from './output';
import { PreviewServer } from './preview';

const width = 1920;
const height = 1080;
const fps = 60;

const output = new OutputManager(width, height, fps);
const preview = new PreviewServer(8889);
const engine = new CanvasEngine(width, height, output, preview);
engine.start();

const server = buildServer(engine);
const port = Number(process.env.PORT) || 8080;

server.listen({ port, host: '0.0.0.0' }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Renderer listening at ${address}`);
});
