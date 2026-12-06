---
{
  "slug": "usb-troubleshooting",
  "seoTitle": "How to Fix USB & Pendrive Problems",
  "title": "How to fix USB and pendrive problems",
  "description": "Identify your USB symptoms, protect your files and follow the right troubleshooting path on Windows, macOS or Linux.",
  "platform": "Windows · macOS · Linux · Phone / TV",
  "category": "Troubleshooting",
  "tags": ["USB", "Storage", "Data safety"],
  "difficulty": "Beginner to advanced",
  "risk": "Read-only checks first; advanced steps may erase data",
  "published": "2026-10-12",
  "updated": "2026-10-12",
  "related": ["usb-write-protection"],
  "image": "/usb-rescue/assets/preview-desktop.png",
  "imageAlt": "USB Rescue interactive guide showing platform and troubleshooting choices.",
  "action": {"label": "Start guided diagnosis", "href": "/usb-rescue/#wizard"}
}
---

A USB problem can come from a port, cable, filesystem, permission setting or failing hardware. Identify what you can actually observe before choosing a repair.

> [!CAUTION]
> Important files without a verified backup? Do not format, initialize or run repair commands. If the drive is failing, repeated attempts can make recovery harder.

## Start with your symptoms

If you are unsure what is wrong, [open the guided diagnosis](/usb-rescue/#wizard). Choose your platform, tell the guide whether your files are backed up, then answer plain-language questions. “Not sure” is a valid answer.

The guide suggests a troubleshooting path. It does not scan your drive, execute disk commands or confirm a hardware diagnosis.

| What you see | Where to start |
| --- | --- |
| USB is not detected anywhere | [Detection checks](/usb-rescue/docs/issues/not-detected.html) |
| Detected, but missing from Files or Explorer | [Missing volume or drive letter](/usb-rescue/docs/issues/not-showing.html) |
| Write-protected or read-only | [Write protection](/guides/usb-write-protection/) |
| RAW, unallocated or a format prompt | [Filesystem and partition symptoms](/usb-rescue/docs/issues/raw-unformatted.html) |
| 0 bytes or No Media | [Capacity and media checks](/usb-rescue/docs/issues/zero-capacity.html) |
| Missing or corrupted files | [Data preservation](/usb-rescue/docs/issues/lost-files.html) |
| Another issue | [All 22 symptom paths](/usb-rescue/README.html) |

## Protect your files first

1. Disconnect the drive if it smells burnt, becomes dangerously hot, has a bent connector or an external hard disk clicks.
2. Decide whether the files are replaceable and whether a backup has been checked.
3. Identify the external drive by model and capacity. Never assume a disk number from an example matches your computer.
4. Try another port or a known-good cable without accepting a format prompt.
5. If important data is on an unstable drive, stop repeated tests and seek recovery help.

Read the [before-you-start checklist](/usb-rescue/docs/00-before-you-start.html) before making changes.

## Inspect your drive without changing it

### Windows

Open **Disk Management** with Win + R, then `diskmgmt.msc`. Look for the external device's model, capacity, partition state and drive letter. Note whether it says Healthy, RAW, Unallocated, No Media or 0 B.

Do not select Initialize, Format, Delete Volume or a repair option during this observation step. Continue with the [Windows walkthrough](/usb-rescue/docs/01-windows.html).

### macOS

Open **Disk Utility → View → Show All Devices**. Check whether the external physical device appears and whether its volume is mounted. This Terminal command lists external physical disks without modifying them:

```sh
diskutil list external physical
```

A readable NTFS drive that cannot be written on macOS may have a compatibility issue. Continue with the [macOS walkthrough](/usb-rescue/docs/02-macos.html).

### Linux

Open **Disks**, or list the device model, capacity, filesystem and read-only state:

```sh
lsblk -e7 -o NAME,SIZE,MODEL,TRAN,FSTYPE,RO,MOUNTPOINTS
```

Identify the USB by model and capacity. Do not run formatting or filesystem-repair commands merely to identify it. Continue with the [Linux walkthrough](/usb-rescue/docs/03-linux.html).

### Phone or TV

Check USB/OTG support, supported filesystems and available power. Try a known-good USB in the same port, then inspect the suspect drive on a computer if possible. Read the [phone and TV guide](/usb-rescue/docs/issues/phone-tv-otg.html).

## Move from safe checks to advanced repair

The full guide labels inspection, reversible settings, filesystem repair, data erasure and factory-controller work separately. The interactive path stops risky progression when important files are not backed up.

> [!WARNING]
> Formatting, repartitioning and controller tools can destroy data. A compatible-looking controller utility can permanently damage a different drive. Never reuse settings based only on brand, capacity or VID/PID.

The [Innostor IS918M_GA case study](/usb-rescue/docs/05-innostor-is918m-ga-case-study.html) records one owner-reported successful repair. It is not a universal fix or proof of restored reliability. Third-party recovery executables are not included; see the [software source and verification policy](/usb-rescue/software/README.html).

## Verify the result

After a repair, verify the drive identity again. When data is backed up and the drive is stable, write and read a test file, eject safely, reconnect and read it again. A drive that previously failed or changed capacity needs further validation before reuse.

Follow the [validation checklist](/usb-rescue/docs/08-validation.html). Keep another copy of important files even when the drive appears to work again.

## About this guide

This page introduces the supplied USB Rescue project, whose documentation was expanded in the supplied write-protection v2 update. Its interactive interface supports English and Hindi; the [Hindi quick start](/usb-rescue/docs/09-hindi-quickstart.html) provides a separate walkthrough.

The portfolio integration checks navigation and wizard behavior. It does not establish that every repair procedure has been tested on physical devices. Read the project's [sources](/usb-rescue/docs/10-sources.html), [limitations](/usb-rescue/README.html) and [MIT license](/usb-rescue/LICENSE).
