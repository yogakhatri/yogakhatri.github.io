# External HDD / SSD errors (not an ordinary USB stick)

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

USB hard drives and SSDs can have separate USB-SATA/NVMe bridge chips, SMART warnings and power/cable issues. Stick-specific flash controller tools are **not applicable**.

## ⚡ Quick checks — no formatting

1. Listen for clicks or repeated spin-up; stop if physically failing.
2. Try manufacturer-rated data cable, direct port and power.
3. If data matters, do not perform long writes, full scans or factory tools.

## 🪟 Windows

Disk Management / Device Manager identify the physical disk. Windows manufacturer diagnostics or SMART (when bridge supports pass-through) may help **after backup**.

## 🍎 macOS

Disk Utility First Aid checks logical errors, not mechanical failures. Disk Utility may list a bridge without a mounted volume.

## 🐧 Linux

`lsblk`, `lsusb`, `smartctl` (if installed and supported by bridge) distinguish USB disk/enclosure; SMART can be absent or inaccurate through USB bridge.

## If not fixed, what next?

Clicking/failed drives with unique data warrant an experienced recovery service; for noncritical data use replacement or warranty.

## Do **not** do this

Do not apply Innostor/Phison/SMI pen-drive MPTools to an external HDD/NVMe/SATA SSD.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
