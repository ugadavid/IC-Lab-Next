# Fuoricampo 0.1.10 — Sources des outils vidéo

Pour consulter les notices hors ligne, ouvrir **NOTICES.html** après avoir extrait le ZIP. Pour la licence d’Electron et les avis collectifs de Chromium, ouvrir les deux documents sous **lecteur/**. Cette archive accompagne le setup x64 de Fuoricampo 0.1.10. L’installation de l’application ne nécessite pas d’extraire ces sources.

## Ce que contient le lot

| Dossier | Contenu et provenance |
| --- | --- |
| moteur/ | Le cœur FFmpeg à la révision b19b76de5528db185d0887a931957afbb16d3194 et toutes les recettes BtbN à c749f2e6531ef8ff4b83c5babe7af739d5243aa6, y compris les correctifs, le Dockerfile de base Windows, les scripts Bash et les réglages de la variante GPL. |
| moteur/downloads/ | Les **103 archives nommées dans le journal BuildKit de la cible win64 GPL 9.1**. Le montage provient du cache de la même exécution Actions, vérifié par SHA-256 avant sélection. Les archives conservent leurs sous-modules, dépendances préparées par le fournisseur et notices. Le numéro en tête du nom est le numéro d’étape BtbN. Le suffixe du nom identifie la commande de préparation. SHA256SUMS permet de contrôler le contenu réel. |
| moteur/rav1e-crates/ | Les **273 archives Cargo** énumérées avec une somme dans le verrou amont de rav1e. Le verrou couvre également les paquets de test et les cibles autres que Windows. Les sources et l’assembleur propres à rav1e figurent dans moteur/downloads/50-rav1e_*.tar.xz. |
| chaine/ | Sources GCC 16.2.0 (dont libgcc, libstdc++, libatomic et libgomp), Rust std 1.100.0 et son vendor, crosstool-NG fbb637297fef385204304f5ee32a168ea6145280, GNU gettext 1.0, MinGW-w64 v14.0.0 du bootstrap. La recette 10-mingw de BtbN fournit aussi les sources effectives de ses en-têtes, de son CRT et de winpthreads. |
| lecteur/ | Sources Electron 45.4.1 à 8db40e2bb399484c687e580ac155c5243bbf9edc avec ses correctifs, avis Electron/Chromium et archive FFmpeg du lecteur de Chromium 156.0.8078.100 à 9db86ce5b5b454dfc96c435f9f0723012980c37f. Le fichier ffmpeg.dll du lecteur et les programmes ffmpeg.exe/ffprobe.exe du moteur d’export relèvent de deux chaînes distinctes. Le code Chromium complet et ses dépendances sont accessibles par DEPS et les liens amont. |
| preuves/ | Sorties de version, configuration, licence des exécutables, sommes BtbN, extraits des journaux, manifeste d’image, correspondance des entrées du lien final et inventaire des sources Cargo vérifiées. |
| reconstruction/ | Script pour construire les deux exécutables dans l’image de compilation identifiée dans le journal. |

## Ouvrir et vérifier

Extraire le ZIP dans un nouveau dossier. Depuis ce dossier, sous Linux, `sha256sum --check SHA256SUMS`. Sous PowerShell, exécuter les lignes suivantes. Chaque chemin du manifeste appartient au dossier extrait.

```powershell
Get-Content -LiteralPath SHA256SUMS | ForEach-Object {
    $digest, $name = $_ -split '  ', 2
    if ((Get-FileHash -LiteralPath $name -Algorithm SHA256).Hash -ne $digest) {
        throw "Contrôle en échec pour $name"
    }
}
```

## Construire les programmes

Sur une machine Linux x86_64 avec Bash et Docker, placer le terminal à la racine du dossier extrait. Le script utilise la configuration enregistrée du binaire, la date de version du fournisseur et le cœur source inclus. La première commande télécharge l’environnement compilateur correspondant au run. L’étape de compilation suivante fonctionne avec le réseau Docker désactivé et des sources montées en lecture seule.

```sh
image=ghcr.io/ffmpeg-builds/ffmpeg-builds/win64-gpl-9.1@sha256:cd2f7929069f86f09eaba3f7942bb69aa75c82184aa2568ccfed09eff0afec77
docker pull --platform linux/amd64 "$image"
mkdir -p resultat
docker run --rm --platform linux/amd64 --network=none \
  -v "$PWD:/sources:ro" -v "$PWD/resultat:/output" "$image" \
  bash /sources/reconstruction/rebuild-ffmpeg.sh
```

Pour examiner ou modifier une bibliothèque, extraire le paquet de recettes et ses entrées dans un répertoire de travail neuf. Par exemple, `mkdir recettes && tar -xzf moteur/recettes-c749f2e653.tar.gz -C recettes --strip-components=1`, puis `mkdir -p recettes/.cache/downloads && cp moteur/downloads/*.tar.xz recettes/.cache/downloads/`. Chaque script sous scripts.d décrit le dépôt amont, les options et les opérations sur les sources. La commande fournisseur `./makeimage.sh win64 gpl 9.1` reconstruit les couches (Docker Buildx/Bash, accès réseau pour les outils généraux et les entrées d’autres cibles recherchées par son download.sh). L’image de base Windows résolue pour cette compilation est `ghcr.io/ffmpeg-builds/ffmpeg-builds/base-win64@sha256:426c3b4df95e3212815c8d285196e45d3c75931b3f228394b873bbfd62ff6cd5`. Pour compiler contre une image modifiée, remplacer l’image de la commande docker run par cette nouvelle variante locale. Les caches de compilateur et les services Windows ne sont pas requis pour lire ou copier les sources livrées.

Les entrées Cargo prêtes à l’emploi de librsvg sont dans vendor/ de 99-librsvg, avec .cargo/config.toml et les fichiers de contrôle Cargo. Pour rav1e, le Cargo.lock initial et les crates de moteur/rav1e-crates sont fournis, ainsi qu’une version utilisable de l’outil général cc dans le vendor de librsvg (1.10.0). La recette originale exécute cargo update cc avant cargo cinstall. Son numéro final dans le build historique n’est pas connu. La machine de contrôle a vérifié les sources, les notices, les noms et empreintes des programmes et le manifeste OCI public. Le service Docker Linux de cette machine était arrêté. La reconstruction intégrale et l’égalité bit à bit de ses sorties n’ont pas été testées.

## Contrôles de correspondance

- Les deux outils annoncent n9.1-7-gb19b76de55-20261130. La somme du ZIP binaire de BtbN est 9eed0a1d7afe36f2ecb44c03104a545c62ef87cc017f7d862ea18bffe0204a14. L’identifiant d’artefact du cache Actions est 15376442128, somme bd488f433301b1ed53919ac378622b1a93eaa9d95c7dcbb90bffd887f81385a1.
- Les commandes finales des deux outils indiquent chacune 177 noms de bibliothèques. **preuves/liaison.json** associe à chaque nom une source ou un import Windows. La présence d’une archive dans la commande de lien établit son rôle comme entrée, sans prouver que le lieur en a conservé tous les objets. Les fichiers sources englobent les dépendances transitives de l’image, par exemple Highway de JPEG XL, glslang et SPIRV-Tools de shaderc, TF-PSA-Crypto de Mbed TLS et proxy-libintl de GLib. Les DLL de Windows sont fournies par le système.
- Les douze noms/version de crates lisibles dans les chemins de compilation des deux PE coïncident avec les archives fournies. Les 273 sommes Cargo de rav1e ont été contrôlées. Pour le vendor de librsvg, 18 527 sommes de fichiers de 352 paquets concordent. Pour le vendor de Rust std, 1 231 sommes de 31 paquets concordent. Le marqueur rustc des deux PE est 0ef1bc386059596dada8fb65b50425aab2ea637a, révision de Rust 1.100.0. Les sommes GCC, gettext et MinGW correspondent aux tables de crosstool-NG. Les contenus du présent lot sont couverts individuellement par SHA256SUMS.
- Dans rav1e, Cargo.toml classe cc sous build-dependencies. Pour x86_64, build.rs appelle NASM sur les fichiers assembleur du projet, transmet les objets à cc.object et appelle cc.compile("rav1easm") pour créer l’archive. Le code intégré vient des objets assembleur dont les sources sont fournies. Le code de cc s’exécute dans le script de construction hôte. Aucun appel de la bibliothèque cible à cc ni composant d’exécution cc n’a été identifié. La section 1 de la GPLv3 traite les outils généraux disponibles et utilisés sans modification séparément des scripts nécessaires à la génération et à l’installation. Ici les recettes, correctifs, scripts, sources rav1e, entrées assembleur et sources des bibliothèques figurent dans le lot. L’incertitude sur la version précise de cc n’empêche pas à elle seule la remise de ces sources.

[Publication BtbN](https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases/tag/autobuild-2026-11-30-12-45) · [Run 46415929005](https://github.com/FFmpeg-Builds/FFmpeg-Builds/actions/runs/46415929005) · [Recettes](https://github.com/FFmpeg-Builds/FFmpeg-Builds/tree/c749f2e6531ef8ff4b83c5babe7af739d5243aa6) · [Script rav1e](https://github.com/xiph/rav1e/blob/31435de9d76fddd38f6dcc31d4014574cebb2092/build.rs) · [GPLv3 §1](https://www.gnu.org/licenses/gpl-3.0.html#section1) · [Distribution Electron](https://github.com/electron/electron/releases/tag/v45.4.1) · [Sources Chromium](https://chromium.googlesource.com/chromium/src/+/refs/tags/156.0.8078.100) · [Sources FFmpeg du lecteur](https://chromium.googlesource.com/chromium/third_party/ffmpeg/+/9db86ce5b5b454dfc96c435f9f0723012980c37f)
