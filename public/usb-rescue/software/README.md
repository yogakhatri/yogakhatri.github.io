# Innostor MPTool — download, identify, and use safely

> **Important:** This repository does **not** include third-party executable firmware / MP software. Hosting a free download on the web is not proof of permission to redistribute. Verify the publisher's terms before uploading a binary to GitHub Releases.

**[▶ Full interactive Write Protection Fix (step-by-step)](../write-protection.html)** · **[Actual tested procedure with screenshots](../docs/issues/write-protected.md#d3-what-actually-fixed-the-drive-with-screenshots)**

> **This is not a universal one-click write-protection remover.** Do not use it unless controller AND flash/NAND evidence independently match.

## For the USB recovered in this case

| Item | Details |
|---|---|
| Tool | **`IS918MPTool_GA_230908C`** |
| Controller | Innostor `IS918M_GA` |
| VID / PID | `24A9 / 205A` |
| Observed NAND | Samsung `EC5E98AF84CD` |
| Executable after extraction | `IS918MPTool.exe` |
| Windows only | Yes — the controller vendor utility is not a macOS/Linux application |

### Sources and links

1. **[USBDev.ru direct community download endpoint](https://www.usbdev.ru/?wpfb_dl=10274)** — a community-documented download link for `IS918MPTool_GA_230908C`. **Live download availability, archive integrity, and safety have NOT been independently verified**; check before trusting it.
2. **[FlashBoot Innostor identification database](https://flashboot.ru/iflash/innostor/)** — reference matches for controller/NAND/tool combinations; not the binary itself.
3. **[ITHO package inventory](https://flash.itho.cn/MPTool/Innostor/IS918/IS918MPTool_GA_230908C)** — shows contents of `IS918MPTool_GA_230908C.7z`; currently a **paywall**, not a free download recommendation.
4. **[MyDigit release discussion](https://www.mydigit.cn/forum.php?mod=viewthread&tid=451926)** — community discussion of this tool; attachments may require account access/payment.

A historical archive catalogue lists `IS918MPTool_GA_230908C.7z`, ~3.9 MB, with **MD5 `18105293425b6ef36a0a8cef0bc4f24c`**. This hash identifies that *one* catalogued archive only, and is **not a malware/security guarantee**; different legitimate repacks may have different hashes. We have not verified a downloaded archive against this value.

### Contents to verify before running

```text
IS918MPTool.exe
IS918MPTrigger.exe
Configuration/
DGBin/
FormatAgent.exe
```

**Do not use `APTools 2018-11-12` as a substitute**; in the case study it showed empty device slots and failed to repair the USB.

### If you already have the `.7z` / `.rar` file

1. Confirm the files above; **do not run unknown archives or bypass antivirus alerts**.
2. Record its SHA-256:

   ```powershell
   Get-FileHash -Algorithm SHA256 -Path 'C:\path\IS918MPTool_GA_230908C.7z'
   ```

3. Scan it and verify the source / licensing. Never assume the same VID/PID is sufficient evidence of compatibility.
4. **If you have documented redistribution permission**, upload the *unchanged* archive as a GitHub Release asset (not as MIT-licensed source code), preserve its original license, and publish the SHA-256 and controller/NAND restrictions next to it.
5. Otherwise, link to an independently checked original source instead of mirroring the proprietary binary.

**Before using any MPTool:** backup all readable data, confirm controller and NAND identity, and understand it can erase or permanently disable the USB. See [exact recovery procedure](../docs/05-innostor-is918m-ga-case-study.md).
