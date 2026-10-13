# USB keeps disconnecting or vanishing while copying

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

Unstable connectors, low USB power, USB-C adapters, bad cables or failing storage are more likely than a simple filesystem read-only flag.

## ⚡ Quick checks — no formatting

1. Back up readable files in small batches if stable enough.
2. Try a direct port, alternate data cable or reader.
3. Compare behavior on a second computer; note heat and error timing.

## 🪟 Windows

Device Manager → USB controllers and Disk drives; check whether connection disappears on insertion movement. Disable nothing blindly; use proper powered ports for external HDD.

## 🍎 macOS

System Report and Disk Utility show whether the physical device vanishes entirely. Try a certified cable and direct connection.

## 🐧 Linux

`lsusb`, `lsblk`, `journalctl -k -n 80` can distinguish USB reset loops from mount errors. Stop repeated copying if drive repeatedly vanishes.

## If not fixed, what next?

For recurring disconnects, especially with click/heat/I/O errors, stop and seek replacement or data recovery.

## Do **not** do this

Never run long formatting or MPTool sequences on a device with unstable power/connection.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
