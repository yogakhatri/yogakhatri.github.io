#!/usr/bin/env bash
# Read-only USB/storage diagnostics for macOS. Never writes to any device.
set -u
printf '%s\n' 'USB write-protection recovery — READ-ONLY macOS diagnostics'
printf '%s\n' 'No disk will be formatted or modified.'

if ! command -v diskutil >/dev/null 2>&1; then
  printf '%s\n' 'Error: this script requires macOS diskutil.' >&2
  exit 1
fi
printf '\nExternal physical disks:\n'
diskutil list external physical || true
printf '\nAll disks:\n'
diskutil list || true

if [ "${1:-}" != '' ]; then
  case "$1" in
    /dev/disk[0-9]*|disk[0-9]*) ;;
    *) printf '%s\n' 'Expected disk identifier such as /dev/disk4; refusing other values.' >&2; exit 2 ;;
  esac
  printf '\nDetails for %s:\n' "$1"
  diskutil info "$1" || true
fi
printf '\nUSB hardware devices (may include private serial numbers — redact before posting):\n'
if command -v system_profiler >/dev/null 2>&1; then
  system_profiler SPUSBDataType || true
fi
printf '\nOptional: bash scripts/macos/usb-report.sh /dev/diskN\n'
