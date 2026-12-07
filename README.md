# Mouse4

**Capture what matters. Translate what you need. Keep moving.**

Mouse4 is a focused Windows utility for clean region screenshots, long-page capture, selected-text translation, local saving, desktop pinning, and one-click AI handoff. It keeps the useful part of your workflow close without opening a heavy editor.

Mouse4 **v1.4.20** is the latest Windows release. It introduces the dark Obsidian Studio interface refresh (with sidebar-navigated settings and a 3D ruby lacquer pushpin + HiDPI hover controls on pinned screenshots), trims over 100 MB of unpacked packaging weight (installer down from 94 MB to 71 MB), adds HTTP/HTTPS keep-alive connection reuse for faster consecutive translations, upgrades long-capture bottom detection for deeply nested web apps alongside a manual bottom-edge drag handle, and bundles Chrome extension **1.2.7**. See [CHANGELOG.md](CHANGELOG.md) and [RELEASE_NOTE.md](RELEASE_NOTE.md) for the full version history.

## Download

- [Download Mouse4 v1.4.20 for Windows](https://github.com/JohnWish1590/Mouse4/releases/download/v1.4.20/Mouse4-Setup-1.4.20.exe)
- [Read the v1.4.20 release notes](https://github.com/JohnWish1590/Mouse4/releases/tag/v1.4.20)
- [Visit the product page](https://johnwish1590.github.io/Mouse4/)
- [Watch the product demo](https://johnwish1590.github.io/Mouse4/#demo)
- [Watch the English demo video](https://johnwish1590.github.io/Mouse4/marketing/Mouse4-demo-English.mp4)

The installer includes a 14-day trial. A lifetime license costs **$4.99** as a one-time payment. No subscription and no account are required.

## What it does

- Capture a screen region with a global hotkey across single or mixed-DPI multi-monitor setups.
- Copy each capture to the clipboard and save a timestamped PNG locally in one step.
- Capture long, scrollable pages and stitch them into one complete image, with bottom-up scroll container detection for deeply nested web apps and a capture-excluded bottom-edge grip handle for manual tail extension.
- Annotate captures with rectangles, ellipses, arrows, pen strokes, mosaic redaction, and movable text annotations.
- Pin a capture above any window with a 3D ruby lacquer pushpin, optical dual-layer frame, scroll zoom, and HiDPI hover controls (`100%` reset, copy, save, close).
- Send a finished screenshot to the Mouse4 for ChatGPT extension with one click, or select webpage text in Chrome and choose **Send to AI** (or **发送到AI** in Chinese Chrome).
- Translate selected text in Windows with a light frosted floating panel (copy, read aloud, font sizes, opacity levels, pin, and local encrypted API keys).
- Double-click empty space in File Explorer to return to the previous folder.
- Run quietly from the Windows system tray.

## Selected-text translation

Select text in a supported Windows application and press `Alt+1` (or your configured shortcut). Mouse4 places the translation in a light floating panel near the selection so the source page stays visible.

The panel includes:

- copy, read aloud, pin, translation settings, and close actions;
- large, standard, and small text sizes;
- four readable transparency levels with a frosted panel treatment;
- remembered display preferences and keep-alive connection reuse for faster consecutive translations (respecting Windows system proxies);
- safe clipboard backup and restoration (including screenshots and bitmaps) without overwriting unsupported clipboard formats.

The default preset is Alibaba Cloud Model Studio `qwen-mt-flash`, and any OpenAI-compatible endpoint can be configured. API keys are stored locally using Windows user encryption and are never included in this repository or installer.

## AI handoff and Chrome extension (1.2.7)

Click `AI` on the capture toolbar to send a screenshot through the Mouse4 for ChatGPT Chrome extension, or right-click selected webpage text in Chrome and choose **Send to AI**. Both route into the same daily ChatGPT conversation, verify Chat mode before sending, preserve unrelated drafts, keep slow text sends pending until delivery is confirmed, automatically clear confirmed successful items while retaining failed or uncertain items for review, and minimize idle background storage writes.

## Installation

Download `Mouse4-Setup-1.4.20.exe` and run it. Mouse4 installs for the current Windows user and handles stopping an active Chrome native bridge cleanly during upgrades while leaving Chrome open.

To enable or update the optional Chrome extension, open Mouse4's ChatGPT analysis rules and click **Install Chrome extension**. In Chrome, open `chrome://extensions/`, enable Developer mode, choose **Load unpacked** (or click Reload if already installed), and select the `chrome-extension` folder inside the Mouse4 installation directory. Return to Mouse4 and click **Connect Chrome**.

## License delivery

After a Stripe or PayPal payment is confirmed, the license key is sent manually to the email address used at checkout. One license key activates up to three Windows computers. Current keys begin with `MOUSE4-`.

## About this repository

This is the public product and release repository for Mouse4. It contains the product page, public marketing assets, release notes, and downloadable installers. Mouse4 is commercial closed-source software; application source code and private licensing infrastructure are not included.

## Support

For support, email [johnwish1590@hotmail.com](mailto:johnwish1590@hotmail.com).
