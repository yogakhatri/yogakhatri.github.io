# ⚡ Two-minute USB triage (English + Hindi)

**Goal:** find the correct problem category without risking your data. **No format yet.**

## First 30 seconds: protect the data

- Important files? **Stop writing to the USB**, copy readable files elsewhere, or seek recovery help if copying fails.
- Try another USB port; skip the hub, USB extension or questionable adapter.
- Test on a second computer, ideally a different OS. For SD/microSD, check the reader's lock tab.
- No device detection? [Not detected](issues/not-detected.md). Device appears but not in files? [Not showing](issues/not-showing.md).

## Check storage details (30 seconds)

| OS | Easiest route |
|---|---|
| **Windows** | `Win+R` → `diskmgmt.msc`. Compare disk size, drive letter, file system and online status. |
| **macOS** | Disk Utility → View → **Show All Devices**; look at physical USB device and mounted volume. |
| **Linux** | GNOME Disks, or `lsblk -e7 -o NAME,SIZE,MODEL,TRAN,RO,FSTYPE,MOUNTPOINTS`. |

Windows read-only probe (run in Admin CMD; replace `N` with your *verified* USB number):

```cmd
diskpart
list disk
select disk N
detail disk
attributes disk
exit
```

`Current Read-only State: Yes` + `Read-only: No` = something **other than the simple Windows flag** still says read-only, but it does **not prove** NAND failure. Check another PC and go to [write protection](issues/write-protected.md).

## Choose a destination (30 seconds)

| What you see | Your next step |
|---|---|
| Write-protected / can't delete | [Write protection](issues/write-protected.md) |
| RAW / format request | [RAW volume](issues/raw-unformatted.md) |
| Not showing in File Explorer | [Missing drive letter / partition](issues/not-showing.md) |
| 0 bytes / No Media | [Hardware vs controller](issues/zero-capacity.md) |
| Stops copying / intermittent | [Unstable connection](issues/disconnecting.md) |
| Wrong size | [Capacity diagnosis](issues/fake-capacity.md) |
| macOS only can't save files | [Compatibility / NTFS](issues/compatibility.md) |

If unsure: **[Open the interactive guide](../index.html)** or [full symptom map](decision-tree.md).

---

## हिंदी में जल्दी चेक करें

1. ज़रूरी फाइलें हैं? **Format बिल्कुल न करें।** पहले डेटा बचाएँ।
2. दूसरा USB पोर्ट, दूसरा PC और SD कार्ड का LOCK स्विच जाँचें।
3. Windows: `Win + R` → `diskmgmt.msc` — USB दिखती है या नहीं?
4. USB दिखती है, लेकिन This PC में नहीं? [ड्राइव लेटर गाइड](issues/not-showing.md)।
5. Write Protected? [इस गाइड से शुरू करें](issues/write-protected.md)।
6. RAW/Format माँगती है? [RAW समस्या](issues/raw-unformatted.md)।
7. कुछ भी काम नहीं करता? [Guided Wizard](../index.html) में अपना issue चुनें।
