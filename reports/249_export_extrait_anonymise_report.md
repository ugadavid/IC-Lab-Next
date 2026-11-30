# Mission 249 — Garder et anonymiser un extrait

## Essai sur Zenith Ice

1. Fermer l’atelier et lancer `Anonymiseur-0.1.4-Setup-x64.exe` sur le même compte Windows. Ouvrir **Atelier d’anonymisation** depuis le raccourci et choisir une vidéo.
2. Poser un flou sur un visage, puis une coupure sonore qui commence plus tard. Placer le curseur pendant le flou et choisir **Début au curseur**. Le placer pendant la coupure et choisir **Fin au curseur**.
3. Ajuster les deux crochets de la piste **Extrait**. Le zoom aide à viser. Un crochet sélectionné au clavier se déplace avec **←** ou **→**, selon le pas choisi avec **P**. **Lire l’extrait** joue le résultat et s’arrête à la fin marquée.
4. Cliquer sur **Exporter en MP4**. Si la plage ou les effets ont changé, nommer la variante et choisir **Enregistrer et exporter**. Choisir un nouveau fichier. L’ouvrir dans un lecteur indépendant, le mettre en pause au début, puis vérifier le dernier instant sonore.
5. Rouvrir la variante depuis **Versions**. Essayer **Vidéo entière** ou élargir les crochets. Les effets retrouvent leur place sur la source. Une ancienne variante ouvre directement toute la vidéo.

![Atelier Windows, extrait de 1,37 à 3,82 s, avec le flou et la coupure sur les pistes source](assets/249_extrait_atelier.png)

## Livraison

| Élément | Valeur |
| --- | --- |
| Version Windows | **0.1.4**, après la 0.1.3 validée par David sur ZI |
| Setup sur CODEX_VM | `C:\Users\codex\Documents\Projets\IC-Lab-Next\dist\Anonymiseur-0.1.4-ZI\Anonymiseur-0.1.4-Setup-x64.exe` |
| Taille | 283 725 692 octets |
| SHA-256 du setup | `d34ca6f086f1467ec6844ba48872b5747ad53731755c24d0613ba8300a029e57` |
| Fichiers voisins | `SHA256.txt` et `MEMO-ZI.md` |
| Branche | `atelier-anonymisation` |

L’ajout d’une commande de montage justifie le passage de 0.1.3 à 0.1.4 dans `windows/package.json`. Le format projet garde le numéro 2. Le site, Proto05 et le lanceur navigateur sont hors périmètre. La livraison binaire est dans le dossier de remise local du projet.

## Montage et rendu

La plage appartient à la variante. Le brouillon, l’historique d’annulation et le fichier JSON conservent ses bornes. Un projet antérieur sans champ `clip` couvre la source entière. Déplacer une borne change uniquement la plage. Les passages hors extrait sont toujours présents dans le projet. L’export détecte aussi une modification des seules bornes. Le lecteur et le moteur utilisent des temps source pour tous les effets.

Pour un extrait, FFprobe identifie les images affichées dans l’ordre de présentation. Le moteur associe les pixels de la première image au temps exact du début choisi. Si une image reste affichée pendant un changement de masque, il présente à nouveau les mêmes pixels à cet instant. FFmpeg applique les masques sur cette horloge, puis ramène la vidéo à zéro. L’audio est traité sur l’horloge source, coupé aux bornes et ramené à zéro. Le contrôle final vérifie les pistes, le nombre d’images attendu dans l’extrait, les durées et le décodage complet. Le pourcentage de rendu utilise la durée de la variante.

## Mesures sur les MP4

| Contrôle | Résultat observé |
| --- | --- |
| Bornes hors image clé | Source à 20 images/s, seule image clé à 0. Extrait de 0,777 à 2,227 s. Les deux pistes du MP4 commencent à 0 et durent **1,450 s**. |
| Première et dernière images | Les repères sur les 30 images décodées correspondent aux images source 15 à 44. Le flou commence à 0,770 s, pendant l’affichage de l’image 15. Dans la zone du visage, le contraste de la première image vaut **0** avec le masque et **224** sans effet. Sur la dernière image, il vaut respectivement **225** et **224**. |
| Bornes sonores | Le témoin porte un signal de 1 800 Hz hors plage et de 440 Hz dans la plage. Le signal extérieur reste sous le seuil du test aux deux extrémités. Avec la coupure finale, le pic des 100 dernières ms et du bourrage AAC décodé vaut **0**. La piste présente 69 600 échantillons à 48 kHz pour la durée utile. Le décodage brut en livre 69 632. |
| Image tenue à cadence variable | Extrait de 1,020 à 1,780 s pris dans une seule image source. La sortie présente cette image nette, floutée, puis nette à **0,000**, **0,210** et **0,640 s**. Sa durée est **0,760 s**. Un autre essai de **2 ms** exporte une image déjà floutée. |
| Export depuis l’atelier installé | Source de 6 s, variante de **1,37 à 3,82 s**. Le fichier contient 50 images et dure **2,450 s** sur les deux pistes. Contrastes première/dernière image **0/223**. Le son est présent à 0,2 s, silencieux à 1,2 s et jusqu’au dernier échantillon. |
| Ancienne variante | La recette a repris le `montage.json` de *Visages seuls* enregistré en 0.1.3. L’atelier rouvre le masque, affiche toute la source et exporte **6,000 s** et **120 images**. |

Un lecteur HTML vidéo indépendant, dans un profil Edge distinct, a lu les deux fichiers de la recette installée jusqu’à l’événement `ended` à **2,45 s** et **6 s**. La source témoin conserve son empreinte SHA-256. Chaque reçu retrouvé sur disque référence l’identifiant de sa variante et le bon fichier de destination.

## Vérifications et limites

- **Tests automatisés.** `node --test extractions/anonymiseur/test/*.test.js` passe les **8 tests**. Ils couvrent notamment les bornes invalides, les anciens historiques, le montage sans effet, les marqueurs vidéo, l’audio, la cadence variable, les variantes et les contrôles d’accès existants.
- **Recette Chromium.** Le banc charge l’interface installée dans Edge, utilise une vidéo locale et relie les commandes au processus principal installé. Les fenêtres natives et les réponses des dialogues sont simulées dans ce banc. Les essais couvrent les deux marques, le zoom, un glissement par événements de pointeur synthétiques, les flèches, l’annulation et le rétablissement, la lecture bornée, **Vidéo entière**, le JSON, le rechargement du brouillon et la réouverture des variantes après relance. La capture à **1280 × 1000** montre le masque, les deux crochets, les pistes et les trois temps lisibles.
- **Installation.** Inno Setup a installé le lot final dans un profil de recette isolé. Les fichiers de l’interface et du moteur installés ont été comparés aux sources locales. Les exports ont utilisé `resources\outils\ffmpeg.exe` et `ffprobe.exe`, avec un PATH limité à Windows. La recette a mis en évidence une limite de longueur de chemin pour le reçu d’export. L’utilisation de chemins Windows étendus dans le stockage des variantes a permis d’enregistrer et de relire les trois reçus dans ce même type de profil long.
- **Validation humaine à faire sur ZI.** Le raccourci du setup final lance le bon `Atelier.exe`. Dans la session isolée de Codex, le processus quitte avec `0x80000003` avant la création d’une fenêtre. Le double-clic, la manipulation physique des crochets et les dialogues de cette version restent à confirmer sur le bureau de David. Sa validation précédente porte sur la 0.1.3.

## Fichiers concernés

| Dans `extractions/anonymiseur/` | Changement |
| --- | --- |
| `ui/index.html`, `ui/workshop-timeline.css`, `ui/workshop-timeline.js` | Commandes, crochets, aperçu, brouillon, JSON, historique et gestes de précision. |
| `ui/workshop-project.js`, `ui/workshop-versions.js`, `ui/workshop-export.js` | Validation de la plage, lecture des anciens montages et choix de la variante à exporter. |
| `moteur/workshop-mp4.js`, `atelier-local.js`, `stockage.js` | Images et son de l’extrait, contrôles de sortie, progression et reçus sous chemins longs. |
| `test/moteur.test.js`, `test/atelier-local.test.js` | Régressions sur les limites décodées, la persistance et le stockage. |
| `README.md`, `windows/package.json`, `windows/README.md`, `windows/DEPENDANCES.md`, `windows/MEMO-ZI.md` | Version du setup, construction et mémo de recette. |

Rapport et capture dans `reports/249_export_extrait_anonymise_report.md` et `reports/assets/249_extrait_atelier.png`. Message de commit retenu : `Anonymiseur 0.1.4 — garder et anonymiser un extrait`.
