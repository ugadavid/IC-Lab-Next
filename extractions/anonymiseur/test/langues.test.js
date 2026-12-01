'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {messages,names,translate} = require('../ui/langues.js');
const {installMenus} = require('../windows/menus.cjs');
const {EventEmitter} = require('node:events');

test('les cinq catalogues embarquent les mêmes paramètres et gardent les valeurs littérales', () => {
  const fields = value => Array.from(value.matchAll(/\{(\w+)\}/g), m => m[1]).sort();
  for (const [key,row] of Object.entries(messages)) {
    assert.equal(row.length,Object.keys(names).length,key);
    for (const value of row) {
      assert.ok(value.trim(),key);
      assert.deepEqual(fields(value),fields(row[0]),key);
    }
  }
  assert.equal(translate('ro','completedBatch',{done:2,total:3}),'2/3 · fișiere salvate');
  assert.equal(translate('ro','overlaps',{count:2}),'2 măști suprapuse');
  assert.equal(translate('ro','overlaps',{count:20}),'20 de măști suprapuse');
  const path = 'C:\\Montages\\{done} $&.mp4';
  assert.ok(translate('es','linkFailed',{path}).includes(path));
});

test('la coche, les commandes actives et la préférence suivent chaque choix du menu', () => {
  let menu, sent;
  const win = new EventEmitter(), frame = {url:'https://atelier.invalid/'};
  const ipcMain = new EventEmitter();
  win.webContents = Object.assign(new EventEmitter(),{mainFrame:frame,getURL:()=>frame.url,send:(_,code)=>{sent=code;}});
  win.setMenu = value => {menu=value;};
  const Menu = {buildFromTemplate(groups) {
    return {groups,getMenuItemById:id=>groups.flatMap(g=>g.submenu).find(item=>item.id===id)};
  }};
  const preferences = {code:'es',save(code){this.code=code;}};
  installMenus(win,{Menu,ipcMain},'https://atelier.invalid',preferences);
  ipcMain.emit('fuoricampo:menu-state',{sender:win.webContents,senderFrame:frame},{undo:true,sources:true});
  for (const [code,name] of Object.entries(names)) {
    menu.groups[2].submenu[0].submenu.find(item=>item.label===name).click();
    assert.equal(sent,code);
    assert.deepEqual(menu.groups[2].submenu[0].submenu.filter(i=>i.checked).map(i=>i.label),[name]);
    assert.equal(menu.getMenuItemById('sources').enabled,true);
    assert.equal(menu.getMenuItemById('sources').label,translate(code,'sources'));
    assert.equal(menu.getMenuItemById('undo').enabled,true);
    assert.equal(menu.getMenuItemById('undo').label,translate(code,'undo'));
  }
});
