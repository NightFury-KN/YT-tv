const { app, BrowserWindow } = require('electron');
const RPC = require('discord-rpc');


const clientId = '1401990887751286916'; // Replace this
RPC.register(clientId);
const rpc = new RPC.Client({ transport: 'ipc' });
const startTimestamp = Date.now();


function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    fullscreen: true,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
rpc.on('ready', () => {
  setActivity();
  setInterval(() => {
    setActivity();
  }, 15e3);
});

  function setActivity() {
  rpc.setActivity({
    details: 'Watching YouTube TV',
    state: 'Chilling on the big screen 🍿',
    startTimestamp,
    largeImageKey: 'youtube',
    largeImageText: 'YouTube TV',
    instance: false
  });
}


rpc.login({ clientId }).catch(console.error);

app.on('before-quit', () => {
  rpc.clearActivity();
  rpc.destroy();
});


  // Spoof Apple TV user-agent
  win.webContents.setUserAgent(
    "Mozilla/5.0 (SMART-TV; LINUX; Tizen 9.0) AppleWebKit/537.36 (KHTML, like Gecko) 120.0.6099.5/9.0 TV Safari/537.36"
  );

  // Load YouTube TV
  win.loadURL("https://www.youtube.com/tv");
}

app.commandLine.appendSwitch('enable-features', 'MediaSource,UseModernMediaControls');
app.commandLine.appendSwitch('enable-av1-decoding');
app.commandLine.appendSwitch('enable-vp9-decoding');


app.whenReady().then(createWindow);
