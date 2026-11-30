# Mission 252 — Intégrer le bandeau Fuoricampo dans l’application Windows

David a validé la maquette 251 sur Zenith Ice. Intégrer cette composition dans l’atelier Electron de `extractions/anonymiseur/` sur `atelier-anonymisation` et livrer une mise à jour 0.1.6 installable par-dessus la 0.1.5. Référence visuelle : [maquette validée](../extractions/anonymiseur/maquettes/251-bandeau-fuoricampo/index.html) et [capture à 1 280 px](../reports/assets/251_bandeau_fuoricampo_1280.png).

## Dans la vraie fenêtre

Reprendre les proportions, espacements et comportements du bandeau. Fuoricampo à gauche, Parlavia en signature discrète, UGA et LIDILEM ensemble à droite. Embarquer les quatre ressources hors ligne avec leur véritable format et conserver les originaux. Afficher le nom réel de la vidéo près de la variante ouverte. Avec un titre long, garder la variante lisible et rendre le titre complet accessible au survol et au clavier. Vérifier aussi le brouillon et l’ouverture sans vidéo.

Remplacer le lien bleu par **▶ Lire l’export**, près d’**Exporter en MP4**. Relier le bouton au véritable export disponible, afficher le nom du fichier en infobulle et vérifier son comportement avant le premier export, après export et après changement de vidéo. Utiliser les commandes existantes de l’atelier pour l’ouverture, les versions, l’export et le JSON. Les médias et actions simulés de la maquette servent uniquement de référence.

## Recette et livraison

Installer sur une 0.1.5 avec un montage témoin. Préserver l’identité technique de mise à jour, les chemins de données et les variantes. Depuis le raccourci, rouvrir la variante, exporter et lire le bon fichier. Contrôler le bandeau à 1 280 px et en fenêtre réduite, le passage d’un titre court à un titre long, la stabilité du lecteur et l’accès aux commandes dans les dispositions existantes. Joindre une capture du véritable atelier. Distinguer les essais Electron des essais navigateur et indiquer le geste restant à vérifier sur ZI si la session empêche le lancement visible.

La mission porte sur l’application autonome. Menus, aide, langues, icônes système et habillage du setup auront leurs propres missions. Préparer le setup, SHA256.txt et un court mémo dans le dossier Livraisons de CODEX_VM, ou indiquer le chemin de repli déjà autorisé si nécessaire. Garder le setup hors GitHub. Commiter les livrables et le rapport, pousser sur `origin/atelier-anonymisation`, vérifier le SHA et le rapport distants, puis s’arrêter pour l’essai de David. Si une étape bloque, publier le résultat partiel et préciser la limite.
