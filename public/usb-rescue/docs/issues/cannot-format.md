# "Windows was unable to complete the format" / Erase fails

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

Formatting can fail because of write-protection, a bad USB port, partition corruption, busy volumes or failing flash.

## ⚡ Quick checks — no formatting

1. Back up; confirm physical disk identity and expected capacity.
2. Test another port/host and check if **the drive is read-only**.
3. Distinguish a volume that is in use from a hardware refusal to write.

## 🪟 Windows

Open `diskmgmt.msc`; inspect **Online, RAW, Unallocated, No Media**. If **write-protected**, return to [that branch](write-protected.md). Only after backup, use Disk Management’s **Format/New Simple Volume** on a verified USB. `diskpart clean` is destructive and should not be the first attempt.

## 🍎 macOS

Disk Utility → View → Show All Devices → select physical USB → **Erase** (only with verified backup). If Erase fails repeatedly on multiple Macs/ports, suspect hardware or bridge issues.

## 🐧 Linux

GNOME Disks → selected USB → Format Partition / Format Disk **only after backup**. If kernel reports read-only or I/O errors, skip repeat formatting.

## If not fixed, what next?

If no writes work on several computers, [advanced controller recovery](../04-controller-recovery.md) may apply to *some* flash drives, not ordinary HDD/SSDs. Otherwise replace.

## Do **not** do this

Never run multiple partition-reset or factory tools blindly; a failed format cannot prove one exact root cause.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
