'use strict';

function mountWorkshopBatch({request, newId, isLocked, onPublished}) {
  const $ = id => document.getElementById(id);
  const checked = new Set(), rows = new Map();
  const phases = () => ({queued:workshopText('queued'),starting:workshopText('prepare'),rendering:workshopText('render'),validating:workshopText('verify'),publishing:workshopText('saving')});
  let batch = null, sending = false, generation = 0, timer, pending = null;
  const running = () => ['choosing','running'].includes(batch?.status);
  function controls() {
    const locked = sending || running() || isLocked();
    for (const {box} of rows.values()) box.disabled = locked;
    $('exportBatch').disabled = locked || !checked.size;
    $('exportBatch').textContent = workshopText('batch') + (checked.size ? ' (' + checked.size + ')' : '') + '…';
    $('retryBatch').hidden = !pending && !batch?.items.some(item => item.status === 'failed');
    $('retryBatch').disabled = locked;
    $('retryBatch').textContent = pending ? workshopText('retryRequest') : workshopText('retryFailed');
  }
  function paint() {
    const items = new Map((batch?.items || []).map(item => [item.versionId,item]));
    for (const [id,row] of rows) {
      const item = items.get(id);
      if (!item) { row.result.hidden = true; continue; }
      const label = item.status === 'completed' ? '✓ ' + item.destination :
        item.status === 'failed' ? workshopText('failed') + ' · ' + workshopMessage(item.error) :
        item.status === 'rendering' ? workshopText('render') + ' · ' + (item.progress ?? 0) + ' %' : phases()[item.status] || '';
      if (row.result.textContent !== label) row.result.textContent = label;
      row.result.hidden = batch.status === 'cancelled';
    }
    const total = batch?.items.length || 0;
    const done = batch?.items.filter(item => item.status === 'completed').length || 0;
    const messages = {choosing:workshopText('folderPrompt'),cancelled:workshopText('folderCancel'),
      running:workshopText('completedBatch',{done,total}) + '…',completed:workshopText('completedBatch',{done,total}),
      partial:workshopText('completedBatch',{done,total}) + '. ' + workshopText('batchPartial'),failed:workshopMessage(batch?.error)};
    $('batchStatus').textContent = messages[batch?.status] || '';
    controls();
  }
  async function sync() {
    clearTimeout(timer);
    const turn = ++generation;
    try {
      const body = await request('/lots');
      if (generation !== turn) return;
      const previous = batch;
      batch = body.batch;
      for (const item of batch?.items || []) {
        if (item.status === 'completed' && !previous?.items.some(old => old.id === item.id && old.status === 'completed')) {
          onPublished(item.versionId);
        }
      }
      paint();
      if (running()) timer = setTimeout(sync,500);
    } catch (error) {
      if (generation !== turn) return;
      $('batchStatus').textContent = workshopMessage(error.message);
      if ($('serverVersions').open || running()) timer = setTimeout(sync,1500);
    }
  }
  async function submit(action) {
    if (sending || isLocked() || running()) return;
    sending = true; clearTimeout(timer); generation++; controls();
    const operation = action || pending;
    try {
      const body = await request(operation.url,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(operation.data)});
      pending = null; batch = body.batch; paint();
      if (running()) timer = setTimeout(sync,250);
    } catch (error) {
      pending = error.status ? null : operation;
      $('batchStatus').textContent = workshopMessage(error.message);
      if (error.status === 409) void sync();
    } finally { sending = false; controls(); }
  }
  $('exportBatch').onclick = () => {
    if (checked.size) void submit({url:'/lots',data:{requestId:newId(),versionIds:[...checked]}});
  };
  $('retryBatch').onclick = () => void submit(pending || {url:'/lots/' + batch.id + '/reprendre',data:{requestId:newId()}});
  return {
    reset(versions) {
      rows.clear();
      const ids = new Set(versions.map(version => version.id));
      for (const id of checked) if (!ids.has(id)) checked.delete(id);
    },
    add(row,version,name,time,open) {
      const label = document.createElement('label'), box = document.createElement('input');
      box.type = 'checkbox'; box.checked = checked.has(version.id);
      box.onchange = () => {
        if (box.checked) checked.add(version.id); else checked.delete(version.id);
        pending = null; controls();
      };
      label.className = 'batch-choice'; label.append(box,name);
      const result = document.createElement('small');
      result.className = 'batch-result'; result.hidden = true;
      rows.set(version.id,{box,result});
      row.append(label,time,open,result);
    }, paint, controls, sync
  };
}
