# 📍 Complete decision map / हर यूज़र के लिए सही रास्ता

**Use this when you want to understand *why* each branch exists, rather than trying random commands.**

**Can’t name your issue?** Follow the [observation-first yes/no/unsure diagnostic path](diagnose-unknown-usb.md). The web wizard asks what you see before selecting a possible troubleshooting guide.

```mermaid
flowchart TD
  A[Start - USB has a problem] --> B{Important data not backed up?}
  B -->|Yes| S[STOP destructive steps. Back up / professional recovery]
  B -->|No or safely backed up| C[Check lock switch, port, cable, another computer]
  C --> D{Physical USB device detected?}
  D -->|No| E[Detection path: Device Manager / Disk Utility / lsusb]
  E --> F{Visible on another port or computer?}
  F -->|No| G[Likely hardware or bridge fault; repair/replace]
  F -->|Yes| H[Host / driver / adapter issue]
  D -->|Yes| I{Volume visible in Files / Finder?}
  I -->|No| J[Drive letter, mount, partition, unsupported filesystem]
  I -->|Yes| K{Can make and read a small file?}
  K -->|Yes| L{Actual problem?}
  L --> M[Speed, corruption, size, large files, malware, bootable, compatibility]
  K -->|No| N{Specific error?}
  N -->|Write protected| O[Disk / volume readonly / policy / filesystem / device state]
  N -->|RAW or format prompt| P[Filesystem damage / wrong format]
  N -->|Access denied| Q[Permissions, encryption, policies]
  O --> R{Works on another computer?}
  R -->|Yes| U[Fix local OS / format compatibility]
  R -->|No| V[Hardware or controller investigation - final resort]
  J --> W[Resolve volume without formatting if data matters]
  P --> W
  Q --> W
  M --> X[Verify write/read + persistence + real capacity]
  U --> X
  W --> X
  V --> Y{Exact controller/NAND tool and acceptable risk?}
  Y -->|No| G
  Y -->|Yes| Z[Advanced factory reset, destructive, no guarantee]
  Z --> X
  X --> AA{Tests pass?}
  AA -->|Yes| AB[Use cautiously; do not trust formerly failed media]
  AA -->|No| G
```

## Risk and correct sequence

| Level | Examples | Data impact |
|---|---|---|
| 🟢 Inspect | Disk Management, Device Manager, `lsblk`, `diskutil list`, status query | No intentional changes |
| 🟡 Change | Assign drive letter, clear software read-only flag, remount, fix permissions | Usually reversible; may still affect access |
| 🟠 Repair | `chkdsk /f`, `fsck`, Disk Utility First Aid | Metadata may be modified; **backup first** |
| 🔴 Erase | Format, partition reset, DiskPart `clean`, `diskutil eraseDisk`, `mkfs` | Removes partition/filesystem data |
| ⚫ Factory | Innostor/Phison/SMI/Alcor/other manufacturer MP tools | Firmware/NAND changes, may **brick** device |

## Key diagnoses often confused

- **Unallocated** ≠ **No Media**. Unallocated often means no partition; No Media can mean controller sees no usable storage.
- **RAW** ≠ **blank**. It may hold recoverable data and should not be formatted before data recovery.
- **Read-only mount** ≠ **read-only flash controller**. Examine both host flags and cross-machine behavior.
- **NTFS on macOS** can be intentionally nonwritable without any hardware failure.
- **Fake capacity** ≠ **normal advertised-size difference**. 128 GB decimal typically displays around 119 GiB; that alone isn't fraud.
- **Bootable USB showing multiple partitions** isn't automatically broken; it may be the deliberate boot layout.
- **Error 43** isn't proof of a NAND fault; it can be a cable, USB-port, enumeration or device issue.
- **USB SSD/HDD** recovery differs from plain flash sticks; do **not** apply stick-specific MPTool blindly.

## Exit conditions

If tests show growing read errors, repeated disconnections, changed capacity, uncorrectable faults or recurring write protection, **retire the hardware**. The guide aims for safe diagnosis, not false repair guarantees.

[Start interactive wizard](../index.html) · [All symptoms](../README.md#find-your-exact-symptom)
