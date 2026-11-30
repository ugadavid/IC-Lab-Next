'use strict';

function workshopRange(project) {
  const {duration, clip} = project;
  if (clip === undefined || clip === null) return {start: 0, end: duration};
  if (!Number.isFinite(clip.start) || !Number.isFinite(clip.end) ||
      clip.start < 0 || clip.start >= clip.end || clip.end > duration)
    throw Error('Les bornes de l’extrait doivent être dans la vidéo, avec un début avant la fin.');
  return {start: clip.start, end: clip.end};
}

function reviewIntervals(parts, range) {
  const spans = parts.filter(p => p.start < range.end && p.end > range.start)
    .map(p => ({start:Math.max(range.start,p.start - 1),end:Math.min(range.end,p.end + 1)}))
    .sort((a,b) => a.start - b.start);
  const merged = [];
  for (const span of spans) {
    const last = merged.at(-1);
    if (last && span.start <= last.end + 1e-9) last.end = Math.max(last.end,span.end);
    else merged.push(span);
  }
  return merged;
}

function workshopRenderKey(project) {
  const {start, end} = workshopRange(project);
  return JSON.stringify([project.parts, start, end]);
}

function validateWorkshopProject(p, assetId, playableId, duration = p?.duration) {
  const fail = () => {
    throw Error('Format de projet invalide ou incompatible.');
  };
  if (!p || p.format !== 'iclab-atelier' || p.version !== 2 || p.assetId !== assetId || p.playableId !== playableId || !Number.isFinite(p.duration) || p.duration <= 0 ||
    !Number.isFinite(p.cursor) || p.cursor < 0 || p.cursor > p.duration || ![.1, 1, 5].includes(p.step) ||
    !Number.isSafeInteger(p.serial) || p.serial < 0)
    fail();
  if (Math.abs(p.duration - duration) > .05)
    throw Error('La durée du média ne correspond plus au projet.');
  if (typeof p.magnet !== 'boolean' || typeof p.preview !== 'boolean' || typeof p.looping !== 'boolean' ||
      !Number.isFinite(p.zoom) || p.zoom < 1 || !Number.isFinite(p.leftTime) || p.leftTime < 0) fail();
  const partFields = new Set(['id', 'type', 'start', 'end', 'x', 'y', 'w', 'h', 'effect']);
  function check(items, id) {
    if (!Array.isArray(items))
      fail();
    const ids = new Set();
    for (const part of items) {
      if (!part || !['image', 'audio'].includes(part.type) || !Number.isSafeInteger(part.id) || part.id < 1 || part.id > p.serial ||
        ids.has(part.id) || !Number.isFinite(part.start) || !Number.isFinite(part.end) || part.start < 0 ||
        part.end <= part.start || part.end > p.duration + 1e-7)
        fail();
      ids.add(part.id);
      for (const key of Object.keys(part)) if (!partFields.has(key)) delete part[key];
      if (part.type === 'image' && !['x', 'y', 'w', 'h'].every(k => Number.isFinite(part[k]) && part[k] >= 0 && part[k] <= 1 + 1e-7))
        fail();
      if (part.type === 'image' && (part.w <= 0 || part.h <= 0 || part.x + part.w > 1 + 1e-7 || part.y + part.h > 1 + 1e-7))
        fail();
      part.end = Math.min(duration, part.end);
      if (part.start >= part.end)
        fail();
      if (part.type === 'audio' && !['Couper le son', 'Remplacer par un bip'].includes(part.effect))
        fail();
    }
    if (id != null && !ids.has(id))
      fail();
  }
  function checkedRange(clip) {
    const range = workshopRange({duration:p.duration, clip});
    range.end = Math.min(duration, range.end);
    if (range.start >= range.end) fail();
    return range;
  }
  check(p.parts, p.selectedId);
  for (const stack of [p.undo, p.redo]) {
    if (!Array.isArray(stack))
      fail();
    for (const item of stack) {
      if (!Array.isArray(item) || ![2, 3].includes(item.length) || typeof item[0] !== 'string')
        fail();
      if (item.length === 3) item[2] = checkedRange(item[2]);
      const items = JSON.parse(item[0]);
      check(items, item[1]);
      item[0] = JSON.stringify(items);
    }
  }
  const fields = ['format', 'version', 'assetId', 'playableId', 'zoom', 'leftTime', 'duration', 'cursor',
    'parts', 'selectedId', 'serial', 'step', 'magnet', 'preview', 'looping', 'undo', 'redo'];
  const project = Object.fromEntries(fields.map(key => [key, p[key]]));
  if (p.clip != null) project.clip = checkedRange(p.clip);
  return project;
}

if (typeof module !== 'undefined' && module.exports) module.exports = {validateWorkshopProject, workshopRange, workshopRenderKey, reviewIntervals};
