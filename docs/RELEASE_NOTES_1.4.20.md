# Mouse4 1.4.20 Release Notes

## Highlights

- **Obsidian Studio UI refresh:** Redesigned capture toolbar, selection border halo, size pill, toast notifications, tray menu, sidebar-navigated Settings dialog, About/Activation/ChatGPT dialogs, and matching dark Chrome extension status page.
- **Upgraded desktop pinning:** Dual-layer optical frame, 3D skeuomorphic ruby lacquer pushpin, and DPI-aware hover quick-action bar (`100%` zoom reset, copy, save, close) that scales smoothly between 4K and 1080p monitors.
- **Reliable long-page capture on complex web apps:** Bottom-up UI Automation scroll-container detection (`ControlFromPoint` with subpixel DPI tolerance) for deeply nested SPA pages like Google Cloud Console, plus a capture-excluded bottom-edge drag handle for manual downward tail extension on any window.
- **Over 100 MB leaner install:** Removed unused packaging dependencies, reducing the Windows installer from 94.4 MB to 71.4 MB and the installed folder from 360 MB to 256 MB.
- **Faster translations & quieter background runtime:** Added HTTP/HTTPS keep-alive connection pooling for direct translation requests (while preserving Windows system proxy routing), skipped idle mouse-hook Win32 queries when no translation panel is open, bounded ad-hoc capture sessions, fixed DXGI luminance diagnostics with deferred background recovery, and reduced idle Chrome bridge heartbeat writes.
- **Chrome extension 1.2.7 bundled:** Includes improved text-send receipt detection, slow-reply tracking, automatic cleanup of confirmed sent items, and quiet idle heartbeats. Reload the unpacked extension in `chrome://extensions` and refresh your ChatGPT tab after updating.

## Installer

- **Windows Setup:** `Mouse4-Setup-1.4.20.exe` (`71.36 MB`)
- **SHA-256:** `7B4C1A3D0BD320005BE81D3C616F6B8B021A03B72CA40B424F7E5758D0C2EFF5`
