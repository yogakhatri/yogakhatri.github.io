#!/usr/bin/env bash
# Read-only USB/storage diagnostics for Linux. Never writes to any device.
set -u
printf '%s\n' 'USB write-protection recovery — READ-ONLY Linux diagnostics'
printf '%s\n' 'No disk will be formatted or modified.'

if ! command -v lsblk >/dev/null 2>&1; then
  printf '%s\n' 'Error: lsblk (util-linux) is required.' >&2
  exit 1
fi
printf '\nBlock devices:\n'
lsblk -e7 -o NAME,PATH,SIZE,MODEL,TRAN,RM,RO,FSTYPE,MOUNTPOINTS

if command -v lsusb >/dev/null 2>&1; then
  printf '\nUSB identifiers:\n'
  lsusb
else
  printf '\nlsusb not installed; optional: install usbutils.\n'
fi

printf '\nMount state:\n'
if command -v findmnt >/dev/null 2>&1; then
  findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS || true
else
  mount || true
fi

if [ "${1:-}" != '' ]; then
  device="$1"
  case "$device" in
    /dev/*) ;;
    *) printf '\nDevice argument must be /dev/...\n' >&2; exit 2 ;;
  esac
  if [ ! -b "$device" ]; then
    printf '\nNot a block device: %s\n' "$device" >&2
    exit 2
  fi
  if command -v blockdev >/dev/null 2>&1; then
    printf '\nLinux read-only status for %s (0=writable, 1=read-only):\n' "$device"
    blockdev --getro "$device" || printf '%s\n' 'Could not query; try running manually with sudo.'
  fi
fi
printf '\nOptional: run bash scripts/linux/usb-report.sh /dev/sdX after verifying identity.\n'
printf '%s\n' 'If read-only persists across hosts, stop modifying the USB and read docs/04-controller-recovery.md.'
