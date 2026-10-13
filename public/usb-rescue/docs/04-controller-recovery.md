# 04 — Controller-level recovery (advanced, destructive, optional)

**This is the last resort, not the first.** A manufacturer's USB **MPTool** (mass-production tool) talks to a USB controller and may rewrite controller configuration, erase/reinitialize NAND, and mark unusable blocks. It is **not** a generic formatter. Using the wrong tool or NAND profile can irreversibly brick the stick or misreport capacity.

## C1. Conditions before attempting

- [ ] Readable files were backed up **and checked**.
- [ ] The device is write-protected on more than one host, or conventional OS settings are ruled out.
- [ ] You accept permanent data loss and permanent drive failure as possible outcomes.
- [ ] You know the **controller vendor and part number**, not just USB VID/PID.
- [ ] You know **NAND/Flash ID**, ideally the firmware revision and chip layout.
- [ ] You found **the precise, credible manufacturer-specific MPTool build** for the controller and flash combination.
- [ ] The publisher's distribution terms permit your intended use; archive/source integrity has been checked.
- [ ] You disconnected other USB storage devices and documented the device's current information.

If any essential hardware identity is unknown, **stop**. Do not force an incompatible profile.

## C2. Gather hardware identity (no device modification)

### Windows: Device Manager

1. Start → Device Manager → **Disk drives**.
2. Double-click the USB storage device (compare with capacity in Disk Management).
3. **Details → Parent**. It may show `USB\VID_XXXX&PID_YYYY\...`.
4. Alternatively, choose **View → Devices by connection**, find **USB Mass Storage Device**, and inspect **Details → Hardware Ids**.
5. Document VID/PID but understand these IDs may represent the controller's firmware branding, not an unambiguous controller ID.

### ChipGenius (Windows, third party)

After evaluating provenance and scanning the downloaded file, use a known build of ChipGenius such as `4.21.0701` *if a legitimate copy is available*. Highlight the relevant USB entry. Copy these fields:

```text
USB Device ID: VID = .... PID = ....
Controller Vendor: ....
Controller Part-Number: ....
Flash ID code: ....
Device Revision / Firmware: ....
```

ChipGenius databases can misidentify new or rebadged hardware; corroborate via another reliable utility or recognized chip markings/official data when possible. `VID/PID` or an auto-generated "Tools on web" link alone is **insufficient evidence** to flash.

### macOS / Linux

```bash
# macOS
system_profiler SPUSBDataType
# Linux
lsusb
lsusb -v -d VVVV:PPPP    # optional; replace IDs
```

These usually reveal **VID/PID**, not the actual NAND Flash ID. If no trustworthy mechanism exists to identify the controller and NAND, do not proceed.

## C3. Match the exact manufacturer tool

Use all of the following where available:

| Identifier | Why it matters |
|---|---|
| Controller family and exact part | Tool sends controller-specific vendor commands |
| Firmware / revision | Newer and older controllers may need different MP builds |
| NAND ID, CE/channel topology | Erase and ECC layout may differ |
| VID/PID | Helpful **cross-check**, not proof |
| Capacity and reported flash layout | Helps flag mismatched profiles/counterfeit flash |

A correct-looking executable filename does **not** prove compatibility. Do not swap NAND layouts, enable "ForceFlash", change ECC, select manual flash definitions, or alter vendor VID/PID without controller-specific documentation and a reason. "ForceFlash=1" **must not be a generic step** because it can bypass detection safeguards.

## C4. Acquire software responsibly

- Prefer the hardware manufacturer's website, an authenticated support portal, or a trustworthy publisher source.
- Avoid advertising redirects, password-protected reuploads from unknown users, unsolicited installer wrappers, and sites demanding security software be turned off.
- Verify an independently published SHA-256 checksum where possible; a checksum posted on the same untrusted download page only detects accidental changes, **not malicious replacement**.
- Scan the archive and executable (locally; if uploading to online scanners, consider privacy).
- Extract and confirm the exact expected executable and companion `Configuration`/firmware folders.
- See [software distribution and licensing](07-software-distribution.md); this repository does not carry manufacturer executables without permission.

## C5. Run factory recovery, if verified compatible

1. Do a **final backup/identity confirmation** and remove other USB storage devices.
2. Prefer a **native Windows machine**, not a VM/Wine, for low-level USB vendor commands.
3. Extract the verified tool; if required, start the intended MP executable with administrator privileges.
4. Check whether the detected slot reports the expected **controller, capacity and flash ID**.
5. Photograph/record **all default settings** before any changes.
6. Use only documented settings for that **specific controller**; if uncertain, stop and seek expert review.
7. Start the MP process only once identity/settings are confirmed. **Do not unplug during operation**.
8. Wait for a **clearly documented pass/fail status**, not merely elapsed time or a colored line.
9. For FAIL/error code: save logs, stop, and research that specific controller error. Avoid blind repetitive retries.
10. For PASS: stop tool, eject/reconnect USB, verify actual read/write persistence, then [run tests](08-validation.md).

**Warning:** A low-level scan with NAND read/write cycles can take hours and may stress a dying drive. Even a PASS does **not** establish long-term reliability.

## C6. Recovery without a vendor tool

If the controller has no trustworthy, confirmed tool, no vendor support, or fails factory recovery, **replace the USB**. Software cannot repair physically exhausted flash cells or faulty electronics. For valuable data remaining on the USB, use a data-recovery specialist **before** any factory tool.

## C7. Platform limitations

Windows, macOS and Linux can each diagnose read-only status and use OS-native filesystems, but **cross-platform MP firmware recovery is not universal**. Don't assume an MPTool can run on macOS/Linux just because the USB drive mounts there. For the documented Innostor USB, the confirmed tool in the case study was a **Windows program**.

**Related:** [Innostor case study](05-innostor-is918m-ga-case-study.md) · [Troubleshooting](06-troubleshooting.md).
