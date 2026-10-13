# I do not know what is wrong with my USB / मुझे पता ही नहीं क्या खराबी है

**Start here:** [Guided questions in English and Hindi](../index.html). You do **not** need to know about partitions, controller chips, NAND, or file systems. The wizard uses observable results, not assumed causes.

## Fast track — no technical knowledge

1. Pick **Windows, macOS, Linux, or Phone/TV**.
2. Say whether important files are already backed up.
3. Click **I am not sure — help me find the problem** / **समस्या समझ नहीं आ रही — मुझे गाइड करें**.
4. Answer plain-language questions: **Does it appear in Files? Is there an error? Is it unusually hot?**
5. If you don't know, choose **Not sure / पता नहीं**. The guide opens a simple OS-specific observation instead of guessing.
6. Follow the suggested guide; it describes a **possible path, not a proven diagnosis**. Only advance when you understand the result.

## The most useful checks

| Observation | What to look at | What it might mean (not a diagnosis) |
|---|---|---|
| USB not shown in file manager | Disk Management / Disk Utility / Disks | Missing letter, unmounted volume, missing partitions, hardware issue |
| USB not in system disk utility | Try another port/computer; check system USB-device list | Cable, hub, port, power, controller or device problem |
| Disk utility says RAW, Unallocated, or asks to format | Note exact label and capacity; **do not format** | Unsupported, damaged or missing partition/filesystem |
| Disk utility shows 0 B / No Media | Verify on another computer | No accessible media; often a hardware/controller problem |
| Files open but cannot change | Note precise error; check filesystem and permissions | Write protection, macOS NTFS, mount mode or policy |
| USB gets very hot / damaged / clicking external HDD | Unplug | Physical hazard or failing media: stop DIY attempts |

## Where to check (read-only inspection)

### Windows

1. Press **Win + R**, run `diskmgmt.msc`.
2. Find the external USB by **capacity and model**, **not by an assumed disk number**.
3. Note: Healthy, RAW, Unallocated, No Media, 0 B, Online, or missing drive letter.
4. Do **not** click Initialize, New Volume, Clean, Format, CHKDSK, or Convert just to see if it helps.
5. If absent, open Device Manager → Disk drives / USB controllers; compare before/after insertion.

### macOS

1. Open **Disk Utility → View → Show All Devices**.
2. Locate the external physical device, note size and mounted volumes.
3. Optional Terminal: `diskutil list external physical` (lists, does not modify).
4. Do **not** select Erase or Partition during diagnosis.
5. A readable but non-writable NTFS device may be a format-compatibility issue, not failing flash.

### Linux

1. Open **Disks**, or run `lsblk -e7 -o NAME,SIZE,MODEL,TRAN,FSTYPE,RO,MOUNTPOINTS`.
2. Optionally check USB enumeration with `lsusb`.
3. Compare physical size, mount state and `RO` indicator.
4. Do **not** run `mkfs`, `fsck`, `wipefs` or `dd` just to identify the problem.

### Android / TV

1. Check the device's USB/OTG support and supported file systems.
2. Try a known-good USB on the same port; check for USB-power limitations.
3. Test the suspect USB on a computer if possible. Don't accept a format prompt until files are backed up.

## If every answer is “I don't know”

The wizard offers an **observation help screen** with OS-specific instructions and a **Copy observations** button. It collects only your manually selected answers; it doesn't scan devices or upload any data. Paste the summary when opening a GitHub issue or speaking to a technician. Omit device serial numbers, personal files and passwords.

**Stop and seek professional recovery** if unique data is still on a failing USB, or if there is heat, burnt smell, physical damage or repeated connection loss. No single repair path can guarantee a fix for every device.

[← Interactive diagnosis](../index.html) · [Complete decision map](decision-tree.md) · [Data preservation](issues/lost-files.md)
