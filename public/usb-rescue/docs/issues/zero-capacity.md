# USB shows 0 bytes, 0 B, No Media or a tiny unexpected size

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

"No Media" is different from an unallocated partition. The USB controller may enumerate while NAND is unavailable; damage, firmware faults and bad readers can mimic it.

## ⚡ Quick checks — no formatting

1. Check that **physical disk capacity**, not just free space, is 0 B.
2. Try another direct port, card reader and different computer.
3. Record USB VID/PID and whether the device disconnects.

## 🪟 Windows

Check Device Manager and `diskmgmt.msc`. A disk shown as **No Media / 0 B** cannot be repaired by assigning a drive letter; verify the drive was selected correctly.

## 🍎 macOS

Check System Report USB versus Disk Utility physical-device capacity. If listed in USB only, controller/bridge enumerates but storage is missing.

## 🐧 Linux

`lsusb`, `lsblk -b` and kernel log can distinguish enumerated USB versus missing block media; avoid `mkfs` on zero-capacity nodes.

## If not fixed, what next?

If consistently 0 B on several hosts, hardware/controller recovery or replacement is more realistic than filesystem tools. Unique data calls for specialist recovery.

## Do **not** do this

Do not confuse Windows-reported ~119 GiB for a 128GB marketed drive with "wrong capacity".

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
