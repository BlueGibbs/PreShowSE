import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { checkRendererHealth } from './handshake';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, '../index.html'));
}

app.on('ready', createWindow);

ipcMain.handle('check-health', async (event, url: string) => {
  return await checkRendererHealth(url);
});
