# Mission 255 — Fuoricampo 0.1.9 en cinq langues

David a validé la 0.1.8 sur Zenith Ice. La 0.1.9 porte sur l’application Windows autonome de l’extraction anonymiseur. Sa source de version est `extractions/anonymiseur/windows/package.json`. L’édition navigateur conserve son numéro 0.1.1 et les projets leur format JSON v2.

## Remise pour Zenith Ice

- Setup x64 de 286 449 714 octets dans `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.9-ZI\Fuoricampo-0.1.9-Setup-x64.exe`.
- SHA-256 recalculé à destination et comparé à `SHA256.txt` — `f4817c57d5880a68dcb0d4026cfdd667f0ab4283457f2e021482e67bb617841b`.
- Le même dossier contient le [mémo de recette](../extractions/anonymiseur/windows/MEMO-ZI.md). Le dépôt contient les sources de construction, le mémo, le rapport et les captures. Le setup est remis sur CODEX_VM.

## Du setup à la reprise du montage

Le sélecteur précède les pages de bienvenue. Il propose Français, Español, Italiano, Português et Română. Le portugais suit l’usage européen. Inno écrit la préférence dans le profil Windows de l’utilisateur. Le menu natif **Affichage → Langue** la met à jour, indique le choix actif et change la langue de la fenêtre ouverte. L’atelier conserve ses objets de montage, sa vidéo et son historique. Les noms de variantes et les chemins sont transmis comme données littérales.

Le catalogue embarqué compte 285 clés. Il couvre les commandes, les aides au survol, les textes accessibles, les dialogues, les étapes de l’export individuel ou groupé et les messages applicatifs. Le guide F1, ses illustrations et légendes, les raccourcis et À propos sont disponibles hors ligne. Les boutons fournis par les sélecteurs de fichiers Windows suivent la langue du système. La préférence utilisateur et les valeurs des effets enregistrés dans le JSON ont des stockages distincts.

## Contrôles sur CODEX_VM

| Environnement | Contrôle | Résultat observé |
| --- | --- | --- |
| Setup installé | Installation de la 0.1.8 puis mise à jour dans le même dossier avec le setup livré, sur une copie de la variante « Mise en commun ». Ouverture du vrai sélecteur avant toute page de l’assistant. | Cinq noms visibles, français présélectionné sur le profil sans préférence. Installation espagnole réussie. SHA-256 de la variante d’origine avant et après l’essai — `f82b3d673ef3b7bce7a0731dca34e070abaa6d4d5ff23289e9798de7426137ab`. |
| Setup → Electron | Installation avec chacun des cinq codes de langue et ouverture de l’exécutable installé sur le profil d’essai. | Chaque installation a renvoyé 0. Les cinq préférences correspondaient aux cinq langues de premier lancement. |
| Electron, menu natif | Choix au clavier dans le menu natif, F1 après changement, fermeture de l’application et relance. | Cycles es → ro, ro → it, it → pt, pt → fr et fr → es. Le guide s’affiche dans chaque langue. Le processus suivant retrouve le choix et la variante d’origine figure toujours dans Versions. |
| Electron, scénario témoin | Réouverture de « Mise en commun », déplacement du masque d’un pixel par la flèche droite, passage à Română, F1 puis Échap, Ctrl+Z et Ctrl+Y. | Position horizontale du masque de 27 % à 27,3125 %. L’annulation redonne 27 %, le rétablissement 27,3125 %. Avant et après le passage au roumain, le curseur reste à 0,60 s. Les bornes, effets, sélection et deux piles d’historique sont identiques. |
| Electron, export | Enregistrement sous un second nom pour garder la variante source. Choix d’un nouveau fichier dans le dialogue de destination Windows ouvert par Fuoricampo. | Message de réussite en roumain. FFprobe mesure **5,400 s de vidéo H.264 et 5,400 s d’audio AAC**, pour l’extrait source de **0,35 à 5,75 s**. La nouvelle variante contient le masque déplacé. |
| Edge Chromium | Même parcours contre le service local et le moteur FFmpeg de l’application installée. Les choix de langue et de destination sont fournis par le banc de recette. | F1 et rechargement dans les cinq langues, mêmes valeurs du masque et du curseur, export de 5,40 s. Fenêtre de 900 × 700 px, largeur de document de 900 px dans chaque langue. Aucun débordement horizontal ni erreur JavaScript relevés. |
| Tests Node | Suite de l’extraction, dont cohérence des clés et variables, pluriels roumains, coche du menu, reprise des variantes, transport local, export groupé et rendu. | **19 tests réussis**. Les tests de rendu vérifient également les images, les limites des extraits et le traitement audio. |

Les profils, projets et fichiers d’export utilisés pour la recette sont des copies temporaires. La copie de travail de livraison part du commit de mission `6485f05d04dc5bf5b63da491651388654a7aa114`. Les changements locaux antérieurs des missions 251 à 254 sont préservés dans le workspace initial.

## Captures

![Sélecteur du setup avant la page de bienvenue](assets/255_selecteur_installation.png)

![Menu Ver, puis Idioma, avec Español sélectionné dans Electron](assets/255_menu_langue.png)

![Guide hors ligne en roumain dans la fenêtre Electron installée](assets/255_guide_roumain.png)

## Fichiers concernés

Dans le dossier `extractions/anonymiseur/`, les changements portent sur les fichiers suivants.

- `windows/package.json`, `windows/atelier.iss`, `windows/Romanian.isl`, `windows/build.ps1` pour la version, les langues de l’installateur et la remise avec vérification d’empreinte.
- `windows/main.cjs`, `windows/menus.cjs`, `windows/preload.cjs` pour le profil, les dialogues et le changement de langue depuis le menu natif.
- `ui/langues.js`, `ui/localisation.js`, `ui/index.html`, `ui/local.js`, `ui/menus.js`, `http-local.js` pour le catalogue, les libellés, le guide et la distribution locale.
- `ui/workshop-timeline.js`, `ui/workshop-versions.js`, `ui/workshop-export.js`, `ui/workshop-batch.js` pour les contrôles de montage, les versions et le rendu.
- `ui/aide/{es,it,pt,ro}/`, trois illustrations par langue, pour les bornes, le masque et les variantes.
- `test/langues.test.js`, `test/menus.test.js`, `test/reprise-variante.test.js`, `README.md`, `windows/README.md` et `windows/MEMO-ZI.md`.

Le présent rapport et les trois captures figurent dans `reports/`.

## Essai de David

Sur ZI, installer en **Español**, rouvrir **Mise en commun**, déplacer un masque, puis choisir **Ver → Idioma → Română**. Ouvrir F1, fermer l’aide, vérifier Ctrl+Z et Ctrl+Y, puis exporter l’extrait. À la réouverture, vérifier **Română** et le nom de la variante.

La recette automatisée a exercé le déplacement au clavier. Le geste à la souris, la lecture humaine du MP4 et la terminologie des traductions restent à apprécier sur ZI. Le mode d’installation de recette isole les projets et désactive l’inscription dans le registre de désinstallation du compte réel. La présélection par l’assistant après un changement de langue dans une installation ordinaire reste à confirmer lors d’une mise à jour sur ce compte.

Message de commit proposé — `Livrer Fuoricampo 0.1.9 en cinq langues`.
