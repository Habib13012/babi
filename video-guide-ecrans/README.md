# Mon enfant et les écrans — vidéo verticale 30 s

`mon-enfant-et-les-ecrans-30s-vertical.mp4` : 1080 × 1920, 30 i/s, sous-titres incrustés.

- `narration.json` : textes et instants de la voix off · `voix.py` : génère `voix.wav` et `lignes.json` (sherpa-onnx 1.12.40)
- `index.html` : la scène, rendue avec le moteur du skill `explainer-video`
- `img/` : couverture, pages et bonus repris de la branche du site

Crédit voix à mentionner : modèle Piper `fr_FR-siwis-medium`, données SIWIS (Université d'Édimbourg), licence CC BY 4.0.
Polices Plus Jakarta Sans et Instrument Serif : licence SIL OFL.

## Pubs Meta (`pubs/`)

Quatre pubs de 15 s, en vertical 9:16 (Reels, Stories) et en 4:5 (fil) : `pubs/videos/`.

- `pubs/pubs.json` : textes et instants de la voix · `pubs/voix_pubs.py` : voix hors ligne · `pubs/scenes.js` : scènes · `pubs/construire.py` : assemble `pubs.html` (ouvrir avec `?pub=1` à `4`)
- Textes placés entre y = 270 et y = 1250, hors de l'interface de Reels et Stories
- Voix : Kokoro v1.0 (`ff_siwis`), licence Apache 2.0
- Photos (`img/pexels/`, le nom du fichier est l'identifiant Pexels) : `https://www.pexels.com/photo/<identifiant>/`, licence Pexels
