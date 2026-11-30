'use strict';

window.workshopMenu = (() => {
  const $ = id => document.getElementById(id);
  const desktop = window.fuoricampoDesktop;
  const help = $('helpBox');
  const helpPages = ['guide', 'shortcuts', 'about'];
  const fileActions = ['saveVersion', 'listVersions', 'pickopenProject', 'save', 'exportMp4', 'lastExport'];
  const editActions = ['undo', 'redo', 'newMask', 'newSound', 'split', 'deletePart'];
  let lastState, previousFocus;

  function state() {
    const modal = !!document.querySelector('dialog[open]');
    const working = !$('workspace').hidden && !modal;
    const editing = working && $('popup').hidden && !$('layoutBox').matches(':popover-open');
    const text = document.activeElement?.closest('input:not([type=range]),textarea,select,[contenteditable=true]');
    const result = {chooseMedia: !modal && !$('chooseMedia').disabled, guide: true, shortcuts: true, about: true};
    for (const id of fileActions) {
      result[id] = working && !$(id).disabled && (id !== 'lastExport' || $(id).hasAttribute('href'));
    }
    for (const id of editActions) result[id] = editing && !text && !!$(id) && !$(id).disabled;
    result.selection = $('deletePart')?.dataset.selection || '';
    return result;
  }
  function publish() {
    if (!desktop) return;
    const current = state(), serialized = JSON.stringify(current);
    if (serialized !== lastState) {
      lastState = serialized;
      desktop.updateMenu(current);
    }
  }
  function openHelp(page) {
    if (!help.open) {
      previousFocus = document.activeElement;
      timeline?.suspend();
      help.showModal();
    }
    for (const id of helpPages) {
      $('help-' + id).hidden = page !== id;
      help.querySelector('[data-page="' + id + '"]').setAttribute('aria-pressed', String(page === id));
    }
    $('helpContent').scrollTop = 0;
    help.querySelector('[data-page="' + page + '"]').focus({preventScroll:true});
  }
  function run(id) {
    if (helpPages.includes(id)) { openHelp(id); return; }
    if ((id === 'chooseMedia' || fileActions.includes(id) || editActions.includes(id)) && state()[id]) $(id).click();
  }

  $('help').onclick = () => openHelp('guide');
  $('closeHelp').onclick = () => help.close();
  help.addEventListener('close', () => {
    if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
    previousFocus = null;
  });
  for (const tab of help.querySelectorAll('[data-page]')) tab.onclick = () => openHelp(tab.dataset.page);
  document.addEventListener('keydown', event => {
    const question = event.key === '?' && !event.target.closest('input,textarea,select,[contenteditable=true]');
    if ((!question && event.key !== 'F1') || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) openHelp('guide');
  }, true);

  $('aboutVersion').textContent = desktop ? 'Version Windows ' + desktop.version : 'Édition navigateur';
  $('browserFiles').hidden = !!desktop;
  if (desktop) {
    const observer = new MutationObserver(publish);
    for (const id of ['workspace','chooseMedia','undo','redo','lastExport','saveVersion','listVersions','exportMp4']) {
      observer.observe($(id), {attributes:true, attributeFilter:['hidden','disabled','href']});
    }
    observer.observe($('popup'), {attributes:true, attributeFilter:['hidden']});
    $('layoutBox').addEventListener('toggle', publish);
    observer.observe($('editor'), {subtree:true, childList:true, attributes:true, attributeFilter:['disabled']});
    for (const dialog of document.querySelectorAll('dialog')) observer.observe(dialog,{attributes:true,attributeFilter:['open']});
    document.addEventListener('focusin', publish);
    document.addEventListener('focusout', () => queueMicrotask(publish));
    publish();
  }
  return {run};
})();
