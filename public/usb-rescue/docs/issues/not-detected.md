# USB is not detected anywhere

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

The device does not appear as storage or in a USB-device list. First distinguish a dead USB controller from a broken port/cable or adapter.

## ⚡ Quick checks — no formatting

1. Try a **direct USB port** (avoid hubs) and a second computer.
2. Check plug/connector damage and the SD reader/adapter.
3. Does it appear in USB enumeration but not as a disk? If yes, the interface may respond even if storage does not.

## 🪟 Windows

Device Manager → **Universal Serial Bus controllers**, **Disk drives** and *View → Show hidden devices*. Unplug/replug and note the device that changes. Error 43 may point to enumeration; it is not proof of flash failure.

## 🍎 macOS

Apple menu → **System Report → USB**. Also check Disk Utility → View → Show All Devices. If in USB tree but not Disk Utility, the device interface and storage layers disagree.

## 🐧 Linux

`lsusb` and `lsblk -e7 -o NAME,SIZE,TRAN,MODEL`; compare before/after insertion. If permitted, `journalctl -k -n 80` may show USB errors.

## If not fixed, what next?

If never enumerates on multiple hosts, stop software formatting and investigate hardware/reader/cable; replace if data is not needed. If data is unique, speak with a recovery specialist.

## Do **not** do this

Never try MPTool on a device that has not been uniquely identified, and never run `clean` against a guessed disk.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
