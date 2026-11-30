'use strict';

function mountWorkshopVersions({assetId, playableId, snapshot, pause, restore, media, recoveredDraft}) {
  const $ = id => document.getElementById(id);
  const api = '/api/sources/' + encodeURIComponent(assetId) + '/versions';
  const dialog = $('serverVersions');
  const date = () => new Intl.DateTimeFormat(workshopLanguage, {dateStyle:'short', timeStyle:'short'});
  const pendingKey = 'iclab.atelier.envoi.' + JSON.stringify([assetId, playableId]);
  let versions = [];
  let pending = null;
  let target = null;
  let busy = false;
  let listGeneration = 0;
  let reference = null;
  const initial = snapshot();
  if (!initial.clip && !initial.parts.length && !initial.undo.length && !initial.redo.length) reference = JSON.stringify(initial);
  try {
    const record = JSON.parse(sessionStorage.getItem(pendingKey));
    if (record && record.project.assetId === assetId && record.project.playableId === playableId) pending = record;
  } catch {}

  function newId() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const hex = Array.from(bytes, n => n.toString(16).padStart(2,'0')).join('');
    return [hex.slice(0,8), hex.slice(8,12), hex.slice(12,16), hex.slice(16,20), hex.slice(20)].join('-');
  }
  function remember(record) {
    pending = record;
    try {
      if (record) sessionStorage.setItem(pendingKey, JSON.stringify(record));
      else sessionStorage.removeItem(pendingKey);
    } catch {}
  }
  async function request(suffix = '', options = {}) {
    const response = await fetch(api + suffix, {cache:'no-store', ...options});
    const body = await response.json();
    if (!response.ok) throw Object.assign(Error(workshopMessage(body.error) || workshopText('unavailable')), {status:response.status});
    return body;
  }
  const batch = mountWorkshopBatch({request,newId,isLocked:() => busy, onPublished:id => exporter.refreshFor(id)});
  function message(text, retry) {
    $('versionStatus').textContent = text;
    $('versionRetry').hidden = !retry;
    $('versionRetry').onclick = retry || null;
  }
  function show(section, title) {
    pause();
    for (const id of ['versionForm','versionList','replaceVersion']) $(id).hidden = section !== id;
    $('batchTools').hidden = section !== 'versionList';
    $('serverVersionsTitle').textContent = title;
    $('closeVersions').textContent = section === 'versionList' ? workshopText('close') : workshopText('cancel');
    message('');
    if (!dialog.open) dialog.showModal();
  }
  function lock(value) {
    busy = value;
    for (const el of dialog.querySelectorAll('button,input')) el.disabled = value;
    batch.controls();
  }
  function render() {
    $('listVersions').textContent = workshopText('versions') + ' (' + versions.length + ')';
    const list = $('versionList');
    list.replaceChildren();
    batch.reset(versions);
    batch.controls();
    if (!versions.length) { list.textContent = workshopText('noVersions'); return; }
    for (const version of versions) {
      const row = document.createElement('div');
      row.className = 'saved-version';
      const name = document.createElement('strong');
      name.textContent = version.name;
      const time = document.createElement('time');
      time.dateTime = version.createdAt;
      time.textContent = date().format(new Date(version.createdAt));
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = workshopText('open');
      button.setAttribute('aria-label',workshopText('open') + ' ' + version.name);
      button.onclick = () => load(version.id);
      batch.add(row,version,name,time,button); list.append(row);
    }
    batch.paint();
  }
  async function refreshList(visible, listing) {
    const generation = ++listGeneration;
    if (visible) {
      show('versionList',workshopText('versionTitle'));
      void batch.sync();
      message(workshopText('loading'));
    }
    try {
      const body = await (listing || request());
      if (generation !== listGeneration) return;
      versions = body.versions; render();
      if (visible && dialog.open && !$('versionList').hidden) message('');
    } catch {
      if (generation !== listGeneration) return;
      if (visible && dialog.open && !$('versionList').hidden) message(workshopText('listProblem'), () => refreshList(true));
    }
  }
  let exportAfterSave = false;
  const firstList = request();
  const exporter = mountWorkshopExport({recoveredDraft, firstList, assetId, playableId, request, snapshot, pause, media,
    askSave:() => openForm(null,true)});
  function openForm(next = null, exporting = false) {
    exportAfterSave = exporting;
    target = next;
    show('versionForm', exporting ? workshopText('saveVariant') : next ? workshopText('keepCurrent') : workshopText('saveVersion'));
    $('versionName').value = pending?.name || (workshopText('stamp') + ' ' + date().format(new Date()));
    $('versionName').readOnly = Boolean(pending);
    $('confirmVersion').textContent = pending ? workshopText('retrySave') : exporting ? workshopText('saveExport') : workshopText('saveButton');
    if (pending) message(workshopText('pending'));
    $('versionName').focus(); $('versionName').select();
  }
  function apply(version) {
    restore(version.project);
    exporter.opened(version,version.project);
    reference = JSON.stringify(snapshot());
    dialog.close();
    $('fileStatus').textContent = '';
  }
  async function load(id) {
    if (busy) return;
    lock(true); message(workshopText('open') + '…');
    try {
      const {version} = await request('/' + id);
      validateWorkshopProject(version.project, assetId, playableId, snapshot().duration);
      if (reference !== JSON.stringify(snapshot())) {
        target = version;
        show('replaceVersion',workshopText('open') + ' « ' + version.name + ' »');
      } else apply(version);
    } catch (e) {
      message(e.message || workshopText('openFailure'), () => load(id));
    } finally { lock(false); }
  }
  $('versionForm').onsubmit = async event => {
    event.preventDefault();
    if (busy) return;
    const name = $('versionName').value.trim();
    if (!name) { message(workshopText('askName')); return; }
    if (!pending) {
      const record = {id:newId(), name, exporting:exportAfterSave, project:JSON.parse(JSON.stringify(snapshot()))};
      remember(record);
    }
    const record = pending;
    lock(true); message(workshopText('savingNow'));
    try {
      const {version} = await request('/' + record.id, {
        method:'PUT', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name:record.name, project:record.project})
      });
      if (version?.id !== record.id) throw Error(workshopText('server'));
      remember(null);
      reference = JSON.stringify(record.project);
      ++listGeneration;
      versions = [version, ...versions.filter(entry => entry.id !== version.id)];
      render();
      const next = target;
      const sameMontage = workshopRenderKey(record.project) === workshopRenderKey(snapshot());
      exporter.opened(version,record.project,exportAfterSave && sameMontage);
      if (exportAfterSave && !sameMontage) {
        openForm(null,true);
        message(workshopText('sent'));
        return;
      }
      if (next && reference === JSON.stringify(snapshot())) apply(next);
      else {
        dialog.close();
        $('fileStatus').textContent = '';
      }
      window.addEventListener('fuoricampo-language', render);
  refreshList(false);
    } catch (e) {
      if ([400, 404, 409, 413].includes(e.status)) remember(null);
      $('versionName').readOnly = Boolean(pending);
      $('confirmVersion').textContent = pending ? workshopText('retrySave') : exportAfterSave ? workshopText('saveExport') : workshopText('saveButton');
      message(e.message || workshopText('confirmFailure'));
    } finally { lock(false); }
  };
  $('saveVersion').onclick = () => openForm();
  $('listVersions').onclick = () => { target = null; refreshList(true); };
  $('openWithoutSaving').onclick = () => { if (target) apply(target); };
  $('keepVersion').onclick = () => openForm(target);
  $('closeVersions').onclick = () => dialog.close();
  dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  dialog.addEventListener('keydown', event => event.stopPropagation());
  window.addEventListener('fuoricampo-language', render);
  refreshList(false);
  if (pending?.exporting) openForm(null,true);
  return exporter;
}
