'use strict';
const {contextBridge, ipcRenderer} = require('electron');
const version = process.argv.find(arg => arg.startsWith('--fuoricampo-version='))?.split('=')[1];
contextBridge.exposeInMainWorld('fuoricampoDesktop', {
  version,
  runtime: {'@app':version, '@electron':process.versions.electron, '@chrome':process.versions.chrome, '@node':process.versions.node},
  inventory: ipcRenderer.sendSync('fuoricampo:inventory'),
  language: ipcRenderer.sendSync('fuoricampo:initial-language'),
  onLanguage(listener) {
    ipcRenderer.on('fuoricampo:language', (_event, code) => listener(code));
  },
  updateMenu(state) { ipcRenderer.send('fuoricampo:menu-state', state); }
});
