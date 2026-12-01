# Brouillon pour Gyan Doshi

À envoyer par David depuis son adresse institutionnelle après avoir complété les deux liens si nécessaire. Gyan demande un lien vers l’application et l’organisme dans sa réponse à une demande comparable. [Réponse de Gyan](https://github.com/GyanD/codexffmpeg/issues/254#issuecomment-6560508285) · [Contact publié](https://www.gyan.dev/ffmpeg/)

**To** ffmpeg@gyan.dev

**Subject** Corresponding source for the 2026-02-04 Windows x64 static full build (627da1111c)

Hello Gyan,

We are preparing to provide a colleague with Fuoricampo 0.1.9, a Windows video anonymisation application. Its installer bundles ffmpeg.exe and ffprobe.exe from your [4 February 2026 full build](https://github.com/GyanD/codexffmpeg/releases/tag/2026-02-04-git-627da1111c). Our application is documented [here](https://github.com/ugadavid/IC-Lab-Next/tree/atelier-anonymisation/extractions/anonymiseur). Organisation website: [David to insert the official URL]. If the repository requires access, I can provide a public application description.

We matched both installed files to your full_build.zip. Their SHA-256 digests are:

- ffmpeg.exe — 175798eb093346c635b453e7e8a99d2862d3335f26f3c1c432b446b5d84f77b5
- ffprobe.exe — 1c0d20e59226049212561c65fa222e0f4f70293aa8691181d33e9a5d91e648e3

Could you point us to the complete corresponding source for these two binaries, or provide a dated source bundle? We have the upstream FFmpeg commit, your README, configure output and licence text. We are looking for the exact external and transitive library sources included, the patches applied, and the scripts or recipes controlling compilation, linking and installation. A component manifest with immutable upstream revisions or archive hashes, applicable notices and the relevant MSYS2 package versions would help us verify the set.

One concrete example is OpenAL Soft. The README says “latest”, while the installed tool logs “v1.25.1-6cacd24 ab-suite”. Could you supply that tree, or its base commit together with all local changes? Please also indicate whether any applicable changes were made to FFmpeg or x264.

If the sources are already available for redistribution, a stable URL and checksums would be ideal. We would like to provide them alongside the installer while keeping the installer usable on its own.

Thank you,
David
