# 10 — References and evidence policy

These sources support command syntax, tool feature names and UI guidance. Reference links are **not blanket endorsements of downloads** and may change.

## Official OS command and repair references

- Microsoft: [DiskPart attributes disk](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attributes-disk)
- Microsoft: [DiskPart attributes volume](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attributes-volume)
- Microsoft: [DiskPart main reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/diskpart)
- Microsoft: [Set-Disk (`-IsReadOnly`)](https://learn.microsoft.com/en-us/powershell/module/storage/set-disk)
- Microsoft: [Group Policy / removable disks deny-write policy](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-removablestorage)
- Apple: [Disk Utility repair / First Aid](https://support.apple.com/en-in/guide/disk-utility/dskutl1040/mac)
- Apple: [Erase / initialize external drive](https://support.apple.com/en-ie/guide/disk-utility/dsku365552c7/mac)
- Linux: [util-linux `blockdev` manual](https://man7.org/linux/man-pages/man8/blockdev.8.html)
- Linux: [util-linux `lsblk` manual](https://man7.org/linux/man-pages/man8/lsblk.8.html)
- Linux: [util-linux `findmnt` manual](https://man7.org/linux/man-pages/man8/findmnt.8.html)
- Flash test: [F3 official source](https://github.com/AltraMayor/f3)

## Advanced controller references

- Innostor IS918M / IS818 [MPTool user manual mirrored with older controller package](https://pliki.elektroda.pl/1085470%2Cinnostor_is918_mptool_200325b.html): explains MP Mode, low/high-level format, Normal Detection, Full Scan 1, and optimization settings. **The linked older tool version is not a substitute for the exact recovered-case package.**
- [FlashBoot Innostor iFlash database](https://flashboot.ru/iflash/innostor/): community lookup, verify independently.
- [IS918MPTool_GA_230908C historical package listing](https://flash.itho.cn/MPTool/Innostor/IS918/IS918MPTool_GA_230908C): index/archive details; historically payment-gated.

## Firsthand case study evidence

The specific controller identity, Windows command errors, software names, settings, and eventual reported success in [case study](05-innostor-is918m-ga-case-study.md) were taken from screenshots and the user's confirmations during the repair conversation. Claims are carefully split between:

- **Observed**: direct UI/status or command output;
- **Reported**: user's post-repair success;
- **Inferred / possible**: likely underlying hardware mechanism, not independently verified by NAND microscopy or vendor diagnostics.

The exact photo set is intentionally **not republished**, because the screenshots contain device serials, folder names and on-screen personal context. Contributors may add **properly redacted, consented** screenshots in future.

## Document update policy

Commands and legal/security claims should be rechecked when operating systems, USB drivers or controller tooling change. Verify against the relevant vendor documentation; do not replace a source with an SEO mirror merely because it has a prominent download button.

## Further official references used for the expanded troubleshooting guide

- Microsoft: [Disk Management in Windows](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/disk-management-in-windows): partitions, drive letters, format, warnings.
- Microsoft: [`chkdsk` parameters](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk): read-only checks versus repairs.
- Apple: [If your Mac can't save files to an external drive](https://support.apple.com/en-in/101830): format compatibility, permissions and Time Machine usage.
- Apple: [Repair a storage device in Disk Utility](https://support.apple.com/en-in/guide/disk-utility/dskutl1040/mac): First Aid's capabilities/limits.
- Apple: [Erase / reformat storage](https://support.apple.com/en-in/guide/disk-utility/-dskutl14079/mac): backup and correct physical-device selection.
- GNOME: [Manage volumes and partitions](https://help.gnome.org/gnome-help/disk-partitions.html): Linux GUI paths.
- F3 project: [Official full-capacity flash verification](https://github.com/AltraMayor/f3): `f3write` / `f3read`; `f3probe --destructive` erases data.

**Scope note:** These documents support OS commands, GUI navigation and validation methodology. They do not verify an exact current third-party MPTool download or grant binary redistribution rights.
