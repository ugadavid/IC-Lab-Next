# Mission 254 — Icône Windows et installateur de Fuoricampo 0.1.8

## Essai sur Zenith Ice

1. Dans la **0.1.7**, ouvrir une variante connue. Noter son nom, ses bornes et le traitement sonore, puis fermer l’atelier.
2. Installer la **0.1.8** par-dessus dans le même compte Windows. À l’accueil, retrouver le logo complet, Parlavia et le groupe UGA/LIDILEM.
3. Rouvrir par le raccourci habituel **Atelier d’anonymisation**. Vérifier le nom de la variante dans le bandeau, le curseur et les réglages. Entre plusieurs fenêtres, repérer le photogramme et les traits ambrés. Cliquer sur l’ancienne épingle, si elle existe, puis sur le raccourci Démarrer. La même fenêtre doit revenir avec un seul bouton groupé.
4. Dans **Paramètres → Applications → Applications installées**, rechercher *Fuoricampo* puis *Atelier d’anonymisation*. Vérifier qu’il n’y a qu’une installation. Si seule une ancienne épingle porte encore l’ancienne image, comparer d’abord avec le raccourci Démarrer et l’icône du fichier `Atelier.exe` installé. Noter les trois résultats avant de modifier l’épingle.

| Remise sur CODEX_VM | Valeur |
| --- | --- |
| Setup Windows x64 | `C:\Users\codex\Documents\Projets\IC-Lab-Next\dist\Fuoricampo-0.1.8-ZI\Fuoricampo-0.1.8-Setup-x64.exe` |
| Taille et SHA-256 | 286 240 736 octets · `f66819283507572bf5026567431fa9c2528afef0f932ea7f13184c3d4f3a2059` |
| À côté du setup | `SHA256.txt` et `MEMO-ZI.md` |

## Icône à taille réelle

![Les sept trames de l’ICO à leur taille native, sur fond clair puis sombre](assets/254_fuoricampo_icones.png)

[Ouvrir la planche seule à 100 %](assets/254_fuoricampo_icones.png)

À **16 et 24 px**, le symbole optique possède trois traits ambrés séparés, un appui pétrole et des perforations claires. À **48 px et au-delà**, l’image reprend le photogramme du PNG approuvé, avec les cinq traits et le profil d’origine. Le liseré menthe permet de suivre la pellicule sur le fond sombre. La planche est composée en relisant les images du fichier ICO livré.

## Le véritable assistant Windows

![Écran d’accueil capturé pendant la mise à jour](assets/254_installateur_accueil.png)

[Progression de l’installation](assets/254_installateur_progression.png) · [Fin de l’installation](assets/254_installateur_fin.png)

Les trois captures proviennent de la fenêtre native du setup livré, sur CODEX_VM à **96 DPI (100 %)**. Le panneau de gauche reprend les logos de l’atelier et agrandit le détail du visage et des traits sonores. Pendant la copie, le petit photogramme identifie la page et la barre native reste lisible. L’accueil et la fin conservent les boutons français de l’assistant.

## Contrôles

| Contrôle | Résultat observé |
| --- | --- |
| Ressources des exécutables | Groupes d’icônes **1** de `Atelier.exe` installé et **MAINICON** du setup. Dimensions et octets des sept images comparés à l’ICO. Le rendu Windows par `PrivateExtractIconsW` et `DrawIconEx` donne les mêmes pixels depuis les trois fichiers, en **16, 24, 32, 48, 64, 128 et 256 px**, sur les deux fonds. Le setup porte le nom produit **Fuoricampo** et la version de fichier **0.1.8.0**. |
| Mise à jour | Vraies installations Inno Setup, **0.1.7 puis 0.1.8**, dans le même dossier de recette. Sortie **0**. Le journal confirme l’ajout à l’unique journal de désinstallation existant, `unins000.dat`. Le nom de l’exécutable, le raccourci historique, le dossier de données et l’identifiant d’installation ont été conservés. |
| Raccourci | Le Shell Windows relit la cible `Atelier.exe`, l’icône `Atelier.exe,0` et l’AppUserModelID **ICLab.AtelierAnonymisation** du raccourci posé sur disque. L’application déclare ce même identifiant et fournit l’ICO à sa fenêtre Electron. Les raccourcis d’installation ordinaire et de recette utilisent les mêmes cible, ressource et identifiant. |
| Variante 0.1.7 | Variante **Mise en commun**, fichier de montage de SHA-256 `f82b3d673ef3b7bce7a0731dca34e070abaa6d4d5ff23289e9798de7426137ab` avant et après mise à jour. Une seule variante sur disque. |
| Reprise dans Chromium | Même profil Chromium fermé sous 0.1.7 puis rouvert avec l’interface installée de la 0.1.8. Le démarrage du processus principal installé retrouve la dernière source. Avant tout clic, le bandeau affiche **Mise en commun**, le curseur **0,60 s**, l’extrait **0,35–5,75 s**, un masque et deux passages sonores. Relecture de la variante par **Versions** et contrôle des trois traitements : flou **0,10–0,65 s**, bip **0,45–0,80 s**, silence **5,40–5,90 s**. Le banc utilise le transport et les données de l’application installée et pilote le contenu de la fenêtre dans Edge Chromium. |
| Régressions | **17 tests réussis**, dont quatre pour la reprise de variante, les doublons, l’import de JSON, une ouverture explicite pendant la recherche et le comportement par session de l’édition navigateur. |

**Limite de la recette native.** Le raccourci a lancé le bon exécutable installé. Il s’est arrêté avec `0x80000003` avant d’afficher une fenêtre dans cette session. Le regroupement visible, l’image d’une ancienne épingle et la reprise depuis la fenêtre Electron restent donc à valider sur ZI. L’installation isolée utilise `/IntegrationWindows=non` pour préserver le compte de travail. Elle vérifie la mise à jour et son unique journal, tandis que le nombre d’entrées affichées dans les Paramètres Windows reste à contrôler sur ZI. Aucun effet de cache d’épingle n’a été constaté pendant cet essai.

## Correction rencontrée pendant la recette

La 0.1.7 persistait le montage sur disque et le brouillon dans le profil, mais gardait l’identité de la variante ouverte dans la session. Au premier essai après fermeture, le curseur et tous les traitements étaient exacts et le titre indiquait **Brouillon**. La 0.1.8 mémorise aussi l’identifiant de la variante par source dans le profil Windows. À la reprise d’un ancien brouillon, elle ne lui rattache un nom que si le montage et son historique correspondent à une seule variante. Un doublon ou un montage différent reste un brouillon. Une importation JSON ou une ouverture manuelle a priorité. Aucun fichier de variante existant n’est réécrit par cette recherche.

## Fichiers du lot

Les chemins suivants partent de `extractions/anonymiseur/`.

- **Habillage** · `windows/habillage/accueil.html`, `symbole-optique.png` et `generer.py` dans ce même dossier sont les sources de composition. `accueil.png`, `entete.png` et `fuoricampo.ico` sont les ressources prêtes à compiler. Le PNG du logo approuvé reste la source des grandes tailles.
- **Paquet Windows** · `windows/icone-pe.py`, `build.ps1`, `atelier.iss`, `main.cjs` et `package.json` dans ce dossier. Le passage **0.1.7 → 0.1.8** identifie le nouvel habillage Windows et la correction de reprise.
- **Reprise** · `ui/workshop-timeline.js`, `ui/workshop-versions.js`, `ui/workshop-export.js` et `test/reprise-variante.test.js`.
- **Documentation** · `README.md`, `windows/README.md`, `windows/DEPENDANCES.md`, `windows/MEMO-ZI.md`, le présent rapport et ses quatre PNG sous `reports/assets/`.

**Commit** — Fuoricampo 0.1.8 — icône Windows, installateur et reprise de la variante

David a validé la **0.1.7** sur Zenith Ice. La **0.1.8** attend son essai.
