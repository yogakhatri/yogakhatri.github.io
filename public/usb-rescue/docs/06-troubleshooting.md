# 06 — Troubleshooting matrix

| Symptom or message | Likely layer / next step |
|---|---|
| `The disk is write protected` | Check OS attribute, policy, filesystem, alternate host; then controller if persistent. |
| Disk Management Format/Delete greyed out | Check selected volume and device read-only flags; not enough to diagnose hardware alone. |
| `Current Read-only State: Yes` + `Read-only: No` | Some underlying layer reports read-only despite cleared DiskPart flag; cross-host and identify controller. |
| `Current Read-only State: Yes` + `Read-only: Yes` | Try `attributes disk clear readonly`; re-read flags; may still have device-side protection. |
| `Get-Disk IsReadOnly: True` after Set-Disk | Reported status persists; check another host. |
| CMD: `'Get-CimInstance' is not recognized` | You are in **CMD**, not PowerShell; run `powershell` first. |
| CMD: `'clear' is not recognized` | Use `cls` to clear CMD display; `clear` is a Unix shell command. |
| PowerShell `Invalid class` `0x80041010` | WMI class/repository problem, not proof of USB controller fault; use working `Get-Disk` or Device Manager. |
| Windows `chkdsk /f` refuses a read-only USB | It needs writes for repair; resolve device/OS lock or stop. |
| Linux `mount: read-only filesystem` | Distinguish `findmnt ro` from `blockdev --getro 1`; inspect filesystem/kernel errors. |
| Linux `blockdev --setrw` fails or reverts | Kernel/device may still enforce read-only; test second host, controller diagnosis. |
| macOS Disk Utility Erase disabled/fails | Inspect `diskutil info`, filesystem support, hardware condition; do not loop erase. |
| exFAT works in Windows but not Linux | Check exFAT support / exfatprogs and mount diagnostics. |
| Mac sees NTFS USB but cannot write | Native macOS NTFS write support is limited; backup then choose cross-platform format, not MPTool. |
| USB missing or shows 0 bytes | Try another port/host, inspect Device Manager/lsusb/dmesg; controller or NAND may be badly damaged. |
| Flash controller tool shows no detected slots | Wrong tool/driver/controller mode/unsupported flash possible; **do not Start** or force random profiles. |
| Tool shows similar but wrong NAND ID | Stop; do not flash a guessed profile. |
| Vendor MPTool shows red FAIL | Save error code/log and stop; don't repeatedly retry without meaning of error. |
| MPTool runs and shows elapsed time | Check explicit PASS + post-reconnect write/readback; elapsed time is not proof. |
| USB works briefly then returns read-only | Strong replacement/retirement signal; copy data immediately. |
| Antivirus warns about firmware executable | Quarantine/stop and validate publisher, hash and provenance; don't disable protections. |
| Device number differs after replug | Expected; re-identify by model/size every time. |
| Format completes but copied files become corrupt | Test entire usable capacity; potential failing/counterfeit NAND; retire. |

## What to include when requesting help

- Operating system/version and whether PC is company/school-managed.
- USB brand, stated size, actual size, port/adapter info.
- Exact error text and **where it occurs**.
- Read-only flags/commands, and results on a second host.
- For advanced recovery: **controller + Flash ID + firmware + tool version**.
- Any MPTool explicit PASS/FAIL and error codes.
- Redact serial numbers, usernames, private filenames, paths and drive contents.

## False shortcuts to avoid

- `diskpart clean` cannot force writes onto hardware-locked flash.
- A registry `WriteProtect=0` is irrelevant when Windows policies or the NAND controller enforce the restriction.
- Deleting/changing USB drivers at random is not a normal fix for persistent device-side protection.
- Firmware/MPTools are not generic "USB formatting apps".
- Single small file tests cannot detect all faulty or fake-capacity flash.
