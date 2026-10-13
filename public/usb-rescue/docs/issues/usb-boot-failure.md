# Bootable USB is detected but won't boot / doesn't appear in boot menu

> A boot problem is usually about firmware settings, boot-media image/layout or compatibility—not flash-controller write protection.

## Quick diagnosis

1. Confirm the USB can be read on another computer and contains a properly written **bootable image**, not a copied `.iso` file.
2. Use the machine's correct **boot menu** key and select the USB entry. Some firmwares have separate UEFI/Legacy entries.
3. Check whether the image requires **UEFI vs Legacy/CSM**, Secure Boot support or a specific partition scheme.
4. Try another USB port (USB 2.0 ports sometimes help older firmware) and a known-good USB stick.
5. If the installer was created using an official OS media creation tool, **recreate it** on a verified, backed-up USB.

## 🪟 Windows

Open Disk Management to confirm physical capacity. For Windows installation media, prefer Microsoft's official media-creation method. Boot firmware settings are specific to your laptop/motherboard; consult its manual. Do **not** disable Secure Boot without understanding the image's signing requirements and consequences.

## 🍎 macOS

Check the exact Mac hardware model and supported installer/recovery method. Apple silicon and Intel Macs have different startup options. Do not assume every ISO is bootable on Mac hardware.

## 🐧 Linux

Confirm the image was written using an appropriate ISO-writing program (e.g., distro-recommended tool). Disk partitions made by a live ISO can be intentional. Compare ISO checksum with official distro release before writing.

## If nothing boots

Test another known-good OS installer USB on the same PC. If other media boots, recreate the failing installer. If no USB boots, inspect firmware boot configuration. If the drive also fails ordinary file read/write tests, [validate hardware](../08-validation.md).

**Never:** factory-flash a working USB simply because BIOS/UEFI doesn't list a boot image. [Bootable USB with partitions](bootable-usb.md) explains how to revert a previously bootable stick.

[← Back to all problems](../../README.md#find-your-exact-symptom) · [Interactive wizard](../../index.html)

## If not fixed

If ordinary OS checks do not explain the problem, review the device condition and exact error. Do not force repeated write/repair attempts on unstable storage. See [the full decision tree](../decision-tree.md).

## Do **not** do this

Never apply random flash-manufacturing tools or erase unique files without a verified backup.
