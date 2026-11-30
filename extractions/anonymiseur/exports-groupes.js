"use strict";

const {failure} = require("./stockage");
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function createBatchExports({chooseFolder, signal, readVersion, render}) {
  const latest = new Map(), batches = new Map(), running = new Set();
  function find(source, id) {
    const batch = batches.get(id);
    if (!batch || batch.source.id !== source.id) throw failure(404,"Lot d’export introuvable.");
    return batch;
  }
  function launch(batch, items, choosing) {
    const view = batch.view;
    view.status = choosing ? "choosing" : "running";
    async function processItems() {
      if (choosing) {
        batch.folder = await chooseFolder(signal);
        if (!batch.folder) { view.status = "cancelled"; return; }
      }
      view.status = "running";
      for (const item of items) {
        signal.throwIfAborted();
        try {
          const version = await readVersion(batch.source.id,item.versionId);
          item.name = version.name;
          await render(batch.source,version,batch.folder,item);
        } catch (error) {
          Object.assign(item,{status:"failed",error:error.message});
        }
      }
      view.status = items.some(item => item.status === "failed") ? "partial" : "completed";
    }
    const done = processItems().catch(error => {
      view.status = "failed";
      view.error = error.message;
      for (const item of items.filter(item => item.status === "queued"))
        Object.assign(item,{status:"failed",error:error.message});
    }).finally(() => running.delete(done));
    running.add(done);
    return view;
  }
  function start(source, {requestId,versionIds}) {
    if (!uuid.test(requestId) || !Array.isArray(versionIds) || !versionIds.length ||
        !versionIds.every(id => typeof id === "string" && uuid.test(id)) || new Set(versionIds).size !== versionIds.length)
      throw failure(400,"Cochez les variantes à exporter.");
    if (batches.has(requestId)) {
      const batch = find(source,requestId);
      if (JSON.stringify(versionIds) !== JSON.stringify(batch.view.items.map(item => item.versionId)))
        throw failure(409,"Cette demande correspond déjà à une autre sélection.");
      return batch.view;
    }
    const prev = latest.get(source.id);
    if (prev && ["choosing","running"].includes(prev.view.status)) throw failure(409,"Un lot est déjà en cours pour cette vidéo.");
    const view = {id:requestId, items:versionIds.map(versionId => ({versionId,status:"queued",progress:null}))};
    const batch = {source,view};
    batches.set(requestId,batch); latest.set(source.id,batch);
    return launch(batch,view.items,true);
  }
  function retry(source,id,requestId) {
    if (!uuid.test(requestId)) throw failure(400,"Demande de reprise invalide.");
    const batch = find(source,id);
    if (batch.lastRetry === requestId) return batch.view;
    if (latest.get(source.id) !== batch) throw failure(409,"Un autre lot a été ouvert pour cette vidéo.");
    if (["choosing","running"].includes(batch.view.status)) return batch.view;
    const failed = batch.view.items.filter(item => item.status === "failed");
    if (!failed.length) return batch.view;
    batch.lastRetry = requestId;
    delete batch.view.error;
    for (const item of failed) { item.status = "queued"; item.progress = null; delete item.error; }
    return launch(batch,failed,!batch.folder);
  }
  return {start,retry,latest:source => latest.get(source.id)?.view || null,
    hasActive:() => running.size > 0, close:() => Promise.allSettled([...running])};
}
module.exports = {createBatchExports};
