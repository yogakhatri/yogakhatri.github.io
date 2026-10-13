# "This device is currently in use" / Can't safely eject USB

> A busy-drive warning does **not** mean write protection or damaged NAND. Remove it safely to prevent filesystem corruption.

## Try the simplest solution

1. Close documents, media players, antivirus/manual scans, editors, terminals and File Explorer/Finder windows using the USB.
2. Wait until copying/syncing finishes and the activity LED stops flashing.
3. Use the operating system's standard **Eject / Safely Remove** feature again.
4. If it remains busy, save work and restart the computer, then eject before reopening programs.

## 🪟 Windows

Use the **Safely Remove Hardware** system-tray icon or File Explorer → right-click USB → **Eject**. If unavailable, find applications that hold files open. Avoid forcing offline/format commands while a program is writing.

## 🍎 macOS

Finder sidebar → **Eject**. Quit apps that are using the drive. You may inspect mounts with `diskutil list external physical`; do not perform a force unmount while data is being written.

## 🐧 Linux

GNOME Files / Disks → **Eject / Safely Remove**. `findmnt` shows mounts. For advanced users, a non-force `umount` on the correctly identified, idle mount may be appropriate; it fails if the device is busy, which is protective.

**Never:** unplug during writing, disable write caching blindly, or use `diskpart clean` to solve an eject warning. Repeated "Scan and fix" prompts after unsafe removal go to [recurring repairs](recurring-repair.md).

[← Back to all problems](../../README.md#find-your-exact-symptom) · [Interactive wizard](../../index.html)

## If not fixed

If ordinary OS checks do not explain the problem, review the device condition and exact error. Do not force repeated write/repair attempts on unstable storage. See [the full decision tree](../decision-tree.md).

## Do **not** do this

Never apply random flash-manufacturing tools or erase unique files without a verified backup.
