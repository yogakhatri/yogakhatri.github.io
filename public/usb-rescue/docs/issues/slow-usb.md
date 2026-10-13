# USB is extremely slow, freezes or stalls on copying

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

USB 2 speeds, many tiny files, thermal throttling, power issues, antivirus or deteriorating NAND can all look like "slow pendrive".

## ⚡ Quick checks — no formatting

1. Try a **direct USB 3.x port** and alternate computer.
2. Compare copying one large file against many tiny files; check progress and OS errors.
3. Back up if I/O stalls or files suddenly become unreadable.

## 🪟 Windows

Try a rear USB port and check whether the drive negotiates USB 2.0 or 3.x. Task Manager → Performance and Device Manager may help; suspicious pauses with I/O errors warrant replacement.

## 🍎 macOS

System Report → USB shows negotiated speed; avoid changing the disk to force speed. If data matters, stop repeated stress tests.

## 🐧 Linux

`lsusb -t` may show link speed; `journalctl -k -n 80` may reveal resets/I/O errors. Don’t benchmark failing media before backup.

## If not fixed, what next?

If a new, trusted drive is always slow on one PC, investigate ports/hubs/driver. If this particular USB stalls everywhere, retire it.

## Do **not** do this

Defragmentation, repeated full formatting and firmware flashing are not universal speed solutions.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
