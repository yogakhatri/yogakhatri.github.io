# USB works on PC but not on Android phone, TV, car stereo or camera

> 🟢 Start with compatibility and power. 🔴 Formatting erases data. Manufacturer firmware tools are **not** a solution for an unsupported filesystem.

## Quick checks

1. Try a different **USB OTG adapter/cable** and check the phone's USB-OTG support/settings (if applicable).
2. Check that an older TV, car stereo or camera supports USB storage, the size of the drive and the file system (commonly FAT32; some support exFAT).
3. If Android shows a USB notification, choose the appropriate file-transfer/storage option; allow file-manager access when requested.
4. Try a small known-good USB 2.0 FAT32 stick before changing the problem USB.
5. Some USB SSDs need more power than a phone or TV port supplies. Try a powered, compatible hub if the device maker supports one.

## Identify the format without erasing

- **Windows:** File Explorer → USB → **Properties → File system**, or `diskmgmt.msc`.
- **macOS:** Disk Utility → select volume → **Info**.
- **Linux:** `lsblk -f`.
- **Android / TV:** Inspect storage settings and consult the exact device model manual for USB/OTG format support.

## What next?

If the USB is readable on a PC and all files are backed up, you may reformat it using **FAT32** for older hardware or **exFAT** where supported. FAT32 cannot store one file ≥4 GiB. [Compatibility guide](compatibility.md) · [4GB issue](large-files.md).

If the USB isn't recognized even by a PC, follow [not detected](not-detected.md). If it gets extremely hot or continually reconnects, disconnect and see [hardware damage](hardware-damage.md).

**Do not** choose NTFS, ext4, APFS or exFAT merely because a format dialog offers it—your TV/camera may not support it. Never blindly install APKs that claim to "unlock" physical flash protection.

[← Back to all problems](../../README.md#find-your-exact-symptom) · [Interactive wizard](../../index.html)

## 🪟 Windows

Check the actual USB filesystem in Properties or Disk Management; do not reformat until all files are backed up.

## 🍎 macOS

Disk Utility → Get Info; check volume format and whether the volume mounts.

## 🐧 Linux

Run `lsblk -f` or use GNOME Disks to check the format and partitions.

## If not fixed

Consult the *exact* Android, TV or car model's documentation for supported USB capacity, power and file systems; try a known-good USB.

## Do **not** do this

Do not attempt controller firmware flashing for an OTG compatibility problem; do not format important files.
