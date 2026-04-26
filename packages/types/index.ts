export interface RendererConfig {
  id: string;
  port: number;
  width: number;
  height: number;
}

export interface Overlay {
  id: string;
  type: 'text';
  content: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
}
