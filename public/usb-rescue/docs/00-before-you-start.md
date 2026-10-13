# 00 — Before you start

**Use this page on all operating systems.** The single biggest risk is accidentally selecting a system disk or erasing the only copy of important files.

## Preparation checklist

- [ ] Copy every readable file from the USB drive to another physical device/cloud destination.
- [ ] Open some of the copied files to verify the backup is usable.
- [ ] Stop if data is unique, irreplaceable, or may need forensic recovery; get professional help.
- [ ] Identify the correct **physical device**, not just a drive letter or folder.
- [ ] Unplug all unrelated external drives to reduce misidentification risk.
- [ ] Inspect the USB stick, SD adapter, card reader or enclosure for a **physical lock switch**.
- [ ] Try another USB port **without a hub**, and another computer if available.
- [ ] For SD cards, try a different reader/adapter; their lock tab is often reader-enforced.
- [ ] On corporate/school-managed PCs, ask the administrator about removable-storage policies.
- [ ] Do not disable antivirus for an untrusted USB firmware tool.

## Identify the device safely

| System | Read-only identification command |
|---|---|
| Windows PowerShell | `Get-Disk | Format-Table Number,FriendlyName,BusType,Size,IsReadOnly` |
| Windows DiskPart | `list disk` then `select disk N` then `detail disk` |
| macOS | `diskutil list external physical` then `diskutil info /dev/diskN` |
| Linux | `lsblk -e7 -o NAME,SIZE,MODEL,TRAN,RM,RO,FSTYPE,MOUNTPOINTS` |

**Disk numbers and Linux device names are not persistent.** A pen drive which was `Disk 1` or `/dev/sdb` yesterday may have a different identity today. Compare size, model, transport (USB), and disconnection/reconnection events.

## Three different reasons a USB looks read-only

1. **Filesystem / mount:** A volume was mounted `ro`, a damaged filesystem forced read-only, or permissions prevent writing to a particular folder. A Linux or macOS read-only mount is not equivalent to a flash controller lock.
2. **OS / policy / attribute:** Windows read-only disk or volume flag, removable-storage policy, security software, BitLocker-related restrictions, or permissions.
3. **Device / hardware:** SD adapter lock, malfunctioning USB bridge, flash memory errors, controller firmware put the NAND into read-only protection, or failing hardware.

A message saying "write protected" **does not uniquely distinguish these causes**.

## Test the right thing

If the volume is visible and no irreplaceable data remains there, create a tiny, ordinary text file in the root of the USB (not a system-protected folder). Delete it again. If creation fails, record the **exact error**. Do **not** overwrite raw disk sectors for a first test.

## Do not do these things

- Never hardcode `Disk 1` or `/dev/sdb` into an automated destructive script.
- Don't execute `clean`, `dd`, `diskutil eraseDisk`, `wipefs`, `mkfs`, or MPTool until the backup and disk identity are confirmed.
- Don't use `clean all` / full-device zeroing to try to force a controller out of a hardware lock; it won't bypass it and causes needless wear when writable.
- Don't use random "write-protection remover" executables, disabling your security software to make them run.
- Don't confuse **Windows CMD**, **PowerShell**, **DiskPart**, **macOS Terminal** and a **Linux shell**. Their commands differ.

## When to stop and replace the stick

If it remains read-only on two computers, the manufacturer has no supported recovery, exact NAND/controller compatibility cannot be established, or factory recovery fails, replacement is typically safer. If an MPTool does succeed, treat the stick as **untrusted for important files** until extensive validation, and ideally retire it from critical use.

Next: [Windows](01-windows.md) · [macOS](02-macos.md) · [Linux](03-linux.md)
