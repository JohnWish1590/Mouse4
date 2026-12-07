# Mouse4

**Capture what matters. Translate what you need. Keep moving.**

Mouse4 is a focused Windows utility for clean region screenshots, long-page capture, selected-text translation, local saving, desktop pinning, and one-click AI handoff. It keeps the useful part of your workflow close without opening a heavy editor.

Mouse4 **v1.4.20** is the latest Windows release. It introduces the dark Obsidian Studio interface refresh (with sidebar-navigated settings and a 3D ruby lacquer pushpin + HiDPI hover controls on pinned screenshots), trims over 100 MB of unpacked packaging weight (installer down from 94 MB to 71 MB), adds HTTP/HTTPS keep-alive connection reuse for faster consecutive translations, upgrades long-capture bottom detection for deeply nested web apps alongside a manual bottom-edge drag handle, and bundles Chrome extension **1.2.7**. See [changelog.md](changelog.md) for the full version history.

## Download

- [Download Mouse4 v1.4.20 for Windows](https://github.com/JohnWish1590/Mouse4/releases/download/v1.4.20/Mouse4-Setup-1.4.20.exe)
- [Read the v1.4.20 release notes](https://github.com/JohnWish1590/Mouse4/releases/tag/v1.4.20)
- [Visit the product page](https://johnwish1590.github.io/Mouse4/)
- [Watch the English product demo](https://johnwish1590.github.io/Mouse4/marketing/Mouse4-demo-English.mp4)

The installer includes a 14-day trial. A lifetime license costs **$4.99** as a one-time payment. No subscription and no account are required.

## What it does

- Capture a screen region with a global hotkey across single or mixed-DPI multi-monitor setups.
- Copy each capture to the clipboard and save a timestamped PNG locally in one step.
- Capture long, scrollable pages and stitch them into one complete image — including bottom-up scroll container detection for deeply nested web apps and a capture-excluded bottom-edge grip handle for manual tail extension.
- Annotate captures with rectangles, ellipses, arrows, pen strokes, mosaic redaction, and movable text annotations.
- Pin a capture above any window with a 3D ruby lacquer pushpin, optical dual-layer frame, scroll zoom, and HiDPI hover controls (`100%` reset, copy, save, close).
- Send a finished screenshot to the Mouse4 for ChatGPT extension with one click, or select webpage text in Chrome and choose **Send to AI** (or **发送到AI** in Chinese Chrome).
- Translate selected text in Windows with a light frosted floating panel (copy, read aloud, font sizes, opacity levels, pin, and local encrypted API keys).
- Double-click empty space in File Explorer to return to the previous folder.
- Run quietly from the Windows system tray.

## 1.4.4 reliability update

- **Long screenshots:** a short initial selection no longer leaves the visible capture frame above the page bottom. When the page reaches the bottom, continue scrolling down to include the remaining content and extend the blue frame to the content viewport edge, before Save. No manual resizing is needed. Entering Long Capture does not resize the frame, and stopping the wheel still cancels buffered scrolling.
- **Initial snapshot:** capture exclusion is registered before the selection mask is shown, avoiding a dark first snapshot from the overlay itself.

## 1.4.13 installer reliability update

- **Upgrades:** Setup tries to stop only `Mouse4-ChatGPT-Bridge.exe`. If it is elevated, Setup requests permission to stop that process without closing Chrome; the rest of Setup remains per-user. If the request is declined or the host remains active, Setup aborts before copying files.

## 1.4.12 withdrawn installer test

- The per-user Setup could not replace bridge files held by an elevated native host. Use 1.4.13 instead.

## 1.4.9 reliability update

- **Chrome long screenshots:** controlled wheel steps use Windows' normal input routing instead of posting to transient Chrome child-window handles. Synthesized input is let through the low-level hook exactly once.
- **Stop behavior:** pending scroll intent is cleared when capture closes. Real Chrome desktop checks cover page-bottom capture and verify the page stays still after scrolling stops.
- Windows Setup: `Mouse4-Setup-1.4.9.exe`.

## 1.4.8 reliability update

- **Long screenshots:** when the page reaches its bottom, the missing tail is appended to the stitched image while the visible selection frame, toolbar, and alignment reference stay in place. This prevents the frame from suddenly stretching toward the taskbar.
- Includes regression coverage for a short selection reaching the page bottom, including a real desktop pixel comparison.
- Windows Setup: `Mouse4-Setup-1.4.8.exe`.

## 1.4.7 reliability update

- **Long screenshots:** stops before exceeding a 30,000 px stitched-image limit, or earlier if available memory is low. Mouse4 automatically saves the already aligned portion at either safety limit.
- **Idle safety:** after 60 seconds without input, Mouse4 saves the captured portion and closes only if saving succeeds. If saving fails, the capture stays open so Finish can retry.
- **Clipboard safety:** selected-text translation aborts before copying if the current clipboard formats cannot all be preserved.
- Windows Setup: `Mouse4-Setup-1.4.7.exe`.

## 1.4.6 reliability update

- **Long screenshots:** appends only new aligned strips, then renders once at finish; memory headroom is checked before scrolling. If headroom is low, the session pauses and keeps the captured portion available for manual finish/save. Long Capture does not auto-close while idle.
- **Queue and clipboard:** malformed screenshot tasks no longer block later items, unchanged records are not reparsed on every poll, and selected-text translation will not overwrite clipboard content it cannot preserve.
- **Diagnostics and browser handoff:** text annotations use their actual font bounds, settings-save failures are logged, and the Chrome bridge allows safe headroom for the supported 5 MiB image payload.

## 1.4.5 annotation update

- **Text annotations:** press Enter to commit and leave text mode, then drag the text directly to reposition it. Turning off the text tool commits the text and returns to the pointer state as well.

## 1.4.3 reliability update

- **Long screenshots:** clicking Long Capture keeps the original selection and toolbar position. On finish at a confirmed scroll bottom, missing rows below the selection are appended from the actual content viewport after checking the overlapping pixels. Unsupported or changed pages keep the existing capture.

## 1.4.1 reliability update

- **Long screenshots:** refreshes the controlled scroll target from the latest wheel position, accepts the same webpage's scrollbar just outside the selected pixels, retries a stalled viewport once while the wheel is active, and stops without draining stale input after the wheel becomes idle.

## 1.4.0 feature and reliability updates

- **Browser text handoff:** adds a selection-only browser context-menu action, localized to the Chrome UI language. Selected text is placed in the same daily ChatGPT queue as screenshots; Ctrl+C is not monitored and no system-wide context-menu registration is added.
- **Shared delivery safeguards:** browser text uses the existing Chat-only routing, blank-chat Instant preference, draft protection, queue isolation, receipt verification, and newest-first history.

## 1.3.x feature and reliability updates

- **ChatGPT reasoning:** on a truly blank new ChatGPT chat, the extension attempts to select `Instant` before uploading. If the live page does not expose a confirmable `Instant` option, it preserves the current setting and continues rather than pausing the queue. Existing daily chats are not changed.

- **Capture:** region capture, native-pixel long-page stitching, mixed-monitor scaling support, local PNG saving, annotation, clipboard copy, pinning, and desktop file-drop integration.
- **Long screenshots:** waits for the page to stop moving before alignment, handles fast-scroll transient frames, keeps the original PNG dimensions and lossless saving path, and discards buffered wheel intent when the user stops scrolling.
- **Translation:** selected-text translation in a compact floating panel with frosted treatment, four transparency levels, three remembered font sizes, read-aloud, copy, pin/unpin, close-on-switch behavior, consistent hover help, and trigger-position recovery when Chrome's first UIA bounds query is empty.
- **AI handoff:** the toolbar gives immediate feedback, routes screenshots to an ordinary Chat conversation rather than Work, preserves user drafts, avoids duplicate sends after an uncertain browser response, and keeps the extension bilingual while the product name remains English.
- **Chat history:** sends are shown newest first, daily conversations are named with the current date, and successful screenshot receipts are retained when a later naming step needs repair.
- **Recovery:** sleep/resume handling, first-capture warmup, queue recovery, channel-loss receipt checks, and fast-scroll regression coverage were added without silently resending a screenshot.

The detailed version-by-version record, including known limitations and resolved bugs, is in [CHANGELOG.md](CHANGELOG.md).

## 1.3.0 queue recovery

- Isolates a failed screenshot in manual review instead of pausing later screenshots.
- Never automatically resends an uncertain delivery; the history provides a conversation link and a clear action.
- Keeps system-level Chrome or extension failures separately pausable and exposes a clear Resume sending action.
- Limits bulk cleanup to sent records so manual-review evidence is not removed accidentally.

## 1.3.1 long screenshot wheel pacing

- Keeps the existing controlled scroll and viewport-stability checks needed for reliable stitching.
- Detects a short idle gap after the last real wheel event and clears queued scroll intent instead of continuing to scroll in the background.
- Finishing a long capture saves the current viewport and never drains stale wheel input.

## Selected-text translation

Select text in a supported Windows application and press `Alt+1` (or your configured shortcut). Mouse4 places the translation in a light floating panel near the selection so the source page stays visible.

The panel includes:

- copy, read aloud, pin, translation settings, and close actions;
- large, standard, and small text sizes;
- four readable transparency levels with a frosted panel treatment;
- remembered display preferences and keep-alive connection reuse for faster consecutive translations (respecting Windows system proxies);
- safe clipboard backup and restoration (including screenshots/bitmaps) without overwriting unsupported clipboard formats.

The default preset is Alibaba Cloud Model Studio `qwen-mt-flash`, and any OpenAI-compatible endpoint can be configured. API keys are stored locally using Windows user encryption and are never included in this repository or installer.

## AI handoff & Chrome extension (1.2.7)

Click `AI` on the capture toolbar to send a screenshot through the Mouse4 for ChatGPT Chrome extension, or right-click selected webpage text in Chrome and choose **Send to AI**. Both route into the same daily ChatGPT conversation, verify Chat mode before sending, preserve unrelated drafts, keep slow text sends pending until delivery is confirmed, automatically clear confirmed successful items while retaining failed/uncertain items for review, and minimize idle background storage writes.

## Installation

Download `Mouse4-Setup-1.4.20.exe` and run it. Mouse4 installs for the current Windows user and handles stopping an active Chrome native bridge cleanly during upgrades while leaving Chrome open.

To enable or update the optional Chrome extension, open Mouse4's ChatGPT analysis rules and click **Install Chrome extension**. In Chrome, open `chrome://extensions/`, enable Developer mode, choose **Load unpacked** (or click Reload if already installed), and select the `chrome-extension` folder inside the Mouse4 installation directory. Return to Mouse4 and click **Connect Chrome**.

## License delivery

After a Stripe or PayPal payment is confirmed, the license key is sent manually to the email address used at checkout. One license key activates up to three Windows computers. Current keys begin with `MOUSE4-`.

## Support

For support, email [johnwish1590@hotmail.com](mailto:johnwish1590@hotmail.com).

## Repository policy

This repository is for the public product page, release notes, marketing assets, and downloadable installers. Mouse4 is commercial closed-source software; application source code and private licensing services are not included.

