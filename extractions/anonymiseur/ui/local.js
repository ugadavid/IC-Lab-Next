'use strict';

const choose = document.getElementById('chooseMedia');
const message = document.getElementById('message');
const panel = document.getElementById('panel');
const video = document.getElementById('player');
let timeline;

function notify(text) {
  panel.hidden = false;
  message.textContent = text;
}

choose.onclick = async () => {
  const hadFocus = document.activeElement === choose;
  choose.disabled = true;
  try {
    timeline?.suspend();
    const response = await fetch('/api/choisir', {method:'POST', headers:{'Content-Type':'application/json'}, body:'{}'});
    const result = await response.json();
    if (!response.ok) throw Error(workshopMessage(result.error));
    if (result.source) location.assign('?video=' + result.source.id);
  } catch (error) {
    notify(error.message || workshopText('cannotPick'));
  } finally {
    choose.disabled = false;
    if (hadFocus && document.activeElement === document.body) choose.focus({preventScroll:true});
  }
};

async function openSource(id) {
  const url = '/api/sources/' + encodeURIComponent(id);
  const response = await fetch(url, {cache:'no-store'});
  if (!response.ok) { notify(workshopText('selectAgain')); return; }
  const {source} = await response.json();
  const heading = document.getElementById('sourceName');
  heading.textContent = heading.title = source.name;
  heading.tabIndex = 0;
  document.getElementById('sourceTooltip').textContent = source.name;
  document.getElementById('sourceLabel').hidden = false;
  video.onloadeddata = () => {
    if (timeline) return;
    if (!(Number.isFinite(video.duration) && video.duration > 0)) { notify(workshopText('mediaDuration')); return; }
    panel.hidden = true;
    for (const key of ['workspace','projectTools','variantField','layoutBtn']) document.getElementById(key).hidden = false;
    timeline = mountWorkshopTimeline({video, assetId:id, playableId:id, name:source.name, size:source.size, media:() => ({})});
  };
  video.onerror = () => notify(workshopText('cannotPlay'));
  video.src = url + '/media';
}
const mediaId = new URL(location.href).searchParams.get('video');
if (mediaId) openSource(mediaId).catch(error => notify(error.message));
window.addEventListener('pagehide', () => timeline?.suspend());
window.addEventListener('pageshow', event => { if (event.persisted) timeline?.resume(); });
