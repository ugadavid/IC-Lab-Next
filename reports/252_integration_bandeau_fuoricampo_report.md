# 252 — Fuoricampo dans l’atelier Windows 0.1.6

## Essai sur Zenith Ice

1. Fermez la 0.1.5 et installez la 0.1.6 dans le même compte Windows. Ouvrez le raccourci habituel **Atelier d’anonymisation**.
2. Choisissez une vidéo au titre long, puis rouvrez votre montage dans **Versions**. Réduisez la fenêtre. Le nom de la vidéo et la variante ouverte se lisent côte à côte. Le survol ou la touche Tab donne accès au titre entier.
3. Cliquez sur **Exporter en MP4** et choisissez un nom différent de celui de la variante. Après le rendu, fermez le panneau de progression. Survolez **▶ Lire l’export**, vérifiez le nom, puis cliquez pour ouvrir le fichier dans votre lecteur Windows.
4. Choisissez une autre vidéo sans export. Vous devez retrouver **Brouillon** et le bouton de lecture inactif.

## Livraison sur CODEX_VM

Le setup se trouve dans le dossier de repli du projet autorisé pour les livraisons. `SHA256.txt` et `MEMO-ZI.md` l’accompagnent.

```text
C:\Users\codex\Documents\Projets\IC-Lab-Next\dist\Anonymiseur-0.1.6-ZI\Anonymiseur-0.1.6-Setup-x64.exe
```

| Artefact | Valeur vérifiée |
| --- | --- |
| Version Windows | **0.1.6**, issue de `windows/package.json` |
| Taille du setup | 285 608 333 octets |
| SHA-256 du setup | `0454fb9a9fdc9e2c8966c190f90d0661d72e05aba1f8248e94e318c140372e31` |

## Le bandeau en situation

L’atelier affiche les quatre dessins de la maquette validée sur ZI. Les deux PNG Fuoricampo et Parlavia, le WebP UGA et le SVG LIDILEM sont embarqués et servis localement. Le lecteur conserve son réglage manuel. En taille automatique, il garde au moins 403 px de large si sa colonne le permet.

Les captures ci-dessous montrent **le rendu de l’interface du setup sous Edge**, avec la vidéo et les réponses de lecture fournies par le gestionnaire installé. Le montage témoin **Mise en commun** est ouvert à 0,60 s. Sur les deux images, le lecteur mesure **403 × 227 px**, le titre long est abrégé et le nom de la variante reste entier.

![Atelier installé rendu dans Edge à 1 280 × 900 avec la variante et son export](assets/252_atelier_fuoricampo_1280.png)

![Même montage en fenêtre réduite à 900 × 760](assets/252_atelier_fuoricampo_900.png)

## Contrôles réalisés

| Contrôle | Résultat sur CODEX_VM |
| --- | --- |
| Mise à jour réelle | Installations successives des setups 0.1.5 et 0.1.6 dans le même dossier isolé. La 0.1.5 a enregistré la variante. Après mise à jour, son `montage.json` conservait le SHA-256 `6ca77bb426eff7c3642bdec946eceb0e8af6b2215108522c42f319b18670781b`. Le package installé indique 0.1.6. |
| Ouverture et reprise | La fenêtre sans vidéo affiche les logos et le choix de source. La source longue s’ouvre sur son brouillon. **Versions** retrouve la variante antérieure. Le titre complet s’affiche au focus clavier. |
| Association au MP4 | Avant le premier export, le bouton de lecture est inactif. Le rendu individuel a produit **Sortie choisie pour ZI.mp4**. L’infobulle porte ce nom. Le gestionnaire Windows installé a résolu le lien vers le fichier exact du reçu. Un lecteur Edge indépendant a lu ce fichier de 320 × 180 jusqu’à **5,40 s**. |
| Retouche et changement de vidéo | Élargir l’extrait affiche **Brouillon de Mise en commun** et désactive la lecture de l’ancien rendu. Annuler rétablit la variante et son MP4. L’ouverture de **Court.mp4** affiche son propre brouillon. |
| Dispositions | Outils à droite, à gauche et sous la timeline, largeur compacte et pleine fenêtre. Les commandes d’ouverture, de version, d’export, de projet JSON, de disposition et d’aide restent accessibles. |
| Tests automatisés | **11/11** réussis. Les contrôles couvrent notamment les octets et les types MIME des quatre logos, le reçu de l’export individuel ou groupé et la détection d’un MP4 déplacé pendant la session. |

**Limite de la recette.** Depuis le raccourci installé, Windows a bien lancé `Atelier.exe`. Dans la session isolée de CODEX_VM, Electron a quitté avec `0x80000003` avant de montrer une fenêtre. Le banc a donc exercé le rendu sous Edge avec le code installé du processus principal, le gestionnaire local et les outils FFmpeg du setup. Les réponses des dialogues natifs et l’appel au lecteur associé ont été instrumentés. L’ouverture physique de la fenêtre Electron, le sélecteur Windows et le lancement du lecteur associé par un clic restent à valider sur ZI. David a validé visuellement la maquette 251 sur ZI.

## Changements livrés

Chemins relatifs à `extractions/anonymiseur/`, sauf les rapports.

| Fichiers | Objet |
| --- | --- |
| `ui/index.html`, `ui/bandeau.css`, `ui/local.js`, `ui/workshop-timeline.js` | Identités visuelles, titre de la source ouverte, commandes existantes, lecteur automatique et réglage manuel. |
| `ui/workshop-versions.js`, `ui/workshop-export.js`, `ui/workshop-batch.js`, `atelier-local.js` | Variante active, état du brouillon, actualisation du dernier export et vérification du fichier sur disque. |
| `assets/logos/uga.webp`, `assets/logos/lidilem.svg`, `http-local.js`, `windows/build.ps1` | Ressources distribuées sous leur format réel, originaux conservés. |
| `test/windows-transport.test.js`, `test/atelier-local.test.js` | Couverture des logos embarqués et du MP4 déplacé. |
| `windows/package.json`, `README.md`, `windows/README.md`, `windows/DEPENDANCES.md`, `windows/MEMO-ZI.md` | Version, construction et recette de la mise à jour. |
| `reports/252_integration_bandeau_fuoricampo_report.md`, `reports/assets/252_atelier_fuoricampo_*.png` | Rapport et deux captures. |

La version passe de **0.1.5 à 0.1.6** pour cette intégration. Le setup réutilise l’AppId, le raccourci, le profil et les répertoires des variantes de la 0.1.5. Le format projet reste en version 2.

**Commit** — `Fuoricampo 0.1.6 — intégrer le bandeau et relier la variante à son MP4`
