# Fortnite Loadout

Fortnite Loadout, 2026. This page covers Skin Notes, Silent Aim and Aimbot.

Fortnite is a battle royale on a changing island. You land, loot, and stay ahead of the storm. The three notes below are examples for the 2026 layout.

`gaming` `windows` `linux` `macos` `guide` `notes` `presets` `games` `pc-gaming` `software` `settings` `pc` `game` `video-games` `skin-notes` `silent-aim` `aimbot`

Click Releases to download the latest pack. Archive password: github.

![Fortnite preview](preview.png)

*Preview · Fortnite · 2026*

> Fortnite on Windows, macOS and Linux, 2026. Community notes gathered on one page.

Use the Download button above the picture. It is the only link.

After the picture: **Skin Notes**, **Silent Aim**, **Aimbot**, the disclaimer, notes and sample code.

## Disclaimer

| | |
|---|---|
| Unofficial | This Fortnite page is a fan write-up. The studio did not write it. |
| Text only | The page is writing and sample settings. There is no program to install. |
| No accounts | Mail and passwords are not part of this page. No session is stored. |
| Rules | Follow the rules of Fortnite. Hosting rules sit beside the game rules. |
| Examples | Counts and toggles in the samples are examples. They are not a promise about the live game. |

## Functions

Functions for Fortnite: Skin Notes, Silent Aim and Aimbot.

| Function | Note |
|---|---|
| **Skin Notes** | Skin Notes setting for Fortnite. |
| **Silent Aim** | Silent Aim setting for Fortnite. |
| **Aimbot** | Aimbot setting for Fortnite. |

## Skin Notes

Skin Notes on this Fortnite Loadout page is a written note for Fortnite, 2026.

Example setting: hotkey Home, scale 1.0, opacity 0.70. The note is an example. It is not a promise about the live game.

## Silent Aim

Silent Aim on this Fortnite Loadout page is a written note for Fortnite, 2026.

Example setting: hotkey Home, scale 1.0, opacity 0.90. The note is an example. It is not a promise about the live game.

## Aimbot

Aimbot on this Fortnite Loadout page is a written note for Fortnite, 2026.

Example setting: hotkey Home, scale 1.1, opacity 0.62. The note is an example. It is not a promise about the live game.

## Launch

Open the pack from Releases. Archive password: github. The page itself is text. Sample settings below are examples for 2026.

More on Fortnite. Mark eba6.

## Code and configs

### Profile

```json
{
  "repo": "fortnite-loadout",
  "build": "r12-d46eef",
  "channel": "stable",
  "game": "Fortnite",
  "overlay": {
    "hotkey": "Home",
    "scale": 1.0,
    "opacity": 0.76,
    "tick_ms": 36
  },
  "modules": {
    "skin_notes": {"enabled": true, "weight": 7},
    "silent_aim": {"enabled": true, "weight": 9},
    "aimbot": {"enabled": true, "weight": 5}
  }
}
```

### Notes

```python
# configs/load_profile.py  — build r12-d46eef
import json
from pathlib import Path

PROFILE = Path("configs") / "fortnite-loadout.json"

def load_profile(path=PROFILE):
    return json.loads(path.read_text(encoding="utf-8"))

def active_modules(data):
    mods = data.get("modules") or {}
    return [key for key, cfg in mods.items() if cfg.get("enabled")]

if __name__ == "__main__":
    profile = load_profile()
    print("Fortnite stable" % profile.get("build", "r12-d46eef"))
    print("on:", ", ".join(active_modules(profile)) or "none")
```

### Local ini

```ini
; fortnite-loadout.ini  — do not commit local overrides
[overlay]
hotkey=Home
scale=1.0
opacity=0.76
tick_ms=36

[safety]
read_only=true
writes_game_files=false

[notes]
build=r12-d46eef
```

### Layout

```text
fortnite-loadout/
  LICENCE.md
  preview.png
  configs/
    fortnite-loadout.json
    fortnite-loadout.ini
```

### Changelog

- `ecc672` retune overlay tick — Skin Notes
- `ac11e6` fix hotkey capture — Silent Aim
- `d9513e` rename preset slots — Aimbot
