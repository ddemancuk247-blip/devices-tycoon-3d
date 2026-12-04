const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    title: 'Devices Tycoon 3D',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false
    }
  });
  win.maximize();
  win.loadFile('index.html');
});

app.on('window-all-closed', () => {
  app.quit();
});
