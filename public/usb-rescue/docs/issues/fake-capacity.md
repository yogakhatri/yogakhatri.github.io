# USB capacity looks fake or changes unexpectedly

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

Difference between decimal GB and binary GiB is normal (128 GB ≈119 GiB). A 128 GB label reporting 16 GB physically, or overwriting old files after filling, is not.

## ⚡ Quick checks — no formatting

1. Check the **physical size**, not just partition size.
2. Compare advertised GB, filesystem GiB and partition sizes.
3. Back up before capacity stress tests.

## 🪟 Windows

Use Disk Management for partition-versus-disk comparison. For full fake-flash testing, choose a reputable full-capacity tester (e.g. H2testw with verified source); avoid partial tests for a definitive conclusion.

## 🍎 macOS

Disk Utility → select physical device → Info. Use [F3](https://github.com/AltraMayor/f3) (`f3write`/`f3read`) on a verified mounted, disposable volume.

## 🐧 Linux

`lsblk -b` reports physical bytes; [F3](https://github.com/AltraMayor/f3) offers `f3write`/`f3read` and destructive `f3probe`. Read its official warnings.

## If not fixed, what next?

If a drive fails the full-space verification, **do not store important files**. Prefer refund/replacement; controller reprogramming does not make counterfeit NAND become larger.

## Do **not** do this

`f3probe --destructive` **erases data**. Do not use it merely to check advertised size.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
