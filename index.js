const Positioner = require('electron-positioner')
const { app, BrowserWindow, ipcMain } = require('electron')

ipcMain.on('close', () => {
  app.quit()
})

const createWindow = () => {
  const win = new BrowserWindow({
    width: 300,
    height: 300,
    frame: false, webPreferences: {
      nodeIntegration: true,      // ← required for require() in renderer
      contextIsolation: false     // ← required when using nodeIntegration
    }
  })
  const positioner = new Positioner(win)



  win.loadFile('index.html')
  positioner.move('topRight')
}

app.whenReady().then(() => {
  createWindow()
})