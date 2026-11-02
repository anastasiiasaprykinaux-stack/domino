# Audio

## Used by the build

- `../domino-sounds/`: the processed sample pack the build uses. It holds 8 contact clicks and 1 solo fall as mono 48 kHz WAV files peaking at −3 dBFS, plus `manifest.json`.
- `../domino-audio-samples.js`: the same WAVs embedded as base64. Regenerate it with `node tools/embed-sounds.mjs`.

## `source-recordings/`: your own recordings

| File | What it is |
|---|---|
| `own-chain.m4a` | A chain of dominoes falling (27 Oct) |
| `own-one-domino.m4a` | One domino (27 Oct) |
| `own-two-dominoes.m4a` | Two dominoes (27 Oct) |
| `domino-sounds-pack.zip` | The sample pack you prepared (27 Oct). It is identical to `../domino-sounds/`. |

## `earlier-test-files/`: used only in earlier sound tests, NOT in the build

| File | Note |
|---|---|
| `recording-15.m4a`, `recording-16.m4a` | Recordings from the 26 Oct sound test |
| `wooden_domino_fall_single.wav`, `wooden_domino_fall_first_second.wav` | Files from the 26 Oct A/B test (the old set "B" came from the single fall) |
| `freesound_community-domino-1-39715.mp3` | A third-party recording (freesound / Pixabay naming), so its licence is the source's. It is not used in the published build. |
