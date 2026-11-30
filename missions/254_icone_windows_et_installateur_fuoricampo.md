# Mission 254 — Icône Windows et installateur Fuoricampo

David a validé la 0.1.7 sur Zenith Ice. Livrer la 0.1.8 de l’application Windows autonome sur atelier-anonymisation. Objectif concret : retrouver Fuoricampo parmi plusieurs fenêtres dans la barre des tâches, et le reconnaître dès l’ouverture du setup.

## Une icône lisible à sa taille réelle

Partir du dessin Fuoricampo approuvé dans `extractions/anonymiseur/assets/logos/`. Isoler le symbole de son lettrage : photogramme incliné et perforé, profil voilé de bandes pétrole et traits sonores ambrés. Garder la silhouette et les couleurs reconnaissables. Pour les petites tailles, ajuster les détails qui fusionnent. Produire une véritable ICO multi-résolution incluant notamment 16, 24, 32, 48 et 256 px, avec transparence. Comparer à 100 % sur fonds clair et sombre.

Intégrer l’icône à l’exécutable installé, la fenêtre Electron, la barre des tâches, le raccourci Démarrer et au setup. Contrôler le résultat depuis le raccourci après mise à jour, y compris le regroupement dans la barre des tâches. Conserver les identifiants d’installation et les chemins de données. Si un raccourci existant ou une épingle présente l’ancienne icône, distinguer le cache Windows d’une ressource mal embarquée et documenter le résultat observé.

## Un installateur aux couleurs de l’atelier

Adapter l’installateur existant. Mettre Fuoricampo en premier, avec le logo complet là où il dispose de place. Reprendre le fond clair, le pétrole et l’ambre du bandeau validé. Utiliser la signature Parlavia et le groupe UGA/LIDILEM sur la surface d’accueil si la lisibilité le permet. Vérifier l’accueil, la progression et la fin du parcours avec une mise à l’échelle Windows courante. Garder les indications et les boutons de l’assistant faciles à lire.

## Recette et livraison

Installer par-dessus la 0.1.7 avec une variante témoin. Vérifier qu’une seule installation est proposée dans Windows et que le raccourci rouvre l’atelier avec la variante, ses bornes et ses traitements. Conserver le bandeau validé et les fonctions de montage. Le multilingue et la remise à Christian restent des étapes ultérieures.

Fournir une planche de l’icône à taille réelle et des captures du véritable installateur. Vérifier les ressources de l’exécutable final. Distinguer dans le rapport l’inspection des fichiers, les essais dans Windows et les gestes qui restent à faire sur ZI, notamment si Electron quitte avant affichage sur CODEX_VM.

Préparer le setup x64, SHA256.txt et un mémo court dans `C:\Users\codex\Documents\Livraisons\Fuoricampo-0.1.8-ZI\` ou dans le dossier de repli déjà autorisé si nécessaire. Indiquer le chemin réellement livré. Garder le setup hors GitHub. Commiter les sources graphiques, les ressources nécessaires au build, les changements et le rapport ; pousser sur origin/atelier-anonymisation, vérifier le SHA distant et les livrables, puis s’arrêter pour la validation de David. En cas de résultat partiel, publier le rapport avec la limite exacte.
