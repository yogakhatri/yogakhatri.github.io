# 05 — Real case: Innostor IS918M_GA, 128 GB, VID 24A9 / PID 205A

**[▶ Try the guided Write Protection Fix](../write-protection.html)** · **[Complete actual Windows-to-MPTool walkthrough + screenshots](issues/write-protected.md)** · **[Software links](../software/README.md)**

> **Case study, not universal instructions.** This documents one user-reported successful recovery. The observed settings apply **only after you independently confirm the exact compatible controller/NAND and trustworthy software**. Do not assume another drive with the same size, brand, or VID/PID is compatible.

## Device evidence (recorded before factory repair)

| Field | Observed |
|---|---|
| Windows volume | `G:` (letter changes by computer) |
| Advertised capacity | 128 GB |
| Windows reported size | 126,667,980,800 bytes (~117.97 GiB) |
| Windows bus | USB |
| Windows DiskPart | `Current Read-only State: Yes`; `Read-only: No` |
| Windows PowerShell | `Get-Disk` showed `IsReadOnly: True` |
| USB VID / PID | `24A9 / 205A` |
| Controller vendor | **Innostor** |
| Controller part | **IS918M_GA** |
| Reported firmware | `13008SO3K_4G6003` (transcribed from ChipGenius screenshot; confirm your own output) |
| Flash ID (ChipGenius) | **`EC5E98AF84CD`** |
| Flash description | Samsung, TLC, 2 CE / single channel |
| ChipGenius | v4.21.0701 |
| MPTool | **`IS918MPTool_GA_230908C`** (v23.0009.8.1 family) |
| Result | **Owner reported that write protection was removed after later low-level MP run** |

**Note on displayed flash labels:** The tool's chip-name dropdown may display an internal chip profile/alias that is formatted differently from the raw Flash ID. The original ChipGenius raw ID was `EC5E98AF84CD`, but one settings screenshot displayed the profile suffix `EC1E98AF84CD`. These differ and should **not** be assumed equivalent. Do **not** choose or force an arbitrary similar profile; corroborate physical identity and confirm vendor mappings. Original USB serial number is deliberately omitted.

## What happened, chronologically

| Stage | Observed result |
|---|---|
| Disk Management | Format/Delete/Shrink actions unavailable or disabled |
| Windows Error Checking | `The disk is write protected` |
| DiskPart `attributes disk clear readonly` | Still read-only |
| PowerShell `Set-Disk -IsReadOnly $false` | Still read-only |
| `Get-CimInstance Win32_DiskDrive` | `Invalid class` (`0x80041010`) on that PC; not evidence of USB failure |
| `Get-PnpDevice` | Also `Invalid class`; use Device Manager instead |
| Device Manager `Details → Parent` | Revealed `VID_24A9&PID_205A` |
| ChipGenius | Identified Innostor controller and Samsung Flash ID |
| Wrong program `APTools 2018-11-12` | Opened and **Start** was clicked; its slots were blank and no repair occurred. **Do not use APTools for this case.** |
| Correct `IS918MPTool_GA_230908C` | Drive was detected in the tool's slot 02 |
| First MP run (`High Level Format`) | UI displayed ~1m14 and `Bad Block: 14/29165`; **this alone was not verified as repair** |
| Later low-level MP settings | `Speed Optimize`, `Low Level Format`, `Normal Detection`, `Full Scan 1` |
| Follow-up report | User stated that this sequence **fixed the pendrive** |

The final user report confirms usability but **no post-repair diagnostic log or durability study was supplied**. Do not interpret `14/29165` as a full health report or use it to promise reliability.

## Exact-tool checklist

**Intended archive name**: `IS918MPTool_GA_230908C.7z` (alternatively archive may use `.rar` packaging). An index page formerly showed approximate archive size 3.9 MB and **MD5 `18105293425b6ef36a0a8cef0bc4f24c`**. This value is **historical reference metadata**, not a verified security guarantee; validate with an independently trusted source. Don't trust a renamed archive merely because its name matches.

Expected items in an appropriate extraction included:

```text
IS918MPTool.exe
IS918MPTrigger.exe
Configuration/
DGBin/
FormatAgent.exe
```

**The tool archive is not packaged here.** See [software download references](../software/README.md) and [software policy](07-software-distribution.md) for obtaining and evaluating the binary without paying third-party access brokers or clicking advertisements.

## If you have independently confirmed the exact matching hardware/tool

1. **Back up** any remaining files. Disconnect other USB storage devices.
2. Start the verified `IS918MPTool.exe` on Windows and confirm the matching USB populates **one slot** (example: slot 02, with a plausible capacity of `120800M` or nearby).
3. At launch, choose **Semi-Finished Product** if this is the mode supported in the verified release; **Test Stand** is a fixture/test mode and not the normal route here. Button `确定` means **Confirm/OK**.
4. Take a screenshot of defaults. Keep **MP Mode** (the tool's production/reformat mode) selected, and **Auto MP unchecked**.
5. If inspecting settings, choose the tool's **Setting → Flash Setting** tab and confirm the controller/flash matches your evidence. **Do not arbitrarily change Manual Flash, ECC, capacity, partition info or vendor IDs.**
6. The first run in the case used **High Level Format** and did **not independently verify** that write protection was cleared; it should not be treated as a success just because elapsed time and bad-block counts appeared.
7. The later reported-success configuration was:

   | Flash Setting option | Observed selection |
   |---|---|
   | Optimize | **Speed Optimize** |
   | Scan Mode | **Low Level Format** |
   | LLF Check | **Normal Detection** (where available) |
   | Scan Level | **Full Scan 1** |
   | ECC | **Default** |
   | SLC Mode | **Unchecked** |
   | Quick Sort | **Unchecked** |
   | Only Detect OBB | **Unchecked** |
   | Manual Flash | **Unchecked** |

8. Click **OK/Save**, re-check matching device slot/settings, then click **Start MP** only after accepting destructive risk. Never disconnect mid-process.
9. Wait for the tool to stop with an explicit completion status. Record any error codes, counters and logs.
10. On completed run, close the tool, unplug/replug, verify disk identity again and **test real writes + readback**. If it fails, do not guess new profiles or enable hidden force modes; [retire or request expert review](04-controller-recovery.md).

### Why low-level format is different

The Innostor IS918M/IS818 manual describes **High Level Format** as consulting existing NAND bad-block information and **Low Level Format** as writing and reading flash to identify bad blocks. It describes **Normal Detection** and **Full Scan 1** as general NAND-testing choices. These are **controller-manual-specific** descriptions, not generic Windows/macOS/Linux terms.

### Interpreting screenshots safely

- A device slot appears ≠ the tool is compatible or repair has succeeded.
- Time/bad-block counts without an explicit pass ≠ verified success.
- The same VID/PID or even similar NAND prefix ≠ permission to reuse these MP settings.
- A successful destructive run ≠ restored flash reliability.

## After the repair

At minimum: verify read-only flags no longer block writing, write/read/delete ordinary files, eject/reconnect, repeat on another computer, and perform the [validation checklist](08-validation.md). Do not trust this device with irreplaceable files.

## References

- [Innostor IS918M/IS818 MPTool manual hosted with a reference download](https://pliki.elektroda.pl/1085470%2Cinnostor_is918_mptool_200325b.html) — useful for terminology, **not** a claim that the linked older tool is a safe substitute.
- [FlashBoot controller/software index](https://flashboot.ru/iflash/innostor/) — community information; exact matches require independent verification.
- [Historical package listing](https://flash.itho.cn/MPTool/Innostor/IS918/IS918MPTool_GA_230908C) — may be paywalled; **not an endorsed purchase or download**.
