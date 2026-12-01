'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {noticeFor, noticeResponse} = require('../windows/sources.cjs');

test('le lecteur hors ligne restitue les notices originales pour les seuls indices inventoriés', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'fuoricampo-notices-'));
  t.after(() => fs.rm(dir, {recursive:true, force:true}));
  const inventory = {components:[{notices:['LICENSE','credits.html','../interdit']}]};
  const text = Buffer.from('Copyright · MIT\r\n', 'utf8');
  const html = Buffer.from('<pre>Notice</pre>');
  await fs.writeFile(path.join(dir, 'LICENSE'), text);
  await fs.writeFile(path.join(dir, 'credits.html'), html);
  for (const [index, mime, bytes] of [[0,'text/plain',text],[1,'text/html',html]]) {
    const response = await noticeResponse(inventory, '/notices/0/' + index, dir);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), mime + '; charset=utf-8');
    assert.match(response.headers.get('content-security-policy'), /default-src 'none'/);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
  }
  for (const route of ['/notices/0/2','/notices/1/0','/notices/0/..','/notices/00/0','/notices/0/0/foo']) {
    assert.equal(noticeFor(inventory, route, dir), undefined);
    assert.equal((await noticeResponse(inventory, route, dir)).status, 404);
  }
});

test('chaque composant installé dispose d’un rôle, d’une notice et d’un libellé dans les cinq langues', () => {
  const inventory = require('../windows/inventaire.json');
  const {names, translate} = require('../ui/langues.js');
  assert.match(inventory.archive, /\.zip$/i);
  assert.ok(inventory.components.length);
  for (const [index, item] of inventory.components.entries()) {
    assert.ok(item.name && item.version);
    if (item.source) assert.equal(new URL(item.source).protocol, 'https:');
    assert.ok(item.notices.length, item.name);
    for (const [j] of item.notices.entries()) {
      assert.ok(noticeFor(inventory, '/notices/' + index + '/' + j, __dirname), item.name);
    }
    for (const code of Object.keys(names)) {
      const role = typeof item.role === 'string' ? translate(code, 'role_' + item.role) : item.role[code];
      assert.ok(role.trim(), item.name);
      const license = item.license === '@componentNotices' ? translate(code, 'componentNotices') : item.license;
      for (const field of [license, item.provider]) {
        assert.ok((typeof field === 'string' ? field : field[code]).trim(), item.name);
      }
    }
  }
});
