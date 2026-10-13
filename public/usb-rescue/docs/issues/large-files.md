# Cannot copy a file larger than 4 GB

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

FAT32 limits one file to less than 4 GiB even if free space is enormous. This is a format limitation, not flash wear.

## ⚡ Quick checks — no formatting

1. Check the **exact file size** and filesystem format.
2. If FAT32, consider splitting the file without formatting or switching after backup.
3. Confirm target device (TV/car/console/boot firmware) supports exFAT before changing.

## 🪟 Windows

File Explorer → USB → Properties → File System. Back up, then use the **Format → exFAT** option if all target devices support it.

## 🍎 macOS

Disk Utility → Info: inspect filesystem. Backup then erase to **exFAT** only if compatible.

## 🐧 Linux

`lsblk -f` then check FAT32/vfat. After backup, use GUI Disks for exFAT (formatting erases the selected volume).

## If not fixed, what next?

If FAT32 is mandatory, split archives/media or use a supported alternative transfer method. No controller-level repair needed.

## Do **not** do this

Do not choose `clean` or a factory MPTool to fix a 4 GiB limit.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
