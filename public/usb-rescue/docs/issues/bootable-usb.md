# Previously bootable installer USB now shows odd partitions

> **Safety first:** 🟢 Inspect before changing anything · 🟠 Filesystem repairs can modify metadata · 🔴 Format/partition resets erase files · ⚫ Factory tools can permanently damage a drive. If important files are unbacked, stop before any write/repair step.

## What this symptom means

Installer images often create multiple or small partitions. Windows may expose only one; this is usually not flash failure.

## ⚡ Quick checks — no formatting

1. Confirm the installer is no longer needed.
2. Check full **physical disk** capacity against partition sizes.
3. If the USB still contains needed data, back it up before reset.

## 🪟 Windows

`diskmgmt.msc` can show multiple partitions. If repurposing the USB, the full [Windows reset walkthrough](../01-windows.md) explains carefully verified `diskpart` steps.

## 🍎 macOS

Disk Utility → View → Show All Devices → select **physical USB** → Erase only after confirming backup and the target disk.

## 🐧 Linux

GNOME Disks → select physical USB → format/repartition with explicit backup. Reboot/installer partitions are normal and should not be deleted if still needed.

## If not fixed, what next?

After reset, validate physical capacity and normal file writes. If physical capacity is still incorrect, see [fake capacity](fake-capacity.md).

## Do **not** do this

Never use a guessed `select disk 1` for a bootable USB: it can erase a Windows system disk.

---

**Related:** [⬅ All symptoms](../../README.md#find-your-exact-symptom) · [Interactive step-by-step guide](../../index.html) · [Before you start](../00-before-you-start.md) · [Validate your USB](../08-validation.md)
