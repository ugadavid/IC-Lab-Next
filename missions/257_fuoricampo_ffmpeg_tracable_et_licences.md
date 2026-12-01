# Mission 257 — Un FFmpeg traçable et une page Sources et licences pour Fuoricampo

David a testé la 0.1.9 sur Zenith Ice. La [mission 256](../reports/256_sources_ffmpeg_fuoricampo_report.md) a identifié les exécutables Gyan du 4 février 2026 et documenté les pièces manquantes. Travailler dans l’extraction autonome sur CODEX_VM, branche atelier-anonymisation. Préserver la livraison 0.1.9. Utiliser uniquement des ressources publiques, sans sollicitation du mainteneur. David décide de l’installation sur ZI et de la remise à Christian.

## Choisir sur pièces avant de remplacer

Examiner en priorité les builds Windows x64 BtbN référencés par FFmpeg, sur une branche stable récente et une publication datée. Vérifier ce que contiennent réellement les archives du même build : les scripts publics et un tag FFmpeg ne suffisent pas à eux seuls. Pour ffmpeg.exe et ffprobe.exe, établir le lien entre binaires, configuration, révisions, sources de toutes les bibliothèques incorporées, correctifs, scripts et notices. Consigner URL immuables, dates, versions, SHA-256 et éléments de correspondance. Si le premier candidat échoue, essayer une autre publication traçable ; documenter les écarts. Si aucun candidat vérifiable n’est disponible, publier le résultat partiel et chiffrer qualitativement une reconstruction maîtrisée avant de la lancer.

## Intégrer et documenter

Après validation du lot, épingler les deux outils dans la construction d’une candidate 0.1.10. Vérifier les fichiers réellement installés, en isolation du PATH de la VM. Préparer l’archive des sources correspondantes, les recettes, les licences et un manifeste. Extraire cette archive dans un autre dossier et vérifier les empreintes et la couverture.

Ajouter **Aide → Sources et licences** dans les cinq langues de l’atelier. Construire l’inventaire depuis la distribution réelle : FFmpeg et ses bibliothèques, Electron et ses notices Chromium, autres composants et ressources externes effectivement embarqués. Pour chacun, indiquer nom, rôle, version ou référence disponible, provenance, licence et accès aux notices. Les notices collectives peuvent servir d’index si leur contenu couvre les composants concernés. Préserver les textes originaux des licences ; documenter toute attribution ou condition non établie sans en inventer. Les logos institutionnels sont des ressources graphiques avec leur provenance propre. La page et ses notices doivent fonctionner hors ligne ; les liens amont peuvent ouvrir le navigateur. Expliquer simplement comment retrouver les sources de la livraison, y compris si l’archive est fournie à côté du setup. Éviter les chemins propres à CODEX_VM. Utiliser un inventaire maintenable commun aux traductions.

## Recette et livraison

Sur un média témoin, comparer le nouveau moteur au comportement validé : découpe et durée, flou dès la première image concernée, bip, coupure puis retour du son aux bons instants, lecture indépendante du MP4. Contrôler une variante existante après mise à jour et l’export groupé. Vérifier les cinq accès au menu et l’ouverture des notices hors ligne depuis l’installation. Rapporter les vérifications réelles, les limites de session et les gestes restant sur ZI, dont la présélection de la langue au prochain setup.

Dans Documents/Livraisons sur CODEX_VM (ou repli déjà autorisé), fournir setup candidat, archive de sources vérifiée, empreintes et mémo court distinguant ce que Christian installe et ce que David met à disposition à côté. Garder binaires et grosses archives hors Git. Dans le rapport 257, consigner les candidats examinés, le motif du choix, la provenance, la procédure pour refaire le lot, les résultats et le chemin exact de chaque livrable. Si des pièces restent incertaines, les nommer et conclure explicitement sur l’état de la remise. Aucun envoi à Christian ni publication publique.

Commiter les changements et le rapport, même en cas de résultat partiel. Pousser sur origin/atelier-anonymisation, vérifier le SHA et les livrables distants puis s’arrêter pour l’essai de David.
