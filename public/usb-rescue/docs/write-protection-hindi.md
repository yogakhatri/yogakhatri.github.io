# पेनड्राइव Write Protected है? पूरी गाइड

**[▶ इंटरैक्टिव मरम्मत गाइड खोलें](../write-protection.html)** — यहीं से शुरू करें।

**[पूरी तकनीकी गाइड और असली screenshots](issues/write-protected.md)** में Windows, Mac और Linux steps, DiskPart, PowerShell, Group Policy, Registry और आपकी सफल Innostor recovery मौजूद हैं।

## सबसे पहले

1. पेनड्राइव की ज़रूरी फाइलें किसी सुरक्षित जगह **कॉपी** करें। अगर backup नहीं है तो format न करें।
2. दूसरी USB port और दूसरे PC में भी जाँच करें। SD card हो तो LOCK switch देखें।
3. Windows में `Win + R` → `diskmgmt.msc` से अपनी USB की size और drive letter देखें।
4. CMD **Administrator** में `diskpart` → `list disk` → **सही USB disk चुनें** → `detail disk` → `attributes disk` चलाएँ।
5. `Read-only: Yes` है तो उसी सही USB में `attributes disk clear readonly` कोशिश करें।
6. `Current Read-only State: Yes` और `Read-only: No` है तो इसका मतलब साधारण DiskPart flag कारण नहीं है। दूसरी मशीन, Windows policy और controller जाँचें।
7. अगर आसान तरीकों से ठीक नहीं होती, advanced stage में controller + NAND identification करें। **सिर्फ matching USB** के लिए manufacturer MPTool पर विचार करें।

## आपकी पेनड्राइव वाला आखिरी तरीका

**केवल compatible Innostor IS918M_GA (VID 24A9, PID 205A, Samsung EC5E98AF84CD) case:** `IS918MPTool_GA_230908C` में Low Level Format, Speed Optimize, Normal Detection, Full Scan 1 से repair हुई थी। [असली पूरा case और screenshots](05-innostor-is918m-ga-case-study.md) · [Software download विकल्प](../software/README.md)।

**यह तरीका हर USB के लिए नहीं है।** गलत firmware/MPTool से पेनड्राइव स्थायी रूप से खराब हो सकती है।
