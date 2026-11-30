'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {EventEmitter} = require('node:events');
const {installMenus} = require('../windows/menus.cjs');
const {desktopHandler, origin} = require('../windows/transport.cjs');

test('le menu natif suit la fenêtre, la sélection et les commandes de l’atelier', () => {
  const ipcMain = new EventEmitter();
  const win = new EventEmitter();
  const frame = {url: origin + '/'};
  const calls = [];
  win.webContents = Object.assign(new EventEmitter(), {
    mainFrame: frame, getURL: () => frame.url, isDestroyed: () => false,
    executeJavaScript: async (...args) => { calls.push(args); }
  });
  let template, menu, closed = false;
  win.close = () => { closed = true; };
  win.setMenu = value => { menu = value; };
  const Menu = {buildFromTemplate(groups) {
    template = groups;
    const items = groups.flatMap(group => group.submenu);
    return {getMenuItemById: id => items.find(item => item.id === id)};
  }};
  installMenus(win, {Menu, ipcMain}, origin);
  assert.deepEqual(template.map(group => group.label.replace('&','')), ['Fichier','Édition','Affichage','Aide']);
  const item = id => menu.getMenuItemById(id);
  const send = (state, senderFrame = frame) => ipcMain.emit('fuoricampo:menu-state', {sender:win.webContents, senderFrame}, state);
  assert.equal(item('save').enabled, false);
  send({save:true}, {url:frame.url});
  assert.equal(item('save').enabled, false);
  send({deletePart:true,selection:'image'});
  assert.equal(item('deletePart').enabled, true);
  assert.equal(item('deletePart').label, 'Supprimer le masque');
  send({selection:'audio',split:false});
  assert.equal(item('deletePart').label, 'Supprimer le passage sonore');
  assert.equal(item('split').enabled, false);
  for (const entry of template.flatMap(group => group.submenu).filter(entry => entry.id)) {
    assert.equal(entry.registerAccelerator, false);
    entry.click();
    assert.deepEqual(calls.pop(), ['window.workshopMenu.run(' + JSON.stringify(entry.id) + ')', true]);
  }
  send({save:true});
  win.webContents.emit('did-start-navigation', {isMainFrame:true,isSameDocument:true});
  assert.equal(item('save').enabled, true);
  win.webContents.emit('did-start-navigation', {isMainFrame:true,isSameDocument:false});
  assert.equal(item('save').enabled, false);
  frame.url = 'about:blank';
  item('pickopenProject').click();
  assert.equal(calls.length, 0);
  template[0].submenu.at(-1).click();
  assert.ok(closed);
  win.emit('closed');
  assert.equal(ipcMain.listenerCount('fuoricampo:menu-state'), 0);
});

test('les illustrations du guide sont lisibles depuis le transport installé', async () => {
  const handle = desktopHandler({});
  const read = file => handle(new Request(origin + '/' + file));
  const html = await (await read('')).text();
  const images = [...html.matchAll(/<img src="\.\/(aide\/[^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(images, ['aide/extrait.png','aide/masque-son.png','aide/versions.png']);
  for (const name of images) {
    const response = await read(name);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'image/png');
    assert.equal(Buffer.from(await response.arrayBuffer()).subarray(0,8).toString('hex'), '89504e470d0a1a0a');
  }
  assert.equal((await read('menus.js')).status, 200);
  assert.equal((await read('aide.css')).status, 200);
});
