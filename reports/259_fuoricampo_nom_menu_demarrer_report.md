# Mission 259 — Fuoricampo dans Démarrer

**Fuoricampo 0.1.11** installe Fuoricampo.lnk dans les programmes du compte Windows et dans le dossier de l’application. Sur CODEX_VM, Windows expose une seule entrée applicative Fuoricampo après installation neuve et après mise à jour de la 0.1.10. Le lancement ouvre la fenêtre de l’atelier. L’essai clavier dans l’interface de recherche reste à David sur Zenith Ice.

## Modification

Le libellé du groupe et les deux noms de raccourcis sont harmonisés. La migration repère l’ancien nom à ses deux emplacements exacts et lit la cible du lien. Seul un lien pointant vers Atelier.exe dans le dossier de cette installation peut être renommé. En cas de doublon appartenant à la même installation, l’ancien lien est conservé sous extension .bak. Si le nouveau nom est déjà occupé par une autre cible, le setup signale le conflit. En recette isolée, la migration se limite au dossier de l’application. Les épingles existantes continuent d’utiliser le même AppUserModelID. Leur présentation dans un profil déjà personnalisé dépend de Windows.

L’AppId et l’AppUserModelID gardent la valeur ICLab.AtelierAnonymisation. L’exécutable, son icône d’index zéro, le dossier d’installation et les emplacements du profil et des variantes sont conservés. Le package Windows passe de 0.1.10 à 0.1.11 pour identifier ce correctif. Fichiers modifiés : atelier.iss, package.json, README.md, DEPENDANCES.md et MEMO-ZI.md sous windows/, ainsi que le README de l’extraction et le présent rapport. La recherche dans les scripts et tests actifs du dépôt n’a pas identifié de lanceur à modifier. [Installateur](../extractions/anonymiseur/windows/atelier.iss) · [Mémo ZI](../extractions/anonymiseur/windows/MEMO-ZI.md)

## Contrôles sur CODEX_VM

| Scénario | Observation |
| --- | --- |
| Référence intégrée 0.1.10 | Installation sur le compte de recette libre d’installation Fuoricampo. Les deux anciens liens ont été sauvegardés et leurs cibles vérifiées. Get-StartApps indiquait « Atelier d’anonymisation ». |
| Installation neuve isolée | Fuoricampo.lnk créé dans le dossier choisi. Cible, répertoire de travail, icône et identifiant Windows corrects. Le lien du menu Démarrer de la référence a gardé son SHA-256. Lors d’une réinstallation isolée, un témoin nommé comme l’ancien raccourci et pointant vers Notepad a également gardé son empreinte. |
| Mise à jour intégrée 0.1.10 → 0.1.11 | Les deux Fuoricampo.lnk pointent vers le même Atelier.exe, avec son icône et son AppUserModelID. L’ancien lien Démarrer a disparu. Une seule entrée pour l’identifiant dans Get-StartApps, maintenant « Fuoricampo ». L’activation de cette entrée a ouvert « Fuoricampo — Atelier de anonimizare ». |
| Préférences et variantes | Le setup intégré exécuté sans option de langue a conservé le roumain. La même copie de profil et de média a servi à ouvrir « Mise en commun » dans chacune des versions installées. Média de 4 s et interface roumaine retrouvés. SHA-256 des deux montage.json avant et après : d0ab79562808fa176cece8be2a13863c8a07b9aa29ca7afc68168c35bd3ed839 et 58fd67922714ac10393f3813ff86e1cb846ca8f0f36571f9b88185982bc85845. |
| Installation neuve intégrée | Après désinstallation de l’application de recette, vérification de l’absence de l’exécutable et de la clé de désinstallation, puis installation du setup final. Contrôle des deux nouveaux liens, de l’absence des anciens noms et de l’unicité dans Get-StartApps. Le lancement visible via le .lnk de Démarrer a ouvert l’atelier en roumain. |
| Recherche et épingles | Le volet système « Rechercher » ne figurait pas parmi les fenêtres contrôlables. La saisie de Fuoricampo et la sélection du résultat avec Entrée n’ont pas été validées visuellement. Le catalogue et le lancement ont été testés séparément. Aucun essai d’épingle personnalisée, aucune purge de l’historique ni réindexation. |
| Tests automatisés | 21 tests sur 21 réussis avec les outils de la 0.1.11 installée. |

## Sources et remise

L’archive de la mission 258 contient les sources des outils vidéo, les bibliothèques, les recettes, les correctifs et les sources ciblées du lecteur. La mission 259 modifie l’installation et la documentation de Fuoricampo. Les copies installées des deux exécutables BtbN ont les mêmes SHA-256 que ceux de la mission 258 : ffmpeg.exe 943fb4f3be0e00b59b266dcc29c9936334d8e562215a55019525e5ce42f1ae99 et ffprobe.exe fc3d15f6b984f3e7a1a4bc3cfc32cde6181b11307d4204dc750dba58dcee6463. Le ffmpeg.dll du lecteur a également la même empreinte dans les deux distributions : f77b7b9c729184323cf4b61f60ab71b77f5eb96cb1aa18cc1a583d10d65a8bc3. L’inventaire partagé avec l’aide conserve le nom exact Fuoricampo-0.1.10-Sources.zip. La copie locale livrée à côté du nouveau setup est identique à l’archive vérifiée de la 258. [Rapport 258](258_livraison_fuoricampo_christian_report.md)

Dossier sur CODEX_VM : `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.11-ZI\`.

| Fichier | SHA-256 ou usage |
| --- | --- |
| Fuoricampo-0.1.11-Setup-x64.exe | fd7cf958ca1a1e163c34cc67c5a82a325e44ddbf8034259204edc3c0193fb59d (262 955 487 octets) |
| Fuoricampo-0.1.10-Sources.zip | 9f9a22c66e315959da9934a30792d86d33ad6cbf0bc96e76e0369e42bc06c423 |
| SHA256.txt · MEMO-ZI.md | Empreintes du lot et geste de recette pour David. |

**Geste final sur ZI après la mise à jour** — appuyer sur Windows, taper Fuoricampo, puis appuyer sur Entrée pour retrouver l’atelier. David assure la validation humaine et la remise.

Commit proposé — Retrouver Fuoricampo dans Démarrer après installation ou mise à jour.
