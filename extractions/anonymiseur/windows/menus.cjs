'use strict';

function installMenus(win, {Menu, ipcMain}, origin) {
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
  const menu = Menu.buildFromTemplate([
    {label: '&Fichier', submenu: [
      command('chooseMedia', 'Choisir une vidéo…'), separator,
      command('saveVersion', 'Enregistrer une version…'), command('listVersions', 'Versions…'), separator,
      command('pickopenProject', 'Importer un projet JSON…'), command('save', 'Exporter le projet JSON…', 'Ctrl+S'), separator,
      command('exportMp4', 'Exporter en MP4…'), command('lastExport', 'Lire l’export'), separator,
      {label: 'Quitter', click: () => win.close()}
    ]},
    {label: 'É&dition', submenu: [
      command('undo', 'Annuler', 'Ctrl+Z'), command('redo', 'Rétablir', 'Ctrl+Y'), separator,
      command('newMask', 'Ajouter une zone à flouter', 'M'), command('newSound', 'Ajouter un passage sonore', 'S'),
      command('split', 'Scinder au curseur'), command('deletePart', 'Supprimer la sélection', 'Delete')
    ]},
    {label: '&Aide', submenu: [
      command('guide', 'Prise en main', 'F1'), command('shortcuts', 'Raccourcis clavier'), separator,
      command('about', 'À propos de Fuoricampo')
    ]}
  ]);
  win.setMenu(menu);
  function update(state) {
    for (const id of items) menu.getMenuItemById(id).enabled = state[id] === true;
    const names = {image: 'Supprimer le masque', audio: 'Supprimer le passage sonore'};
    menu.getMenuItemById('deletePart').label = names[state.selection] || 'Supprimer la sélection';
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
