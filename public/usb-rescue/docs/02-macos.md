# 02 — macOS: Disk Utility and Terminal

> **Important:** On macOS, a volume mounted `read-only` can mean filesystem or permissions issues; it does **not** establish controller-level write protection. Manufacturer MPTools for USB controllers usually require Windows and still demand exact controller/NAND matching.

## M1. Safe checks

1. [Back up first](00-before-you-start.md).
2. Check SD adapter/lock switches, USB hub and ports.
3. Try another Mac or another operating system.
4. Check Finder **Get Info** for the volume's format and access. NTFS is typically read-only with macOS built-in support; this is a **format support limitation**, not a faulty USB.
5. Don't install unknown NTFS drivers or format the drive before copying your files.

## M2. Identify the physical USB (read-only diagnostics)

Open **Terminal**:

```bash
diskutil list external physical
diskutil list
```

Find the USB physical disk identifier (example **`/dev/disk4` only — never assume this ID**):

```bash
diskutil info /dev/diskN
system_profiler SPUSBDataType
```

Look for: `Device / Media Name`, removable/external status, `Read-Only Media`, `Read-Only Volume` (if reported), capacity, mount point and filesystem type. `diskutil info` fields vary by release.

For the mounted volume (example `/Volumes/MYUSB`):

```bash
mount | grep '/Volumes/'
```

`read-only` or `(read-only, ...)` on the mount means that **volume** is mounted read-only. Check format/health/device separately.

## M3. Disk Utility First Aid (may modify metadata)

1. Open **Applications → Utilities → Disk Utility**.
2. **View → Show All Devices**.
3. Select the USB *volume*; choose **First Aid**.
4. Repeat for container (if any) and physical device, following Apple's recommended inside-out order.
5. Retest writing. First Aid addresses filesystem/directory problems and **cannot repair a locked NAND controller**.

## M4. Erase after backup (🔥 destructive)

Only when you are **certain the USB is selected and not hardware write-protected**:

- Disk Utility → View → Show All Devices → select **physical USB** → Erase.
- Format: **exFAT** for Windows/macOS/Linux interoperability (Linux support depends on installed packages).
- Scheme: GUID Partition Map for modern general use; some legacy devices require Master Boot Record.

Terminal alternative (irreversible; replace both placeholders):

```bash
diskutil list external physical
# DOUBLE-CHECK /dev/diskN is the USB, not the macOS system disk
diskutil eraseDisk ExFAT USBRECOVER GPT /dev/diskN
```

If Disk Utility says the medium is read-only, don't loop through erase commands. Test another host, then follow [controller diagnosis](04-controller-recovery.md).

## M5. Validate and decide

Test creating a new file on the USB, eject/reconnect, read the file back, then [validate more thoroughly](08-validation.md). If it is read-only on other computers as well, suspect the hardware path; replacing the stick is often the safest outcome.

**Apple references:** [First Aid](https://support.apple.com/en-in/guide/disk-utility/dskutl1040/mac) · [Erasing external storage](https://support.apple.com/en-ie/guide/disk-utility/dsku365552c7/mac).
