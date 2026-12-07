# Mouse4 Release Notes

## 1.4.20 - Reliable long-capture bottom extension on complex web apps

- Improved wheel-driven page-bottom detection using bottom-up accessibility lookup from the selection center (with subpixel DPI tolerance), allowing deeply nested SPA containers (such as Google Cloud Console) to extend automatically when scrolling past the bottom.
- Added a subtle, capture-excluded bottom-edge grip handle during Long Capture so you can also drag the bottom edge downward manually whenever a window does not expose scroll state or when you want to stop at an exact line.
- Windows Setup: `Mouse4-Setup-1.4.20.exe` (`71.36 MB`, SHA-256: `7B4C1A3D0BD320005BE81D3C616F6B8B021A03B72CA40B424F7E5758D0C2EFF5`).

## 1.4.19 - Crisp HiDPI hover controls on pinned screenshots

- Scaled the pinned screenshot hover bar (`100%`, copy, save, close) to match each monitor's DPI in physical-pixel mode, making the buttons and percentage readout clearly legible on 4K/HiDPI displays and automatically adapting when dragged across monitors.
- Updated Settings dialog typography to scale cleanly with display DPI.
- Windows Setup: `Mouse4-Setup-1.4.19.exe`.

## 1.4.18 - Obsidian Studio UI, 3D pushpin, and lighter runtime

- **Obsidian Studio UI:** refreshed the capture toolbar, selection halo, toast notifications, tray menu, and dialogs (including a cleaner sidebar-navigated Settings window and dark extension status page).
- **Pinned screenshots:** added a dual-layer optical frame, a 3D skeuomorphic ruby lacquer pushpin, and a hover quick-action bar (`100%` zoom reset, copy, save, close).
- **Lighter and faster:** removed over 100 MB of unused packaging weight (installer reduced from 94.4 MB to 71.4 MB), added keep-alive connection reuse for direct translation requests (respecting Windows system proxies), skipped idle mouse-hook Win32 calls when no translation popup is open, bounded ad-hoc capture sessions, fixed DXGI luminance diagnostics with deferred backend recovery, and trimmed idle Chrome bridge heartbeat writes.
- **Chrome extension `1.2.7`:** bundles the latest text-send receipt improvements and quiet idle heartbeats. Reload the unpacked extension in `chrome://extensions` after installing.
- Windows Setup: `Mouse4-Setup-1.4.18.exe`.

## 1.4.17 - Selected-text translation reliability

- Keeps the translation window from stretching across the screen when selection bounds are unavailable.
- Offers an optional administrator restart after a copy failure when the source app may have higher permissions; Windows asks for permission and the user remains in control.
- Windows Setup: `Mouse4-Setup-1.4.17.exe`.

## 1.4.16 - Preserve screenshots during translation

- Selected-text translation can back up and restore a Windows bitmap on the clipboard, instead of stopping merely because a screenshot is present.
- If another application changes the clipboard during translation, its newer contents are kept. Unsupported formats still stop the copy to protect existing data.
- Windows Setup: `Mouse4-Setup-1.4.16.exe`.

## 1.4.15 - More reliable fast scrolling

- Chromium capture scrolls in smaller controlled steps, making it less likely that a short selection skips the overlap needed for stitching. Other applications retain the existing wheel behavior.
- Recovery waits for wheel input before moving the page. If the last frame cannot be aligned, the confirmed portion can be saved and is not automatically sent to AI.
- Windows Setup: `Mouse4-Setup-1.4.15.exe`.

## 1.4.14 - Controlled page-bottom capture

- Additional downward wheel input at the confirmed page bottom extends the selection and captured image together, one small step at a time.
- Stopping or finishing does not automatically append the rest of the viewport.

## 1.4.13 - Upgrade while Chrome remains open

- Setup remains a per-user installation. It first tries to stop only `Mouse4-ChatGPT-Bridge.exe`; if Windows blocks that because the host is elevated, it requests UAC permission just for that process while Chrome stays open.
- Windows Setup: `Mouse4-Setup-1.4.13.exe`.

## 1.4.9 - Reliable Chrome long-capture scrolling

- Routes controlled wheel steps through Windows' normal input path so Chrome receives them without relying on transient child-window handles.
- Windows Setup: `Mouse4-Setup-1.4.9.exe`.

## 1.4.8 - Keep the long-capture selection frame stable

- Appends the final verified page tail to the long screenshot without stretching or moving the visible selection frame toward the taskbar.
- Windows Setup: `Mouse4-Setup-1.4.8.exe`.

## 1.4.7 - Safe long-capture limits

- Stops long scrolling before the stitched image exceeds 30,000 px, or earlier if the current memory budget is insufficient.
- Saves the already captured, aligned portion automatically when a safety limit is reached.
- After 60 seconds without input, saves and closes Long Capture. If saving fails, it remains open with a Finish retry available.
- Selected-text translation refuses to overwrite clipboard formats it cannot preserve.
- Windows Setup: `Mouse4-Setup-1.4.7.exe`.
