# Mission 250 — Exporter plusieurs extraits, revoir les passages modifiés et ajuster les marges

Application Windows autonome, branche atelier-anonymisation. Partir de la 0.1.4 (70581006ca98a2067edade6070e6597c13860859). Validation humaine : David a installé le setup sur Zenith Ice et y a exporté un extrait flouté et bipé. Le site reste hors périmètre.

## Trois gestes dans l’atelier

1. Dans Versions, cocher plusieurs variantes enregistrées de la vidéo ouverte, choisir une seule fois un dossier Windows et lancer l’export groupé. Produire un MP4 nommé pour chaque variante, avec ses propres bornes et effets, via le moteur d’export individuel. Garder intact le brouillon actif. Gérer noms Windows et collisions (variantes homonymes ou fichiers existants) sans écraser. Afficher progression et résultat par variante ; sur erreur, conserver les sorties réussies et permettre de réessayer les échecs. Une sélection d’extraits donne des fichiers séparés.
2. **Revoir les passages modifiés** joue l’aperçu combiné sur la seule plage à exporter. Pour chaque flou ou traitement sonore qui touche cette plage, inclure une seconde de contexte avant et après, bornée à l’extrait. Fusionner les intervalles de lecture qui se touchent ou se recouvrent, lire dans l’ordre, sauter les temps intermédiaires, s’arrêter au dernier passage. Permettre de revoir le précédent et d’avancer au suivant au clavier pendant la revue ; conserver ailleurs les raccourcis de précision et la boucle existants. Gérer l’absence d’effet par un retour clair. La revue ne modifie pas le montage.
3. Près des bornes de la piste Extrait, proposer deux commandes compactes avec infobulle : commencer 0,5 s plus tôt, finir 0,5 s plus tard. Chaque clic agit seulement sur la borne visée, cumul possible, limite au début ou à la fin du média. Mettre à jour la durée et intégrer le geste à Ctrl+Z/Y. Conserver le réglage au pas choisi et les positions des effets sur la source.

## Validation et livraison

Préparer trois variantes nommées d’une même séance, avec durées et effets distincts. Cocher les trois et vérifier dans un lecteur indépendant la correspondance nom, durée, image et son pour chaque MP4. Tester une collision, un échec partiel et sa reprise. Contrôler la revue avec flou et bip chevauchants, passage isolé et contexte aux deux bornes ; tester les demi-secondes près des limites, l’annulation et la réouverture. Préserver projets existants et export individuel. Consigner ce qui est validé sur la version installée, ce qui est automatisé et ce qui reste à essayer sur ZI.

Livrer un setup de mise à jour dans le dossier dist de livraison du projet, avec SHA-256 et mémo court. Faire commit et push du code et de reports/250_export_groupe_relecture_marges_report.md sur origin/atelier-anonymisation. Vérifier SHA distant et livrables sur GitHub ; transmettre chemin du setup, lien du rapport et SHA, puis s’arrêter pour validation. Si le push échoue, signaler la cause et le SHA local.
