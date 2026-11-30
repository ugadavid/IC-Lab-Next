# 251 — Bandeau Fuoricampo dans la fenêtre de montage

## Ouvrir sur Zenith Ice

1. Dans le clone à jour de `atelier-anonymisation`, double-cliquez sur `extractions/anonymiseur/maquettes/251-bandeau-fuoricampo/index.html`. Edge et Chrome peuvent ouvrir ce fichier hors ligne. Avec l’archive `Fuoricampo-maquette-251-ZI.zip` jointe à la livraison, choisissez **Extraire tout**, puis double-cliquez sur `index.html` à la racine.
2. Repérez **Témoin · damier et voix.mp4** et sa variante **Mise en commun**. Cliquez sur **Choisir une vidéo…**, puis sur **Séance filmée du 12 juin… (titre long)**. Réduisez la fenêtre. Survolez le titre abrégé, ou placez-y le focus avec Tab, pour le lire en entier.
3. Survolez **▶ Lire l’export** pour voir le nom **Mise en commun.mp4**. Cliquez pour ouvrir le MP4 de démonstration dans un nouvel onglet. Revenez à l’atelier pour comparer les deux titres.

![Maquette à 1 280 × 900 pixels, titre long, variante Mise en commun et pistes image et son visibles](assets/251_bandeau_fuoricampo_1280.png)

[Ouvrir le PNG à sa taille d’origine](assets/251_bandeau_fuoricampo_1280.png)

## Composition

Fuoricampo ouvre le bandeau blanc avec son photogramme, son profil et ses traits sonores. Un filet le sépare de la petite signature Parlavia sur son fond crème. L’UGA et le LIDILEM forment un seul groupe à droite. La ligne suivante réunit le nom de la vidéo et celui de la variante. Le bouton de lecture se trouve près d’**Exporter en MP4**. Les deux commandes JSON gardent leurs icônes.

Le montage visible reprend la grille, les commandes, le panneau sonore et les pistes de l’application Windows **0.1.5**. C’est l’état de la variante **Mise en commun** à **0,60 s** sur le damier de recette de la mission 250. Le lecteur montre l’image correspondante du rendu à **0,25 s** dans l’extrait. Le changement de titre et la lecture du MP4 sont actifs. Les outils de montage sont présentés en vue fixe.

## Vérifications sur CODEX_VM

Contrôles dans Microsoft Edge 158 à 100 %. Pour chaque taille, les quatre logos ont chargé, la variante est restée lisible en entier et le passage du titre court au titre long a conservé la position et les dimensions du lecteur. La page tient dans la largeur disponible.

| Fenêtre (px) | Lecteur (px) | Observation |
| --- | --- | --- |
| 1 440 × 960 | 469 × 264 | Le titre court et la variante sont côte à côte. |
| 1 280 × 900 | 403 × 227 | Les deux pistes sont visibles. Le lecteur a les mêmes dimensions que dans la capture de la mission 250. |
| 900 × 740 | 403 × 227 | La colonne des outils reste à droite. Le titre long s’abrège. |
| 640 × 800 | 576 × 324 | Les commandes passent à la ligne et le lecteur prend toute la largeur de sa carte. |
| 360 × 740 | 300 × 169 | La signature passe sous Fuoricampo. Les partenaires restent côte à côte. |

La recette a exercé la sélection des deux titres, le retour au titre court et la fermeture du choix par Échap avec retour du focus. Edge a chargé et décodé le fichier local désigné par le bouton, en **320 × 180**, pour **5,40 s**. FFmpeg a décodé entièrement ses pistes vidéo H.264 et audio AAC. Le PNG publié a été relu visuellement. Après extraction de l’archive de livraison dans un dossier séparé, la capture à 1 280 × 900 est identique pixel par pixel.

## Fichiers et originaux

| Emplacement | Contenu |
| --- | --- |
| `extractions/anonymiseur/maquettes/251-bandeau-fuoricampo/` | `index.html` présente la fenêtre, `bandeau.css` règle le bandeau et `exemples.js` commande le choix des titres. |
| Même dossier | `apercu.png` et `Mise en commun.mp4` proviennent du rendu synthétique de recette. `lidilem.svg` est une copie à l’octet près de l’original fourni. |
| `reports/assets/251_bandeau_fuoricampo_1280.png` | Capture native de l’état « titre long ». |
| `reports/251_maquette_bandeau_fuoricampo_report.md` | Présent rapport. |

Les fichiers d’origine portent tous l’extension `.png`. Fuoricampo et Parlavia sont des PNG, l’UGA est un WebP et le LIDILEM est un SVG. La page utilise directement les trois premiers. La copie locale avec l’extension `.svg` permet au navigateur de choisir le décodeur du LIDILEM à l’ouverture du fichier. Les quatre dessins gardent leurs couleurs et leurs proportions.

La maquette se trouve hors des chemins de lancement et de construction. La version livrée de l’application reste **0.1.5**. L’essai sur Zenith Ice et le choix visuel de David restent à faire avant toute intégration.

**Commit** — `Maquetter le bandeau Fuoricampo dans l’atelier 0.1.5`
