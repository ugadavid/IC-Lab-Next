# Mission 255 — Fuoricampo en cinq langues

David a validé Fuoricampo 0.1.8 sur Zenith Ice. Livrer la 0.1.9 de l’application Windows autonome dans `extractions/anonymiseur/`, branche `atelier-anonymisation`. Christian doit pouvoir choisir la langue du setup, ouvrir directement l’atelier dans cette langue puis en changer pendant son montage.

## De l’installation au montage

- Présenter les cinq choix dans leur propre langue : Français, Español, Italiano, Português et Română. Retenir le portugais européen comme référence rédactionnelle pour cette première livraison. Garder les accents et les diacritiques roumains.
- Dans Inno Setup, proposer le choix avant les pages personnalisées. Appliquer le choix aux pages standard, aux textes propres à Fuoricampo et au premier lancement de l’application. Sur mise à jour, proposer la préférence déjà enregistrée lorsqu’elle existe et respecter tout nouveau choix explicite. Pour un profil 0.1.8 sans préférence, proposer le français par défaut.
- Dans le menu natif **Affichage → Langue**, afficher les cinq noms dans leur langue, cocher la langue active et permettre la sélection au clavier. Appliquer le choix immédiatement et le mémoriser par utilisateur pour la prochaine ouverture.
- Conserver vidéo, variante, brouillon en cours, sélection, instant du curseur, bornes, masques, traitements sonores et historique Ctrl+Z/Y au changement de langue. Conserver à l’identique les noms saisis, noms de fichiers, chemins, identifiants et format des projets JSON. Localiser l’affichage des nombres et durées en préservant leur valeur.

## Ce que Christian voit et lit

Embarquer les traductions dans le setup et l’application pour un usage hors ligne. Couvrir les menus Electron, commandes de l’atelier, menus contextuels, dialogues applicatifs, infobulles, libellés accessibles, variantes, export individuel et groupé, progression, réussites et erreurs utilisateur. Les commandes standard des sélecteurs natifs Windows peuvent suivre la langue de Windows. Distinguer ces textes des titres et messages fournis par Fuoricampo.

Localiser le guide illustré F1, les raccourcis et À propos, y compris les légendes. Les chemins de menus et noms de commandes du guide doivent correspondre à ceux de l’interface dans chaque langue. Employer des catalogues à clés stables, vérifier les clés manquantes, variables et pluriels. Vérifier la lisibilité des libellés longs en fenêtre réduite et préserver les raccourcis existants.

## Recette et livraison

Vérifier la correspondance setup/premier lancement pour les cinq choix et exercer le changement de langue, F1 hors ligne et la relance dans chaque langue. Tester une mise à jour de la 0.1.8 avec une variante nommée. Recette témoin : choisir Español au setup, rouvrir la variante, déplacer un masque, passer à Română ; retrouver le curseur, ouvrir et fermer F1, annuler puis rétablir le déplacement et exporter le bon extrait. Après fermeture et réouverture, retrouver Română et le nom original de la variante. Rapporter séparément les contrôles du setup installé, d’Electron et du navigateur de recette ainsi que les gestes restant à valider sur ZI.

Livrer setup x64, SHA256.txt et mémo dans le dossier Livraisons de CODEX_VM ou son repli déjà autorisé ; donner le chemin réellement livré. Garder le binaire hors GitHub. Fournir dans le rapport des captures du sélecteur d’installation, du menu Langue et du guide traduit. Commiter les livrables et le rapport, pousser sur origin/atelier-anonymisation, vérifier le SHA et le rapport distants, puis s’arrêter pour l’essai de David. Publier le rapport même si un contrôle reste bloqué.
