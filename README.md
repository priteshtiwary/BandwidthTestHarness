# BandwidthTestHarness

A small React Native app for inspecting ABR / bandwidth callbacks emitted by [react-native-video](https://github.com/TheWidlarzGroup/react-native-video) v6 on iOS and Android.

The screen plays an HLS stream and logs every player callback (`onLoad`, `onVideoTracks`, `onBandwidthUpdate`, `onProgress`, `onBuffer`, `onPlaybackStateChanged`, …) with its raw payload, so you can confirm what actually fires, when, and what fields the platforms supply.

## Setup

```bash
npm install
cd ios && pod install && cd ..
```

## Run

```bash
npm start                    # Metro
npm run ios                  # build + install on the default simulator
# or
npm run android
```

## What's in the log panel

Each entry shows the event name, the platform, the wall-clock timestamp, and the JSON payload exactly as the native side delivered it. `onProgress` is sampled at 1/5 to avoid flooding. **Copy Log** dumps the buffer to the clipboard in chronological order.

## Manual test sequence (iOS)

To verify ABR behaviour:

1. Start in Auto mode and let it run for ~30 s.
2. Open Xcode → Features → Network Link Conditioner → 3G; watch the log.
3. Switch back to Wi-Fi.
4. Tap 360p / 480p / 720p; observe what events fire.
5. Tap Auto; observe the return path.

Two HLS test streams are pre-wired (HEVC, AVC) and a custom URL can be pasted at the top.
