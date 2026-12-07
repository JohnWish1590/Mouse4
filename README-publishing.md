# Mouse4 public product page

This directory is the publishable website for Mouse4. It contains the sales page, public marketing assets, support pages, payment QR images, and release-facing copy.

## Current public build

- [Mouse4 v1.4.20 Windows installer](https://github.com/JohnWish1590/Mouse4/releases/download/v1.4.20/Mouse4-Setup-1.4.20.exe)
- [Release notes](https://github.com/JohnWish1590/Mouse4/releases/tag/v1.4.20)
- [Live product page](https://johnwish1590.github.io/Mouse4/)
- Animated workflow overview: `marketing/mouse4-workflow.gif`
- English demo asset: `marketing/Mouse4-demo-English.mp4`

The page presents region capture, long-page stitching (with SPA bottom detection and manual bottom-edge drag), movable text annotations, desktop pinning with 3D ruby pushpin and HiDPI hover controls, selected-text translation, browser text and screenshot handoff to AI (Chrome extension 1.2.7), local saving, and the $4.99 one-time license. Translation service credentials are entered by the user in the application and are never stored in this website.

## Publishing

The GitHub Pages site is deployed from this public repository root. Before publishing, check:

1. Every download link points to the `v1.4.20` release asset.
2. The interactive workflow GIF and demo video load cleanly with poster image.
3. Payment links and QR images are visible by default and match the displayed `$4.99` price.
4. The page renders with zero horizontal overflow at desktop and narrow mobile widths.
5. No application source, private licensing code, API key, or local capture is included.
