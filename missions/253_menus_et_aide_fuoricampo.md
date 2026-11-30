# Mission 253 — Menus Fichier, Édition et Aide de Fuoricampo

David a validé la 0.1.6 installée sur Zenith Ice : sa variante a rouvert, le bandeau reste lisible en fenêtre réduite et « Lire l’export » ouvre le bon MP4. Intégrer trois menus dans l’application Windows autonome de `extractions/anonymiseur/` sur `atelier-anonymisation`. Livrer la 0.1.7 en mise à jour de la 0.1.6.

## Commandes

Utiliser de préférence la barre native Electron en français et les actions déjà câblées dans l’atelier. Conserver les accès directs usuels et le bandeau validé.

- **Fichier** — Choisir une vidéo…, Enregistrer une version…, Versions…, Importer un projet JSON…, Exporter le projet JSON…, Exporter en MP4…, Lire l’export, Quitter. Ranger les deux commandes JSON dans ce menu et retirer les deux icônes devenues redondantes. L’export groupé reste accessible dans Versions. Les commandes reflètent la vidéo, la version et l’export réellement disponibles.
- **Édition** — Annuler, Rétablir, Ajouter une zone à flouter, Ajouter un passage sonore, Scinder au curseur, Supprimer la sélection. Reprendre les conditions d’activation, libellés contextuels et raccourcis existants. Vérifier qu’un raccourci déclenche une seule action et que Suppr et Ctrl+Z dans un champ de saisie agissent sur le texte.
- **Aide** — Prise en main, Raccourcis clavier, À propos de Fuoricampo avec la version installée. F1 et le bouton ? ouvrent la même aide locale. Permettre de revenir au montage au même instant avec la même sélection. Menus utilisables au clavier (Alt, flèches, Entrée, Échap).

## Le guide pour Christian

Documenter un cas concret avec quelques captures sur média de démonstration : ouvrir une séance de vingt minutes, délimiter et écouter un premier extrait, flouter un visage et couper ou biper un nom, enregistrer une variante nommée, puis répéter pour deux autres extraits, cocher les trois variantes dans Versions et exporter ensemble. Montrer où retrouver les trois MP4. Prendre les intitulés et les raccourcis dans l’application livrée. Embarquer le guide et ses images pour consultation hors ligne.

## Recette et remise

Tester sur une 0.1.6 avec variante existante, puis contrôler la réouverture après mise à jour. Exercer les commandes au clavier et à la souris, avec et sans vidéo, un aller-retour JSON, Annuler/Rétablir après modification de masque, F1 hors ligne et la lecture du bon MP4. Vérifier en fenêtre réduite. Distinguer les essais Electron visibles des contrôles automatisés sous navigateur. Indiquer tout geste restant pour ZI.

Périmètre limité à l’application autonome ; multilingue, habillage de l’installateur et icônes système relèvent des missions suivantes. Préparer setup, SHA256.txt et mémo pour ZI sous Documents/Livraisons ou dans le dossier de repli déjà autorisé. Conserver les binaires hors Git. Commiter les livrables et le rapport, pousser sur origin/atelier-anonymisation, vérifier le SHA et le rapport distants, transmettre le chemin du setup et s’arrêter pour l’essai de David. Publier le rapport même en cas de résultat partiel.
