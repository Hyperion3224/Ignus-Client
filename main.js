const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false, // Set to true only if you strictly need Node APIs in frontend
      contextIsolation: true,  // Keeps execution contexts separate for security
    }
  });

  // Load the built Angular index.html file
  // Note: Ensure the path matches your project name inside the dist folder
  mainWindow.loadFile(path.join(__dirname, 'dist/Ignus-Client/browser/index.html'));

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
