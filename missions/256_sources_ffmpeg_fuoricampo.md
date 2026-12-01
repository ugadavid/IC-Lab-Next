# Mission 256 — Sources des outils vidéo livrés avec Fuoricampo 0.1.9

David a validé sur Zenith Ice les parcours testés de la 0.1.9. Préparer sur CODEX_VM la partie FFmpeg du dossier destiné à Christian. Le résultat attendu est soit une livraison documentaire utilisable aux côtés du setup actuel, soit un relevé précis des pièces manquantes et une proposition soumise à David.

## Partir du setup réel

Prendre le setup dans Documents/Livraisons/Fuoricampo-0.1.9-ZI et vérifier son SHA-256 contre le [rapport 255](../reports/255_fuoricampo_multilingue_report.md) : `f4817c57d5880a68dcb0d4026cfdd667f0ab4283457f2e021482e67bb617841b`. Depuis ce setup extrait ou installé en isolation, relever les chemins et empreintes des ffmpeg.exe et ffprobe.exe, les versions, configurations, licences et notices effectivement embarquées. Comparer aux [notices du projet](../extractions/anonymiseur/windows/DEPENDANCES.md). La piste historique est le full_build statique Gyan du 4 février 2026, révision FFmpeg 627da1111c. Réconcilier toute différence avant de conclure.

## Remonter jusqu’aux sources correspondantes

Chercher dans les archives et références officielles du fournisseur pour cette compilation précise. Identifier les sources de FFmpeg, les bibliothèques incorporées aux exécutables, leurs révisions et licences, ainsi que les correctifs, recettes et scripts de construction applicables. Suivre les références amont quand elles donnent des éléments vérifiables. Documenter les preuves de correspondance et les écarts, notamment toute référence flottante telle que « latest ». Une archive de FFmpeg seul ou une liste de versions ne démontre pas la couverture du build complet. Si un accès échoue, distinguer la limite de la session d’une indisponibilité confirmée chez le fournisseur.

## Préparer la remise selon le résultat

Si la correspondance est établie, réunir les sources et scripts dans une archive locale accompagnée d’un manifeste (composant, révision, provenance, licence et empreinte), des notices et d’un court mémo de remise en français. Préparer la copie à côté du setup, l’ouvrir depuis un dossier séparé et vérifier son contenu et ses empreintes. Indiquer comment David peut remettre ensemble le setup et les sources, ou les proposer côte à côte en téléchargement. Christian doit pouvoir se servir de l’installeur seul. Si une modalité alternative d’accès aux sources est proposée, en documenter les conditions à partir des textes officiels applicables et expliciter ce qui reste à organiser.

Si des pièces manquent, livrer l’inventaire acquis, les recherches effectuées, les références précisément manquantes et la voie de résolution la plus simple. Si une demande à Gyan est utile, en préparer le brouillon pour David. Si un changement de build est préférable, proposer un build traçable et les essais à prévoir pour les extraits, le flou, les traitements sonores et l’export MP4 sur Windows. Soumettre ce choix à David avant toute modification des binaires.

## Clôture

Conserver le setup 0.1.9 validé. La mission autorise la préparation locale et la documentation sur la branche atelier-anonymisation. Toute prise de contact, tout hébergement public ou envoi à Christian relève d’une décision ultérieure de David. Garder les archives volumineuses et les exécutables hors du dépôt. Dans le rapport 256, donner les chemins réellement livrés, les empreintes, les sources consultées et une conclusion explicite sur le lot FFmpeg : prêt à accompagner le setup, ou partiel avec le point à résoudre.

Commiter les livrables documentaires et le rapport, même en cas de résultat partiel, pousser sur origin/atelier-anonymisation, vérifier le SHA et le rapport distants, puis s’arrêter pour la décision de David.
