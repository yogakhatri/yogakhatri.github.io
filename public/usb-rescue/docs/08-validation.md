# 08 — Validation and realistic limits

A pen drive that accepts writes **once** is not automatically healthy. Especially after a controller-enforced read-only event, treat it as suspect.

## Minimum post-recovery test

- [ ] Eject/unplug/reinsert cleanly.
- [ ] Confirm its **identity and actual size** are still correct.
- [ ] Confirm Windows `Get-Disk`/DiskPart, Linux `blockdev --getro`, or macOS Disk Utility no longer reports media-level read-only.
- [ ] Create a small file, read it, rename it, and delete it.
- [ ] Copy several large files **from a trusted source to the USB**, then read back and hash-compare the copied files.
- [ ] Safely eject; reconnect; read and hash-compare again.
- [ ] Repeat on another operating system/computer if possible.
- [ ] Monitor for I/O errors, stalls, capacity changes or the drive becoming read-only again.

### Compare SHA-256 checksums of your test data

PowerShell:

```powershell
Get-FileHash 'C:\path\original.bin' -Algorithm SHA256
Get-FileHash 'G:\original.bin' -Algorithm SHA256
```

Linux:

```bash
sha256sum /path/to/original.bin /media/USER/USB/original.bin
```

macOS:

```bash
shasum -a 256 /path/to/original.bin /Volumes/USB/original.bin
```

**Don't accidentally compare different files or modify them between hashing.** Check hashes again after reconnecting.

## Optional full-capacity validation

After backing up and erasing the USB, a trustworthy capacity/flash test such as **F3** (`f3write`/`f3read` on a mounted blank volume) can test many/all free blocks. It writes test files and can be slow; it is **not a hardware repair**. Follow the official project guidance and verify device selection. A failing test, size mismatch or disappearing data suggests unsafe/counterfeit/degraded storage.

Project: https://github.com/AltraMayor/f3

## What constitutes an acceptable result?

- **Functional recovery:** read-only restriction no longer blocks ordinary creation/deletion, and readback survives reconnect.
- **Basic data-integrity confidence:** large file readback hashes match after reconnect.
- **Capacity confidence:** full-space tests pass for the available capacity.
- **Long-term reliability:** **cannot be established** by a single MPTool PASS or a short test.

## When to retire it

- The read-only condition reappears.
- Bad blocks grow, file hashes mismatch, the disk disconnects, or I/O errors recur.
- Controller reinitialization repeatedly fails or requires unknown firmware tricks.
- Capacity changes unexpectedly and cannot be explained/documented.
- Data is important, sensitive, or difficult to replace.

**Practical recommendation:** after this sort of rescue, use the device only for disposable, reproducible data — and preferably replace it.
