> **नई मुख्य गाइड:** [Write Protected Pendrive — पूरी इंटरैक्टिव मरम्मत](../write-protection.html) · [पूरे Windows commands व असली Software screenshots](issues/write-protected.md)

# USB / Pendrive की पूरी गाइड — हिंदी

**बिना अंदाज़े के अपना सही समाधान चुनें।** जल्दी हो तो [2-minute guide](quick-start.md) या [guided website](../index.html) खोलें। विस्तार से सीखना हो तो [पूरा flowchart](decision-tree.md) पढ़ें।

> **सबसे जरूरी नियम:** USB में ज़रूरी डेटा है और backup नहीं है तो **Format, Clean, Erase, Low Level Format या MPTool न चलाएँ**। पहले डेटा बचाएँ। गलत डिस्क चुनने से PC की सिस्टम डिस्क भी मिट सकती है।

## समस्या पहचान नहीं पा रहे?

**कोई बात नहीं।** [ऑटो-डायग्नोसिस गाइड](../index.html) खोलें → अपना OS चुनें → डेटा का Backup बताएँ → **“समस्या समझ नहीं आ रही — मुझे गाइड करें”** चुनें। सिर्फ जो दिखाई दे वही जवाब दें। **“पता नहीं”** विकल्प हमेशा उपलब्ध है।

[बिना समस्या का नाम जाने USB की जाँच](diagnose-unknown-usb.md) में स्क्रीन-आधारित निर्देश और कब रोकना है, विस्तार से बताए गए हैं।

## 1. आपकी समस्या कौन-सी है?

| USB में क्या हो रहा है? | सीधे इस गाइड पर जाएँ |
|---|---|
| USB लगती ही नहीं / Detect नहीं होती | [Detect नहीं होती](issues/not-detected.md) |
| Disk Management में दिखती है, This PC में नहीं | [Drive Letter / Partition](issues/not-showing.md) |
| Write Protected, Delete/Copy नहीं होता | [Write Protection](issues/write-protected.md) |
| RAW दिखती है या Format माँगती है | [RAW / Corrupted Filesystem](issues/raw-unformatted.md) |
| Format करते समय error | [Cannot Format](issues/cannot-format.md) |
| No Media / 0 bytes | [0 B समस्या](issues/zero-capacity.md) |
| गलत Size या Fake Capacity | [Fake Capacity](issues/fake-capacity.md) |
| Files गायब या corrupt | [Data Recovery](issues/lost-files.md) |
| Shortcut Virus, folders hidden | [Malware / Hidden Files](issues/hidden-files-malware.md) |
| बहुत Slow / बार-बार hang | [Slow USB](issues/slow-usb.md) |
| बार-बार Disconnect | [Disconnecting](issues/disconnecting.md) |
| 4GB से बड़ी file नहीं जा रही | [FAT32 4GiB Limit](issues/large-files.md) |
| Windows में चलती है, Mac में नहीं | [Compatibility](issues/compatibility.md) |
| Bootable USB में कई Partitions | [Bootable USB](issues/bootable-usb.md) |
| Password / BitLocker / Access Denied | [Encryption](issues/encrypted-access.md) |
| External Hard Disk / SSD | [External HDD/SSD](issues/external-hdd-ssd.md) |
| गर्म / टूटी / पानी से खराब | [Hardware Damage](issues/hardware-damage.md) |
| Device Manager में Error 43 | [USB Error 43](issues/error-codes.md) |
| Phone/TV में USB नहीं चलती | [OTG / TV Compatibility](issues/phone-tv-otg.md) |
| "Safely Eject" नहीं हो रहा | [Eject समस्या](issues/cannot-eject.md) |
| Bootable USB बूट नहीं हो रही | [Boot Menu / UEFI](issues/usb-boot-failure.md) |
| बार-बार Scan and fix माँगती है | [Filesystem repair warning](issues/recurring-repair.md) |

## 2. सभी समस्याओं की पहली 4 सुरक्षित जाँच

1. Pendrive या SD adapter पर **LOCK switch** है तो Unlock करें।
2. USB Hub हटाकर **दूसरा USB port** इस्तेमाल करें।
3. **दूसरे कंप्यूटर** पर टेस्ट करें।
4. ज़रूरी Files की **दूसरी जगह Backup copy बनाकर खोलकर देखें**।

अगर दूसरा PC ठीक चला रहा है, तो पहले PC में OS settings / filesystem की समस्या ज्यादा संभावित है। हर PC पर खराब है तो hardware/controller भी कारण हो सकता है, लेकिन पहले USB port/adapter/cable को अलग से जाँचें।

## 3. Windows: सबसे आसान — Disk Management

1. Keyboard पर **Win + R** दबाएँ।
2. `diskmgmt.msc` लिखकर Enter दबाएँ।
3. USB की **capacity** और **Disk Number** देखकर सही Disk पहचानें।
4. आगे जैसा दिखे, वैसा चुनें:
   - **Healthy, मगर Drive Letter नहीं:** USB partition → **Change Drive Letter and Paths → Add**।
   - **RAW / Unallocated:** डेटा जरूरी हो तो **Format न करें**।
   - **No Media / 0 B:** [Hardware diagnosis](issues/zero-capacity.md)।
   - **Write Protected:** नीचे DiskPart वाला step करें।

## 4. Windows: CMD से Read-only जाँच

Administrator Command Prompt खोलें (PowerShell और CMD अलग हैं):

```cmd
diskpart
list disk
select disk N
detail disk
attributes disk
```

**`N` आपकी USB का सही नंबर है।** अपनी USB का Size और Model चेक करें। Disk 1 हमेशा USB नहीं है।

अगर `Read-only: Yes` है, तो उसी सही disk पर:

```cmd
attributes disk clear readonly
attributes disk
exit
```

अगर यह भी काम नहीं करता, तो Windows **PowerShell (Administrator)** में:

```powershell
Get-Disk
Set-Disk -Number N -IsReadOnly $false
Get-Disk -Number N
```

फिर USB निकालकर लगाएँ। `Current Read-only State: Yes` और `Read-only: No` का मतलब simple Windows flag हटा है, लेकिन **दूसरी layer अभी read-only बता रही है**। इससे अकेले NAND खराब होने का proof नहीं मिलता। पूरा [Windows guide](01-windows.md) पढ़ें।

## 5. macOS और Linux

**Mac:** Disk Utility → **View → Show All Devices** → USB जाँचें। NTFS फॉर्मेट वाली USB Mac पर read हो सकती है लेकिन सामान्यतः write नहीं। Terminal में:

```bash
diskutil list external physical
diskutil info /dev/diskN
```

`diskN` को अपनी सही USB से बदलें। [macOS की पूरी गाइड](02-macos.md)।

**Linux:** GNOME Disks GUI या Terminal:

```bash
lsblk -e7 -o NAME,PATH,SIZE,MODEL,TRAN,RO,FSTYPE,MOUNTPOINTS
findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS
```

`RO=1` और mount में `ro` दो अलग चीजें हैं। कारण समझकर ही बदलें। [Linux की पूरी गाइड](03-linux.md)।

## 6. Last resort: हमारा असली ठीक हुआ Innostor Pendrive केस

उस USB में **Innostor IS918M_GA**, `VID_24A9&PID_205A`, Samsung Flash ID `EC5E98AF84CD` था। DiskPart / PowerShell से ठीक नहीं हुआ। सही `IS918MPTool_GA_230908C` में low-level-format प्रक्रिया के बाद owner ने USB ठीक होने की पुष्टि की। **यह तरीका बाकी ब्रांड की USB पर कॉपी न करें।**

- [सही Controller पहचानने की advanced guide](04-controller-recovery.md)
- [असली Step-by-step Innostor Case Study](05-innostor-is918m-ga-case-study.md)
- [MPTool की पहचान और उपलब्ध डाउनलोड लिंक](../software/README.md) — third-party executable repository में शामिल नहीं है क्योंकि redistribution अनुमति सत्यापित नहीं है।

## 7. ठीक होने के बाद क्या करें?

1. USB में नई text file बनाएँ, खोलें और delete करें।
2. USB safely eject करके दोबारा लगाएँ; फाइल फिर सही पढ़ती है या नहीं जाँचें।
3. बड़े data की copies और capacity test करें ([पूरी validation गाइड](08-validation.md))।
4. जिस USB का controller पहले lock हो चुका हो, उस पर महत्वपूर्ण डेटा की **एकमात्र copy न रखें**।
