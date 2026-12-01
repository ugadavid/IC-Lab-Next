# Fuoricampo 0.1.10 — recette de l’installation Windows

Le 1er décembre 2026, le setup final d’empreinte `2e86080e89b6436cfa35324f272ef45856301c544e99e383ef876251de4e18ee` a mis à jour la 0.1.9 dans le même dossier temporaire sur CODEX_VM. Les applications installées ont écrit dans un profil de recette. Les boîtes de sélection de la vidéo et des destinations ont reçu des chemins temporaires fournis par Playwright. David effectue l’essai humain sur Zenith Ice.

## De la 0.1.9 à la variante retrouvée

1. Installer le setup 0.1.9 validé avec Español. Ouvrir un vrai MP4 témoin H.264/AAC à 20 images/s. À travers le service de versions de l’application installée, enregistrer deux variantes, « Mise en commun » et « Deuxième extrait », portant le même montage pour comparer les rendus. Rouvrir « Mise en commun » depuis Versions, puis choisir Română dans le menu natif.
2. Présenter le setup candidat sans paramètre de langue. Le sélecteur affiche **Română à l’index 4** avant intervention. La mise à jour silencieuse suivante, également sans paramètre de langue, sort avec le code 0 et inscrit `ro` dans le profil. Pour tester la lecture réelle du registre par Inno, la recette a créé une clé de désinstallation volatile à l’emplacement libre du compte, pointé InstallLocation sur la 0.1.9 isolée et initialisé l’espagnol. Un passage es → ro dans la 0.1.9 a effectivement mis à jour cette clé. Elle a été retirée après l’essai. L’intégration Bureau/Menu démarrer était désactivée.
3. Relancer la candidate. La fenêtre s’ouvre en roumain. Ouvrir « Mise en commun » dans Versions puis lancer l’export individuel. Les deux fichiers montage.json avant et après l’essai ont les mêmes SHA-256 respectifs, `d0ab79562808fa176cece8be2a13863c8a07b9aa29ca7afc68168c35bd3ed839` et `58fd67922714ac10393f3813ff86e1cb846ca8f0f36571f9b88185982bc85845`. L’essai couvre la réouverture depuis la liste.

## Contrôle du MP4 hors de Fuoricampo

Le témoin synthétique de quatre secondes comporte un damier, un repère de luminosité codant le numéro d’image et un son continu de 440 Hz. SHA-256 de la source `2f88f69ace02e6af23cd2945f574410e4251405300a3a5333e10e11c2aa51564`. L’extrait couvre 0,50 à 3,50 s dans la source. Le masque couvre 0,95 à 1,55 s, le bip 1,25 à 1,80 s et la coupure 1,80 à 2,55 s.

Le banc de recette a lancé l’exécutable installé avec un PATH sans répertoire FFmpeg. Après l’export individuel, le dialogue Versions a publié les deux variantes cochées dans un dossier de lot. Les trois MP4 de 86 874 octets ont la même empreinte `b74e9b903b3a00b360e0e16742c261d348660dd4719a8d24eca7bd07c58d8727`. FFprobe relève 60 images H.264 et 3,000 s sur chacune des pistes vidéo et AAC.

Microsoft Edge **158.0.4370.45** a lu et avancé dans chacun des trois fichiers. Les mesures d’image viennent du lecteur HTML vidéo et celles du son du décodeur Web Audio d’Edge. Les instants suivants sont relatifs au début de l’extrait exporté.

| Effet | Mesure |
|---|---|
| Bornes | Durée de 3,000 s. Le repère visuel de la première et de la dernière image correspond aux images source à 0,50 et à 3,45 s. |
| Flou | Contraste du damier sur 16 × 16 pixels de 227 à 0,40 s, de 0 dès la première image concernée à 0,45 s, de 0 à 1,00 s puis de 227 à 1,05 s. |
| Bip | Avant le bip, amplitude du 440 Hz de 0,125 à 0,70 s. À 0,76 et 1,24 s, amplitude du 650 Hz de 0,045 et résidu 440 Hz inférieur à 0,002. |
| Coupure et reprise | Niveau efficace de 0,00001 à 1,31 s et de 0 à 1,99 s. Retour du 440 Hz à une amplitude de 0,124 à 2,06 s, puis 0,124 à 2,80 s. |

La recette préliminaire a révélé que FFmpeg 9.1 a supprimé l’option historique de lecture du graphe. Le raccord utilise désormais `-/filter_complex`. Un second écart concernait l’arrondi de la borne décimale du flou, qui prolongeait le masque d’une image sur la 0.1.9. Le test ajouté encadre ses deux bornes dans l’extrait. La suite Node a réussi ses 21 tests avec les outils BtbN et les deux tests de rendu passent également avec le couple Gyan de référence.

## Ressources installées et accès hors ligne

Les exécutables extraits de l’installation annoncent `n9.1-7-gb19b76de55-20261130`. SHA-256 de ffmpeg.exe `943fb4f3be0e00b59b266dcc29c9936334d8e562215a55019525e5ce42f1ae99` et de ffprobe.exe `fc3d15f6b984f3e7a1a4bc3cfc32cde6181b11307d4204dc750dba58dcee6463`. La lecture de la distribution en exécution donne Fuoricampo 0.1.10, Electron 45.4.1, Chromium 156.0.8078.100 et Node 24.22.3. Les valeurs de l’aide correspondent à ces versions.

Dans l’installation mise à jour, les commandes espagnole, française, italienne, portugaise et roumaine du menu d’aide natif ont chacune ouvert l’onglet traduit et ses **117 entrées**. Les 121 liens de notices ont servi le contenu exact des 12 fichiers distincts référencés sur le disque. Les liens Electron, Chromium et x264 ont également ouvert leur fenêtre de lecture. Toutes les requêtes observées avaient pour origine le transport interne `https://atelier.invalid`. Aucun débordement horizontal du document ni erreur JavaScript observés à 1 249 pixels de largeur utile. L’ancien README-Gyan.txt subsiste sur la mise à jour comme trace de la 0.1.9. L’inventaire courant désigne BtbN et les empreintes des outils actifs correspondent au build annoncé.

![Page « Surse și licențe » dans l’application Windows installée](258_sources_installees_ro.png)
