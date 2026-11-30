'use strict';
const {contextBridge, ipcRenderer} = require('electron');
const version = process.argv.find(arg => arg.startsWith('--fuoricampo-version='))?.split('=')[1];
contextBridge.exposeInMainWorld('fuoricampoDesktop', {
  version,
  updateMenu(state) { ipcRenderer.send('fuoricampo:menu-state', state); }
});
