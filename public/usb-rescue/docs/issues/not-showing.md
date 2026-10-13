# USB detected, but missing from File Explorer / Finder / Files

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

The computer sees the physical disk, but no accessible file volume appears. Often a missing drive letter, an unmounted volume, a corrupted partition or unsupported file system.

## ⚡ Quick checks — no formatting

1. Compare reported **physical size** with the USB label.
2. Check if a healthy partition exists but has no drive letter/mount.
3. If it is **RAW** or **Unallocated** and data matters, do not initialize/format.

## 🪟 Windows

Press `Win+R` → `diskmgmt.msc` → locate the USB by size/model. If healthy but lacks a letter, use **Change Drive Letter and Paths → Add**. If Offline, inspect why before changing. **No Media** and RAW have different procedures.

## 🍎 macOS

Disk Utility → **View → Show All Devices**. Select the existing volume (not top-level disk) → **Mount**. If unsupported filesystem, try the originating computer instead of erasing.

## 🐧 Linux

GNOME Disks → select correct USB → mount existing volume; CLI: `lsblk -f` and `findmnt`. If no partition is listed, preserve data before repartitioning.

## If not fixed, what next?

If there is a valid, backed-up but unwanted partition layout, the [OS format guide](../01-windows.md) covers reset. If no capacity or device vanishes, [0 B / No Media](zero-capacity.md).

## Do **not** do this

Assigning a letter is usually non-destructive; creating a New Simple Volume on **Unallocated** space is not a data-recovery step.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
