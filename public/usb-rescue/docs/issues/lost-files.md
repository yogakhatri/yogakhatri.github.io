# Files disappeared, were deleted or are corrupted

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

This is a **data recovery** problem, not an invitation to repair the USB by formatting. Every additional write may overwrite deleted data or worsen a weak drive.

## ⚡ Quick checks — no formatting

1. Stop storing new data and using "repair" software blindly.
2. Look for a different folder, hidden-files view, trash/recycle or a second partition.
3. If unique files remain missing, seek recovery / work from a **read-only image** where appropriate.

## 🪟 Windows

File Explorer → View → Show → Hidden items. Examine Recycle Bin where applicable. `chkdsk /f` can rewrite metadata, so postpone until files are backed up/imaged.

## 🍎 macOS

Finder → Command+Shift+Period toggles hidden items. Check Trash. Disk Utility First Aid can change metadata; do not run first on irreplaceable unbacked data.

## 🐧 Linux

Use a file manager’s show-hidden option. `ls -la` is non-destructive. For severely corrupted media, specialized read-only imaging may be safer than `fsck`.

## If not fixed, what next?

If the drive repeatedly disconnects or cannot be imaged, a professional recovery lab is more appropriate than home retry cycles.

## Do **not** do this

Do not run `clean`, Erase, `mkfs`, a factory MPTool or random "fix all files" programs.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
