# BitLocker, password prompts or "Access denied"

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

Encryption and permissions can prevent access even when the USB hardware is healthy. Reformatting never reconstructs a missing encryption key.

## ⚡ Quick checks — no formatting

1. Determine whether it is **encrypted** or merely **permission-restricted**.
2. Find the legitimate password/recovery key or authorized administrator.
3. If on managed/school/work equipment, follow organization policy.

## 🪟 Windows

Check BitLocker status and authorized recovery options; an unlock error is not cured by `attributes disk clear readonly`. File/folder ACL issues differ from full-disk BitLocker.

## 🍎 macOS

Check if the drive is encrypted with FileVault/APFS or another format; use original credentials. Finder → Get Info can show ownership for unencrypted supported volumes.

## 🐧 Linux

`lsblk -f` may reveal `crypto_LUKS`. Use legitimate `cryptsetup` unlock on the right device only if you have the key; don’t attempt `fsck` directly on the encrypted raw container.

## If not fixed, what next?

If no key exists, do not try software that guarantees decryption. A formatted drive may be reusable but encrypted files will be lost.

## Do **not** do this

Never publish passwords/recovery keys in GitHub issues or logs.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
