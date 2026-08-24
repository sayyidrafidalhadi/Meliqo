# Vendored from Metrolist

This folder contains a vendored copy of [Metrolist](https://github.com/MetrolistGroup/Metrolist)
(commit history removed, cloned 2026-08-24, version 13.6.3) which will become the **Meliqo Android app**.

## Upstream lineage

Metrolist ← InnerTune (Zion Huang) / OuterTune (Davide Garberi)

## License obligations (GPL-3.0-or-later)

- The full source of any distributed build MUST remain publicly available.
- Keep `LICENSE` and existing copyright headers intact; add Meliqo changes under GPL-3 as well.
- Distribution channel: APK via this repo's GitHub Releases (Play Store is not viable for InnerTube clients).

## Not affiliated disclaimer

The app must retain a "not affiliated with or endorsed by Google LLC / YouTube" disclaimer in its About section.

## Build facts

- minSdk 26 (Android 8.0+), targetSdk 36, compileSdk 37
- Application id can be overridden without code changes via `METROLIST_APPLICATION_ID` env var at build time
- Key modules: `app/` (Compose UI), `innertube/` (InnerTube client — core streaming layer),
  `metroproto/` (protobuf definitions), `lrclib/` + `betterlyrics/` (lyrics), `lastfm/`, `kugou/`, `paxsenix/`, `shazamkit/`
- `.github/` CI workflows were removed; a Meliqo signing/release workflow will be written fresh

## TODO before first release

1. Baseline build with Android Studio (JDK 17+): `./gradlew :app:assembleRelease` or Studio run config
2. Rebrand: app name "Meliqo", adaptive icon from brand logo, true-black default theme
3. Trim v1 scope: disable Listen Together, music recognition (shazamkit/paxsenix), Cast, account sync UI
4. Honest audio-quality labels (Opus bitrates, no lossless claims)
5. In-app updater pointed at this repo's releases API
