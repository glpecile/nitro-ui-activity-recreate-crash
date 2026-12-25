# NitroUI Android: crash when the Activity is recreated

The app crashes when Android recreates the Activity while an `Image` with an uncached `ImageLoader` is visible.

The app is the `create-nitro-ui` 0.8.0 starter. Only [`src/App.tsx`](src/App.tsx) is changed.

## Run

```sh
bun install
bun run android --device <adb serial> --release
```

When the orange square is visible, change the theme:

```sh
adb shell cmd uimode night yes   # or "no" if the device is already in dark mode
```

Rotating the device gives the same crash.

## Result

```
java.lang.RuntimeException: The Android host is detached from its runtime.
```
