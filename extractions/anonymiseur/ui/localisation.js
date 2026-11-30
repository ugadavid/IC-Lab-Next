'use strict';

let workshopLanguage = 'fr';
const workshopText = (key, values) => fuoricampoI18n.translate(workshopLanguage, key, values);
const workshopFrenchKeys = new Map(Object.entries(fuoricampoI18n.messages).map(([key, row]) => [row[0], key]));
function workshopMessage(message) {
  if (typeof message !== 'string') return message;
  const linked = /^Le MP4 a été enregistré dans (.+), mais son lien avec la variante n’a pas pu être enregistré\.$/.exec(message);
  if (linked) return workshopText('linkFailed',{path:linked[1]});
  const prefix = 'FFmpeg a interrompu le traitement.';
  if (message.startsWith(prefix)) return workshopText('renderStopped') + message.slice(prefix.length);
  const key = workshopFrenchKeys.get(message);
  return key ? workshopText(key) : message;
}

(() => {
  const bindings = [];
  const originalHelp = {};
  for (const page of ['guide','shortcuts','about']) {
    const section = document.getElementById('help-' + page);
    originalHelp[page] = section.cloneNode(true);
  }
  function bind(node, attr, source) {
    const trimmed = source.trim();
    const key = node.parentElement?.hasAttribute('data-cancel') ? 'cancel' : workshopFrenchKeys.get(trimmed);
    if (!key) return;
    let last = source;
    bindings.push(() => {
      if (!node.isConnected || (attr ? node.getAttribute(attr) : node.data) !== last) return;
      last = source.replace(trimmed, () => workshopText(key));
      if (attr) node.setAttribute(attr, last);
      else node.data = last;
    });
  }
  const walk = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode;
    if (node.nodeType === Node.TEXT_NODE) bind(node, null, node.data);
    else for (const attr of ['title','alt','aria-label','data-tip','placeholder']) {
      if (node.hasAttribute(attr)) bind(node, attr, node.getAttribute(attr));
    }
  }
  function guide() {
    const section = document.getElementById('help-guide');
    const shortcuts = document.getElementById('help-shortcuts');
    const about = document.getElementById('help-about');
    if (workshopLanguage === 'fr') {
      for (const [page, source] of Object.entries(originalHelp)) document.getElementById('help-' + page).replaceChildren(...Array.from(source.childNodes, node => node.cloneNode(true)));
    } else {
      section.replaceChildren(); shortcuts.replaceChildren(); about.replaceChildren();
      function add(parent, tag, content) {
        const node = document.createElement(tag);
        node.textContent = content;
        parent.append(node);
        return node;
      }
      const t = workshopText;
      const path = (...keys) => keys.map(k => t(k).replace('&','')).join(' → ');
      add(section,'h3',path('file','choose'));
      add(section,'p',t('guideIntro'));
      for (const [title, body, image, caption] of [
        [path('markStart','markEnd','playClip'),'guideRange','extrait','captionRange'],
        [path('blur','audio'),'guideMask','masque-son','captionMask'],
        [path('saveVersion','versions','batch') + '…','guideVersions','versions','captionVersions']
      ]) {
        add(section,'h4',title); add(section,'p',t(body));
        const figure = add(section,'figure','');
        const img = add(figure,'img','');
        img.src = './aide/' + workshopLanguage + '/' + image + '.png'; img.alt = t(caption);
        add(figure,'figcaption',t(caption));
      }
      add(section,'p',t('guideExample')); add(section,'p',t('guideExport'));
      add(section,'h4',t('languageHelp')); add(section,'p',path('view','language'));
      add(shortcuts,'h3',t('shortcuts'));
      const dl = add(shortcuts,'dl','');
      const actions = t('keys').split(' · ');
      for (const [key,label] of [['← / →',actions[0]],['P',actions[1]],['M',t('blur')],['S',t('audio')],['D / F / U',actions[2]],['Delete',t('deletePart')],['Ctrl+S',t('save')],['Ctrl+Z / Ctrl+Y',path('undo','redo')],['B',actions[3]],['Alt',actions[4]],['F1 / ?',t('guide')],['Esc',actions[5]]]) {
        add(dl,'dt',key); add(dl,'dd',label);
      }
      add(shortcuts,'p',t('guideKeys'));
      add(about,'h3',t('about')); add(about,'strong','').id = 'aboutVersion';
      add(about,'p',t('privacy')); add(about,'p',path('file','save'));
    }
    const version = window.fuoricampoDesktop?.version;
    document.getElementById('aboutVersion').textContent = version ? 'Fuoricampo ' + version : 'Fuoricampo';
  }
  function apply(code) {
    if (!Object.hasOwn(fuoricampoI18n.names, code)) return;
    // Only application-owned status fields are eligible. A path after the separator stays literal.
    const previous = workshopLanguage;
    const previousCodes = Object.keys(fuoricampoI18n.names);
    const oldKeys = new Map(Object.entries(fuoricampoI18n.messages).map(([key,row]) => [row[previousCodes.indexOf(previous)], key]));
    workshopLanguage = code;
    for (const id of ['message','versionStatus','exportMessage','autos','fileStatus','reviewStatus','confirmVersion','closeVersions','serverVersionsTitle','play','review','toolTip']) {
      const field = document.getElementById(id);
      const text = field.textContent;
      const split = text.indexOf(' · ');
      const prefix = split < 0 ? text : text.slice(0,split);
      const key = oldKeys.get(text) || oldKeys.get(prefix);
      if (key) field.textContent = workshopText(key) + (oldKeys.has(text) ? '' : text.slice(split));
    }
    document.documentElement.lang = code;
    bindings.forEach(render => render());
    guide();
    window.dispatchEvent(new Event('fuoricampo-language'));
  }
  const desktop = window.fuoricampoDesktop;
  apply(desktop?.language || 'fr');
  desktop?.onLanguage?.(apply);
  window.workshopSetLanguage = apply;
})();
