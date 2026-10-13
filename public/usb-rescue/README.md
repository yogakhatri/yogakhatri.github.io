# USB Rescue · Fix Write-Protected Pendrives (and Other USB Problems)


> [!TIP]
> **MAIN PURPOSE — WRITE-PROTECTED USB RECOVERY**
> **[🔒 Fix Write Protection — interactive guided repair](write-protection.html)** · [📖 Every command, setting, and screenshot](docs/issues/write-protected.md) · [🧰 Innostor software & download details](software/README.md).
> The real 128 GB Innostor repair, including `IS918MPTool_GA_230908C` and the Low Level Format settings, is fully documented. **The tool is not universal.** [Original conversation vs guide: repair completeness audit](docs/repair-coverage-audit.md).

**अपनी USB समस्या चुनें → सुरक्षित जाँच करें → रिज़ल्ट के अनुसार अगला कदम उठाएँ।**  
**Write protection is the primary focus.** Pick your symptom → run safe checks → follow the correct next step.**

> [!IMPORTANT]
> **[▶ Start the guided troubleshooting wizard](index.html)** · [⚡ 2-minute quick start](docs/quick-start.md) · [📖 Complete troubleshooting map](docs/decision-tree.md) · [🇮🇳 हिंदी गाइड](docs/09-hindi-quickstart.md)
>
> To use the clickable wizard as a website, turn on **GitHub Pages** using the repository root (see [publish instructions](docs/11-publish-on-github.md)). On GitHub's source viewer, open `index.html` locally or use the Markdown guides instead.

> [!CAUTION]
> **Do not format or repair unique data without a verified backup.** Wrong-disk commands can wipe your computer. Repeated write tests can worsen failing flash memory. If a drive clicks, overheats, disconnects during copying, or holds irreplaceable data, **stop and prioritize recovery**.

## Choose your path

| Want to… | Go here |
|---|---|
| **Write-protected** pendrive (primary mission) | [Guided write-protection repair](write-protection.html) · [Full process](docs/issues/write-protected.md) |
| Fix a common issue **quickly** | [2-minute quick start](docs/quick-start.md) |
| **Not sure what is wrong?** Answer simple observation questions | [Start the no-guess diagnosis wizard](index.html) · [How it works](docs/diagnose-unknown-usb.md) |
| Already know your problem? Follow targeted steps | [Interactive symptom wizard](index.html) |
| Learn why a drive failed and compare diagnoses | [Complete decision tree](docs/decision-tree.md) |
| Work from a mobile browser in **Hindi** | [Hindi walkthrough](docs/09-hindi-quickstart.md) |
| Follow terminal commands for your OS | [Windows](docs/01-windows.md) · [macOS](docs/02-macos.md) · [Linux](docs/03-linux.md) |
| Recover a **controller-locked** drive (advanced) | [Controller recovery](docs/04-controller-recovery.md) |
| Understand the **real repaired 128GB Innostor drive** | [Case study](docs/05-innostor-is918m-ga-case-study.md) |

## Find your exact symptom

| Problem / symptom | Targeted walkthrough |
|---|---|
| **USB not detected anywhere** | [Not detected](docs/issues/not-detected.md) |
| USB detected but **not in File Explorer/Finder** | [Not showing in files](docs/issues/not-showing.md) |
| **Write-protected / read-only** | [Write protection](docs/issues/write-protected.md) |
| **RAW / unformatted / unsupported filesystem** | [RAW / unsupported](docs/issues/raw-unformatted.md) |
| **Format fails / Windows unable to complete format** | [Can't format](docs/issues/cannot-format.md) |
| **0 bytes / No Media / incorrect size** | [0 B / No Media](docs/issues/zero-capacity.md) |
| **Wrong or fake advertised capacity** | [Fake capacity](docs/issues/fake-capacity.md) |
| **Missing/deleted/corrupt files** | [Files and data](docs/issues/lost-files.md) |
| **Hidden files / shortcut-virus symptoms** | [Hidden files / malware](docs/issues/hidden-files-malware.md) |
| **Extremely slow / copy freezes** | [Slow USB](docs/issues/slow-usb.md) |
| **Disconnects randomly / USB error** | [Intermittent USB](docs/issues/disconnecting.md) |
| **Files >4GB won't copy** | [Large files / FAT32](docs/issues/large-files.md) |
| **USB works on Windows but not on Mac/Linux** | [Compatibility](docs/issues/compatibility.md) |
| **Bootable USB broken / multiple partitions** | [Bootable USB reset](docs/issues/bootable-usb.md) |
| **BitLocker / encryption / access denied** | [Encryption and permission](docs/issues/encrypted-access.md) |
| **External USB HDD/SSD problems** | [External disks](docs/issues/external-hdd-ssd.md) |
| **USB gets hot / physically damaged** | [Hardware damage](docs/issues/hardware-damage.md) |
| **Windows USB error 43 / unknown device** | [Error codes](docs/issues/error-codes.md) |
| **USB not recognized by Android phone/TV/OTG** | [Phone / TV compatibility](docs/issues/phone-tv-otg.md) |
| **Safely Remove / Eject fails** | [Cannot eject](docs/issues/cannot-eject.md) |
| **Bootable USB not in boot menu** | [Boot failure](docs/issues/usb-boot-failure.md) |
| **Repeated Scan and fix prompts** | [Recurring repair warning](docs/issues/recurring-repair.md) |

## Screenshots — main Write Protection Fix

![Main Write Protection repair on mobile](assets/preview-write-protection-mobile.png)

![Complete Write Protection wizard on desktop](assets/preview-write-protection-desktop.png)

## Other USB problems

![Mobile preview of the general USB troubleshooting wizard](assets/preview-mobile.png)

![The easy “I do not know my problem” diagnosis path](assets/preview-diagnosis-mobile.png)

## How this guide makes decisions

1. **Identify the device** (model + size + port). Verify you aren't selecting the system disk.
2. **Protect data**. If files matter and aren't backed up, use the preservation path, **not** format.
3. **Try reversible fixes first**: port, adapter, lock tab, OS policy, drive letter, filesystem compatibility.
4. **Inspect the exact symptom** with Windows Disk Management, macOS Disk Utility or Linux Disks/lsblk.
5. **Repair logical problems only when safe**; erase/repartition only with explicit data-loss consent.
6. **Escalate hardware/controller issues last**; the wrong MPTool can irreversibly brick a USB.
7. **Validate the result** through write/read, reconnect and full-capacity checks; replace degraded drives.

**Risk levels used throughout:** 🟢 Read-only inspection · 🟡 reversible change · 🔴 destroys USB data · ⚫ factory firmware / permanent-brick risk.

## What this project can and cannot fix

- It documents **common removable-storage failures** across Windows, macOS and Linux.
- It does **not** guarantee all physical hardware damage is recoverable, or recover lost encryption keys.
- Not every 'read-only' drive needs MPTool; some only need a drive letter or filesystem change.
- No controller manufacturing utility works for every USB brand/model, and NAND may already be failing.
- A drive that becomes writable again may still **not be reliable** for important files.

## Advanced: proven Innostor example (not a universal fix)

The original case involved **Innostor IS918M_GA**, USB VID:PID `24A9:205A`, Samsung TLC Flash ID `EC5E98AF84CD`. An ordinary disk attribute reset failed; the owner eventually reported success after an **IS918MPTool_GA_230908C** low-level-format recovery. Read the [exact case history](docs/05-innostor-is918m-ga-case-study.md), **not** copy those settings onto unrelated USB drives.

**Software:** [sources, checksums, and redistribution policy](software/README.md). The proprietary binary is **not included**: original publisher redistribution authorization and independently verified malware-free builds are not established.

## Read-only diagnostic scripts

Optional scripts inspect disks; they intentionally **never format, flash, or erase**.

```powershell
# Windows PowerShell 5.1+, in repository folder
powershell -NoProfile -File .\scripts\windows\usb-report.ps1
```
```bash
# Linux
bash scripts/linux/usb-report.sh
# macOS
bash scripts/macos/usb-report.sh
```

## Contribute / publish

- [How to publish the clickable GitHub Pages guide](docs/11-publish-on-github.md)
- [Suggest a new case / report a verified solution](CONTRIBUTING.md)
- [Security / third-party download policy](SECURITY.md)
- [Official documentation and evidence](docs/10-sources.md)
- **License:** [MIT for original text, scripts and web UI](LICENSE); third-party packages retain separate rights.

**GitHub Pages version:** no tracking, external JavaScript, sign-in, paid hosting or install required. This wizard runs entirely in the browser and **never executes disk commands**; users must verify steps on their own systems.
