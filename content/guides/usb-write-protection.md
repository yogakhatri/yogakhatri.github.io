---
{
  "slug": "usb-write-protection",
  "seoTitle": "Fix a Write-Protected USB Drive Safely",
  "title": "Fix a write-protected USB: checks, commands and repair limits",
  "description": "A staged write-protection guide for Windows, macOS and Linux, with original screenshots, backup checks and a controller-specific repair case.",
  "platform": "Windows · macOS · Linux",
  "category": "Troubleshooting",
  "tags": [
    "USB",
    "Write protection",
    "Data safety"
  ],
  "difficulty": "Beginner to advanced",
  "risk": "Inspection first; filesystem and controller recovery can erase data",
  "published": "2026-10-12",
  "updated": "2026-10-12",
  "related": [
    "usb-troubleshooting"
  ],
  "image": "/usb-rescue/assets/real-case/01-windows-readonly.webp",
  "imageAlt": "Windows showing the write-protected USB error in the supplied repair case.",
  "action": {
    "label": "Start write-protection diagnosis",
    "href": "/usb-rescue/write-protection.html#wp-guide"
  }
}
---

> [!CAUTION]
> Protect important files before repair. The controller recovery result was reported by the owner; the final settings and post-repair durability were not independently verified.

[Review the repair coverage audit](/usb-rescue/docs/repair-coverage-audit.html) to distinguish observed, attempted and suggested steps.

> **MAIN REPAIR GUIDE · /usb-rescue/write-protection.html** · [▶ Open the interactive Write Protection Fix wizard](/usb-rescue/write-protection.html) · [🇮🇳 हिन्दी स्टेप-बाय-स्टेप](/usb-rescue/docs/write-protection-hindi.html)
>
> This is the primary reason this project exists. All 22 symptom guides remain available, but this route covers the **owner-reported repair journey**, with checks first and controller firmware recovery as a **last resort**.

**“The disk is write protected”** means the operating system cannot write to the device. Deleting files, formatting, CHKDSK repairs, or Disk Management options can be disabled. It can be caused by an SD adapter lock, filesystem limitations (e.g. Mac + NTFS), Windows/enterprise policy, attributes, file permissions, hardware failure, or the USB controller enforcing read-only mode. **None of the symptoms by itself proves a particular cause.**

## ⚡ Quick path — 2 to 5 minutes

1. **Protect data.** Back up readable files; **don't format** before backups. If the USB overheats, disconnects repeatedly, or contains the only copy of important files, **stop writes**.
2. **Check physical lock.** SD/microSD adapters may have a LOCK switch. Most ordinary USB flash drives do not. Reinsert the device into a direct USB port, not a suspect hub.
3. **Try a second computer.** If only one PC blocks writing, inspect OS permissions and policy. If several hosts reject writes, suspect hardware/controller, but verify first.
4. **Windows GUI:** `Win + R` → `diskmgmt.msc` → identify USB by **size**. Record whether volume is Healthy, RAW, Unallocated or No Media. Observe grayed-out Format / Delete options. **Don't assume Disk 1; don't click Format yet.**
5. **Windows Admin CMD:** run the diagnostic below. If `Read-only: Yes`, try `attributes disk clear readonly` and recheck; if `Current Read-only State: Yes` and `Read-only: No`, this basic flag is not the blockage.
6. **Still locked?** Continue through [Step 2: advanced OS fixes](#stage-b-windows-flags-permissions-and-policy). Only **after backup, cross-host tests and controller identification**, consider [manufacturer controller recovery](#stage-d-manufacturer-controller-tool-last-resort).

## Stage A — Detect safely and understand the error

**A1. Confirm volume vs hardware disk.** On Windows, This PC → USB drive letter (`G:` was used in the real case). In Disk Management, confirm physical disk size and which partition contains that volume. Other OSes have their own steps below.

**A2. Check if the error is truly disk write protection.** Attempt a harmless small folder **only if data is backed up and a write test is safe**. If the error is **Access Denied** on a particular folder but other folders are writable, investigate NTFS access controls rather than reflashing the USB. If Windows blocks **every external USB** but they work elsewhere, check group policy / endpoint controls.

**A3. If the drive is RAW, No Media, 0 bytes, disconnecting or making unusual noises**, follow the dedicated [RAW](/usb-rescue/docs/issues/raw-unformatted.html), [0 bytes](/usb-rescue/docs/issues/zero-capacity.html), [disconnecting](/usb-rescue/docs/issues/disconnecting.html) or [physical damage](/usb-rescue/docs/issues/hardware-damage.html) flow rather than assuming controller flash will fix it.

## Stage B — Windows flags, permissions and policy

### B1. DiskPart disk attributes (read-only inspection)

In **CMD or Windows Terminal as Administrator**, type *one line at a time*:

```cmd
diskpart
list disk
select disk N
detail disk
attributes disk
```

`N` is the verified **current disk number for your USB**. Compare size, type and volumes via `detail disk`. It can change whenever you reconnect. **Never copy `select disk 1` from someone else’s screenshot.**

| Current Read-only State | Read-only | Meaning / next check |
|---|---|---|
| `No` | `No` | Disk flag not responsible; check permissions, policy, filesystem. |
| `Yes` | `Yes` | Basic disk read-only flag may be involved; clear it and retest. |
| `Yes` | `No` | Attribute flag is clear but storage stack still reports read-only; test other host / device controller. **Not definitive proof of NAND failure.** |
| `No` | `Yes` | Recheck current selection/output; flags are inconsistent in this moment. |

![Real DiskPart result from this recovery: Current Read-only State Yes, Read-only No](/usb-rescue/assets/real-case/01-windows-readonly.webp)

### B2. Clear Windows disk flag (non-destructive setting)

Only **after confirming the target disk** in B1:

```cmd
attributes disk clear readonly
attributes disk
exit
```

Reconnect the USB, then recheck. This cannot reverse controller-enforced write protection.

### B3. Clear volume flag (when relevant)

Back in DiskPart:

```cmd
diskpart
list volume
select volume V
attributes volume
attributes volume clear readonly
attributes volume
exit
```

Choose `V` from the **USB’s numeric volume entry**, cross-checking its letter, label, filesystem and size. A disk attribute and a volume attribute are **different**. If neither is set, stop repeating the commands.

### B4. PowerShell — do not paste its commands inside `DISKPART>`

Open **PowerShell as Administrator**, or type `powershell` in Admin CMD first:

```powershell
Get-Disk | Format-Table Number,FriendlyName,BusType,Size,IsReadOnly,IsOffline
Get-Disk -Number N | Format-List Number,FriendlyName,BusType,Size,IsReadOnly
Set-Disk -Number N -IsReadOnly $false
Get-Disk -Number N | Format-List Number,FriendlyName,Size,IsReadOnly
```

**Substitute `N` with a freshly verified USB disk number.** If still read-only, stop repeating. In the real case `Get-CimInstance Win32_DiskDrive` and `Get-PnpDevice` returned `Invalid class (0x80041010)` — a Windows WMI problem, **not proof the USB failed**; working `Get-Disk` and graphical Device Manager supplied the necessary information instead.

### B5. Group Policy, BitLocker, and system restrictions

**Especially when the USB works on another PC:** Open `gpedit.msc` (on supported Windows editions) → **Computer Configuration → Administrative Templates → System → Removable Storage Access**; inspect **Removable Disks: Deny write access** and **All Removable Storage classes: Deny all access**. Also inspect **User Configuration**. On work/school PCs, ask the administrator; do **not bypass intentionally enforced security policies**. Also review **BitLocker → Removable Data Drives**, enterprise endpoint software, and USB security products. Policies can disallow writing to unencrypted removable disks. [Microsoft policy references](/usb-rescue/docs/10-sources.html).

### B6. Registry `WriteProtect` — conditional, not a universal fix

Open Registry Editor (`regedit`) and inspect the key **only on an unmanaged PC you control**:

```text
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\StorageDevicePolicies
```

If the `WriteProtect` DWORD **already exists** and equals `1`, back up the key, change to `0`, restart and retest. If the key is **absent**, do **not create it just because a video tells you to**. Registry edits cannot repair failed NAND or bypass enforced enterprise policy.

### B7. Filesystem, access permissions and Windows Error Checking

- Mac opens NTFS files but will not write by default? See the [macOS branch](#stage-c-macos-and-linux). That is not proof of a dying pendrive.
- Only a particular folder gives **Access denied**? Check ownership and NTFS Security permissions. Do **not** take ownership of encrypted/managed media without authorization.
- **Error Checking / CHKDSK cannot repair a drive that refuses all writes.** `chkdsk G:` is a check; `chkdsk G: /f` **changes filesystem metadata**. Replace `G:` with the actual USB drive letter and run writes only after backups and confirming hardware is writable.
- Formatting is **not a write-protection remover**. Use it only after backups **if the drive has become writable** or to address a supported filesystem problem. On a writable flash drive, try Explorer → right-click → Format → exFAT. To reset a damaged partition layout only on a correctly identified writable target:

```cmd
diskpart
list disk
select disk N
detail disk
```

**STOP — verify USB model, capacity and volume again.** If truly safe to erase:

```cmd
clean
create partition primary
format fs=exfat quick
assign
exit
```

**`clean` deletes partition structures.** Never run against internal/system disk or a USB with unique unbacked data. If `clean` reports media write protected, retrying it cannot solve the controller lock.

## Stage C — macOS and Linux

### macOS (read-only checks first)

1. **Disk Utility → View → Show All Devices**. Select the **physical USB**; inspect file system and write permissions.
2. **NTFS is read-only by default on macOS**: if Windows writes correctly, copy files elsewhere and choose a supported cross-platform filesystem (exFAT) only when you accept erasure; do not attempt controller flashing.
3. Terminal diagnostic:

```bash
diskutil list external physical
diskutil info /dev/diskN
```

Replace `diskN` with the verified *external physical* disk. Check `Read-Only Media`, `Read-Only Volume`, `File System Personality` and mount details. `diskutil verifyVolume /dev/diskNs1` may inspect compatible filesystem errors; avoid repairs/erases without backups.
4. If the media itself reports read-only and also fails on a second computer, return to [controller identification](#stage-d-manufacturer-controller-tool-last-resort). Vendor Innostor MPTools generally run on Windows, **not on macOS**.

### Linux (distinguish mounted read-only from hardware read-only)

```bash
lsblk -e7 -o NAME,SIZE,MODEL,TRAN,FSTYPE,RO,MOUNTPOINTS
findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS
sudo blockdev --getro /dev/sdX
sudo dmesg --ctime | tail -n 60
```

Replace `/dev/sdX` with the **verified USB whole disk**, never an internal disk. `findmnt` options containing `ro` mean the **filesystem mount** is read-only; `blockdev --getro` checks block-device state. The kernel may switch to read-only because of I/O errors: **never force a bad drive read-write**. NTFS permissions / unsupported filesystem drivers can cause a mount-level block too. If the block layer reports protection across hosts, follow hardware/controller diagnosis. Do not run `mkfs` or `dd` as a write-protection shortcut.

## Stage D — Manufacturer controller tool (LAST RESORT)

> ⚫ **DESTRUCTIVE FACTORY OPERATION.** Back up all readable data, identify **controller model AND NAND Flash ID**, and confirm independently matching tool/firmware. A wrong vendor MPTool can permanently brick a drive. A previous lock often signals aging NAND; even a “fixed” drive is **not trustworthy for sole-copy important data**.

### D1. Determine physical USB controller

**Windows Device Manager** → **Disk drives** → USB device → **Properties → Details → Parent**. Look for `USB\VID_XXXX&PID_YYYY\...`. If you only see `USBSTOR\Disk...` under Hardware IDs, that may be the **disk interface**, not the parent USB hardware ID. Choose Parent or use **View → Devices by connection** to inspect the USB Mass Storage Device’s Hardware IDs.

![Actual USB Parent value used in this repair (VID 24A9 PID 205A)](/usb-rescue/assets/real-case/02-device-parent.webp)

For exact controller and NAND, optionally run **ChipGenius** from a reputable source, after checking security provenance. ChipGenius is a **third-party binary**, not an OS-native utility.

![ChipGenius identifying Innostor IS918M_GA and Samsung Flash ID; serial number hidden](/usb-rescue/assets/real-case/03-chipgenius.webp)

### D2. Real-world exact-match example — not for other pendrives

| Field | User’s successful 128 GB repair |
|---|---|
| USB VID/PID | `24A9 / 205A` |
| Controller | **Innostor IS918M_GA** |
| Firmware string | `13008SO3K_4G6003` (observed) |
| Flash ID | **`EC5E98AF84CD`** (Samsung TLC) |
| Correct utility | **`IS918MPTool_GA_230908C`** |
| Executable | `IS918MPTool.exe` |
| Other program tested | **APTools 2018-11-12 — WRONG**, slots empty, do not use |

**[📥 Software download sources and verification](/usb-rescue/software/README.html)** · [Direct community USBDev download endpoint (NOT verified live)](https://www.usbdev.ru/?wpfb_dl=10274) · [FlashBoot controller/tool matching database](https://flashboot.ru/iflash/innostor/).

**Important:** a matching VID/PID alone is insufficient; same controller family and NAND information must agree. The downloaded binary is **not bundled** because redistribution permission is unverified. Avoid paywall traps, redirect chains and unknown executables. [Software guidance](/usb-rescue/software/README.html).

**Hardware-profile discrepancy to double-check:** ChipGenius displayed raw flash ID `EC5E98AF84CD`, while the MPTool setting screenshot displayed a chip profile ending `EC1E98AF84CD`. They are **not textually identical**. The recovered example does not prove those labels are interchangeable on other devices. Do **not** manually force the pictured profile when your NAND differs; confirm the mapping with the correct vendor documentation or a knowledgeable technician.

### D3. What actually fixed the drive (with screenshots)

1. Extract independently verified `IS918MPTool_GA_230908C` archive. Expected: `IS918MPTool.exe`, `IS918MPTrigger.exe`, `Configuration/`, `DGBin/`, `FormatAgent.exe`.
2. Disconnect **other external storage**. Open `IS918MPTool.exe` as Administrator; select **Semi-Finished Product** (if prompted). `确定` means OK. **Not** `Test Stand`.
3. Confirm the pendrive appears in **one slot** and controller/NAND/capacity is plausible. **No populated slot? STOP.**

![Correct IS918MPTool application detecting the compatible USB](/usb-rescue/assets/real-case/04-inno-detected.webp)

4. `MP Mode`; keep **Auto MP unchecked**. Preserve a screenshot of default values. **Do not change VID/PID, ECC, Manual Flash, capacity, Flash profile, firmware paths**, or force modes without controller documentation.
5. The first **High Level Format** run showed time and bad blocks, but **did not independently unlock** the drive. Time/counters alone are **not proof of PASS**.

![First high-level run, not independent proof of success](/usb-rescue/assets/real-case/06-first-run.webp)

6. For **this exact controller/NAND case**, in **Setting → Flash Setting**, the reported-success configuration was:

| Option | Selection |
|---|---|
| **Optimize** | `Speed Optimize` |
| **Scan Mode** | `Low Level Format` |
| **LLF Check** | `Normal Detection` (if available) |
| **Scan Level** | `Full Scan 1` |
| **ECC** | `Default` |
| **SLC Mode** | **unchecked** |
| **Quick Sort** | **unchecked** |
| **Only Detect OBB** | **unchecked** |
| **Manual Flash** | **unchecked** |

![Real MPTool settings screenshot showing Speed Optimize; later scan-level selection was reported in conversation, not shown here](/usb-rescue/assets/real-case/05-low-level-settings.webp)

7. Save settings. Confirm the correct USB slot again. Start MP **only if the compatibility evidence is strong and destructive risk accepted**. Wait for completed status; don't unplug. A red FAIL/code means **STOP** and document the error; don't repeatedly flash.
8. Once explicitly complete, close MPTool → unplug → reconnect. Check DiskPart flags and **real write/read/delete** tests. The owner reported **the pendrive was fixed after this low-level MP run**. We do not have a separate post-repair diagnostic screenshot. The tool result alone must **not** be represented as proof of long-term NAND health.

### D4. What about another controller?

**Do not use Innostor’s tool on Phison, SMI/Silicon Motion, Alcor, Chipsbank or unknown controllers.** First identify compatible controller + NAND and obtain a matching factory tool from a defensible source; if none is verifiable, replace the USB. There is **no universal “remove write protection” firmware**.

## Stage E — After recovery, confirm it REALLY writes

1. Windows `diskpart` → `list disk` → `select disk N` → `attributes disk` should no longer show a persistent read-only state. Check **the current disk identity again**.
2. Copy a disposable file, read it, delete it. Unplug safely and repeat. Repeat on another host.
3. On an empty writable USB, do a proper **full-capacity write/read verification** if appropriate. Do not overwrite valuable data during testing. Check controller health and intermittent failures.
4. **Do not entrust irreplaceable data to a previously controller-locked USB.** Repeat failures → retire/replace.

## For beginners: where to go next?

- [▶ Interactive write-protection wizard (all stages, choose ‘fixed / not fixed’)](/usb-rescue/write-protection.html)
- [Full real Innostor case report](/usb-rescue/docs/05-innostor-is918m-ga-case-study.html)
- [Verified source and software licensing notes](/usb-rescue/software/README.html)
- [Windows complete commands](/usb-rescue/docs/01-windows.html) · [macOS](/usb-rescue/docs/02-macos.html) · [Linux](/usb-rescue/docs/03-linux.html)
- [Validate after repair](/usb-rescue/docs/08-validation.html)
