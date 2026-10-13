# USB repeatedly asks "Scan and fix" / filesystem needs repair

> The warning may follow unsafe removal, filesystem metadata errors or failing flash. It is not proof that your USB controller must be reformatted.

## Start safely

1. **Back up readable data first.** If errors or disconnects occur, stop repeat scans and consider recovery imaging.
2. Eject safely and reconnect. If the prompt is gone and read/write checks pass, monitor the USB.
3. If the warning recurs, examine filesystem and device health before running a repair that modifies metadata.

## 🪟 Windows

Identify the correct drive letter. On a backed-up, stable volume, `chkdsk X:` reports status; `chkdsk X: /f` **modifies filesystem metadata**. Replace `X` with the verified letter. Avoid `chkdsk /r` as a routine first step, especially on failing NAND.

## 🍎 macOS

Disk Utility → View → Show All Devices → run **First Aid** on the appropriate volume/container/device in Apple's recommended order. It can modify metadata; protect your files first.

## 🐧 Linux

Use `lsblk -f` and `findmnt` to identify filesystem. If backed up and stable, unmount and use **filesystem-specific** repair (`fsck` is not appropriate for every filesystem type). Do not run it on a live-mounted writable volume.

## Next

Repeated prompts **after** proper ejection or new errors can signal failing storage: validate and replace instead of endlessly repeating repair. [Validation guide](../08-validation.md) · [Lost files](lost-files.md).

[← Back to all problems](../../README.md#find-your-exact-symptom) · [Interactive wizard](../../index.html)

## If not fixed

If ordinary OS checks do not explain the problem, review the device condition and exact error. Do not force repeated write/repair attempts on unstable storage. See [the full decision tree](../decision-tree.md).

## Do **not** do this

Never apply random flash-manufacturing tools or erase unique files without a verified backup.
