# Mouse4 Changelog

Newer versions are listed first. This public history excludes private licensing details, service credentials, and application source code.

## [1.4.20] - 2026-12-04

### Long-capture bottom extension for deeply nested web apps & manual bottom-edge drag

- Upgraded UI Automation scroll-container lookup (`ControlFromPoint` bottom-up traversal with deeper top-down fallback, subpixel `99.5%` bottom tolerance for 150% DPI scaling, and slight horizontal margin tolerance) so wheel-driven page-bottom extension works reliably on deeply nested SPA pages such as Google Cloud Console.
- Added a capture-excluded bottom-edge grip handle during Long Capture so users can manually drag the selection frame downward to append remaining bottom content on any window (even when accessibility scroll state is unavailable), while strictly preventing duplicate seams or upward distortion.
- Windows Setup: `Mouse4-Setup-1.4.20.exe`.

## [1.4.19] - 2026-12-04

### HiDPI scaling for pinned screenshot controls

- Made the pinned screenshot hover quick-action bar (`100%` zoom reset, copy, save, close) DPI-aware in physical-pixel mode (`40px` buttons / `22px` icons / `17px` bold percentage label at 144 DPI, scaling smoothly when moving between 4K and 1080p monitors).
- Switched Settings/dialog secondary text sizes to point units so dialog typography scales consistently across display DPIs.
- Windows Setup: `Mouse4-Setup-1.4.19.exe`.

## [1.4.18] - 2026-12-04

### Obsidian Studio UI refresh & 3D pinned screenshot

- Refreshed the capture toolbar, selection border halo, size pill, toast notifications, tray menu, and dialogs (sidebar-navigated Settings, About, Activation, and ChatGPT analysis settings) with the dark Obsidian Studio theme.
- Upgraded pinned desktop screenshots with a dual-layer optical frame, a 3D skeuomorphic ruby lacquer pushpin, and an unobtrusive hover quick-action bar (`100%` zoom reset, copy, save, and close).
- Synced the Chrome extension options/status page styling with Obsidian Studio.

### Performance, reliability, and smaller footprint

- Removed unused browser-automation packaging dependencies, cutting unpacked install size by over 100 MB (installer down from 94.4 MB to 71.4 MB).
- Skipped Win32 mouse-hook queries when no floating translation window is open, and avoided duplicate copy-button repositioning during streaming translation.
- Added HTTP/HTTPS keep-alive connection pooling for direct translation requests while preserving Windows system proxy routing.
- Fixed DXGI luminance sampling diagnostics, added deferred background DXGI recovery after MSS fallback, and bounded ad-hoc capture session memory with LRU eviction.
- Reduced idle Chrome native-bridge heartbeat storage and disk writes, and bundled Chrome extension `1.2.7` (including the 1.2.6 text-send receipt improvements).
- Windows Setup: `Mouse4-Setup-1.4.18.exe`.

## Chrome extension [1.2.6] - 2026-11-07

- Broadens text-send receipt detection to the same ChatGPT message/container nodes used by the working ShotThink flow, so a successfully submitted message is not mislabeled as manual review when its structured role marker is absent.
- Excludes the composer itself, editor descendants, and editor ancestors from receipt matching, so an unsent draft cannot confirm delivery.
- Reload the Chrome extension and the ChatGPT tab to apply.

## Chrome extension [1.2.5] - 2026-11-07

- Keeps a text-send task in progress when the ChatGPT page needs more than 20 seconds to return the original response-channel reply; a later page `jobResult` is now the authoritative delivery confirmation.
- Aligns text receipt detection with the working ShotThink pattern, including user conversation turns whose role attribute is not present, while still excluding editor drafts.
- Only converts an unresolved in-flight task to manual review after the pending window expires and the sending tab is no longer available. Confirmed successful tasks are still removed immediately; failed and uncertain tasks remain.

## Chrome extension [1.2.4] - 2026-11-07

- Automatically removes confirmed sent jobs, including existing successful history, while retaining failed, uncertain, queued, and in-flight tasks. Original screenshot files are not deleted.
- Preserves daily conversation routing and acknowledges native screenshot success before requesting cleanup of its sent-only desktop queue record.
- Screenshot and text admission count unfinished tasks rather than completed history; the 30-item pending limit and image-byte protection remain.
- Limits the new reply deadline and independent result reports to text jobs, preserving the previous screenshot send waiting behavior.

## Chrome extension [1.2.3] - 2026-11-07

- Bounds the wait for page send replies and verifies the receipt after channel loss or timeout; uncertain tasks are retained without automatic resending.
- Lets the page report its result independently of the original response channel. A late failure cannot overwrite an already confirmed send.
- Requires a real user message for text receipts; editor containers and drafts cannot confirm delivery.
- Completed records no longer consume the 30-item text pending-queue limit. Existing history is retained.

## Chrome extension [1.2.2] - 2026-11-06

- Adds the temporary `activeTab` permission so the selected-text context menu can read the source tab URL after the user clicks it.

## [1.4.17] - 2026-11-02

### Selected-text translation reliability

- Limits the translation window width when UI Automation reads text without selection bounds; valid selection positioning remains unchanged.
- When copying selected text fails and a permissions mismatch is plausible, offers an administrator restart after explicit confirmation. Restarting does not guarantee translation in every application.
- Windows Setup: `Mouse4-Setup-1.4.17.exe`.

## [1.4.16] - 2026-11-02

### Preserve clipboard screenshots during selected-text translation

- Backs up and restores Windows bitmap handles along with other supported clipboard formats, allowing clipboard-based selection reading when a screenshot is present.
- Restores clipboard data through a valid owner window and keeps newer clipboard contents if another application changes them during translation.
- Unknown formats that cannot be safely preserved still stop the copy before existing clipboard content is overwritten.
- Windows Setup: `Mouse4-Setup-1.4.16.exe`.

## [1.4.15] - 2026-10-30

### Improve fast scrolling with short selections

- Chromium windows use smaller controlled scroll steps, helping consecutive frames retain overlap when the selection is short; other application windows keep the previous wheel step.
- Alignment recovery does not move the page after wheel input stops. If alignment cannot be confirmed, the already verified portion can be saved without automatically sending an incomplete image to AI.
- Real Chrome test pages were checked for fast wheel input, pixel continuity and the page-bottom scenarios. This does not guarantee alignment on every dynamic page.
- Windows Setup: `Mouse4-Setup-1.4.15.exe`.

## [1.4.14] - 2026-10-30

### Fix long-capture bottom selection

- At a confirmed page bottom, each additional downward wheel step extends the visible frame and captured image together, instead of appending the entire remaining viewport at once.
- Finishing a capture no longer silently adds uncaptured bottom content. Stopping the wheel leaves the captured range unchanged.
- Chrome started with administrator privileges cannot be inspected by a non-elevated Mouse4 process; run Chrome normally for long-capture bottom detection.

## [1.4.13] - 2026-10-30

### Fix upgrades when the Chrome bridge runs elevated

- Keeps the installer in per-user mode and first tries to stop only `Mouse4-ChatGPT-Bridge.exe` without elevation.
- If that bridge is still running with elevated privileges, Setup requests UAC only to stop the bridge; Chrome stays open.
- If permission is declined or the bridge cannot be stopped, Setup aborts before copying files instead of offering to skip locked files.
- Windows Setup: `Mouse4-Setup-1.4.13.exe`.

## [1.4.12] - 2026-10-30

### Withdrawn installer test build

- The per-file stop hook could not terminate an elevated Chrome native host from the per-user installer, so Windows still refused to replace locked bridge files. Use 1.4.13 instead.

## [1.4.11] - 2026-10-30

### Withdrawn installer test build

- This local test build stopped the native host only before replacing its EXE, after the bridge runtime DLLs had already been copied. It could fail when Chrome relaunched the host during setup; use 1.4.12 instead.

## [1.4.10] - 2026-10-30

### Fix upgrades when the Chrome bridge is still running

- The installer now closes `Mouse4-ChatGPT-Bridge.exe` before replacing installed files, preventing Windows error 5 when Chrome still holds the native messaging host open.
- Windows Setup: `Mouse4-Setup-1.4.10.exe`.

## [1.4.9] - 2026-10-30

### Restore reliable Chrome long-capture scrolling

- Replays each controlled wheel step through Windows' normal input routing instead of posting to transient Chrome child-window handles.
- Passes synthesized wheel events through Mouse4's low-level hook so they reach the foreground page once without being recaptured.
- Clears pending scroll intent when a long-capture window closes.
- Windows Setup: `Mouse4-Setup-1.4.9.exe`.

## [1.4.8] - 2026-10-22

### Keep the selection frame fixed when appending the final page tail

- When the page reaches its bottom, append the verified remaining content to the stitched image without changing the visible selection frame or its alignment reference.
- Prevents the sudden jump/stretch toward the taskbar that could occur when a short selection reached the page bottom.
- Windows Setup: `Mouse4-Setup-1.4.8.exe`.

## [1.4.7] - 2026-10-21

### Safe long-capture limits and idle finish

- Stops before another wheel step would push the stitched image past 30,000 pixels; also stops earlier when the available-memory guard says finishing would be unsafe.
- Automatically saves the already aligned portion at either safety limit. If disk saving fails, the capture remains open and Finish can retry instead of discarding the image.
- After 60 seconds without input, Long Capture stops, saves the captured portion, and closes only after a successful save.
- Selected-text translation still aborts before sending Ctrl+C if any native clipboard format cannot be preserved; the existing clipboard remains untouched.
- Windows Setup: `Mouse4-Setup-1.4.7.exe`.

## [1.4.6] - 2026-10-21

### Long-capture, queue, and clipboard reliability

- Appends each aligned scroll strip once and renders the completed long screenshot once, avoiding repeated full-image copies as the page grows.
- Checks available Windows memory before accepting another long-capture step. If memory headroom is low, scrolling pauses while the already captured portion remains available to finish and save.
- Skips an unreadable or malformed queue record without terminating the Chrome sender, and avoids reparsing unchanged queue files on every monitor poll.
- Protects the existing clipboard during selected-text translation.
- Bumps the Chrome extension to 1.2.1.

## [1.4.5] - 2026-10-20

### Move text annotations after typing

- Pressing Enter commits the text and returns to the normal pointer state.
- Drag a committed text annotation directly to reposition it within the capture canvas.
- Turning off the text tool also commits the current text and keeps it editable by dragging.

## [1.4.4] - 2026-10-16

### Reach the page bottom with the wheel, even from a short selection

- After the page reaches its actual scroll limit, another downward wheel input captures the missing content below the original selection and extends the visible blue frame to the content viewport bottom before Save.
- Sets capture exclusion before the selection overlay is first shown, preventing the overlay mask from entering an initial DXGI snapshot.

## [1.4.0] - 2026-10-15

### Send selected browser text to the daily ChatGPT chat

- Adds a Chrome selection-only context-menu action: **Send to AI** in English Chrome and **发送到AI** in Chinese Chrome.
- Sends the selected webpage text directly through the existing daily ChatGPT queue without creating a screenshot or reading the clipboard.
- Includes Mouse4 for ChatGPT Chrome extension `1.2.0`.

## [1.0.11] - 2026-09-20

### Product rename

- Renamed the product from SnipNow to Mouse4 across the public product materials.
- Retired the old `SNIPNOW-` license prefix; current keys begin with `MOUSE4-`.
