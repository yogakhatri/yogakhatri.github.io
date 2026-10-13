/* USB Rescue: client-side decision guide. No network, storage, or device access. */
(() => {
  'use strict';
  const UI = {
    en: {eyebrow:'FREE · OFFLINE · WINDOWS / MAC / LINUX',heroTitle:'Your USB isn’t working.<br><span>Find the right fix.</span>',heroSub:'Not sure which issue you have? Answer simple questions, or select a known problem for step-by-step help.',start:'Start guided troubleshooting ↓',fast:'⚡ 2-minute quick guide',introWarning:'⚠️ Important files? Don’t format. The guide checks data safety first.',wizardEyebrow:'INTERACTIVE DECISION GUIDE',wizardTitle:'Diagnose your USB',restart:'↺ Start over',deepTitle:'Need the detailed explanation?',deepText:'Every issue has a full guide, including what the result means and when to stop.',decision:'Complete diagnosis map',decisionDetail:'See every branch, cause and risk',winDetail:'GUI, CMD, PowerShell, policies',macDetail:'Disk Utility and Terminal',lastResort:'Real repaired USB case',download:'Software & trusted links',downloadDetail:'Source checks, licenses, controller tools',primaryTag:'PRIMARY GUIDE · WRITE PROTECTION',primaryTitle:'🔒 USB says “The disk is write protected”?',primaryText:'Explore the documented path: Disk Management → DiskPart → PowerShell → policy → controller diagnosis → exact Innostor MPTool, with screenshots and downloads.',primaryCta:'Fix Write Protection step by step →',primaryMore:'Read commands & screenshots ↗',osQ:'Which system are you using?',osHelp:'Choose the computer you are using now. If possible, testing on another computer helps isolate the problem.',dataQ:'Are important files still on the drive?',dataHelp:'We always begin with non-destructive steps. Having a backup determines whether advanced repair is safe.',backed:'My files are backed up / nothing important',notBacked:'Important files are NOT backed up',uncertainBackup:'I am not sure whether I have a backup',issueQ:'What exactly is wrong?',issueHelp:'Pick the closest symptom. Don’t worry—you can go back at any time.',step:'Step',of:'of',safe:'🟢 Inspection / low risk',change:'🟡 Reversible change',repair:'🟠 Filesystem repair – back up first',erase:'🔴 Erase / data loss',factory:'⚫ Factory-level / can brick hardware',fixed:'✅ It works now',next:'Still broken → next step',more:'Read full guide ↗',back:'← Back',needBackup:'Stop here: Important data is not backed up. This next step may modify or erase data. Follow the preservation guide or seek a recovery specialist first.',cant:'Can’t perform this step? Read the detailed guide.',doneTitle:'Great—now verify the USB',doneBody:'Create a test file, read it, eject safely, reconnect and read it again. If the drive previously failed or changed size, perform full-capacity verification and never trust it as the only copy of important data.',finishTitle:'Do not force more repairs',finishBody:'If earlier steps failed, stop repeating destructive commands. Read the specific guide, collect your device details and consider hardware replacement or professional data recovery.',openValidation:'Open validation checklist',allIssues:'Choose another issue',result:'Current problem',copy:'Copy',copied:'Copied',noCopy:'Select and copy',stageHelp:'Instructions are informational. This website never executes commands or accesses your USB.'},
    hi: {eyebrow:'फ्री · ऑफलाइन · WINDOWS / MAC / LINUX',heroTitle:'पेनड्राइव काम नहीं कर रही?<br><span>सही समाधान यहाँ चुनें।</span>',heroSub:'समस्या पहचान नहीं पा रहे? आसान सवालों के जवाब दें। अगर समस्या पता है, तो सीधे समाधान चुनें।',start:'स्टेप-बाय-स्टेप गाइड शुरू करें ↓',fast:'⚡ 2 मिनट की आसान गाइड',introWarning:'⚠️ ज़रूरी डेटा है? फॉर्मेट मत करें। पहले डेटा की सुरक्षा जाँचेंगे।',wizardEyebrow:'इंटरैक्टिव समस्या समाधान',wizardTitle:'अपनी USB की समस्या पहचानें',restart:'↺ दोबारा शुरू करें',deepTitle:'विस्तार से जानना है?',deepText:'हर समस्या की पूरी गाइड है: कारण, जाँच और कब रुकना चाहिए।',decision:'पूरा decision map',decisionDetail:'समस्या, कारण और जोखिम समझें',winDetail:'GUI, CMD, PowerShell, policies',macDetail:'Disk Utility और Terminal',lastResort:'असली USB repair केस',download:'सॉफ्टवेयर और भरोसेमंद लिंक',downloadDetail:'लिंक जाँच, लाइसेंस और टूल',primaryTag:'मुख्य गाइड · WRITE PROTECTION',primaryTitle:'🔒 पेनड्राइव “The disk is write protected” दिखा रही है?',primaryText:'हमने जो सारे उपाय आज़माए: Disk Management → DiskPart → PowerShell → policy → सही controller → Innostor MPTool। असली screenshots और download links के साथ।',primaryCta:'Write Protection की पूरी गाइड →',primaryMore:'सभी commands और screenshots देखें ↗',osQ:'आप किस डिवाइस पर USB चेक कर रहे हैं?',osHelp:'जिस कंप्यूटर पर आप चेक कर रहे हैं, उसे चुनिए। दूसरे कंप्यूटर पर जाँच उपयोगी है।',dataQ:'USB में ज़रूरी डेटा है?',dataHelp:'पहले बिना डेटा मिटाए जाँच करेंगे। Backup होने पर ही advanced repair सुरक्षित है।',backed:'Backup है / कोई ज़रूरी डेटा नहीं',notBacked:'ज़रूरी डेटा है और Backup नहीं है',uncertainBackup:'Backup है या नहीं, पता नहीं',issueQ:'वास्तव में क्या परेशानी है?',issueHelp:'सबसे मिलता-जुलता विकल्प चुनिए। चाहें तो पीछे जा सकते हैं।',step:'स्टेप',of:'में',safe:'🟢 सुरक्षित जानकारी की जाँच',change:'🟡 वापस बदली जा सकने वाली setting',repair:'🟠 Filesystem repair – पहले Backup',erase:'🔴 सब डेटा मिट सकता है',factory:'⚫ Controller flash – स्थायी नुकसान संभव',fixed:'✅ ठीक हो गई',next:'अब भी खराब है → अगला स्टेप',more:'विस्तार से पढ़ें ↗',back:'← पीछे जाएँ',needBackup:'यहीं रुकें: ज़रूरी डेटा का Backup नहीं है। अगले स्टेप से डेटा बदल या मिट सकता है। पहले data recovery guide पढ़ें या विशेषज्ञ की मदद लें।',cant:'यह स्टेप नहीं कर पा रहे? पूरी गाइड खोलें।',doneTitle:'बढ़िया! अब USB की जाँच करें',doneBody:'Test file बनाएँ, पढ़ें, safely निकालें, दोबारा लगाकर जाँचें। पहले खराब हुई USB में पूरा capacity test करें और महत्वपूर्ण डेटा की इकलौती कॉपी इसमें न रखें।',finishTitle:'जबरदस्ती बार-बार repair न करें',finishBody:'आसान स्टेप फेल हो जाएँ तो बिना समझे formatting न दोहराएँ। संबंधित गाइड देखें और ज़रूरत हो तो USB बदलें या data recovery विशेषज्ञ से संपर्क करें।',openValidation:'USB validation checklist',allIssues:'दूसरी समस्या चुनें',result:'चुनी हुई समस्या',copy:'कॉपी',copied:'कॉपी हो गया',noCopy:'टेक्स्ट चुनकर कॉपी करें',stageHelp:'यह वेबसाइट USB तक पहुँचती नहीं और कोई कमांड खुद नहीं चलाती।'}
  };
  /* Observation-first path: no technical issue name required; no system access. */
  const DX = {
    en:{
      guideMe:'🧭 I am not sure — help me find the problem', chooseKnown:'Already know what is wrong?', knownSummary:'Show all 22 symptoms ↓', searchHint:'Search problems (for example: format, slow, missing)',
      questionHint:'You do not need to know technical terms. Answer what you actually see.',
      tryInspect:'If unsure, follow the on-screen instructions below. No changes are made to the drive.',
      unknown:'🤷 Not sure / I cannot tell', diagnosis:'Suggested troubleshooting path — not a confirmed diagnosis',
      helpTitle:'Still unsure? Here is a safe way to identify the problem',
      helpText:'Do not guess or format. These observations help distinguish a broken USB from a Windows/Mac/Linux access problem.',
      helpActions:'What did you notice after checking?',
      helpNotSeen:'USB does not appear even in the disk tools',
      helpSeen:'USB appears in disk tools, not in files',
      helpFiles:'Files open but editing is blocked',
      helpOther:'I still cannot tell',
      supportTitle:'Copy my diagnostic notes', copyNotes:'Copy observations for help',
      supportNote:'Copy this summary and share it with a trusted technician or project issue. Do not share personal files, disk serial numbers, or recovery keys.',
      summaryTitle:'USB Rescue — observation-based diagnostic notes',
      stopTitle:'Before testing: stop if there is physical damage',
      stopText:'Burnt smell, severe heat, bent connector, or a clicking external hard disk: unplug immediately. Avoid repeated power-ons when important data remains.',
      nextKnown:'Explore the 22 known problems instead',
      osInspect:{win:'Windows: press Win + R, type diskmgmt.msc, press Enter. Find USB by its size. Note whether it says RAW, Unallocated, No Media, or Healthy. Do not click Initialize or Format.',mac:'macOS: open Disk Utility → View → Show All Devices. Select the external device. Note whether it appears, its size, and whether a volume is mounted. Do not Erase.',linux:'Linux: open Disks, or run lsblk -e7 -o NAME,SIZE,MODEL,TRAN,FSTYPE,RO,MOUNTPOINTS. Identify by capacity and USB connection. Do not run mkfs/fsck.',other:'Phone/TV: check a known-good USB in the same port. Then test this USB on a Windows/Mac/Linux computer using disk utilities. Do not accept format prompts.'},
    },
    hi:{
      guideMe:'🧭 समस्या समझ नहीं आ रही — मुझे गाइड करें', chooseKnown:'समस्या पहले से पता है?', knownSummary:'सभी 22 समस्याएँ देखें ↓', searchHint:'समस्या खोजें (जैसे: Format, Slow, Missing)',
      questionHint:'तकनीकी नाम जानना जरूरी नहीं। स्क्रीन पर जो दिख रहा है वही चुनें।',
      tryInspect:'नहीं पता? नीचे दिए सुरक्षित तरीके से देखकर जवाब दें। USB में कोई बदलाव नहीं होगा।',
      unknown:'🤷 पता नहीं / समझ नहीं आया', diagnosis:'संभावित समस्या का रास्ता — पक्की diagnosis नहीं',
      helpTitle:'अभी भी समझ नहीं आ रहा? पहले यह सुरक्षित जाँच करें',
      helpText:'अंदाज़े से Format नहीं करना है। इससे पता चलेगा USB में दिक्कत है या कंप्यूटर में।',
      helpActions:'जाँच करने पर क्या दिखा?',
      helpNotSeen:'डिस्क टूल में भी USB नहीं दिखती',
      helpSeen:'डिस्क टूल में है, लेकिन फाइलों में नहीं',
      helpFiles:'फाइलें खुलती हैं, लेकिन बदल/डिलीट नहीं होतीं',
      helpOther:'अब भी पता नहीं चला',
      supportTitle:'अपनी जाँच का सार कॉपी करें',copyNotes:'जाँच का सार कॉपी करें',
      supportNote:'इसे जानकार व्यक्ति/प्रोजेक्ट issue में भेज सकते हैं। पर्सनल डेटा, serial number, या recovery key न भेजें।',
      summaryTitle:'USB Rescue — जाँच का सार',
      stopTitle:'पहले देखें: कहीं USB टूटी/जली तो नहीं?',
      stopText:'जलने की गंध, बहुत गर्म, टूटा connector, या external HDD से खटखट की आवाज़ आए तो USB निकाल दें। ज़रूरी डेटा हो तो बार-बार चालू न करें।',
      nextKnown:'22 समस्याओं की लिस्ट देखें',
      osInspect:{win:'Windows: Win + R दबाएँ, diskmgmt.msc लिखें। Size देखकर USB पहचानें। RAW, Unallocated, No Media या Healthy क्या दिखता है नोट करें। Initialize/Format न दबाएँ।',mac:'macOS: Disk Utility → View → Show All Devices खोलें। External USB दिखती है, Size क्या है, Mount हुई या नहीं देखें। Erase न करें।',linux:'Linux: Disks ऐप खोलें या lsblk -e7 -o NAME,SIZE,MODEL,TRAN,FSTYPE,RO,MOUNTPOINTS चलाएँ। USB/Size पहचानें। mkfs या fsck न चलाएँ।',other:'Phone/TV: उसी port में दूसरी सही USB चेक करें। इस USB को किसी PC/Mac/Linux पर लगाकर disk utility में भी देखें। Format prompt स्वीकार न करें।'}
    }
  };
  const observation = [
    {id:'physical',en:'Does the USB get dangerously hot, smell burnt, look damaged, or make clicking sounds (external HDD)?',hi:'क्या USB बहुत गर्म होती है, जलने की गंध आती है, टूटी है, या external HDD से खटखट की आवाज़ आती है?',choices:[
      ['Yes — something is physically wrong','हाँ, ऐसी दिक्कत है','hardware-damage'],
      ['No, nothing like that','नहीं, ऐसा कुछ नहीं','detection'],
      ['I have not noticed anything like that','ऐसा कुछ ध्यान नहीं गया','detection']
    ]},
    {id:'detection',en:'What happens when you plug in the USB?',hi:'USB लगाने पर क्या होता है?',choices:[
      ['I can see or open its files','फाइलें दिखती/खुलती हैं','visible'],
      ['I cannot find it in Files / This PC / Finder','This PC / Files / Finder में नहीं दिखती','inspect'],
      ['A warning or error message appears','Warning / Error दिखाई देता है','error'],
      ['It works on PC but not phone/TV/another OS','PC में चलती है, फोन/TV में नहीं','phone-tv-otg'],
      ['I do not know what to look for','क्या देखना है समझ नहीं आया','inspect']
    ]},
    {id:'inspect',en:'Check the drive in your system disk tool. What does it show?',hi:'अपने सिस्टम के Disk Tool में USB देखें। क्या दिख रहा है?',inspect:true,choices:[
      ['USB listed with normal size, but not in Files','USB सही Size में है, लेकिन Files में नहीं','not-showing'],
      ['USB listed as 0 bytes / No Media','USB में 0 bytes / No Media लिखा है','zero-capacity'],
      ['USB says RAW / Unallocated / asks to format','USB RAW / Unallocated / Format माँग रही है','raw-unformatted'],
      ['USB is not listed at all','डिस्क लिस्ट में USB बिल्कुल नहीं है','not-detected'],
      ['Cannot identify the correct disk','कौन-सी USB है समझ नहीं आया','help']
    ]},
    {id:'visible',en:'The USB appears. What is going wrong?',hi:'USB दिखती है। किस काम में परेशानी है?',choices:[
      ['Cannot save, edit or delete files','फाइलें जोड़/बदल/डिलीट नहीं कर पा रहे','write'],
      ['Files are missing or do not open','फाइलें गायब हैं या खुलती नहीं','files'],
      ['Very slow, freezes or disconnects','बहुत धीमी / अटकती / बार-बार निकलती है','speed'],
      ['Capacity, partitions or boot issue','Size / Partitions / Boot में परेशानी','space'],
      ['Works fine but I cannot eject it','फाइलें ठीक हैं, पर Safely Eject नहीं होती','cannot-eject'],
      ['I do not know what is wrong','ठीक समस्या समझ नहीं आ रही','help']
    ]},
    {id:'error',en:'Which message is closest to what you see?',hi:'स्क्रीन पर कौन-सा Error आ रहा है?',choices:[
      ['The disk is write protected','The disk is write protected','write-protected'],
      ['You need to format / RAW / unrecognized filesystem','Format माँगती है / RAW लिखा है','raw-unformatted'],
      ['Access denied / locked / BitLocker','Access Denied / Locked / BitLocker','encrypted-access'],
      ['USB device not recognized / Code 43','USB Device Not Recognized / Code 43','error-codes'],
      ['Scan and fix this drive (again and again)','हर बार Scan and Fix','recurring-repair'],
      ['Windows could not complete the format','Windows Format नहीं कर पा रहा','cannot-format'],
      ['Different message / not sure','दूसरा error / पता नहीं','help']
    ]},
    {id:'write',en:'What happens when you try to change files?',hi:'फाइल में बदलाव करने पर क्या होता है?',choices:[
      ['It explicitly says write-protected / read-only','Write-protected / Read-only लिखा है','write-protected'],
      ['Works on Windows but Mac cannot write','Windows में write होती है, Mac में नहीं','compatibility'],
      ['Only files larger than 4 GB cannot be copied','सिर्फ 4 GB से बड़ी फाइल Copy नहीं होती','large-files'],
      ['Access denied / permission error / locked','Access Denied / Permission / Locked','encrypted-access'],
      ['It simply fails without a clear message','बिना Error बताए फेल हो जाता है','help']
    ]},
    {id:'files',en:'What happened to the files?',hi:'फाइलों के साथ क्या हुआ?',choices:[
      ['Folders became shortcuts or appear hidden','फोल्डर Shortcut हो गए या Hidden हैं','hidden-files-malware'],
      ['Files were deleted, corrupted or are missing','फाइलें डिलीट / गायब / खराब हैं','lost-files'],
      ['An error prevents opening any folder','Error की वजह से फोल्डर नहीं खुलते','error'],
      ['I am unsure','पता नहीं','help']
    ]},
    {id:'speed',en:'What best describes the performance problem?',hi:'परेशानी किस तरह की है?',choices:[
      ['USB disconnects and reconnects on its own','USB अपने आप Disconnect / Reconnect होती है','disconnecting'],
      ['It stays connected but copying is extremely slow','कनेक्ट रहती है लेकिन Copy बहुत धीमी है','slow-usb'],
      ['USB feels dangerously hot','USB बहुत गर्म होती है','hardware-damage'],
      ['I cannot tell','पता नहीं','help']
    ]},
    {id:'space',en:'Which situation describes your USB?',hi:'आपकी USB में इनमें से क्या होता है?',choices:[
      ['Wrong, changing or suspicious capacity','Size गलत है या बदल जाता है','fake-capacity'],
      ['USB installer / bootable drive has extra partitions','Bootable USB में ज्यादा Partitions हैं','bootable-usb'],
      ['Bootable USB is not booting','Bootable USB Boot नहीं होती','usb-boot-failure'],
      ['A large file refuses to copy','बहुत बड़ी फाइल Copy नहीं होती','large-files'],
      ['I am not sure','पता नहीं','help']
    ]}
  ];
  const observationMap=Object.fromEntries(observation.map(q=>[q.id,q]));
  const issues = [
    {id:'not-detected',en:'USB not detected at all',hi:'USB बिल्कुल detect नहीं होती',steps:['port','enumeration','secondpc','hardware']},
    {id:'not-showing',en:'Not in File Explorer / Finder',hi:'This PC / Finder में नहीं दिखती',steps:['port','diskview','driveletter','partition']},
    {id:'write-protected',en:'Write protected / cannot delete',hi:'Write protected / डिलीट नहीं होता',steps:['physical','readonly','clearflag','policy','controller']},
    {id:'raw-unformatted',en:'RAW / asks to format',hi:'RAW / बार-बार Format माँगती है',steps:['diskview','differenthost','repairfs','partition']},
    {id:'cannot-format',en:'Formatting fails',hi:'Format नहीं हो रहा',steps:['physical','diskview','readonly','formatgui','controller']},
    {id:'zero-capacity',en:'0 bytes / No Media',hi:'0 bytes / No Media',steps:['port','diskview','secondpc','hardware']},
    {id:'fake-capacity',en:'Wrong capacity / fake drive',hi:'गलत capacity / नकली storage',steps:['capacity','diskview','f3','hardware']},
    {id:'lost-files',en:'Files missing / deleted / corrupt',hi:'Files गायब / डिलीट / खराब',steps:['preserve','hidden','datarecovery','hardware']},
    {id:'hidden-files-malware',en:'Shortcut virus / hidden files',hi:'Shortcut virus / Hidden files',steps:['preserve','hidden','antivirus','validation']},
    {id:'slow-usb',en:'USB extremely slow / copy freezes',hi:'USB बहुत धीमी / Copy रुकती है',steps:['port','capacity','slowcheck','hardware']},
    {id:'disconnecting',en:'USB disconnects randomly',hi:'USB बार-बार disconnect होती है',steps:['port','power','secondpc','hardware']},
    {id:'large-files',en:'File over 4 GB will not copy',hi:'4 GB से बड़ी File कॉपी नहीं होती',steps:['sizefs','backuplarge','formatgui','validation']},
    {id:'compatibility',en:'Works only on one OS/device',hi:'केवल किसी एक PC / OS में चलती है',steps:['differenthost','sizefs','mount','formatgui']},
    {id:'bootable-usb',en:'Bootable USB / extra partitions',hi:'Bootable USB / Extra partitions',steps:['diskview','bootmode','backuplarge','partition']},
    {id:'encrypted-access',en:'BitLocker / locked / access denied',hi:'BitLocker / Locked / Access denied',steps:['preserve','unlock','permissions','policy']},
    {id:'external-hdd-ssd',en:'External HDD / SSD issue',hi:'External HDD / SSD की परेशानी',steps:['port','power','diskview','professional']},
    {id:'hardware-damage',en:'Hot / bent / damaged USB',hi:'USB गर्म / टूटी / खराब है',steps:['noheat','professional']},
    {id:'error-codes',en:'USB Device Error 43 / unknown',hi:'USB Error 43 / Unknown Device',steps:['port','enumeration','secondpc','hardware']},
    {id:'phone-tv-otg',en:'Phone / TV / OTG doesn’t see USB',hi:'Phone / TV / OTG USB नहीं देखता',steps:['port','devicecompat','sizefs','formatgui']},
    {id:'cannot-eject',en:'Cannot safely eject USB',hi:'USB Safely Eject नहीं होती',steps:['safeeject','restartapp','validation']},
    {id:'usb-boot-failure',en:'Bootable USB won’t boot',hi:'Bootable USB Boot नहीं होती',steps:['port','bootmode','bootwrite','hardware']},
    {id:'recurring-repair',en:'Keeps asking Scan and fix',hi:'हर बार Scan and fix माँगती है',steps:['preserve','safeeject','repairfs','hardware']}
  ];
  const steps = {
    port:{risk:1,en:'Try a direct port and a second cable/adapter',hi:'सीधा पोर्ट और दूसरा केबल/अडैप्टर जाँचें',desc:'Disconnect safely. Try a different port without a USB hub. For SD cards check the LOCK slider and try another reader. If an external HDD/SSD, try a rated data cable.',hdesc:'Safely निकालें। दूसरा USB पोर्ट लगाएँ, hub हटाएँ। SD कार्ड में LOCK tab और दूसरा reader जाँचें। HDD/SSD में सही data cable लगाएँ।'},
    physical:{risk:1,en:'Check a physical write-lock switch',hi:'LOCK switch देखें',desc:'Most USB sticks have no switch, but SD adapters often do. Slide to unlock and try another reader, port and host.',hdesc:'ज़्यादातर USB में switch नहीं होता, लेकिन SD adapter में हो सकता है। Unlock करें, दूसरा reader/port जाँचें।'},
    preserve:{risk:1,en:'Protect remaining files first',hi:'पहले डेटा बचाएँ',desc:'Stop copying new data onto the drive. Back up readable files. Deleted/RAW/unstable media may need a read-only image or recovery specialist; formatting can destroy recovery chances.',hdesc:'नई फाइल USB में न डालें। जो फाइलें पढ़ सकती हैं उनका बैकअप करें। RAW/डिलीटेड/अनस्टेबल USB में विशेषज्ञ recovery की ज़रूरत हो सकती है।'},
    diskview:{risk:1,en:'Inspect the device and its partitions',hi:'USB और उसके partitions जाँचें',desc:'Find the physical USB and compare its size/model. Note whether it is Online, Unallocated, RAW, healthy, or No Media. Never assume Disk 1 is the USB.',hdesc:'USB का Size और Model मिलाएँ। Online, Unallocated, RAW या No Media देखें। Disk 1 हमेशा USB नहीं होती।',command:{win:'Win + R → diskmgmt.msc',mac:'Disk Utility → View → Show All Devices',linux:'lsblk -e7 -o NAME,PATH,SIZE,MODEL,TRAN,RO,FSTYPE,MOUNTPOINTS'}},
    enumeration:{risk:1,en:'Check whether USB hardware enumerates',hi:'USB hardware पहचानती है या नहीं देखें',desc:'Check the OS device list after insertion. If nothing changes even on a second computer, investigate port, adapter, power or device failure.',hdesc:'USB लगाने पर सिस्टम की device list बदलती है या नहीं देखें। दो PC पर भी न दिखे तो hardware/connection समस्या हो सकती है।',command:{win:'Device Manager → Universal Serial Bus controllers; Disk drives',mac:'Apple menu → About This Mac → System Report → USB',linux:'lsusb\nlsblk -e7 -o NAME,SIZE,TRAN,MODEL'}},
    secondpc:{risk:1,en:'Compare against another computer',hi:'दूसरे कंप्यूटर पर टेस्ट करें',desc:'Use a different USB port and, ideally, another computer or OS. Success elsewhere points to host settings/compatibility. Failure everywhere increases suspicion of device or adapter hardware.',hdesc:'दूसरा पोर्ट और दूसरा PC इस्तेमाल करें। वहाँ सही चले तो पहले PC की settings/format देखें। दोनों जगह fail हो तो hardware शक बढ़ता है।'},
    differenthost:{risk:1,en:'Check file-system compatibility on both systems',hi:'दोनों सिस्टम में File System देखें',desc:'Compare file-system type. Windows/Android/Linux/macOS support differs. A Mac may read NTFS but not write to it by default; this is not NAND failure.',hdesc:'File System देखें। macOS में NTFS पढ़ सकती है लेकिन सामान्यतः write नहीं करती; इसे hardware failure न मानें।',command:{win:'Get-Volume | Format-Table DriveLetter,FileSystem,HealthStatus',mac:'diskutil list external physical',linux:'lsblk -f'}},
    readonly:{risk:1,en:'Inspect read-only state without modifying data',hi:'Read-only state की जाँच करें',desc:'Inspect disk attributes and compare them to volume/mount flags. "Current Read-only State: Yes" with "Read-only: No" means a lower layer still reports read-only; it is not definitive NAND diagnosis.',hdesc:'Disk attribute और volume/mount दोनों देखें। "Current Read-only: Yes" लेकिन "Read-only: No" से NAND failure साबित नहीं होता।',command:{win:'diskpart\nlist disk\nselect disk N\ndetail disk\nattributes disk\nexit',mac:'diskutil list external physical\ndiskutil info /dev/diskN',linux:'lsblk -e7 -o NAME,RO,FSTYPE,MOUNTPOINTS\nsudo blockdev --getro /dev/sdX'}},
    clearflag:{risk:2,en:'Clear a software read-only flag (if present)',hi:'Software read-only flag हटाएँ',desc:'Only after verifying the selected disk. On Windows clear the DiskPart disk flag or use Set-Disk. This cannot bypass physical media protection. On Linux distinguish a read-only mount from device-level RO; do not force a damaged filesystem.',hdesc:'सही डिस्क पहचानने के बाद software flag बदलें। यह controller के hardware lock को नहीं हटाता। Linux पर read-only mount और disk RO अलग बातें हैं।',command:{win:'diskpart\nlist disk\nselect disk N\ndetail disk\nattributes disk clear readonly\nattributes disk\nexit',mac:'Disk Utility → Get Info / check NTFS, permissions and First Aid',linux:'findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS\nlsblk -o NAME,RO,FSTYPE,MOUNTPOINTS'}},
    policy:{risk:2,en:'Check OS policies and permissions',hi:'Windows policy / permission जाँचें',desc:'Corporate, school, security software and encryption policies can block write access. Never bypass managed-device controls; ask the administrator. Windows also has removable-storage deny-write settings.',hdesc:'School/office PC में policy से USB write block हो सकती है। Admin की अनुमति के बिना policy न बदलें।',command:{win:'gpedit.msc  (Pro/Enterprise only)\nComputer Configuration → Administrative Templates → System → Removable Storage Access',mac:'System Settings → Privacy & Security; check device management policies',linux:'findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS'}},
    driveletter:{risk:2,en:'Assign a missing drive letter or mount',hi:'Missing drive letter / mount ठीक करें',desc:'If the partition exists and is healthy but has no letter, add a drive letter in Disk Management. On Mac/Linux mount a supported existing volume; do not initialize it.',hdesc:'Partition healthy है मगर drive letter नहीं है? Disk Management में Change Drive Letter इस्तेमाल करें। Mac/Linux में existing volume Mount करें।',command:{win:'Win + R → diskmgmt.msc → right-click USB partition → Change Drive Letter and Paths',mac:'Disk Utility → select existing volume → Mount',linux:'GNOME Disks → select USB volume → Mount'}},
    mount:{risk:2,en:'Check mount permissions and file-system support',hi:'Mount, permission और format support देखें',desc:'A read-only mount, incompatible file system, user permissions or journal errors may prevent writing even when the drive itself is fine. Never force read-write on a corrupted filesystem.',hdesc:'Read-only mount, NTFS support, permissions या filesystem error वजह हो सकते हैं। खराब filesystem को जबरन write mode में न करें।',command:{win:'Get-Volume | Format-Table DriveLetter,FileSystem,HealthStatus',mac:'diskutil info /dev/diskN',linux:'findmnt -o SOURCE,TARGET,FSTYPE,OPTIONS'}},
    repairfs:{risk:3,en:'Consider filesystem repair only after backup',hi:'Backup के बाद ही filesystem repair',desc:'Corruption tools modify filesystem metadata. If data matters, first make a verified backup/image; for a RAW partition, do not run random format/recovery commands. See OS guide.',hdesc:'CHKDSK/First Aid/fsck कुछ data बदल सकते हैं। RAW में पहले backup या image बनाएँ; बिना जाँचे Format न करें।'},
    formatgui:{risk:4,en:'Only after backup: format a correctly identified USB',hi:'Backup के बाद ही USB Format करें',desc:'Use Disk Management, Disk Utility or GNOME Disks after confirming model/size. Choose exFAT for general cross-platform use. STOP if the drive is controller-locked or you are unsure of disk identity.',hdesc:'Size/model दोबारा जाँचें। फिर Disk Management/Disk Utility/GNOME Disks से Format करें। सामान्य उपयोग में exFAT ठीक रहता है।'},
    partition:{risk:4,en:'Recreate partitions only when data is expendable',hi:'केवल Backup के बाद Partition दोबारा बनाएँ',desc:'Missing/corrupt boot-media partitions can be recreated, but all contents may be destroyed. Do not initialize RAW or unallocated space holding files you still need.',hdesc:'गलत/खराब Partition बदले जा सकते हैं, लेकिन डेटा मिटेगा। ज़रूरी डेटा वाली RAW/Unallocated USB को Format न करें।'},
    controller:{risk:5,en:'Last resort: verify exact controller and NAND',hi:'अंतिम विकल्प: सही Controller/NAND पहचानें',desc:'Try this only if the USB is read-only across hosts, data is backed up, and a verified utility supports the precise controller + flash configuration. Incorrect MPTool settings can permanently brick it. Replacement may be safer.',hdesc:'दो PC पर read-only, Backup तैयार, और controller + NAND का सही tool मिलने पर ही कोशिश करें। गलत MPTool USB हमेशा के लिए खराब कर सकता है।'},
    hardware:{risk:1,en:'Stop if the device is failing or absent everywhere',hi:'हार्डवेयर फेल होने पर रुकें',desc:'No enumeration on multiple computers, repeated errors, overheating or a 0-byte No Media state may indicate failed controller/flash/bridge. Do not repeatedly power-cycle or format important data. Replace or consult recovery professional.',hdesc:'दो PC पर नहीं दिखे, बार-बार disconnect हो, गर्म हो या 0-byte No Media हो—बार-बार Format न करें। डेटा जरूरी हो तो specialist से बात करें।'},
    capacity:{risk:1,en:'Compare decimal GB with GiB and real capacity',hi:'Capacity का फर्क समझें',desc:'A sold-as-128GB drive may show ~119GiB in Windows; that is normal. Dramatically smaller or self-changing capacity needs checking against physical partitions and possible counterfeit flash.',hdesc:'128GB USB का Windows में करीब 119GiB दिखना सामान्य है। बहुत अधिक फर्क हो या size बार-बार बदले तो जाँचें।'},
    f3:{risk:3,en:'Perform a full write/read capacity test on backed-up drive',hi:'Backup के बाद पूरा Capacity test करें',desc:'F3 (Linux/macOS) and a trustworthy Windows full-capacity tester can expose fake/misbehaving NAND. File-based tests use available space and write lots of data. Destructive raw-device probes erase data—read the instructions first.',hdesc:'F3 जैसे capacity tools नकली storage पकड़ते हैं। ये पूरा ड्राइव भरते हैं; test के पहले Backup रखें। Raw probe डेटा मिटा सकता है।'},
    hidden:{risk:1,en:'Rule out hidden files, trash and changed paths',hi:'Hidden files / Trash / गलत folder देखें',desc:'Use the operating system’s Show Hidden Files option. Examine file paths, trash/recycle contents and whether the files live on a different partition. Never execute suspicious shortcuts.',hdesc:'Hidden files दिखाएँ, Recycle Bin/Trash और दूसरे partition जाँचें। अनजान shortcut या .exe कभी न चलाएँ।'},
    datarecovery:{risk:1,en:'Treat missing files as a data-recovery situation',hi:'गायब files में Data Recovery प्राथमिकता दें',desc:'If files are unique, stop any additional writes or repair operations. A specialist or read-only imaging workflow may help. Formatting now can reduce recovery chances.',hdesc:'जरूरी files गायब हैं तो USB में कुछ नया न लिखें। पहले image/recovery specialist से मदद लें।'},
    antivirus:{risk:2,en:'Scan safely for malware and validate real files',hi:'Malware scan करें, असली files जाँचें',desc:'Use updated built-in security tools, do not run untrusted USB executables, and back up recovered clean files. Deleting shortcuts does not recover deleted files.',hdesc:'Updated antivirus से scan करें, USB के संदिग्ध shortcut ना चलाएँ। Clean files का बैकअप लें।'},
    slowcheck:{risk:1,en:'Distinguish slow port from failing NAND',hi:'Slow USB port और खराब NAND में फर्क करें',desc:'Compare direct USB 3.x ports, another PC and copying one large file versus thousands of tiny files. I/O errors or repeated stalls indicate replacement rather than repeated formatting.',hdesc:'Direct USB 3 port व दूसरे PC पर test करें। एक बड़ी और कई छोटी files की speed अलग होती है। I/O error आए तो replace सोचें।'},
    power:{risk:1,en:'Check power delivery / unstable USB-C adapters',hi:'Power और USB-C Adapter जाँचें',desc:'External HDD/SSD may need higher USB power; try direct port, a known-good cable and manufacturer-approved power. If clicking, scorching hot or reconnecting constantly, stop.',hdesc:'HDD/SSD में पर्याप्त USB power चाहिए। अच्छा cable/port लगाएँ। क्लिक आवाज़ या बहुत गर्म होने पर तुरंत बंद करें।'},
    sizefs:{risk:1,en:'Check FAT32 4GiB file limit and compatibility',hi:'FAT32 की 4GiB file limit देखें',desc:'FAT32 cannot store an individual file of 4 GiB or larger. For cross-platform large files, consider exFAT after backup; avoid unnecessary reformatting if a supported transfer method exists.',hdesc:'FAT32 में एक file 4GiB या उससे बड़ी नहीं रखी जा सकती। Backup के बाद exFAT से बड़ी files चल सकती हैं।',command:{win:'Get-Volume | Format-Table DriveLetter,FileSystem',mac:'Disk Utility → select volume → Info → Format',linux:'lsblk -f'}},
    backuplarge:{risk:1,en:'Confirm backup and intended device compatibility',hi:'Backup और Device support confirm करें',desc:'Before changing file systems or partition layout, back up and verify data. Some older TVs, car stereos and boot firmware only understand FAT32 or particular partition layouts.',hdesc:'Format बदलने से पहले backup करें। कुछ टीवी/कार/पुराने डिवाइस में FAT32 ही चलता है।'},
    bootmode:{risk:1,en:'Check why the USB has unusual partitions',hi:'Bootable USB के extra partitions समझें',desc:'Windows/Linux installers may deliberately create multiple partitions or unusual filesystem layouts. Confirm the installation USB is no longer needed before resetting the entire stick.',hdesc:'Bootable USB में कई partitions होना अक्सर सामान्य है। इसे normal storage बनाने से पहले installer की जरूरत नहीं है, यह सुनिश्चित करें।'},
    unlock:{risk:1,en:'Check legitimate unlock/recovery options',hi:'वैध Unlock / Recovery Key जाँचें',desc:'For BitLocker or other encryption, use the authorized password or recovery key. No filesystem format tool will decrypt data; formatting destroys access. Managed drives may require IT approval.',hdesc:'BitLocker या encrypted USB में असली password/recovery key चाहिए। Format से data unlock नहीं होगा, बल्कि मिट जाएगा।'},
    permissions:{risk:2,en:'Inspect owner and file permissions',hi:'Owner और File permissions जाँचें',desc:'Access denied on a folder may be a filesystem or ownership restriction, not write protection. Check the exact error; never blindly recurse ownership commands over the wrong drive.',hdesc:'Access denied का कारण file permissions हो सकता है। गलत drive पर ownership commands न चलाएँ।'},
    professional:{risk:1,en:'Stop and choose repair, recovery, or replacement',hi:'Professional Recovery या Replacement चुनें',desc:'USB-connected HDD/SSD controllers and enclosures differ from USB sticks. SMART may be unavailable through bridges. If data is unique and the drive is physically failing, seek a professional before trying formatting or vendor MPTools.',hdesc:'External HDD/SSD में USB-pendrive MPTool लागू नहीं होते। डेटा खास है और hardware fail हो रहा है तो professional help लें।'},
    noheat:{risk:1,en:'Do not power a damaged or overheating drive',hi:'टूटी या बहुत गर्म USB फिर न लगाएँ',desc:'Bent connectors, burnt smell, water damage or unusual heat require disconnection. Do not open, freeze, oven-bake or short contacts on USB hardware.',hdesc:'मुड़ा connector, जलने की गंध, पानी लगना या बहुत गर्मी हो तो disconnect करें। USB को खोलना, गर्म करना या short करना नुकसानदेह है।'},
    devicecompat:{risk:1,en:'Check OTG support, power and device filesystem limits',hi:'OTG support, power और Format देखें',desc:'Many TVs, car stereos and cameras only support specific formats. Try a known-good compatible USB, check USB-OTG support and power needs, then decide whether a backup and format change are needed.',hdesc:'TV, कार और कैमरे में अलग File System support हो सकता है। सही OTG adapter, power और FAT32/exFAT support जाँचें।'},
    safeeject:{risk:1,en:'Close programs using the USB and eject normally',hi:'USB उपयोग करने वाले Programs बंद करें',desc:'Stop all transfers, close open files/apps, wait for activity to stop, then use Safely Remove/Eject. Do not unplug mid-write.',hdesc:'File copy पूरा करें, USB उपयोग करने वाली apps बंद करें और फिर Safely Remove करें। बीच में USB न निकालें।'},
    restartapp:{risk:1,en:'Try after applications are closed or after restart',hi:'Apps बंद करें या Restart के बाद Eject',desc:'A stuck handle can keep the device busy. Save your work, restart if appropriate and safely eject before reopening other apps.',hdesc:'किसी Program ने USB busy रखी हो सकती है। काम Save करें, जरूरत हो तो Restart करके USB safely निकालें।'},
    bootwrite:{risk:4,en:'Recreate verified boot media only if safe to erase',hi:'Backup के बाद सही Bootable USB बनाएँ',desc:'Use the OS vendor’s official imaging tool and verify ISO integrity. This overwrites the target USB and is appropriate only when no valuable data remains.',hdesc:'Official OS image/tool से Bootable USB फिर बनाएँ। ध्यान दें: target USB का सारा डेटा मिट सकता है।'},
    validation:{risk:1,en:'Validate recovered files before trusting the USB',hi:'USB की सफलता ठीक से जाँचें',desc:'Verify readable files, create a small test file, unplug safely, reconnect and compare data hashes. After a factory recovery, run full-capacity tests and avoid storing irreplaceable originals here.',hdesc:'फाइल लिखकर, पढ़कर, safely निकालकर दोबारा जाँचें। controller repair के बाद पूरा capacity test करें।'}
  };
  const OS = [{id:'win',en:'🪟 Windows 10 / 11',hi:'🪟 Windows 10 / 11'},{id:'mac',en:'🍎 macOS',hi:'🍎 macOS'},{id:'linux',en:'🐧 Linux',hi:'🐧 Linux'},{id:'other',en:'📱 Android / TV / Other',hi:'📱 Android / TV / अन्य'}];
  let lang='en',phase='os',os='',data='',issue='',position=0,complete=false,observed='physical',history=[],answers=[],fromTriage=false;
  const $=id=>document.getElementById(id);
  const clear=el=>{while(el.firstChild)el.removeChild(el.firstChild);};
  function node(tag,text,klass){const n=document.createElement(tag);if(klass)n.className=klass;if(text!==undefined&&text!==null)n.textContent=text;return n;}
  function append(t,el){t.appendChild(el);return el;}
  function link(text,url){const a=node('a',text);a.href=url;return a;}
  function btn(text,fn,klass='option'){const b=node('button',null,klass);b.type='button';if(klass==='option'){append(b,node('span',text));const arrow=node('span','→','arrow');arrow.setAttribute('aria-hidden','true');append(b,arrow);}else b.textContent=text;b.addEventListener('click',()=>{fn();const h=$('step').querySelector?.('h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}});return b;}
  function choice(root,items){const g=append(root,node('div',null,'option-grid'));items.forEach(x=>append(g,btn(x.label,x.action)));return g;}
  function heading(root,title,description){append(root,node('h3',title));append(root,node('p',description,'muted'));}
  function back(root,callback){append(root,btn(UI[lang].back,callback,'back'));}
  function riskStr(n){return [null,'safe','change','repair','erase','factory'][n];}
  function i18n(){document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(key==='heroTitle')el.innerHTML=UI[lang][key];else el.textContent=UI[lang][key];});$('language').textContent=lang==='en'?'हिंदी':'English';}
  function selectIssue(id,viaTriage=false){
    if(!issues.some(x=>x.id===id))return;
    if(id==='write-protected'){window.location.assign('write-protection.html');return;}
    issue=id;fromTriage=viaTriage;phase='steps';position=0;complete=false;render();
  }
  function beginDiagnosis(){observed='physical';history=[];answers=[];phase='triage';render();}
  function diagnosisAnswer(question,opt){
    history.push(question.id);
    answers.push({question:question.id,index:question.choices.indexOf(opt)});
    const target=opt[2];
    if(target==='help'){phase='triage-help';render();}
    else if(observationMap[target]){observed=target;render();}
    else selectIssue(target,true);
  }
  function diagnosisBack(){
    if(history.length){observed=history.pop();answers.pop();phase='triage';}
    else{phase='issue';}
    render();
  }
  function inspectionInfo(root){
    append(root,node('div',DX[lang].osInspect[os],'panel inspection'));
  }
  function supportSummary(){
    const t=DX[lang];
    const lines=[t.summaryTitle,'OS: '+(OS.find(x=>x.id===os)?.en||'Unknown'),'Backup: '+(data==='important'?'No / important files remain':'Available or unnecessary')];
    answers.forEach(a=>{const q=observationMap[a.question];if(q)lines.push(q[lang]+' → '+q.choices[a.index][lang==='hi'?1:0]);});
    lines.push('No automatic diagnosis confirmed. No format or write operations performed by this website.');
    return lines.join('\n');
  }
  function render(){
    i18n();const t=UI[lang],dx=DX[lang],root=$('step');clear(root);
    let progress=phase==='os'?18:phase==='data'?39:phase==='issue'?58:phase==='triage'?Math.min(82,60+history.length*4):phase==='triage-help'?84:94;
    if(phase==='steps')progress=Math.round(76+24*((position+1)/(issues.find(x=>x.id===issue)?.steps.length||1)));
    $('phase').textContent=phase==='triage'||phase==='triage-help'?(lang==='hi'?'लक्षण जाँच':'Symptom check'):(phase==='steps'?`${t.step} ${position+1}`:`${t.step} ${phase==='os'?1:phase==='data'?2:3} ${t.of} 3`);
    $('progressPercent').textContent=progress+'%';$('progressFill').style.width=progress+'%';
    if(phase==='os'){heading(root,t.osQ,t.osHelp);choice(root,OS.map(x=>({label:x[lang],action:()=>{os=x.id;phase='data';render();}})));return;}
    if(phase==='data'){heading(root,t.dataQ,t.dataHelp);choice(root,[{label:t.backed,action:()=>{data='safe';phase='issue';render();}},{label:t.notBacked,action:()=>{data='important';phase='issue';render();}},{label:t.uncertainBackup,action:()=>{data='important';phase='issue';render();}}]);back(root,()=>{phase='os';render();});return;}
    if(phase==='issue'){
      heading(root,t.issueQ,dx.questionHint);
      const featured=append(root,node('div',null,'diagnosis-entry'));
      append(featured,btn(dx.guideMe,beginDiagnosis,'action good guide-me'));
      append(root,node('p',dx.chooseKnown,'step-note'));
      const details=append(root,node('details',null,'known-issues'));
      append(details,node('summary',dx.knownSummary));
      const search=append(details,node('input',null,'issue-search'));
      search.type='search';search.placeholder=dx.searchHint;search.setAttribute('aria-label',dx.searchHint);
      const options=choice(details,issues.map(x=>({label:x[lang],action:()=>selectIssue(x.id,false)})));
      search.addEventListener('input',()=>{const query=search.value.trim().toLocaleLowerCase();
        for(const item of options.children)item.style.display=item.textContent.toLocaleLowerCase().includes(query)?'':'none';
      });
      back(root,()=>{phase='data';render();});return;
    }
    if(phase==='triage'){
      const q=observationMap[observed];if(!q){phase='triage-help';render();return;}
      heading(root,q[lang],dx.questionHint);
      if(q.id==='physical')append(root,node('p',dx.stopText,'danger'));
      if(q.inspect)inspectionInfo(root);
      choice(root,q.choices.map(c=>({label:c[lang==='hi'?1:0],action:()=>diagnosisAnswer(q,c)})));
      if(!q.choices.some(c=>c[2]==='help'))append(root,btn(dx.unknown,()=>{history.push(q.id);phase='triage-help';render();},'action unsure'));
      back(root,diagnosisBack);return;
    }
    if(phase==='triage-help'){
      heading(root,dx.helpTitle,dx.helpText);
      append(root,node('h4',dx.stopTitle));append(root,node('p',dx.stopText,'danger'));
      inspectionInfo(root);append(root,node('h4',dx.helpActions));
      choice(root,[
        {label:dx.helpNotSeen,action:()=>selectIssue('not-detected',true)},
        {label:dx.helpSeen,action:()=>selectIssue('not-showing',true)},
        {label:dx.helpFiles,action:()=>selectIssue('write-protected',true)}
      ]);
      append(root,node('p',dx.supportNote,'step-note'));
      const actions=append(root,node('div',null,'action-row'));
      const copyBtn=append(actions,btn(dx.copyNotes,async()=>{try{await navigator.clipboard.writeText(supportSummary());copyBtn.textContent=t.copied;}catch(e){copyBtn.textContent=t.noCopy;append(root,node('pre',supportSummary(),'command diagnostic-summary'));}},'action'));
      append(root,link(t.more,'docs/diagnose-unknown-usb.html'));
      append(root,node('p',''));
      append(root,btn(dx.nextKnown,()=>{phase='issue';render();},'action'));
      back(root,()=>{observed=history[history.length-1]||'physical';diagnosisBack();});return;
    }
    const curr=issues.find(x=>x.id===issue);if(!curr){phase='issue';render();return;}
    if(complete){heading(root,t.doneTitle,t.doneBody);append(root,node('p',curr[lang],'outcome'));append(root,link(t.openValidation,'docs/08-validation.html'));append(root,node('p',''));append(root,btn(t.allIssues,()=>{phase='issue';complete=false;render();},'action'));return;}
    if(position>=curr.steps.length){heading(root,t.finishTitle,t.finishBody);append(root,link(t.more,'docs/issues/'+issue+'.html'));append(root,node('p',''));append(root,btn(t.allIssues,()=>{phase='issue';position=0;render();},'action'));return;}
    const entry=steps[curr.steps[position]];const risky=entry.risk>=3 && data==='important';
    append(root,node('p',`${fromTriage?dx.diagnosis:t.result}: ${curr[lang]}`,'step-note'));
    heading(root,entry[lang],entry[lang==='hi'?'hdesc':'desc']);append(root,node('span',t[riskStr(entry.risk)],'risk-label risk-'+entry.risk));
    if(entry.command&&!risky){const cmd=entry.command[os];if(cmd){const c=append(root,node('div',null,'command'));append(c,node('code',cmd));const copy=append(c,btn(t.copy,async()=>{try{await navigator.clipboard.writeText(cmd);copy.textContent=t.copied;}catch(e){copy.textContent=t.noCopy;}},'copy'));copy.setAttribute('aria-label',t.copy+' command');}}
    if(risky){append(root,node('p',t.needBackup,'danger critical'));append(root,link(t.more,'docs/issues/'+issue+'.html'));append(root,node('p',''));append(root,link(lang==='hi'?'Data Recovery गाइड':'Data-preservation guide','docs/issues/lost-files.html'));}
    else{const a=append(root,node('div',null,'action-row'));append(a,btn(t.fixed,()=>{complete=true;render();},'action good'));append(a,btn(t.next,()=>{position++;render();},'action'));append(root,node('p',t.cant,'step-note'));append(root,link(t.more,'docs/issues/'+issue+'.html'));}
    back(root,()=>{if(position>0)position--;else if(fromTriage){phase='triage';observed=history.pop()||'physical';if(answers.length)answers.pop();}else phase='issue';render();});append(root,node('p',t.stageHelp,'step-note'));
  }
  $('language').addEventListener('click',()=>{lang=lang==='en'?'hi':'en';render();});$('reset').addEventListener('click',()=>{phase='os';os='';data='';issue='';position=0;complete=false;observed='physical';history=[];answers=[];fromTriage=false;render();});render();
})();
