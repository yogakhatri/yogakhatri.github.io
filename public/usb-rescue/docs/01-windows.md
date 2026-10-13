# 01 — Windows 10/11: progressive troubleshooting

**Legend:** ✅ no intended data deletion · ⚠️ setting change · 🔥 erases the selected USB. Back up first. Each stage should be tried **only if the preceding stage did not resolve the problem**.

## W1. Reconnect and inspect (✅)

1. Verify your files are backed up.
2. Check physical lock switch, USB port and hub; if microSD/SD, test another adapter.
3. Test creating a new folder on the USB drive.
4. Test the USB stick on another Windows/Linux/Mac computer if possible.
5. If it writes on another machine, focus on local Windows restrictions. If not, continue.

## W2. See physical disk identity and attributes (✅)

Open **Command Prompt as Administrator**. Type, one line at a time:

```cmd
diskpart
list disk
select disk N
detail disk
attributes disk
```

**Replace `N` with the freshly verified USB disk number from `list disk`.** Do not assume `1`. `detail disk` should match size/model and associated USB volumes.

Example readout from the recovered case:

```text
Current Read-only State : Yes
Read-only               : No
```

This indicates Windows has no DiskPart read-only flag set, while the storage stack still reports the disk read-only. Possible causes include device-side protection; **confirm on a second host**, rather than concluding NAND failure from this one output.

## W3. Clear disk and volume attributes (⚠️ reversible)

In the **same DiskPart session, after confirming selected disk**:

```cmd
attributes disk clear readonly
attributes disk
list volume
```

If `list volume` shows the USB as drive `G:`, select the volume by the **numeric volume number** (`V` below), *not* a guessed volume index:

```cmd
select volume V
attributes volume
attributes volume clear readonly
attributes volume
exit
```

Remove and reinsert the USB; test file creation. Windows disk-level and volume-level read-only flags are distinct. Removing these flags cannot override a genuine controller lock.

## W4. Try PowerShell disk attributes (⚠️ reversible)

Open **PowerShell as Administrator** (blue terminal, not `DISKPART>`):

```powershell
Get-Disk | Format-Table Number,FriendlyName,BusType,Size,IsReadOnly,IsOffline
Get-Disk -Number N | Format-List *
Set-Disk -Number N -IsReadOnly $false
Get-Disk -Number N | Format-List Number,FriendlyName,Size,IsReadOnly
```

Change `N` to the USB disk number from the **current** `Get-Disk` output. For users currently in **CMD**, launch PowerShell first by typing `powershell`, then paste the commands; or use:

```cmd
powershell -NoProfile -Command "Get-Disk | Format-Table Number,FriendlyName,BusType,Size,IsReadOnly"
```

If `Get-CimInstance Win32_DiskDrive` or `Get-PnpDevice` says **`Invalid class` / `0x80041010`**, this often indicates a broken/missing WMI class; it does *not* identify the USB controller. Prefer working `Get-Disk` and Device Manager, and investigate WMI separately. Do **not** reset the whole WMI repository just to diagnose a flash drive.

## W5. Check Windows policy / registry (⚠️ advanced OS setting)

Especially important if **multiple USB sticks** cannot be written on this Windows installation, but work elsewhere.

1. On Windows Pro/Enterprise/Education, run `gpedit.msc` (if available).
2. Open **Computer Configuration → Administrative Templates → System → Removable Storage Access**.
3. Inspect **Removable Disks: Deny write access** and **All Removable Storage classes: Deny all access**. They should not prohibit intended writing. Similar **User Configuration** settings may apply.
4. For managed devices, coordinate with your IT administrator rather than bypassing policy.
5. Check for BitLocker removable-drive policy, enterprise endpoint software and security restrictions.

If appropriate on an unmanaged PC, open Registry Editor (`regedit`) and inspect:

```text
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\StorageDevicePolicies
```

If the `WriteProtect` DWORD **already exists** and is `1`, back up that registry key first; change it to `0` **only if you own/control the computer**, then restart/retest. This key may not exist — **do not create it by default**. A registry edit cannot override NAND-level protection. Avoid indiscriminate registry cleaners.

## W6. Filesystem repair — only when device is writable (⚠️)

If the device is writable at the disk level but errors suggest filesystem corruption, consider **Properties → Tools → Error checking**. `chkdsk G: /scan` is an NTFS-focused example, **not appropriate for every USB format**; for exFAT/FAT32, use Windows GUI Error checking, or `chkdsk G:` for an initial read-only check. `chkdsk G: /f` *writes* changes, and therefore will fail if the USB is physically write-protected. Substitute the correct letter and take a backup first.

On drives already reporting **device-level read-only**, skip attempts to force repairs; they cannot write metadata.

## W7. Repartition/reformat after backup (🔥 destructive)

**Use ONLY if the drive allows writes and you accept complete loss of USB contents.** Choose File Explorer → right-click the USB → **Format → exFAT** for the simplest attempt. If the partition layout is damaged and a wipe is truly needed:

```cmd
diskpart
list disk
select disk N
detail disk
```

**Stop and double-check identity.** Only then:

```cmd
clean
create partition primary
format fs=exfat quick
assign
exit
```

`clean` removes partition information; it is **not a complete secure erase**. If it fails with `The media is write protected`, do not repeat the command. Go to controller diagnosis.

## W8. Diagnose the controller (✅), then factory recovery (🔥)

- **Device Manager → Disk drives → [USB device] → Properties → Details → Parent**. Look for `USB\VID_XXXX&PID_YYYY\...`.
- If not present, use **View → Devices by connection**, find the USB Mass Storage Device parent, then inspect **Hardware Ids**.
- Use **ChipGenius** (third-party) if you accept its security/provenance risks to identify controller model and Flash ID. VID/PID alone is **not enough** for safe MPTool selection.
- Follow [Controller-level recovery](04-controller-recovery.md). For the specific example, use the [Innostor case](05-innostor-is918m-ga-case-study.md).

## W9. Verify

- Remove/reinsert the USB; check `attributes disk` and `Get-Disk` again.
- Create and read back a small file; delete it; repeat on a second host.
- Follow [post-repair validation](08-validation.md).

**Sources:** [Microsoft DiskPart attributes](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attributes-disk) · [volume attributes](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attributes-volume) · [Set-Disk](https://learn.microsoft.com/en-us/powershell/module/storage/set-disk) · [Removable-storage policies](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-removablestorage).
