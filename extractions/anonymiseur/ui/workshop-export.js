'use strict';

function mountWorkshopExport({assetId, playableId, request, snapshot, pause, media, askSave, recoveredDraft, firstList}) {
  const $ = id => document.getElementById(id);
  const key = 'iclab.atelier.version-ouverte.' + JSON.stringify([assetId,playableId]);
  let selected = null, parts = null, generation = 0, timer, busy = false, queuedStart = false, restoring;
  const retry = $('retryExport'), read = $('readExport'), download = $('downloadExport');
  let tracking = false;
  let available = null;
  const link = $('lastExport');
  function syncProject() {
    const modified = selected && parts !== workshopRenderKey(snapshot());
    const name = selected?.name || workshopText('draft');
    $('variantLabel').textContent = selected ? (modified ? workshopText('draftOf') : workshopText('opened')) : workshopText('project');
    $('variantName').textContent = $('variantName').title = $('variantTooltip').textContent = name;
    if (available && !modified) {
      link.href = available.mediaUrl;
      link.title = available.destination.split(/[\/\\]/).pop();
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled','true');
      link.title = modified ? workshopText('saveFirst') : workshopText('noExport');
    }
  }
  function clear() {
    tracking = false;
    clearTimeout(timer);
    retry.hidden = read.hidden = download.hidden = true;
    available = null;
    read.removeAttribute('href'); download.removeAttribute('href');
    workshopProgress.hide('export');
  }
  // La session conserve le suivi du rendu. Sur Windows, l’identité de la
  // variante survit aussi à la fermeture du processus, séparément du brouillon.
  function rememberVersion(id) {
    try {
      if (id) sessionStorage.setItem(key, id);
      else sessionStorage.removeItem(key);
      if (window.fuoricampoDesktop) localStorage.setItem(key, id || '');
    } catch {}
  }
  function select(version, project) {
    clear(); generation++; busy = queuedStart = false;
    selected = {id:version.id, name:version.name};
    parts = workshopRenderKey(project);
    syncProject();
    rememberVersion(selected.id);
  }
  function announce(text, percent = null, terminal = false) {
    workshopProgress.show('export', selected.name, text, percent, terminal);
  }
  async function query(start, retryOf = null, requestId = null) {
    if (!selected) return;
    if (busy) { if (start) queuedStart = true; return; }
    const token = generation;
    clearTimeout(timer); busy = true;
    if (start) {
      retry.hidden = read.hidden = download.hidden = true;
      requestId ||= crypto.randomUUID();
      tracking = true;
      announce(workshopText('chooseDest'));
      try { sessionStorage.setItem(key + '.export',JSON.stringify({id:selected.id,retryOf,requestId})); } catch {}
    }
    try {
      const options = start ? {method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...media(), requestId})} : {};
      const {job} = await request('/' + selected.id + '/export', options);
      if (token !== generation) return;
      if (start) { try { sessionStorage.removeItem(key + '.export'); } catch {} }
      if (job.status === 'completed' || ['idle','unavailable','failed','cancelled'].includes(job.status)) {
        available = job.status === 'completed' ? job : job.lastExport || null;
        syncProject();
      }
      if (job.status === 'idle') return;
      if (job.status === 'cancelled') { announce(workshopText('cancelled'),null,true); return; }
      if (job.status === 'completed') {
        retry.hidden = true;
        if (tracking) announce(workshopText('finished') + ' · ' + job.destination,null,true);
        read.href = download.href = job.mediaUrl;
        download.download = selected.name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').slice(0,100) + '-' + selected.id + '.mp4';
        read.hidden = download.hidden = false;
      } else if (job.status === 'failed') {
        announce(workshopMessage(job.error),null,true); retry.hidden = false;
        retry.onclick = () => query(true,job.id);
      } else if (job.status === 'unavailable') {
        if (tracking) announce(workshopMessage(job.error),null,true);
      } else {
        const phase = {starting:workshopText('startFile'),rendering:workshopText('render'),validating:workshopText('validating'),publishing:workshopText('publishing')};
        if (!retry.hidden) retry.hidden = true;
        if (!read.hidden) read.hidden = true;
        if (!download.hidden) download.hidden = true;
        tracking = true;
        announce(phase[job.status] || workshopText('processing'),job.status === 'rendering' ? job.progress : null);
        timer = setTimeout(()=>query(false),650);
      }
    } catch (error) {
      if (token !== generation) return;
      announce(workshopMessage(error.message) || workshopText('disconnected'),null,true); retry.hidden = false;
      retry.onclick = () => query(start,retryOf,requestId);
    } finally {
      if (token === generation) {
        busy = false;
        if (queuedStart) { queuedStart = false; void query(true); }
      }
    }
  }
  function opened(version, project, start = false) {
    select(version, project);
    void query(start);
  }
  async function findPreviousVersion(token) {
    // En 0.1.7, seul le contenu du brouillon survivait à une nouvelle session.
    // Deux copies identiques ne permettent pas de retrouver le nom choisi.
    const signature = p => JSON.stringify([workshopRenderKey(p), p.serial, p.undo, p.redo]);
    const initial = signature(snapshot());
    const {versions} = await firstList;
    let match = null;
    for (const item of versions) {
      if (generation !== token) return null;
      const {version} = await request('/' + item.id);
      if (signature(version.project) === initial) {
        if (match) { match = null; break; }
        match = version;
      }
    }
    if (generation !== token || signature(snapshot()) !== initial) return null;
    if (!match) rememberVersion(null);
    return match;
  }
  async function restoreSelection() {
    const token = generation;
    let id = null;
    try {
      id = sessionStorage.getItem(key);
      if (!id && recoveredDraft && window.fuoricampoDesktop) id = localStorage.getItem(key);
    } catch {}
    let version;
    if (id) {
      ({version} = await request('/' + id));
    } else if (id === null && recoveredDraft && window.fuoricampoDesktop) {
      version = await findPreviousVersion(token);
    }
    if (!version || generation !== token) return;
    select(version,version.project);
    let pending;
    try { pending = JSON.parse(sessionStorage.getItem(key + '.export')); } catch {}
    await query(pending?.id === version.id, pending?.retryOf || null, pending?.requestId || null);
  }
  restoring = restoreSelection().catch(()=>{});
  $('exportMp4').onclick = async () => {
    pause(); await restoring;
    if (!selected || parts !== workshopRenderKey(snapshot())) askSave();
    else await query(true);
  };
  function imported() {
    clear(); generation++; busy = queuedStart = false;
    selected = parts = null;
    rememberVersion(null);
    syncProject();
  }
  return {opened, imported, syncProject, refreshFor(id) { if (selected?.id === id) void query(false); }};
}
