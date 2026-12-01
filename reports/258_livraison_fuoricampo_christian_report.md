# Mission 258 — Fuoricampo 0.1.10 pour Christian

La candidate Windows x64 réutilise le moteur BtbN du 30 novembre 2026. La consultation des dernières publications a confirmé cette date pour le dernier build disponible sur la branche stable 9.1. La version 0.1.9 testée par David est conservée. Son setup a toujours l’empreinte `f4817c57d5880a68dcb0d4026cfdd667f0ab4283457f2e021482e67bb617841b`. [Publication BtbN](https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases/tag/autobuild-2026-11-30-12-45) · [Point de départ](257_fuoricampo_ffmpeg_tracable_et_licences_report.md)

## Sources du moteur et rôle de cc

Les deux programmes du moteur annoncent `n9.1-7-gb19b76de55-20261130`. Le build contrôle leur version et leur SHA-256 avant la création du setup. Il contrôle également l’archive Electron, son fichier version, la GPL de FFmpeg, l’empreinte de la notice collective et la présence de chaque notice référencée dans l’inventaire.

| Entrée de la distribution | SHA-256 |
| --- | --- |
| ZIP Windows x64 BtbN | `9eed0a1d7afe36f2ecb44c03104a545c62ef87cc017f7d862ea18bffe0204a14` |
| ffmpeg.exe | `943fb4f3be0e00b59b266dcc29c9936334d8e562215a55019525e5ce42f1ae99` |
| ffprobe.exe | `fc3d15f6b984f3e7a1a4bc3cfc32cde6181b11307d4204dc750dba58dcee6463` |
| Cache de sources du run 46415929005 | `bd488f433301b1ed53919ac378622b1a93eaa9d95c7dcbb90bffd887f81385a1` |
| NOTICES.html du moteur | `f46904bff24b29211407b3921673941f62a382f6a29780b47e870250a18cbbed` |

Le journal de l’image Windows désigne 103 archives du cache. Les commandes de lien des deux exécutables permettent de rattacher les 177 noms de bibliothèques à leurs sources ou aux imports de Windows. Le lot rassemble les archives de ces étapes, le cœur FFmpeg, les recettes BtbN, les correctifs, les sources des runtimes statiques et les sources Cargo. Les 273 archives du verrou amont de rav1e ont été contrôlées par leurs sommes. Les 12 références Cargo lisibles dans les exécutables concordent. Les contrôles sur les sources déjà intégrées aux archives couvrent 352 paquets de librsvg et 31 de Rust std. [Journal public](https://github.com/FFmpeg-Builds/FFmpeg-Builds/actions/runs/46415929005) · [Correspondance des bibliothèques](assets/258_ffmpeg/liaison.json)

Dans le Cargo.toml de rav1e, `cc` est une dépendance du script de construction hôte. Sur x86-64, build.rs assemble les entrées NASM du projet et demande à cc de créer l’archive des objets. Ces entrées, les scripts, les correctifs et les sources du code lié sont fournis. Le code cible inspecté n’appelle pas cc. Le numéro finalement résolu par `cargo update cc` reste inconnu. La section 1 de la GPLv3 distingue les outils généraux utilisés sans modification, extérieurs à l’œuvre, des sources et scripts nécessaires à sa construction. Pour cet usage constaté, la version précise de cc ne constitue pas un manque matériel pour la remise. [Script rav1e](https://github.com/xiph/rav1e/blob/31435de9d76fddd38f6dcc31d4014574cebb2092/build.rs) · [Recette BtbN](https://github.com/FFmpeg-Builds/FFmpeg-Builds/blob/c749f2e6531ef8ff4b83c5babe7af739d5243aa6/scripts.d/50-rav1e.sh) · [GPLv3 §1](https://www.gnu.org/licenses/gpl-3.0.html#section1)

## Aide et rendu

Les cinq menus ouvrent la même liste de composants, traduite en français, espagnol, italien, portugais et roumain. La page affiche les versions de l’application et de son processus Electron, Chromium et Node. Les notices du lecteur Chromium, du ffmpeg.dll interne, de Node, de DirectX, d’Inno Setup, des bibliothèques du moteur et les attributions des quatre dessins sont consultables hors ligne. Les notices originales restent dans leur langue. L’index collectif FFmpeg couvre également les dépendances préparées par le fournisseur. Les droits de réutilisation des logos ne sont pas précisés dans les documents fournis au projet. [Inventaire commun au build et à la page](../extractions/anonymiseur/windows/inventaire.json) · [Vue roumaine à 1 280 × 840](assets/258_aide_sources_ro.png)

Le test sur un MP4 a révélé que FFmpeg 9.1 a supprimé l’option historique de lecture du graphe de filtres. Le moteur utilise désormais `-/filter_complex`. Les comparaisons des bornes d’un masque vidéo utilisent la même résolution en microsecondes que les repères d’image. Le test ajouté vérifie la dernière image nette avant l’entrée, la première floutée, la dernière floutée et la première nette après la sortie. Les tests Node de l’extraction ont été exécutés avec les deux outils BtbN désignés par leur chemin absolu. Résultat : **21 réussis sur 21**. [Moteur](../extractions/anonymiseur/moteur/workshop-mp4.js) · [Test de rendu](../extractions/anonymiseur/test/moteur.test.js)

## Refaire la livraison

À partir des archives identifiées, préparer le dossier BtbN extrait et le fichier NOTICES.html du lot de sources. Lancer windows/build.ps1 avec -ElectronZip, -FFmpegDir et -LibraryNotices selon le README Windows. Le script s’arrête si une empreinte, une version ou une notice manque. L’archive de sources contient les instructions LIRE-MOI.md, les recettes, les journaux, les notices et SHA256SUMS. Les sources du lecteur Chromium et les correctifs Electron figurent à part dans lecteur/. La reconstruction intégrale depuis les sources et l’identité bit à bit des exécutables reconstruits n’ont pas été testées. [Construction Windows](../extractions/anonymiseur/windows/README.md)

Les modifications portent sur le moteur et ses tests, le routage local, l’aide et ses traductions, le menu et le lecteur de notices Electron, l’inventaire, la version du package, le script de construction et les documents Windows. Les fichiers de contrôle sont sous reports/assets. Les exécutables et les archives de livraison restent hors Git. Aucun média utilisateur ni profil canonique n’a servi de fixture.

## Recette sur installation et décision de remise

**Prêt à remettre après essai ZI.** Le setup définitif a été installé sur la 0.1.9 dans un dossier de recette. La langue initiale de l’ancien setup était l’espagnol. Après passage au roumain dans l’application, le nouveau sélecteur a présélectionné Română sans option /LANG. Les variantes témoins ont survécu à la mise à jour. Depuis la variante « Mise en commun », l’application installée a produit l’export individuel et deux fichiers en lot.

Le lecteur Edge indépendant a lu les trois MP4 de 3,000 s. Le damier à 20 images/s passe d’un contraste de 227 à 0 dès 0,45 s, puis redevient net à 1,05 s. Les mesures audio retrouvent le bip de 650 Hz, le silence puis le son d’origine de 440 Hz à 2,06 s. Les 5 menus traduits ouvrent 117 entrées. Les 121 liens de notices correspondent aux 12 fichiers installés. Les notices Electron, Chromium et x264 ont été ouvertes hors ligne. Les deux exécutables installés correspondent aux SHA du tableau. La validation humaine et le choix de l’envoi à Christian reviennent à David. [Recette installée](assets/258_recette.md)

## Fichiers pour David

| Chemin exact sur CODEX_VM | Usage |
| --- | --- |
| `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.10-ZI\Fuoricampo-0.1.10-Setup-x64.exe` | Installation ou mise à jour. 262 954 328 octets. SHA-256 `2e86080e89b6436cfa35324f272ef45856301c544e99e383ef876251de4e18ee`. |
| `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.10-ZI\Fuoricampo-0.1.10-Sources.zip` | Sources et reconstruction. 2 437 058 672 octets. SHA-256 `9f9a22c66e315959da9934a30792d86d33ad6cbf0bc96e76e0369e42bc06c423`. |
| `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.10-ZI\SHA256.txt` | Empreintes du setup et de l’archive à fournir à côté. |
| `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.10-ZI\MEMO-ZI.md` | Trois gestes sur ZI et texte à copier pour Christian. |

Les CRC du ZIP et chacun des 404 fichiers extraits de la copie de livraison ont été contrôlés dans un dossier distinct. Le manifeste interne a le SHA-256 `e227ef0fb84dcad3aec33c9330610249e03a037d00fd30ad001eb981b13da29d`. [Manifeste](assets/258_ffmpeg/SHA256SUMS-sources.txt) · [Instructions de reconstruction](assets/258_ffmpeg/sources-et-reconstruction.md) · [Mémo](../extractions/anonymiseur/windows/MEMO-ZI.md)

Commit proposé — Livrer Fuoricampo 0.1.10 avec sources vérifiées et notices hors ligne.
