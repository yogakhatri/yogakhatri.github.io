# USB shows RAW, says "You need to format" or filesystem unsupported

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

A RAW volume is not synonymous with empty media. Filesystem corruption or an unsupported format may hide recoverable data.

## ⚡ Quick checks — no formatting

1. If files matter, **do not click Format**.
2. Check the USB on the original computer/OS that wrote it.
3. Record drive size, file system and error exact text.

## 🪟 Windows

`diskmgmt.msc`: inspect RAW/Healthy/Unallocated status. For important files, prioritize imaging or specialist data recovery; `chkdsk` may refuse RAW volumes and is not an initial recovery method.

## 🍎 macOS

Disk Utility → View → Show All Devices → check format. First Aid **can change metadata**, so back up when possible; unrecognized formats may need the original OS.

## 🐧 Linux

`lsblk -f` and `blkid` can report filesystem identity. Do not force `fsck` against the wrong FS; use the relevant driver/tools only after imaging/backup.

## If not fixed, what next?

If data is definitely expendable, [reformat the verified USB](cannot-format.md). If capacity is 0 B, follow [No Media](zero-capacity.md).

## Do **not** do this

Formatting as a first step can remove traces needed for file recovery.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
