---
name: mobile-qa
description: Tests and fixes iOS and Android apps on a simulator, emulator or device. Use for "test the app on iPhone", native or React Native or Flutter bugs, permissions, rotation, offline use, or checks before a store release.
---

# Mobile QA

Phones interrupt. A call comes in, the network drops, the system closes the app to save memory. Most mobile bugs live there and not on the main path.

## Steps

1. **See what's available:** `xcrun simctl list devices` on a Mac, `adb devices` for Android. iOS needs a Mac. If there's no device, say so, and check only what the code and unit tests can show.
2. **Build and install the version in question.** Confirm the version number on screen or in the log.
3. **Walk the main paths** and take a screenshot at each step (`xcrun simctl io booted screenshot <file>`, `adb exec-out screencap -p > <file>`). Look at each one.
4. **Read the log while you go:** `xcrun simctl spawn booted log stream`, `adb logcat`. Warnings before a crash usually name the cause.
5. **Interrupt it:**
   - Go to the background and return, then the same after the system has ended the app.
   - Airplane mode halfway through a save. A slow connection. Back online.
   - Refuse each permission, then allow it later in the settings.
   - Rotate, split the screen, open the keyboard over a field at the bottom.
   - Open a link or notification into the app while it's closed, and while signed out.
   - Update over the previous store version with real data in it.
6. **Look at it on the smallest and the largest screen,** with the largest text size, in dark mode, in a long language and right to left.
7. **Listen to it** with VoiceOver or TalkBack on the main path. Targets are about 44 points on iOS and 48 dp on Android.
8. **Record bugs** with device, system version, steps, screenshot and log lines.

## Platform manners

Respect the notch and the home indicator. The back gesture works everywhere. Lists scroll smoothly on an old phone. Permission requests come when the reason is obvious, not at launch.

## If asked to fix

One at a time: find the cause with `debug`, fix, repeat the same steps on the same device, then once on the other platform if the code is shared.

## Limits

Use test accounts. Don't upload to a store, send to testers or change signing without a clear yes. A simulator doesn't show real speed, camera, push delivery or battery use, so name what still needs a real phone.

## Done when

Main paths and interruptions have been seen working on at least one small and one large device per platform, or the report says which weren't.
