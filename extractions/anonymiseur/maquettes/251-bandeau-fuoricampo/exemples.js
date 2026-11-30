'use strict';

const titre = document.querySelector('#source');
const choisir = document.querySelector('#choisir');
const exemples = document.querySelector('#exemples');

function afficherTitre(nom) {
  titre.textContent = nom;
  titre.title = nom;
  document.querySelector('.aide-titre').textContent = nom;
}

function ouvrirExemples(ouvrir) {
  exemples.hidden = !ouvrir;
  choisir.setAttribute('aria-expanded', String(ouvrir));
  if (ouvrir) exemples.querySelector('button').focus();
}

choisir.addEventListener('click', () => ouvrirExemples(exemples.hidden));
exemples.addEventListener('click', event => {
  const option = event.target.closest('button[data-nom]');
  if (!option) return;
  afficherTitre(option.dataset.nom);
  ouvrirExemples(false);
  choisir.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !exemples.hidden) {
    ouvrirExemples(false);
    choisir.focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('.choix')) ouvrirExemples(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.choix')) ouvrirExemples(false);
});
if (new URLSearchParams(location.search).get('titre') === 'long') {
  afficherTitre(exemples.lastElementChild.dataset.nom);
}
