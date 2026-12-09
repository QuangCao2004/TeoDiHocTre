const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('trollkitDesktop', {
  readSaveSync: () => ipcRenderer.sendSync('save:read-sync'),
  writeSave: (data) => ipcRenderer.invoke('save:write', data)
});
