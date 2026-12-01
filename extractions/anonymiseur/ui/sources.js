'use strict';

(() => {
  const desktop = window.fuoricampoDesktop;
  const inventory = desktop?.inventory;
  const tab = document.querySelector('[data-page="sources"]');
  tab.hidden = !inventory;
  if (!inventory) return;

  const section = document.getElementById('help-sources');
  function add(parent, tag, content) {
    const node = document.createElement(tag);
    node.textContent = content;
    parent.append(node);
    return node;
  }
  // Native labels and source notices retain the names used by their authors.
  function localized(value) {
    return typeof value === 'string' ? value : value[workshopLanguage];
  }
  function link(parent, text, url) {
    const node = add(parent, 'a', text);
    node.href = url;
    node.target = '_blank';
    node.rel = 'noopener';
  }
  function render() {
    section.replaceChildren();
    add(section, 'h3', workshopText('sources'));
    add(section, 'p', workshopText('sourcesArchive', {archive:inventory.archive}));
    inventory.components.forEach((item, index) => {
      const row = add(section, 'article', '');
      const version = desktop.runtime[item.version] || item.version;
      add(row, 'h4', [item.name, version].filter(Boolean).join(' · '));
      const role = typeof item.role === 'string' ? workshopText('role_' + item.role) : localized(item.role);
      add(row, 'p', role);
      const license = item.license === '@componentNotices' ? workshopText('componentNotices') : localized(item.license);
      add(row, 'p', [localized(item.provider), license].join(' · '));
      const links = add(row, 'div', '');
      if (item.source) link(links, workshopText('upstream'), item.source);
      for (const [notice, filename] of (item.notices || []).entries()) {
        link(links, workshopText('localNotice', {file:filename.split(/[\\/]/).at(-1)}),
          './notices/' + index + '/' + notice + (item.noticeAnchor ? '#' + encodeURIComponent(item.noticeAnchor) : ''));
      }
    });
  }
  render();
  window.addEventListener('fuoricampo-language', render);
})();
