const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  calculate: (data) => ipcRenderer.invoke('calculate', data)
});
