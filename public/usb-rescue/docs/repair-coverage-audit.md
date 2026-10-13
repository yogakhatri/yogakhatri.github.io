# Write Protection Repair — completeness audit

**Primary interactive guide:** [Fix Write Protection](../write-protection.html) · **All technical instructions:** [Full issue guide](issues/write-protected.md) · **Original device case:** [Innostor IS918M_GA](05-innostor-is918m-ga-case-study.md)

This table reconciles **the actual conversation** against the published repair path. **Suggested** does not mean the user actually tried a method. Only the user-reported final success is recorded as a reported outcome; the last MPTool settings screen was not independently captured after the run.

| Original discussion / evidence | Historical outcome | In current guide |
|---|---|---|
| Disk Management: format/delete/shrink greyed out | **Observed** | Stage A, quick path |
| `G:` exFAT ~118 GiB visible | **Observed** | Stage A |
| Windows Error Checking: “disk is write protected” | **Observed** | Stage B7 |
| `diskpart` `list disk`, `select disk`, `attributes disk` | **Tried** | Stage B1 |
| `Current Read-only State: Yes`, `Read-only: No` | **Observed** | Stage B1 + screenshot |
| `attributes disk clear readonly` | **Tried; still read-only** | Stage B2 |
| Volume `attributes volume clear readonly` | **Suggested; not separately proven** | Stage B3 |
| Admin PowerShell vs CMD distinction | **Confused first; resolved** | Stage B4 |
| `Get-Disk` USB `IsReadOnly: True` | **Observed** | Stage B4 |
| `Set-Disk -Number N -IsReadOnly $false` | **Tried; still read-only** | Stage B4 |
| `Get-CimInstance ...` → `Invalid class` | **Observed** | Stage B4 WMI fallback |
| `Get-PnpDevice` → `Invalid class` | **Observed** | Stage B4 Device Manager fallback |
| StorageDevicePolicies registry `WriteProtect` | **Suggested; use only if key exists** | Stage B6 |
| Group Policy / removable USB deny write | **Additional potential cause** | Stage B5 |
| Another USB port/computer/LOCK switch | **Recommended; not confirmed tested** | Quick path |
| Device Manager → Disk drives → Hardware IDs generic | **Observed** | Stage D1 |
| Device Manager → Details → Parent | **Observed; VID/PID found** | Stage D1 + screenshot |
| ChipGenius 4.21.0701 | **Tried; identified** | Stage D1 + screenshot |
| Innostor IS918M_GA / Samsung Flash ID | **Observed** | Stage D2 |
| Wrong `APTools 2018-11-12` opened; Start clicked | **Tried; no repair** | Stage D3: explicitly prohibited for this case |
| Correct `IS918MPTool_GA_230908C` | **Obtained and detected USB** | Stage D2–D3 and software links |
| `Semi-Finished Product`, not `Test Stand` | **Shown in conversation** | Stage D3 |
| First `High Level Format` run | **Did not independently fix lock** | Stage D3 + screenshot |
| `Bad Block: 14/29165`, elapsed `00:01:14` | **Shown; not PASS proof** | Stage D3 |
| `Speed Optimize` | **Shown in settings** | Stage D3 + screenshot |
| `Low Level Format`, `Normal Detection`, `Full Scan 1` | **Settings instructed before reported success** | Stage D3 |
| Later USB became writable again | **User-reported success** | Stage D3 / case report |
| Complete long-term NAND reliability test | **Not documented** | Stage E: recommended validation |
| macOS NTFS / Linux mounted vs device read-only | **Newly added scenarios** | Stage C and OS-specific guides |
| `clean`, reformat and repartition | **Offered conditionally; not observed as attempted** | Stage B7; destructive warning |

## What is known and not known

- Known: physical USB was reported successfully writable after final controller-specific recovery; the backup was already completed.
- Known: ChipGenius raw flash ID was `EC5E98AF84CD`; a tool profile screenshot displayed `EC1E98AF84CD`. **Do not assume equivalence** without controller-vendor confirmation.
- Not known: what exact firmware or internal NAND mapping the factory tool wrote; whether original bad-block tables were fully regenerated; post-repair life expectancy.
- Therefore: **never generalize the Innostor MPTool to all write-protected USB devices.**

## Prioritization by safety

1. Inspect / backup / cross-host test.
2. Reversible disk, volume or system configuration changes when justified.
3. Filesystem repairs only when backed up and appropriate.
4. Erase/repartition only on positively identified writable USB, with verified backup.
5. Controller MPTool only with exact verified controller and compatible NAND, backup, accepted risk.

---

**The project publishes the step-by-step instructions and redacted original screenshots, not proprietary controller executables.** See [download policy](../software/README.md).
