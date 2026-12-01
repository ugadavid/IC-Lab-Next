'use strict';

const path = require('node:path');
const fs = require('node:fs/promises');

function noticeFor(inventory, pathname, installDir) {
  const match = /^\/notices\/(0|[1-9]\d*)\/(0|[1-9]\d*)$/.exec(pathname);
  if (!match) return;
  const relative = inventory.components[Number(match[1])]?.notices?.[Number(match[2])];
  if (typeof relative !== 'string' || path.isAbsolute(relative)) return;
  const file = path.resolve(installDir, relative);
  const local = path.relative(installDir, file);
  if (!local || local.startsWith('..' + path.sep) || local === '..' || path.isAbsolute(local)) return;
  return file;
}

async function noticeResponse(inventory, pathname, installDir) {
  const file = noticeFor(inventory, pathname, installDir);
  if (!file) return new Response(null, {status:404});
  try {
    const bytes = await fs.readFile(file);
    return new Response(bytes, {headers:{
      'Content-Type': /\.html?$/i.test(file) ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff'
    }});
  } catch (error) {
    if (error.code === 'ENOENT') return new Response(null, {status:404});
    throw error;
  }
}

module.exports = {noticeFor, noticeResponse};
