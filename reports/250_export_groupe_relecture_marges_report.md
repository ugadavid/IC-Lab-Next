# Mission 250 — Export groupé, revue des raccords et marges

## Essai sur Zenith Ice

1. Fermer la 0.1.4 et installer **Atelier d’anonymisation 0.1.5** sur le même compte. Ouvrir le raccourci habituel et choisir la séance filmée.
2. Préparer et enregistrer trois variantes, par exemple *Consigne*, *Échange entre étudiants* et *Mise en commun*. Pour récupérer l’attaque d’un mot, cliquer sur **Début −0,5 s**. **Fin +0,5 s** prolonge l’autre borne. Chaque clic s’annule avec **Ctrl+Z** et se rétablit avec **Ctrl+Y**.
3. Cliquer sur **Revoir les passages modifiés**. Pendant la revue, **←** relit le raccord précédent et **→** passe au suivant. L’atelier lit ensemble le flou et le son, avec une seconde de contexte de chaque côté, dans les limites de l’extrait.
4. Ouvrir **Versions**, cocher les trois variantes et cliquer sur **Exporter ensemble (3)…**. Choisir le dossier une fois. Chaque ligne indique l’avancement puis le fichier produit. Si une ligne échoue, **Réessayer les échecs** reprend dans le même dossier.
5. Ouvrir les trois MP4 dans le lecteur Windows. Comparer la durée, le visage et le son de chacun. Le bouton **Exporter en MP4** reste disponible pour la variante ouverte.

![Trois variantes de la même source cochées dans Versions](assets/250_versions_selection.png)

## Ce que contiennent les trois MP4

La recette utilise une séance témoin de 6 s. Un damier tient lieu de visage et un signal sonore permet de distinguer la voix conservée, le silence et le bip. Le lecteur de contrôle est une page vidéo indépendante dans un profil Edge distinct, sans code de l’atelier. Il a ouvert les octets de chacun des trois fichiers, échantillonné l’image et le son, puis lu le fichier jusqu’à sa fin.

| Fichier du lot | Bornes source | Durée lue | Contrôle dans le lecteur indépendant |
| --- | --- | --- | --- |
| **Consigne (2).mp4** | 0,20 → 2,20 s | **2,00 s** | Visage flouté à 0,25 s et net à 1,40 s. Son conservé à 0,40 s et 1,50 s. |
| **Échange entre étudiants.mp4** | 1,30 → 4,55 s | **3,25 s** | Visage flouté à 0,40 s et net à 1,50 s. Voix à 0,40 s, silence à 1,25 s, retour de la voix à 2,55 s. |
| **Mise en commun.mp4** | 0,35 → 5,75 s | **5,40 s** | Visage flouté à 0,22 s et net à 1,00 s. Bip à 650 Hz à 0,20 s, voix à 0,95 s, silence à 5,20 s. |

Les instants de contrôle de la dernière colonne sont relatifs au début de chaque MP4. Dans la zone échantillonnée, le contraste mesuré passe de **0** sous le flou à **224** sur le damier net. Le niveau efficace de la voix est compris entre 0,087 et 0,089 aux instants contrôlés. Il vaut 0 sur les coupures. L’amplitude à 650 Hz atteint 0,0449 sur le bip.

## Collision, échec partiel et reprise

- Le dossier contenait déjà un témoin nommé `Consigne.mp4`. Son contenu a été relu à l’identique après le lot. Le nouveau fichier porte le suffixe **(2)**. Le test automatisé couvre aussi deux variantes homonymes, un nom réservé Windows et des caractères interdits.
- Le banc a simulé un refus d’écriture au moment de publier *Échange entre étudiants*. L’interface a indiqué **2 sur 3 enregistrés** et identifié la ligne en échec. *Mise en commun* a abouti après cet échec. La reprise a produit le seul fichier manquant. Le compteur du sélecteur de dossier est resté à **1**, et un reçu d’export par variante du lot a été retrouvé sur disque.
- Les rendus se succèdent avec FFmpeg et FFprobe embarqués. Le lot relit chaque variante enregistrée et emprunte le même moteur et les mêmes contrôles que l’export individuel. La copie exclusive empêche l’écrasement même si un autre fichier apparaît pendant le rendu. La reprise d’un lot en échec est disponible pendant la session de l’application.

## Revue et montage actif

Sur *Mise en commun*, le flou de **0,10 à 0,65 s** et le bip de **0,45 à 0,80 s** donnent un seul passage de revue, de **0,35 à 1,80 s**. La coupure de **5,40 à 5,90 s** donne le second, de **4,40 à 5,75 s**. Le banc a vérifié le son traité pendant le premier passage, les deux flèches, le saut du temps intermédiaire et l’arrêt à la dernière borne. Un extrait sans effet affiche un message explicite. Le tableau des effets et l’historique d’édition sont identiques avant et après la revue.

Les clics de demi-seconde sont cumulables. La recette a atteint le début et la fin du média, puis a annulé et rétabli les gestes. Elle a ensuite exporté les trois variantes avec un brouillon modifié, dont la plage commençait à **0,00 s** et le curseur était à **2,75 s**. Le projet du brouillon a été comparé avant et après le lot. Ces valeurs ont été retrouvées après rechargement, puis après fermeture normale et relance du profil de recette. La variante enregistrée *Mise en commun* rouvre, elle, à **0,35 s**. L’export individuel de *Consigne* a également abouti après relance.

![Revue des passages et boutons de demi-seconde dans la timeline](assets/250_marges_et_revue.png)

## Installation, contrôles et validation humaine

| Point | Résultat |
| --- | --- |
| Base humaine | David a installé la **0.1.4** sur Zenith Ice et y a exporté un extrait flouté et bipé. |
| Mise à jour sur CODEX_VM | Les setups 0.1.4 puis 0.1.5 ont été exécutés dans le même dossier isolé. Le `montage.json` témoin de 0.1.4 a conservé son SHA-256. Le package installé annonce **0.1.5**. L’interface, le moteur et les fichiers hôtes installés ont été comparés aux sources. |
| Contrôle FFprobe | La recette avec le runtime installé a reproduit une recherche temporelle qui pouvait terminer avec un code 0 et zéro image. La même sonde sur un seul fil a retrouvé les 120 images du témoin. Ce réglage concerne le repérage des images. La lecture commence directement au début du fichier lorsque le repérage n’a pas besoin d’une recherche. |
| Tests | Les **10 tests** de `node --test extractions/anonymiseur/test/*.test.js` passent, y compris l’export individuel, les bornes décodées d’un extrait, la reprise d’un lot et la fusion des intervalles. |
| Interface et dialogues | Recette sous Edge avec l’interface installée, le processus principal installé et des réponses simulées aux dialogues natifs. Les rendus ont réellement utilisé `resources\outils\ffmpeg.exe` et `ffprobe.exe` avec le PATH limité à Windows. Les deux captures à **1280 × 1000** montrent les commandes, les coches et les bornes lisibles. |
| À confirmer sur ZI | Le raccourci du setup final a lancé le bon `Atelier.exe`. Dans la session isolée de Codex, Electron a quitté avec `0x80000003` avant de créer une fenêtre. L’essai restant porte sur le geste physique dans la fenêtre Electron et son sélecteur de dossier natif. |

## Livraison et fichiers concernés

**Setup sur CODEX_VM**

```text
C:\Users\codex\Documents\Projets\IC-Lab-Next\dist\Anonymiseur-0.1.5-ZI\Anonymiseur-0.1.5-Setup-x64.exe
```

| Artefact | Valeur |
| --- | --- |
| SHA-256 du setup | `677ee42619af9780323359871d4f41e45016a5a4d81c820e4b8bd8f729a2aa57` |
| Taille | 283 729 889 octets |
| À côté du setup | `SHA256.txt` et `MEMO-ZI.md` |
| Version | `windows/package.json` passe de 0.1.4 à **0.1.5** pour ces trois gestes. Le format projet reste en version 2. |

Les changements sont dans `extractions/anonymiseur/`.

| Fichiers | Rôle |
| --- | --- |
| `exports-groupes.js`, `atelier-local.js`, `http-local.js` | File d’exports par vidéo, publication des fichiers, association aux variantes et reprise. |
| `windows/main.cjs`, `atelier.js`, `choisir.ps1` | Choix du dossier par l’hôte Windows. Le lanceur navigateur qui partage cette interface possède aussi le sélecteur de dossier. Son dialogue PowerShell n’a pas été essayé sur un bureau interactif. |
| `ui/workshop-batch.js`, `ui/workshop-versions.js`, `ui/index.html`, `ui/workshop-timeline.css` | Sélection, progression et résultat par variante, commandes de revue et marges. |
| `ui/workshop-timeline.js`, `ui/workshop-project.js` | Lecture des passages fusionnés, navigation temporaire au clavier et demi-secondes dans l’historique. |
| `moteur/workshop-mp4.js`, `test/atelier-local.test.js` | Repérage des trames et tests de régression. |
| `README.md`, `windows/package.json`, `windows/build.ps1`, `windows/README.md`, `windows/DEPENDANCES.md`, `windows/MEMO-ZI.md` | Construction hors ligne, version et mémo d’essai. |

Rapport dans `reports/250_export_groupe_relecture_marges_report.md`. Les deux captures sont sous `reports/assets/250_*.png`. Message de commit retenu : `Anonymiseur 0.1.5 — exporter ensemble et revoir les raccords`.
