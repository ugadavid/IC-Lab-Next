# 253 — Les menus et l’aide hors ligne de Fuoricampo 0.1.7

## Essai sur Zenith Ice

1. Fermer Fuoricampo, installer la **0.1.7** sur la **0.1.6** dans le même compte Windows et ouvrir le raccourci **Atelier d’anonymisation**. **Aide → À propos de Fuoricampo** doit indiquer **Version Windows 0.1.7**.
2. Reprendre une variante existante par **Fichier → Versions…**. Sur un brouillon d’essai, taper **M**, puis **Ctrl+Z** et **Ctrl+Y**. Un seul masque doit disparaître puis revenir.
3. Dans **Fichier → Enregistrer une version…**, taper « Masquex », placer le curseur devant le x et appuyer sur **Suppr**, puis **Ctrl+Z**. Vérifier que le x disparaît puis revient et que le masque reste en place. Annuler la boîte.
4. Réduire la fenêtre et lancer la lecture. Appuyer sur **F1**, consulter la prise en main puis faire **Échap**. Vérifier la position et le passage sélectionné. Le bouton **?** doit rouvrir le même guide hors ligne. Tester aussi **Alt**, les flèches, **Entrée** et **Échap** dans la barre native.
5. Par **Fichier**, exporter le projet JSON, modifier le brouillon puis réimporter ce fichier. Rouvrir une variante et l’exporter en MP4 sous un nom reconnaissable. **Lire l’export** doit ouvrir ce fichier dans le lecteur associé.

| Remise sur CODEX_VM | Valeur |
| --- | --- |
| Setup x64, 285 675 594 octets | `C:\Users\codex\Documents\Projets\IC-Lab-Next\dist\Anonymiseur-0.1.7-ZI\Anonymiseur-0.1.7-Setup-x64.exe` |
| SHA-256 recalculé après copie | `d7662cc25800a9e3852541ca4e7e9ea4839b7dd82e58f8255593b09df5edd77d` |
| Dans le même dossier | `SHA256.txt` et `MEMO-ZI.md` |

## Ce que Christian trouve dans l’atelier

**Fichier** regroupe le choix de la vidéo, les versions, les deux commandes JSON, l’export MP4, sa lecture et la fermeture. Les raccourcis d’accès à la vidéo, aux versions et au MP4 restent dans le bandeau. Une autre source retrouve son propre état d’export. L’édition navigateur donne accès aux deux commandes JSON dans **Fichier**.

**Édition** reprend Annuler, Rétablir, l’ajout d’un masque ou d’un passage sonore, la scission au curseur et la suppression. Le libellé de suppression indique le type de sélection. Les commandes reprennent les boutons du montage et leur état. Dans un champ de saisie, le texte garde ses raccourcis.

**Aide** ouvre trois rubriques locales. **Prise en main** suit une séance de vingt minutes avec *Consigne*, *Échange entre étudiants* et *Mise en commun*, de la pose des bornes au dossier des trois MP4. Les captures proviennent de l’interface sur un média de démonstration illustré. **Raccourcis clavier** regroupe les gestes disponibles. **À propos** lit la version du paquet installé. La vidéo se met en pause pendant la consultation.

![Prise en main dans une fenêtre Chromium de 900 × 760, avec la capture des bornes de l’extrait](assets/253_aide_fuoricampo.png)

## Contrôles réalisés sur CODEX_VM

| Contrôle | Observation |
| --- | --- |
| Mise à jour réelle dans un profil de test | Installation de la 0.1.6, enregistrement d’une variante *Mise en commun*, puis installation finale de la 0.1.7 au même emplacement. Le fichier de la variante garde le SHA-256 `1a9839221fbae9f55dcb30641ea1645dd0f0a06e931ad1a520ad089f975e92b4`. Réouverture avec le masque, les passages sonores et le curseur à **0,60 s**. Douze fichiers applicatifs installés comparés aux sources, dont les trois PNG. |
| Suite automatisée | **13 tests réussis**. Elle couvre le routage des commandes du menu, les contextes de sélection et de navigation, les ressources hors ligne, la reprise des versions, l’export groupé et le moteur de rendu. |
| Commandes avec et sans vidéo | Les ressources installées ont été exercées dans Edge Chromium avec le transport et le moteur du paquet Windows. Le banc appelle les callbacks du menu et les relie à la page. À vide, le guide et le choix du média sont accessibles. Lors du montage, ajout, déplacement au clavier, Annuler/Rétablir, scission et suppression contextuelle image/son ont donné le résultat attendu. |
| Nom de variante | Dans « Masquex », le gestionnaire de l’atelier laisse passer **Suppr** et **Ctrl+Z**. Après chaque événement, le banc déclenche la commande de texte correspondante dans Chromium. Résultat observé « Masque », puis « Masquex », avec la même sélection et le même masque. |
| Aide locale | **F1**, la touche **?** et le bouton **?** ouvrent la prise en main. Vérifications à l’arrêt et en lecture, avec pause pendant l’aide et retour au même instant et à la même sélection. Les trois PNG sont décodés localement. À **900 × 760**, les onglets, le bouton de retour et la première illustration sont lisibles. Le contenu défile dans la boîte. |
| Aller-retour JSON | Le banc remplace les sélecteurs de fichiers par un fichier de test sur disque. Après modification puis import, un deuxième export rend à l’identique les masques et sons, leurs bornes, la plage conservée, le curseur, la sélection et les piles d’annulation/rétablissement. |
| Lecture du bon MP4 | Rendu réel avec les outils livrés. **Lire l’export** résout le fichier nommé **Sortie choisie pour ZI.mp4**. Un lecteur Chromium indépendant le lit jusqu’à **5,40 s**. FFprobe mesure **5,40 s** sur chaque piste, H.264 en 320 × 180 et audio AAC. Le décodage intégral réussit. En ouvrant une autre vidéo, la commande de lecture de l’export se désactive. |

### Essai Windows restant

Le raccourci de l’installation isolée a bien lancé `Atelier.exe`. Dans cette session de recette, le processus s’est arrêté avec `0x80000003` avant de créer une fenêtre. La recette Chromium a utilisé les vues installées et des dialogues pilotés par le banc. Sur ZI restent à confirmer la barre Electron visible, le parcours souris et **Alt / flèches / Entrée / Échap**, les touches physiques dans le champ de nom et les dialogues Windows jusqu’au lecteur associé. La validation humaine de David concerne la **0.1.6**. La **0.1.7** attend son essai.

## Fichiers du lot

Les chemins suivants partent de `extractions/anonymiseur/`.

- `windows/main.cjs`, `windows/menus.cjs` et `windows/preload.cjs` raccordent les trois menus à la fenêtre de l’atelier. Le processus principal vérifie l’origine et la fenêtre qui transmet l’état du montage.
- `ui/index.html`, `ui/menus.js`, `ui/local.js` et `ui/workshop-timeline.js` raccordent les commandes, la gestion du clavier et la pause de consultation. `ui/aide.css`, `ui/aide/extrait.png`, `ui/aide/masque-son.png` et `ui/aide/versions.png` composent le guide. `http-local.js` sert ces ressources.
- `windows/package.json` porte le passage de **0.1.6 à 0.1.7** pour cette évolution de l’interface. `windows/build.ps1` embarque les modules de menu. `README.md`, `windows/README.md`, `windows/DEPENDANCES.md` et `windows/MEMO-ZI.md` décrivent la livraison.
- `test/menus.test.js` contrôle la liaison au menu et les images servies. Le rapport et la capture se trouvent dans `reports/253_menus_et_aide_fuoricampo_report.md` et `reports/assets/253_aide_fuoricampo.png`.

**Message du commit** — Fuoricampo 0.1.7 — menus Windows et aide illustrée hors ligne
