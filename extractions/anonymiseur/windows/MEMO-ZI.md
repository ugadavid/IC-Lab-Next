# Atelier d’anonymisation 0.1.4 · essai sur Zenith Ice

1. Fermez l’atelier 0.1.3 et installez `Anonymiseur-0.1.4-Setup-x64.exe` dans le même compte Windows. L’installation reprend le dossier des projets et le profil existants.
2. Ouvrez **Atelier d’anonymisation** dans le menu Démarrer. Choisissez un petit MP4 local. Testez **Échap**, puis **Entrée** pour rouvrir le sélecteur.
3. Sur la timeline, placez le curseur à l’intérieur du flou et cliquez sur **Début au curseur**. Avancez jusqu’au milieu d’une coupure sonore et cliquez sur **Fin au curseur**. Glissez les crochets de la piste **Extrait** ou ajustez-les au clavier avec les flèches et le pas choisi. Cliquez sur **Lire l’extrait**.
4. Enregistrez la variante, fermez et rouvrez l’atelier. Retrouvez-la dans **Versions**, exportez en MP4 puis ouvrez le fichier dans votre lecteur. Contrôlez le flou dès la première image, le silence final et la durée annoncée. **Vidéo entière** retrouve les effets à leurs positions d’origine. Une ancienne variante ouvre toute la source.
5. En cours d’export, fermer la fenêtre propose de continuer ou d’arrêter le rendu. La désinstallation conserve les projets de votre compte dans `%LOCALAPPDATA%\IC-Lab\Anonymiseur`.

Si le premier clic bloque, copiez ce chemin dans la barre d’adresse de l’Explorateur : `%LOCALAPPDATA%\IC-Lab\Anonymiseur\profil-windows\diagnostic-acces.json`. Le dernier choix vidéo ou refus d’écriture y indique la version, l’heure, le statut, l’initiateur Electron, la présence de l’origine HTTP et la reconnaissance du JSON. Le fichier peut être partagé sans révéler les noms ni les chemins des vidéos.

Pour contrôler l’intégrité du transfert, comparez le SHA-256 du setup avec `SHA256.txt`. Édition d’essai pour David. La remise à Christian attend le complément de sources tierces décrit dans les notices installées.
