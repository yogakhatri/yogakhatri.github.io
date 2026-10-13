# 07 — Third-party tools, safety, licensing and redistribution

## What this repository may legally and safely publish

| Content | Include in GitHub? |
|---|---|
| Original instructions/decision trees | **Yes** (MIT in this repo) |
| Original, non-destructive diagnostic scripts | **Yes** (MIT) |
| Your own screenshots (redacted) | Yes, with consent and any applicable license notice |
| ChipGenius executable / database | **Not without confirmed distribution rights** |
| Innostor MPTool executable / firmware / DLLs | **Not without confirmed distribution rights** |
| Other vendors' MPTools or commercial utilities | Same: permission/license + checks required |
| Link to legitimate publisher/documentation | Yes, subject to verifying the destination |

A tool being freely downloadable **does not automatically make it open-source or redistributable**. MIT licensing *your own repository* does not relicense files written by third parties. Hosting old unsigned firmware utilities for the public can also spread trojans or bricked-device recipes.

## Requested software identities — **not endorsements of arbitrary mirrors**

### ChipGenius

- Used for USB device identity/controller/NAND inspection.
- Documented case used **ChipGenius v4.21.0701**.
- Potential historical information source: [FlashBoot](https://flashboot.ru/); check publisher identity, file content, antivirus results and licensing before download.
- This repository cannot guarantee authenticity or licensing for third-party mirrors.

### Innostor IS918 MPTool GA 230908C

- Specific case software identity: `IS918MPTool_GA_230908C` (not `APTools_20181112`).
- Expected main executable: `IS918MPTool.exe`.
- Historical catalogue entry: [package description](https://flash.itho.cn/MPTool/Innostor/IS918/IS918MPTool_GA_230908C) (may require payment).
- Community firmware metadata: [FlashBoot Innostor index](https://flashboot.ru/iflash/innostor/).
- Historical reference MD5 `18105293425b6ef36a0a8cef0bc4f24c` was printed in the linked package catalogue, but was **not verified against a safely obtained local archive during writing**.
- [USBDev.ru community-linked download endpoint](https://www.usbdev.ru/?wpfb_dl=10274) is a candidate for this exact build, but **has not been verified as a live, accessible download or scanned binary**. Links may expire or be blocked; do not present this as an authenticated, guaranteed-free download.

## How to publish vendor software *if* you get explicit permission

1. Obtain a written redistribution authorization or license from the rights holder (ideally include the license in the vendor's binary directory).
2. Scan and vet provenance: avoid installer wrappers, tampered archives, malware, or unwanted network behavior.
3. Record tool name/version, controller match, source URL, original publisher, acquisition date, license and cryptographic **SHA-256**.
4. Preserve the file without modifying it; put binaries in **GitHub Releases** (not the source tree) or a vetted separately hosted distribution if allowed. GitHub's policies and hosting limitations still apply.
5. Include original license, warnings, **controller/NAND compatibility**, hashes and sample validation method on the release page.
6. If rights cannot be demonstrated, share documentation, names/hashes and official links **only**.

Compute locally on Windows:

```powershell
Get-FileHash -Path 'C:\path\tool.7z' -Algorithm SHA256
```

On macOS or Linux:

```bash
shasum -a 256 /path/to/tool.7z    # macOS (and some Linux)
sha256sum /path/to/tool.7z        # standard GNU/Linux
```

**A hash verifies equality to another known copy only if the reference hash is trustworthy.** Uploads to online malware scanning services may disclose a confidential binary.

## Suggested vendor manifest entry

See [`software/manifest.example.json`](../software/manifest.example.json) with `download_url: null` unless verified, `license_verified: false`, `redistribution_allowed: false` and a deliberately empty SHA-256 field. Update these only after actual verification; never fabricate hashes or licenses.

## Security policy

See [SECURITY.md](../SECURITY.md). Report tampered links, binaries, or dangerous instructions responsibly. Our scripts only inspect systems; the project does not intentionally execute firmware writes automatically.
