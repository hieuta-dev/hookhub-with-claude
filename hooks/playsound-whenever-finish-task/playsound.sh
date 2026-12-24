#!/bin/sh
# Play a sound when Claude Code finishes a task (macOS).
# Usage: playsound.sh [audio file]   (default: Glass)
exec afplay "${1:-/System/Library/Sounds/Glass.aiff}"
