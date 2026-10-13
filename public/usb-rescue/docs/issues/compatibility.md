# USB works on one operating system but not another

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

File-system compatibility, mount policy, encryption or partitions often explain cross-OS problems. Hardware repair is the wrong first response.

## ⚡ Quick checks — no formatting

1. Check whether the drive can be **read** but not **written**.
2. Note format: exFAT, FAT32, NTFS, APFS, ext4, encryption.
3. Check target TV/router/car/camera format restrictions.

## 🪟 Windows

Windows does not natively read many Linux/macOS-specific filesystems. Disk Management may show partitions without usable letters. Do not format without backup.

## 🍎 macOS

macOS generally reads NTFS but does not provide native general-purpose NTFS writing. Apple’s [support guide](https://support.apple.com/en-in/101830) explains compatibility and permissions.

## 🐧 Linux

Linux may need the right exFAT/NTFS packages or permissions/mount policy. `lsblk -f` and `findmnt` clarify the issue.

## If not fixed, what next?

Use backup → exFAT if every device supports it. Keep FAT32 if a particular legacy device requires FAT32 and files fit.

## Do **not** do this

Installing random filesystem drivers or formatting before identifying the format can lose data.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
