# AutoTyper

A Windows desktop utility written in Go (`Golang`) for automated typing workflows, screen-region text typing, WPM speed control, tray/stealth controls, and self-updating via GitHub Releases.

## Features

* **Flexible Typing Modes:** Supports long text blocks, on-screen OCR scanning (*Scan / Type*), word-by-word, letter-by-letter, and direct keyboard input.
* **Human-Like Typing:** Configurable typing speed, start delay, and optional realistic typos with automatic Backspace correction.
* **Custom Hotkeys & Controls:** Customizable Start/Stop hotkey (default `Shift + Home`) and Start/Resume options.
* **Auto-Updater:** Automatically checks GitHub Releases on startup and installs new `.exe` updates with a single click.
* **Custom Look:** Built-in wallpaper support and translucent Windows UI styling[cite: 3].

## Installation & Usage

1. Download the latest `AutoTyper.exe` from the [Releases](https://github.com/<NEW_USERNAME>/<NEW_REPO>/releases) page.
2. Run `AutoTyper.exe` (accept the administrator prompt if required for typing into elevated windows).
3. Configure your text, hotkey, and options, then press your hotkey (default `Shift + Home`) to start or stop typing[cite: 3].

## Releases & Auto-Update Setup

For the built-in auto-updater to detect and install a new release:

1. Create a published GitHub release (not a draft or pre-release) with a lowercase `v`-prefixed tag higher than the current build (for example, `v5` or `v6`).
2. Attach a standalone **`AutoTyper.exe`** binary under **Assets** (not only source archives or a `.zip`).
3. To launch without running an update check at startup, pass `--no-update`:

```bat
AutoTyper.exe --no-update
