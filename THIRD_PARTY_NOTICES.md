# Third-party notices

Squish game includes the following work by others. Keep this file and the licence files in `vendor/` with every copy of the game.

## Arcane Hands kit modules
- Files: `src/input/gesture-core.js`, `src/input/hand-controller.js` (later edited for this game), and the tests in `tests/gesture-core.test.mjs`.
- Copyright (c) 2026 Arcane Hands contributors. MIT License: `vendor/ARCANE-HANDS-LICENSE.txt`.

## Three.js 0.170.0
- File: `vendor/three.module.min.js`.
- Copyright (c) 2010-2024 three.js authors. MIT License: `vendor/THREE-LICENSE.txt`.
- https://github.com/mrdoob/three.js

## MediaPipe Tasks Vision 0.10.21 and the Hand Landmarker model
- Files: `vendor/vision_bundle.mjs`, `vendor/wasm/`, `vendor/hand_landmarker.task` (float16, version 1).
- Google. Apache License 2.0: `vendor/MEDIAPIPE-LICENSE.txt`.
- https://github.com/google-ai-edge/mediapipe

## Sounds
- Every sound is made by the game's own code while it runs (`src/audio/synth.js`). No sound files by others are included.

## Build tool (not part of the game)
- esbuild 0.24.2 (MIT) bundles the game when `npm run build` runs. It is not shipped in `dist/`.

## Not included
Nothing from the game "Small Magic" (code, names, art or sound) is part of this project.

## Fredoka (font)

assets/fonts/fredoka-latin.woff2. Copyright 2016 The Fredoka Project Authors. SIL Open Font License 1.1, full text in assets/fonts/OFL.txt.
