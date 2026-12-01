'use strict';

function installMenus(win, {Menu, ipcMain}, origin, preferences = {code:'fr', save() {}}) {
  const {names, translate} = require('../ui/langues.js');
  const tr = key => translate(preferences.code,key);
  let menu, latest = {};
  const contents = win.webContents;
  const items = [];
  function command(id, label, accelerator) {
    items.push(id);
    return {
      id, label, accelerator, registerAccelerator: false, enabled: false,
      click() {
        if (contents.isDestroyed() || URL.parse(contents.getURL())?.origin !== origin) return;
        // Le sélecteur JSON et le lecteur du MP4 demandent un geste utilisateur.
        contents.executeJavaScript('window.workshopMenu.run(' + JSON.stringify(id) + ')', true)
          .catch(error => console.warn('Commande du menu', id, error.message));
      }
    };
  }
  const separator = {type: 'separator'};
  function rebuild() {
    items.length = 0;
    menu = Menu.buildFromTemplate([
    {label: tr('file'), submenu: [
      command('chooseMedia', tr('choose')), separator,
      command('saveVersion', tr('saveVersion') + '…'), command('listVersions', tr('versions') + '…'), separator,
      command('pickopenProject', tr('import')), command('save', tr('save'), 'Ctrl+S'), separator,
      command('exportMp4', tr('export') + '…'), command('lastExport', tr('read')), separator,
      {label: tr('quit'), click: () => win.close()}
    ]},
    {label: tr('edit'), submenu: [
      command('undo', tr('undo'), 'Ctrl+Z'), command('redo', tr('redo'), 'Ctrl+Y'), separator,
      command('newMask', tr('newMask'), 'M'), command('newSound', tr('newSound'), 'S'),
      command('split', tr('split')), command('deletePart', tr('deletePart'), 'Delete')
    ]},
    {label: tr('view'), submenu: [{label: tr('language'), submenu: Object.entries(names).map(([code,label]) => ({
      type: 'radio', label, checked: preferences.code === code,
      click() {
        preferences.save(code);
        rebuild();
        if (URL.parse(contents.getURL())?.origin === origin) contents.send('fuoricampo:language', code);
      }
    }))}]},
    {label: tr('helpMenu'), submenu: [
      command('guide', tr('guide'), 'F1'), command('shortcuts', tr('shortcuts')), separator,
      command('sources', tr('sources')), command('about', tr('about'))
    ]}
  ]);
    win.setMenu(menu);
    update(latest);
  }
  rebuild();
  function update(state) {
    latest = state;
    for (const id of items) menu.getMenuItemById(id).enabled = state[id] === true;
    const names = {image: tr('deleteMask'), audio: tr('deleteSound')};
    menu.getMenuItemById('deletePart').label = names[state.selection] || tr('deletePart');
  }
  function receive(event, state) {
    if (event.sender !== contents || event.senderFrame !== contents.mainFrame ||
        URL.parse(event.senderFrame?.url)?.origin !== origin || !state || typeof state !== 'object') return;
    update(state);
  }
  ipcMain.on('fuoricampo:menu-state', receive);
  contents.on('did-start-navigation', details => {
    if (details.isMainFrame && !details.isSameDocument) update({});
  });
  win.once('closed', () => ipcMain.removeListener('fuoricampo:menu-state', receive));
}

module.exports = {installMenus};
