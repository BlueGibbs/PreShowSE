# PreShow Stream Editor (PreShowSE)

High-performance digital signage and church show control system. Manage multiple renderer instances with dynamic overlays and low-latency previews.

## Features
- **Multi-Instance Orchestration**: Control multiple independent Renderers from one Electron GUI.
- **High-Performance Canvas**: Hardware-accelerated drawing loop (60fps) using Node.js and skia-canvas.
- **FFmpeg Pipeline**: Integrated output to SDL windows, NDI, or custom streams.
- **Dynamic Overlays**: Real-time text and lower-third management via REST API.
- **Low-Latency Preview**: WebSocket-based JPEG stream for remote monitoring in browsers.

## Architecture
- **Controller**: Electron + React + TypeScript.
- **Renderer**: Node.js High-performance worker engine.
- **Packages/Types**: Shared type definitions for network safety.

## Getting Started

### Prerequisites
- Node.js (v18+)
- FFmpeg (installed and in system PATH)

### Installation
```bash
npm install
```

### Running the App
**Start the Renderer:**
```bash
# Default port 8080, Preview port 8889
npm run dev:renderer
```

**Start the Controller:**
```bash
npm run dev:controller
```

## Development
- **Build**: `npx tsc`
- **Test**: `npm test`
- **Type Check**: `npx tsc --noEmit`

## Repository
[https://github.com/BlueGibbs/PreShowSE](https://github.com/BlueGibbs/PreShowSE)

## License
MIT
