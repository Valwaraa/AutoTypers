# AutoTyper

A Windows desktop utility written in Go (`Golang`) for automated typing workflows, screen-region text typing, WPM speed control, tray/stealth controls, and self-updating via GitHub Releases.

## Key Features

* **Automated & Screen-Region Typing:** Type text with configurable typing speed (WPM) and screen-region OCR support.
* **Stealth & Parental Lock Controls:** PIN-protected visibility options (`02122026`), tray icon management (`Shell_NotifyIconW`), and Task Manager app visibility controls.
* **Remote / LAN Controls & Soundboard:** LAN/hotspot soundboard and screen controller support with Windows `MCI` audio playback.
* **GitHub Releases Auto-Updater:** Checks GitHub Releases for newer tagged builds (`v1`, `v2`, `v3`, `v4`, `v5`, `v6`, ...) and swaps in `AutoTyper.exe` on Windows.

## Releases & Auto-Update Setup

For the built-in auto-updater to detect and install a new release:

1. Create a published GitHub release (not a draft or pre-release) with a lowercase `v`-prefixed tag higher than the current build (for example, `v5` or `v6`).
2. Attach a standalone **`AutoTyper.exe`** binary under **Assets** (not only source archives or a `.zip`).
3. To launch without running an update check at startup, pass `--no-update`:

```bat
AutoTyper.exe --no-update
