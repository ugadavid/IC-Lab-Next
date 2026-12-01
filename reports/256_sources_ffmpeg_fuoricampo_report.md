# Mission 256 — Sources des outils vidéo de Fuoricampo 0.1.9

**Lot FFmpeg partiel.** Les deux exécutables du setup sont identiques à ceux de la publication Gyan du 4 février 2026. Le cœur FFmpeg et les 33 révisions Git abrégées déclarées pour les dépendances ont été retrouvés. Il manque le jeu de sources effectivement utilisé pour l’ensemble des bibliothèques liées, avec les modifications locales et les scripts de construction. Je recommande à David de demander ce lot à Gyan avant la remise à Christian. [Brouillon de demande](assets/256_ffmpeg/demande-gyan.md)

## Setup et empreintes

Le 1er décembre 2026 sur CODEX_VM, le setup de 286 449 714 octets a été relu dans `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.9-ZI`. Son empreinte concorde avec le rapport 255. Inno a installé ce fichier dans un répertoire temporaire neuf, avec profil séparé et intégration Windows désactivée. Le journal confirme le succès de l’installation et le package installé déclare 0.1.9. [Rapport 255](255_fuoricampo_multilingue_report.md)

| Fichier contrôlé | Octets | SHA-256 |
| --- | ---: | --- |
| `Fuoricampo-0.1.9-Setup-x64.exe` | 286 449 714 | `f4817c57d5880a68dcb0d4026cfdd667f0ab4283457f2e021482e67bb617841b` |
| `resources/outils/ffmpeg.exe` | 221 981 696 | `175798eb093346c635b453e7e8a99d2862d3335f26f3c1c432b446b5d84f77b5` |
| `resources/outils/ffprobe.exe` | 221 776 896 | `1c0d20e59226049212561c65fa222e0f4f70293aa8691181d33e9a5d91e648e3` |

Les deux exécutables installés annoncent `2026-02-04-git-627da1111c-full_build-www.gyan.dev`, GCC 15.2.0 Rev11 de MSYS2 et les mêmes 102 options de configuration, dont `--enable-static`, `--enable-gpl`, `--enable-version3` et `--enable-libx264`. L’option `--enable-nonfree` est absente. La commande `-L` de chacun indique GPL version 3 ou ultérieure. Le README de Gyan résume la licence par « GPL v3 ». Les versions affichées de libavcodec et libavformat sont respectivement 62.23.103 et 62.8.102.

Pour chacun des deux programmes, les sorties actuelles de `-buildconf` et `-L` concordent ligne à ligne, après normalisation des fins de ligne et des blancs extérieurs, avec les fichiers installés. Le répertoire contient aussi `COPYING.txt` et `README-Gyan.txt`. Les empreintes des huit fichiers figurent dans les preuves locales. La notice `DEPENDANCES.md` installée et celle du dépôt ont la même empreinte. Leur titre historique mentionne 0.1.8, tandis que leurs identifiants Gyan et les quatre empreintes verrouillées par le script de construction correspondent bien aux fichiers de la 0.1.9. La DLL FFmpeg d’Electron appartient au lecteur Chromium et reste hors du périmètre des deux outils. [Notice du projet](../extractions/anonymiseur/windows/DEPENDANCES.md) · [Script de construction](../extractions/anonymiseur/windows/build.ps1)

## Ce que fournissent les archives datées

Le site de Gyan renvoie au miroir GitHub pour les anciennes constructions. La publication exacte propose quatre fichiers, les variantes essentials et full dans deux formats chacune. Les deux archives full ont été téléchargées et leurs SHA-256 comparés aux métadonnées de la publication. [Index Gyan](https://www.gyan.dev/ffmpeg/builds/) · [Publication datée](https://github.com/GyanD/codexffmpeg/releases/tag/2026-02-04-git-627da1111c) · [Métadonnées des fichiers](https://api.github.com/repos/GyanD/codexffmpeg/releases/tags/2026-02-04-git-627da1111c)

| Archive full_build | SHA-256 vérifié |
| --- | --- |
| ZIP | `1f44105e45020b79cff68d42981d62c4398ab8966e87869c85db1f88ff17fcd6` |
| 7z | `cf336047b47ee092a3e1103adfc1a751025ba3fd405118b9bf431ea205148e01` |

Les deux index contiennent les mêmes 49 entrées, répertoires compris. Ils couvrent les exécutables, la documentation, les préréglages, le README et la licence. Le contrôle CRC du ZIP est réussi. Les SHA des deux exécutables, du README et de la licence du ZIP sont identiques à ceux des fichiers installés. Le miroir contient aussi ffplay, absent de `resources/outils`. Les archives automatiques « Source code » du tag correspondent à l’arbre du dépôt de support, qui contient `README.md` et `.github/FUNDING.yml`. [Arbre du tag Gyan](https://github.com/GyanD/codexffmpeg/tree/d52813a57578e84b89b9a74926dbd8187b2c97c7)

## Jusqu’où remontent les preuves

- **FFmpeg.** Le lien source publié résout le commit `627da1111c9d8ebf8a3a190a164cd502b99a09cb`. Le tar.gz amont obtenu a pour SHA-256 `bb92fc9056568508605aff45ea37480fcd99e03936c2601176b84b0222046e84`. L’archive ouverte contient entre autres `fftools/ffmpeg.c`, `fftools/ffprobe.c`, `configure`, `LICENSE.md` et `COPYING.GPLv3`. L’amont explique l’effet des options de licence sur le résultat compilé. [Commit](https://github.com/FFmpeg/FFmpeg/commit/627da1111c9d8ebf8a3a190a164cd502b99a09cb) · [Licence à cette révision](https://github.com/FFmpeg/FFmpeg/blob/627da1111c9d8ebf8a3a190a164cd502b99a09cb/LICENSE.md)
- **Dépendances.** Le README donne 70 entrées de version. Les 33 références au format Git abrégé ont été résolues vers des commits complets des dépôts ou miroirs. Les autres entrées comportent 36 libellés de version et une référence flottante. Le même README déclare 84 bibliothèques ou interfaces externes et 15 entrées d’accélération. Certaines options désignent une API Windows ou des en-têtes. Des dépendances activées comme GnuTLS, GMP, FreeType, HarfBuzz, libxml2 et zlib n’ont pas de révision dans la table des 70. L’inventaire donne les sources et licences repérées, avec une distinction entre texte amont et métadonnées indicatives de MSYS2. [Inventaire détaillé](assets/256_ffmpeg/inventaire.md)
- **x264.** L’encodage d’une seule image synthétique 32 × 32 par le ffmpeg installé inscrit `core 165 r3223 0480cb0` dans le flux H.264. Cette mesure précise le libellé `v0.165.3223` de Gyan. La révision complète est `0480cb05fa188d37ae87e8f4fd8f1aea3711f7ee`. L’en-tête du code de l’encodeur indique GPL v2 ou ultérieure. [Source x264](https://github.com/mirror/x264/blob/0480cb05fa188d37ae87e8f4fd8f1aea3711f7ee/encoder/encoder.c)
- **OpenAL Soft.** Gyan écrit `latest`. En mode liste de périphériques, avec la journalisation OpenAL activée, le ffmpeg installé annonce `v1.25.1-6cacd24 ab-suite`. La chaîne `6cacd24` apparaît également dans ffprobe. Le tag public `1.25.1` et sa notice sont accessibles. La requête du commit abrégé dans le dépôt de kcat a renvoyé HTTP 404. Il reste à obtenir l’arbre désigné par cette signature ou la base exacte et le jeu de modifications appliquées. Ce résultat porte uniquement sur la référence interrogée. [Tag amont](https://github.com/kcat/openal-soft/tree/1.25.1) · [Texte de licence](https://github.com/kcat/openal-soft/blob/1.25.1/COPYING)
- **Recette.** Gyan décrit son environnement comme local et oriente vers media-autobuild_suite pour construire sa propre variante. La révision publique de son fork repérée avant le build, `05070f3f3151140a5c644ccd175c824cbf3513c9`, date de décembre 2020. Son script récupère OpenAL Soft et vise un correctif MinGW via une URL sur `master`. Cette piste ne fixe ni le contenu récupéré le 4 février 2026, ni les options et modifications effectives de Gyan. Il manque aussi les versions des dépendances transitives et les scripts ayant piloté construction, liaison et installation. [Réponse de Gyan](https://github.com/GyanD/codexffmpeg/issues/211#issuecomment-3965744286) · [Recette publique inspectée](https://github.com/GyanD/media-autobuild_suite/blob/05070f3f3151140a5c644ccd175c824cbf3513c9/build/media-suite_compile.sh)

Une interrogation de l’API de recherche GitHub a rencontré une limite de débit. La publication, son arbre, les fichiers binaires et les références citées ci-dessus ont pu être vérifiés indépendamment. Les recherches établissent le contenu des archives consultées. Seul le constructeur peut confirmer ici l’existence d’un lot complémentaire conservé chez lui.

## Décision proposée

Demander à Gyan, depuis l’adresse institutionnelle de David, le lot correspondant à ces deux empreintes ou les sources épinglées, correctifs, recettes et notices permettant de le constituer. À réception, vérifier la couverture des composants, ouvrir l’archive depuis un autre dossier, contrôler chaque empreinte et documenter la reconstruction. Pour une remise par téléchargement, organiser un accès équivalent aux sources correspondantes, sans coût supplémentaire, avec des indications claires à côté du setup. Un lien vers le seul cœur FFmpeg laisse les autres pièces à fournir. [Brouillon en anglais](assets/256_ffmpeg/demande-gyan.md) · [Demande analogue et réponse de Gyan](https://github.com/GyanD/codexffmpeg/issues/254#issuecomment-6560508285) · [GPLv3, articles 1 et 6](https://www.gnu.org/licenses/gpl-3.0.html#section6)

Si le lot historique ne peut être récupéré, soumettre à David une nouvelle construction Windows avec sources et outils épinglés, scripts versionnés et archive de sources vérifiée avant diffusion. Cette décision demanderait une nouvelle recette des bornes d’extrait, du flou, du silence et du bip, des pistes H.264/AAC et des exports individuels et groupés. La validation ZI annoncée par David concerne la 0.1.9 existante.

## Livrables et limites

Sur CODEX_VM, le dossier `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.9-ZI\Dossier-FFmpeg-partiel-256\` contient le mémo, l’inventaire, le brouillon, les preuves et `SHA256-preuves.txt`. Les 14 entrées du manifeste local ont été relues et vérifiées. SHA-256 du manifeste : `c240b6012692ea896b9eba320625adeae2cfb2d1b3b2a189b1418e6eb2bacffc`. [Mémo pour David](assets/256_ffmpeg/MEMO-DAVID.md)

Dans Git, les fichiers créés sont le présent rapport et les trois documents sous `reports/assets/256_ffmpeg/`. Les archives de recherche et les exécutables restent sur la VM. L’installation isolée a servi aux mesures de version, configuration, licence et identification de dépendances. La reconstruction complète et la validation humaine de la future remise restent en attente. Aucun contact externe, hébergement ou envoi à Christian. Version applicative inchangée, **0.1.9**.

Message de commit proposé — `Documenter les sources FFmpeg de Fuoricampo 0.1.9 et les pièces manquantes`.
