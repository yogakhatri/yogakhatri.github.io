# 03 — Linux: distinguish mount protection from hardware read-only

The commands here assume a typical Linux distribution with `util-linux`. Device names in examples (`/dev/sdX`, `/dev/sdX1`) are **placeholders**. An NVMe or mmc device uses different partition naming. Never blindly copy them.

## L1. Identify the exact drive and back up

```bash
lsblk -e7 -o NAME,PATH,SIZE,MODEL,TRAN,RM,RO,FSTYPE,MOUNTPOINTS
lsusb
```

Unplug/replug once and compare which device appeared. `lsusb` shows VID:PID; it **does not prove controller or NAND compatibility**. If needed inspect USB events:

```bash
sudo dmesg | tail -n 80
# or: journalctl -k -n 100 --no-pager
```

Check for `Write Protect is on`, `read-only`, I/O errors, disconnections or filesystem errors. Back up first if readable.

## L2. Inspect disk versus filesystem (read-only)

```bash
lsblk -o NAME,PATH,RO,FSTYPE,MOUNTPOINTS
sudo blockdev --getro /dev/sdX
findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS
```

- `blockdev --getro` returns **1** = Linux kernel block device is read-only; **0** = Linux kernel sees it writable.
- `findmnt` options containing `ro` mean the **filesystem is mounted read-only**, which may be a separate problem.
- A filesystem may remount itself `ro` after I/O errors. Read kernel logs before making repairs.

## L3. If block device reports writable but filesystem is mounted `ro`

1. Confirm backup and investigate cause (filesystem health, filesystem compatibility, permissions, automounter settings).
2. For a temporary `ro` mount caused by mount options, a remount may work **only after the underlying cause is resolved**:

```bash
# Only for a verified mount point; may fail when the filesystem is damaged
sudo mount -o remount,rw /media/USER/USB
```

Do not force a damaged filesystem to remain writable. Unmount it and run the **filesystem-specific** checker after understanding the consequences. Examples:

```bash
sudo umount /dev/sdX1
# For FAT32 if fsck.fat is installed:
sudo fsck.fat -n /dev/sdX1
# For exFAT if exfatprogs is installed:
sudo fsck.exfat -n /dev/sdX1
# For ext4, non-modifying inspection:
sudo e2fsck -n /dev/sdX1
```

`-n` checks without intentionally repairing and may have tool-specific limitations. Never run a repair on a mounted read-write filesystem. NTFS requires its own tooling, and Linux NTFS issues may be caused by unclean Windows shutdown/hibernation. Fix at the right source where possible.

## L4. If kernel block device itself is read-only (⚠️)

```bash
sudo blockdev --getro /dev/sdX
# Only after verifying the USB and backing up; changes a kernel flag, not NAND state:
sudo blockdev --setrw /dev/sdX
sudo blockdev --getro /dev/sdX
```

Some USB devices refuse this operation or revert to `1`. **This does not bypass true controller-level protection.** Check `dmesg` afterward and test on another PC. Avoid `hdparm` or vendor-specific commands unless you know the exact transport and documented effect.

## L5. Rebuild an ordinary USB partition (🔥 destructive)

**Only if the raw device is actually writable, data is backed up, and identity is verified repeatedly.** The following creates one exFAT partition. Depending on your distro, install `parted` and `exfatprogs` using the normal package manager **before** starting.

```bash
lsblk -e7 -o NAME,PATH,SIZE,MODEL,TRAN,RM,RO,FSTYPE,MOUNTPOINTS
sudo umount /dev/sdX1  # repeat for each mounted partition on this USB
# CHECK DEVICE AGAIN; COMMANDS BELOW DESTROY ITS PARTITION TABLE
sudo parted -s /dev/sdX mklabel gpt
sudo parted -s /dev/sdX mkpart primary 1MiB 100%
sudo partprobe /dev/sdX
lsblk /dev/sdX
sudo mkfs.exfat -n USBRECOVER /dev/sdX1
```

For removable boot media or legacy electronics, use a compatible partition scheme/filesystem instead. `parted`/`mkfs` won't repair a physically read-only device and may return I/O/write-protection errors.

## L6. Controller recovery

If Linux and another system both refuse raw writes, inspect controller and flash identity. Linux `lsusb` and `udevadm info --query=property --name=/dev/sdX` can assist identification, but controller-specific MPTools may require a **native Windows system**; do not assume Wine or a VM safely passes through vendor-specific USB commands.

Go to [controller diagnosis](04-controller-recovery.md), and [validation](08-validation.md) after any recovery.

**Reference:** [`blockdev` manual](https://man7.org/linux/man-pages/man8/blockdev.8.html).
