const STORE_WHATSAPP = "916205468760";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzzFmIJloJ1pAOZgT8kDF8jtAR3zej68vsRaV8RSY1WnfRILvKeFIwu9kCAeV7Eaz4/exec";
const STORAGE_BILLS_KEY = "mlm_saved_bills_v1";
const STORAGE_REMINDERS_KEY = "mlm_saved_reminders_v1";
const SESSION_ADMIN_KEY = "mlm_admin_unlocked_v1";
const SESSION_PASS_KEY = "mlm_admin_pass_v1";
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

const translations = {
  hi: {
    btnLabel: "English",
    btnAria: "Switch website language to English",
    btnAdminLogin: "🔐 Admin",
    btnAdminUnlocked: "🔓 Admin On",
    adminActiveMsg: "🔓 Admin Mode Active: A4 Billing, Saved Bills History और Reminders Management खुला है।",
    goToBilling: "🧾 A4 बिल खोलें",
    btnLockAdmin: "🔒 लॉक करें",
    modalAdminTitle: "🔐 Admin लॉगिन (केवल संचालक / स्टाफ)",
    modalAdminSub: "A4 बिलिंग, सेव बिल हिस्ट्री और रिमाइंडर मैनेज करने के लिए Admin Password दर्ज करें।",
    phAdminPin: "Admin Password दर्ज करें",
    btnUnlockAdmin: "अनलॉक करें",
    btnCancel: "रद्द करें",
    topOffer: '🎉 सभी दवाईयों एवं हेल्थ प्रोडक्ट्स पर <strong>15% तक सीधी छूट</strong> | 📞',
    brandTitle: "माँ लक्ष्मी मेडिकोज",
    navHome: "होम",
    navCat: "सुविधाएं",
    navCalc: "A4 बिल (Admin)",
    navOrder: "दवाई / पर्चा भेजें",
    navRem: "मंथली रिमाइंडर",
    navContact: "संपर्क / लोकेशन",
    heroBadge: "आपकी सेहत हमारी प्राथमिकता • Your Health Our Priority",
    heroHeading: 'अब घर बैठे पाएं विश्वसनीय दवाईयां — <span class="gradient-text">15% सीधी छूट</span> के साथ',
    heroDesc: '<strong>माँ लक्ष्मी मेडिकोज (चतरो, गिरिडीह)</strong> में सभी ब्रांडेड व जनरल दवाईयां, बेबी केयर, डायबिटीज और हेल्थ प्रोडक्ट्स 100% असली गारंटी के साथ उपलब्ध हैं।',
    heroBtnRx: "📄 पर्चा (Prescription) भेजें",
    heroBtnCall: "📞 कॉल करें: 6205468760",
    stat1Title: "15% तक",
    stat1Sub: "सभी दवाईयों पर बचत",
    stat2Title: "100% असली",
    stat2Sub: "प्रमाणित मेडिसिन",
    stat3Title: "तुरंत जवाब",
    stat3Sub: "WhatsApp पर्चा सेवा",
    offTag: "छूट / OFF",
    locTitle: "हनुमान मंदिर के पास, चतरो देवरी रोड",
    locSub: "जिला - गिरिडीह, झारखंड (815314)",
    ownerChip: "🏥 चतरो का भरोसेमंद मेडिकल स्टोर",
    aboutTag: "हमारे बारे में • ABOUT US",
    aboutTitle: "स्वस्थ परिवार, खुशहाल जीवन",
    aboutDesc: '<strong>माँ लक्ष्मी मेडिकोज</strong> का उद्देश्य चतरो और आसपास के सभी गांवों के परिवारों को सही दवाई, उचित सलाह और किफायती दाम पर बेहतर स्वास्थ्य सेवा देना है।',
    feat1Title: "100% Genuine स्टॉक",
    feat1Desc: "सीधे अधिकृत डिस्ट्रीब्यूटर्स से प्रमाणित दवाईयां",
    feat2Title: "15% तक विशेष छूट",
    feat2Desc: "हर खरीद पर पारदर्शी बिल और सीधी बचत",
    feat3Title: "WhatsApp बुकिंग",
    feat3Desc: "आने से पहले पर्चे की फोटो भेजकर स्टॉक कन्फर्म करें",
    feat4Title: "मंथली रिमाइंडर",
    feat4Desc: "BP व शुगर की नियमित दवाईयों के लिए समय पर अलर्ट",
    catTag: "हमारे यहाँ उपलब्ध • CATEGORIES",
    catTitle: "दवाईयां और हेल्थ केयर की प्रमुख श्रेणियां",
    catSubtitle: "किसी भी श्रेणी पर क्लिक करके सीधे उस दवाई या सामान की उपलब्धता पूछें",
    phCatSearch: "श्रेणी या दवाई खोजें (जैसे: Sugar, Baby, BP, Syrup)...",
    btnResetFilter: "सभी दिखाएं",
    noCatMatch: "कोई श्रेणी मैच नहीं हुई। आप नीचे दिए गए फॉर्म से सीधे दवाई का नाम भेज सकते हैं।",
    badgeOff: "15% छूट",
    c1Title: "सभी प्रकार की दवाईयां",
    c1Desc: "डॉक्टर द्वारा लिखी गई सभी ब्रांडेड और जनरल दवाईयां ताजा स्टॉक में उपलब्ध।",
    c1Btn: "दवाई पूछें →",
    c2Title: "हेल्थ केयर प्रोडक्ट्स",
    c2Desc: "थर्मामीटर, बीपी मशीन, नेबुलाइजर, बैंडेज, फर्स्ट-एड किट और इम्यूनिटी बूस्टर।",
    c2Btn: "जानकारी लें →",
    c3Title: "बच्चों की देखभाल सामग्री",
    c3Desc: "बेबी फूड, डायपर, बेबी लोशन, साबुन, पाउडर और शिशु देखभाल का पूरा सामान।",
    c3Btn: "जानकारी लें →",
    c4Title: "कॉस्मेटिक एवं ब्यूटी केयर",
    c4Desc: "मेडिकेटेड फेसवॉश, स्किन क्रीम, शैम्पू, साबुन और दैनिक स्वच्छता उत्पाद।",
    c4Btn: "जानकारी लें →",
    c5Title: "डायबिटीज केयर",
    c5Desc: "शुगर जांचने की स्ट्रिप्स, ग्लूकोमीटर मशीन, इंसुलिन कूलिंग और शुगर सप्लीमेंट्स।",
    c5Btn: "जानकारी लें →",
    c6Title: "कोई खास दवाई नहीं मिल रही?",
    c6Desc: "यदि कोई विशेष दवाई चाहिए, तो हमें नाम या फोटो भेजें — हम उपलब्ध करा देंगे।",
    c6Btn: "अभी रिक्वेस्ट भेजें →",
    calcTag: "ADMIN COUNTER TOOL • SMART BILL & SAVINGS",
    calcTitle: "15% बचत और A4 एस्टीमेट बिल (केवल Admin के लिए)",
    calcDesc: "ग्राहक का नाम, भुगतान माध्यम (Cash/UPI), दवाईयों का MRP और छूट (%) डालें — बिल अपने आप बनेगा, A4 प्रिंट या WhatsApp शेयर करें।",
    billInputHeading: "🧾 बिल विवरण भरें",
    lblCourseDays: "कोर्स दिन:",
    lblBillName: "ग्राहक का पूरा नाम *",
    phBillName: "उदाहरण: रमेश कुमार",
    lblBillPhone: "मोबाइल नंबर",
    lblBillAddr: "गांव / पता",
    phBillAddr: "जैसे: चतरो, देवरी रोड",
    lblPayMode: "भुगतान माध्यम (Payment Mode)",
    lblItemsList: "दवाई / प्रोडक्ट, मात्रा, MRP (₹) व छूट (%)",
    btnAddItem: "+ आइटम जोड़ें",
    colItem: "आइटम नाम",
    colQty: "मात्रा",
    colMrp: "MRP ₹",
    colDisc: "छूट %",
    phItemName: "दवाई / प्रोडक्ट का नाम (जैसे: Paracetamol)",
    phItemMrp: "MRP ₹",
    btnPrintA4: "🖨️ A4 बिल प्रिंट / PDF",
    btnShareBillWa: "📲 WhatsApp बिल",
    btnClearBill: "🔄 नया बिल",
    savedBillsTitle: "💾 हाल के सेव बिल (Admin History)",
    btnClearHistory: "हिस्ट्री साफ करें",
    a4Tagline: "आपकी सेहत हमारी प्राथमिकता • Your Health Our Priority",
    a4PropShort: "संचालक:",
    a4DocTitle: "दवाई एस्टीमेट पर्ची (ESTIMATE SLIP — NOT A TAX INVOICE)",
    a4CustLabel: "ग्राहक का नाम:",
    a4PhoneLabel: "मोबाइल:",
    a4PayModeLabel: "Payment Mode:",
    a4DateLabel: "दिनांक व समय (IST):",
    a4AddrLabel: "पता:",
    thSn: "#",
    thItem: "दवाई / प्रोडक्ट",
    thQty: "मात्रा",
    thMrp: "MRP (₹)",
    thDisc: "छूट",
    thAmt: "राशि (₹)",
    calcMrpTotalLabel: "कुल MRP राशि (Total MRP):",
    calcSavedLabel: "आपकी सीधी बचत (Discount):",
    calcFinalLabel: "अनुमानित देय राशि (Net Payable):",
    a4SafetyTitle: "⚠️ महत्वपूर्ण जांच निर्देश (Customer Checklist):",
    a4SafetyNote: "दवाई लेते समय <strong>Expiry Date, Batch No. और पैकिंग की Seal</strong> ज़रूर जांच लें। डॉक्टर के पर्चे (Prescription) वाली दवाईयां केवल वैध पर्चे पर ही दी जाती हैं।",
    a4Note: "<strong>नोट:</strong> यह एक ऑनलाइन / काउंटर एस्टीमेट पर्ची है (GST/Tax Invoice नहीं)। अंतिम बिलिंग दुकान पर उपलब्ध स्टॉक और वैध डॉक्टर के पर्चे के अनुसार होगी।",
    a4BottomGreeting: "धन्यवाद • स्वस्थ परिवार, खुशहाल जीवन",
    orderTag: "आसान डिजिटल सुविधा • QUICK ORDER",
    orderTitle: "घर बैठे दवाई की उपलब्धता पूछें या पर्चा भेजें",
    orderDesc: "दुकान आने से पहले अपनी दवाई का नाम या डॉक्टर के पर्चे (Prescription) की फोटो भेजें। हम तुरंत चेक करके आपको बता देंगे।",
    step1Title: "नाम और दवाई लिखें",
    step1Desc: "फॉर्म में अपना नाम, नंबर और दवाई का नाम भरें।",
    step2Title: "पर्चे की फोटो चुनें",
    step2Desc: "मोबाइल से डॉक्टर के पर्चे की साफ फोटो सेलेक्ट करें।",
    step3Title: "सीधे WhatsApp पर भेजें",
    step3Desc: "एक क्लिक में आपका मैसेज दुकान के नंबर पर पहुंच जाएगा (फोटो WhatsApp चैट में अटैच करें)।",
    rxAlert: '⚠️ <strong>ध्यान दें:</strong> डॉक्टर की सलाह वाली (Prescription) दवाईयों के लिए वैध पर्चा दिखाना अनिवार्य है।',
    formTitle: "📋 दवाई / पर्चा रिक्वेस्ट फॉर्म",
    formSub: "भरते ही सीधे WhatsApp पर मैसेज तैयार हो जाएगा",
    lblName: "आपका पूरा नाम (Your Name) *",
    phName: "उदाहरण: रमेश कुमार",
    lblPhone: "मोबाइल नंबर *",
    phPhone: "10 अंकों का नंबर",
    lblVillage: "गांव / पता",
    phVillage: "जैसे: चतरो, देवरी रोड",
    lblMed: "दवाई का नाम या विवरण *",
    phMed: "दवाईयों के नाम लिखें या लिखें कि पर्चा भेज रहे हैं...",
    uploadTitle: "📷 डॉक्टर के पर्चे की फोटो चुनें (Optional)",
    uploadSub: "यहाँ क्लिक करके फोटो सेलेक्ट करें (Max 8 MB)",
    photoAttachTip: "WhatsApp खुलने के बाद इस फोटो को चैट में अटैच करके भेजें।",
    btnRemovePhoto: "हटाएं",
    btnSendWa: "📲 WhatsApp पर रिक्वेस्ट भेजें",
    remBadge: "⏰ नियमित मरीजों के लिए मुफ्त सुविधा",
    remTitle: "मंथली दवाई रिमाइंडर सेवा",
    remDesc: 'यदि घर में किसी को हर महीने <strong>BP, शुगर (Diabetes), थायराइड या हार्ट</strong> की दवाई लगती है, तो तारीख और अलर्ट समय दर्ज करें। हम WhatsApp के जरिए रिमाइंडर भेजने में मदद करेंगे और काउंटर रिकॉर्ड Admin पैनल में सुरक्षित रहेगा।',
    savedRemTitle: "📌 सेव किए गए मंथली रिमाइंडर (Admin)",
    btnClearRem: "सभी हटाएं",
    phRemName: "मरीज का पूरा नाम (जैसे: Savita Devi) *",
    phRemBookedBy: "परिवार के सदस्य का नाम / संबंध (Optional, जैसे: Deepak — बेटा)",
    phRemPhone: "मोबाइल नंबर (10 अंक) *",
    phRemDay: "माह की तारीख (1-31, जैसे: 15) *",
    optAlert2: "2 दिन पहले अलर्ट",
    optAlert1: "1 दिन पहले अलर्ट",
    optAlert0: "उसी तारीख को अलर्ट",
    phRemNote: "दवाई / खुराक विवरण (जैसे: Telma 40 + Thyronorm 50, BP / Sugar)",
    btnSetRem: "🔔 रिमाइंडर भेजें",
    faqTag: "सवाल-जवाब • FAQ",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    q1: "1. क्या सभी दवाईयों पर 15% की छूट मिलती है?",
    a1: "जी हाँ, अधिकांश सभी जनरल, ब्रांडेड दवाईयों और हेल्थ केयर प्रोडक्ट्स पर 15% तक की सीधी छूट दी जाती है (कुछ विशेष/निर्धारित मूल्य वाले आइटम्स पर अलग दर हो सकती है)।",
    q2: "2. क्या WhatsApp पर पर्चा भेजकर दवाई की कीमत पूछ सकते हैं?",
    a2: "बिल्कुल! आप ऊपर दिए गए फॉर्म से या सीधे 6205468760 पर WhatsApp के जरिए पर्चे की फोटो भेजकर दवाई की उपलब्धता और कुल बिल पूछ सकते हैं।",
    q3: "3. माँ लक्ष्मी मेडिकोज दुकान कहाँ स्थित है?",
    a3: "हमारी दुकान हनुमान मंदिर के पास, चतरो देवरी रोड, चतरो, जिला - गिरिडीह, झारखंड (पिन कोड: 815314) में स्थित है।",
    q4: "4. क्या बच्चों और डायबिटीज मरीजों का सारा सामान मिलता है?",
    a4: "जी हाँ, बेबी केयर (डायपर, बेबी फूड, लोशन) और डायबिटीज केयर (ग्लूकोमीटर, स्ट्रिप्स, सप्लीमेंट्स) के सभी प्रमुख प्रोडक्ट्स हमेशा उपलब्ध रहते हैं।",
    q5: "5. स्टोर खुलने का समय और ऑर्डर पिकअप/डिलीवरी का क्या नियम है?",
    a5: "दुकान प्रतिदिन सुबह 8:00 बजे से रात 9:00 बजे तक खुली रहती है। आप पहले से WhatsApp पर दवाई कन्फर्म करके स्टोर से तुरंत पिकअप कर सकते हैं; आसपास के क्षेत्र की उपलब्धता के लिए कॉल करके पूछें।",
    contactTag: "पता और संपर्क • CONTACT US",
    contactHeading: "माँ लक्ष्मी मेडिकोज (Maa Laxmi Medicos)",
    contactSub: "किसी भी सहायता या दवाई की जानकारी के लिए सीधे संपर्क करें:",
    addrLabel: "दुकान का पता:",
    addrVal: "हनुमान मंदिर के पास, चतरो देवरी रोड, चतरो, जिला - गिरिडीह, झारखंड - 815314",
    phoneLabel: "मोबाइल / WhatsApp नंबर:",
    timeLabel: "खुलने का समय:",
    timeVal: "सुबह 8:00 बजे से रात 9:00 बजे तक (प्रतिदिन)",
    btnCall: "📞 कॉल करें",
    btnWa: "💬 WhatsApp करें",
    btnMap: "🗺️ रास्ता देखें",
    disclaimer: '<strong>चिकित्सा अस्वीकरण (Medical Disclaimer):</strong> इस वेबसाइट पर दी गई जानकारी केवल सामान्य सुविधा और जागरूकता के लिए है। किसी भी बीमारी के इलाज या दवाई के सेवन से पहले योग्य डॉक्टर (Registered Medical Practitioner) की सलाह अवश्य लें।',
    footerCopy: '© 2026 <strong>माँ लक्ष्मी मेडिकोज (Maa Laxmi Medicos)</strong> • चतरो, गिरिडीह (815314)',
    footerTag: "आपकी सेहत हमारी प्राथमिकता | Your Health Our Priority",
    devCredit: 'वेबसाइट डिज़ाइन एवं डेवलपमेंट: <strong>Subham Kumar Ray</strong>',
    dockCall: "📞 अभी कॉल करें",
    dockWa: "💬 WhatsApp पर्चा",
    storeOpen: "दुकान अभी खुली है (Open Till 9 PM)",
    storeClosed: "दुकान बंद है • सुबह 8 बजे खुलेगी",
    ownerCredit: "<strong>प्रोप्राइटर / संचालक:</strong> बिपिन राय (Bipin Roy)",
    ownerLabel: "संचालक / प्रोप्राइटर (Proprietor):",
    ownerVal: "बिपिन राय (Bipin Roy)"
  },
  en: {
    btnLabel: "हिंदी में देखें",
    btnAria: "Switch website language to Hindi",
    btnAdminLogin: "🔐 Admin",
    btnAdminUnlocked: "🔓 Admin On",
    adminActiveMsg: "🔓 Admin Mode Active: A4 Billing, Saved Bills History & Reminders Management unlocked.",
    goToBilling: "🧾 Open A4 Bill",
    btnLockAdmin: "🔒 Lock",
    modalAdminTitle: "🔐 Admin Login (Owner / Counter Staff Only)",
    modalAdminSub: "Enter Admin Password to access A4 billing, saved bill history, and reminder management.",
    phAdminPin: "Enter Admin Password",
    btnUnlockAdmin: "Unlock",
    btnCancel: "Cancel",
    topOffer: '🎉 Flat <strong>Up to 15% OFF</strong> on All Medicines & Healthcare Products | 📞',
    brandTitle: "Maa Laxmi Medicos",
    navHome: "Home",
    navCat: "Categories",
    navCalc: "A4 Bill (Admin)",
    navOrder: "Order / Upload Rx",
    navRem: "Monthly Reminder",
    navContact: "Contact & Map",
    heroBadge: "Your Health Our Priority • Trusted Pharmacy in Chatro",
    heroHeading: 'Trusted Medicines & Healthcare — Now with <span class="gradient-text">Up to 15% OFF</span>',
    heroDesc: 'At <strong>Maa Laxmi Medicos (Chatro, Giridih)</strong>, get 100% genuine branded & generic medicines, baby care, diabetic care, and healthcare essentials at the best prices.',
    heroBtnRx: "📄 Send Prescription",
    heroBtnCall: "📞 Call Now: 6205468760",
    stat1Title: "Up to 15%",
    stat1Sub: "Direct Savings on Medicines",
    stat2Title: "100% Genuine",
    stat2Sub: "Authenticated Stock",
    stat3Title: "Fast Reply",
    stat3Sub: "WhatsApp Rx Support",
    offTag: "FLAT OFF",
    locTitle: "Near Hanuman Mandir, Chatro Deori Road",
    locSub: "Dist. Giridih, Jharkhand (815314)",
    ownerChip: "🏥 Chatro's Most Trusted Medical Store",
    aboutTag: "ABOUT US • MAA LAXMI MEDICOS",
    aboutTitle: "Healthy Family, Happy Life",
    aboutDesc: '<strong>Maa Laxmi Medicos</strong> is dedicated to serving families in Chatro and nearby villages with authentic medicines, transparent guidance, and affordable healthcare.',
    feat1Title: "100% Genuine Stock",
    feat1Desc: "Sourced directly from authorized pharmaceutical distributors",
    feat2Title: "Up to 15% Discount",
    feat2Desc: "Transparent billing and instant savings on every purchase",
    feat3Title: "WhatsApp Ordering",
    feat3Desc: "Send a photo of your prescription before visiting the store",
    feat4Title: "Monthly Reminder",
    feat4Desc: "Timely alerts for regular BP, Sugar, and Thyroid medicines",
    catTag: "AVAILABLE AT OUR STORE • CATEGORIES",
    catTitle: "Medicines & Healthcare Categories",
    catSubtitle: "Click any category below to instantly enquire about availability",
    phCatSearch: "Search category or medicine (e.g., Sugar, Baby, BP, Syrup)...",
    btnResetFilter: "Show All",
    noCatMatch: "No matching category found. You can send your medicine name directly via the request form below.",
    badgeOff: "15% OFF",
    c1Title: "All Types of Medicines",
    c1Desc: "All doctor-prescribed branded and generic medicines available in fresh stock.",
    c1Btn: "Enquire Now →",
    c2Title: "Health Care Products",
    c2Desc: "Thermometers, BP monitors, nebulizers, bandages, first-aid kits, and immunity boosters.",
    c2Btn: "Ask Details →",
    c3Title: "Baby Care Essentials",
    c3Desc: "Baby food, diapers, baby lotions, soaps, powders, and newborn care products.",
    c3Btn: "Ask Details →",
    c4Title: "Cosmetic & Personal Care",
    c4Desc: "Medicated facewash, skin creams, shampoos, soaps, and daily hygiene products.",
    c4Btn: "Ask Details →",
    c5Title: "Diabetic Care",
    c5Desc: "Blood sugar test strips, glucometer machines, insulin storage, and sugar supplements.",
    c5Btn: "Ask Details →",
    c6Title: "Medicine Not Listed?",
    c6Desc: "Need a specific medicine? Send us the name or photo and we will arrange it for you.",
    c6Btn: "Request Medicine →",
    calcTag: "ADMIN COUNTER TOOL • SMART BILL & SAVINGS",
    calcTitle: "15% Savings & A4 Estimate Bill (Admin Only)",
    calcDesc: "Enter customer details, payment mode (Cash/UPI), medicine MRP, and discount (%) — bill updates live for A4 print or WhatsApp share.",
    billInputHeading: "🧾 Enter Bill Details",
    lblCourseDays: "Course Days:",
    lblBillName: "Customer Full Name *",
    phBillName: "Example: Ramesh Kumar",
    lblBillPhone: "Mobile Number",
    lblBillAddr: "Village / Address",
    phBillAddr: "e.g., Chatro, Deori Road",
    lblPayMode: "Payment Mode",
    lblItemsList: "Medicine / Product, Qty, MRP (₹) & Discount (%)",
    btnAddItem: "+ Add Item",
    colItem: "Item Name",
    colQty: "Qty",
    colMrp: "MRP ₹",
    colDisc: "Disc %",
    phItemName: "Medicine / Product Name (e.g., Paracetamol)",
    phItemMrp: "MRP ₹",
    btnPrintA4: "🖨️ Print A4 Bill / PDF",
    btnShareBillWa: "📲 WhatsApp Bill",
    btnClearBill: "🔄 New Bill",
    savedBillsTitle: "💾 Recent Saved Bills (Admin History)",
    btnClearHistory: "Clear History",
    a4Tagline: "Your Health Our Priority • आपकी सेहत हमारी प्राथमिकता",
    a4PropShort: "Proprietor:",
    a4DocTitle: "MEDICINE ESTIMATE SLIP (NOT A GST / TAX INVOICE)",
    a4CustLabel: "Customer Name:",
    a4PhoneLabel: "Mobile:",
    a4PayModeLabel: "Payment Mode:",
    a4DateLabel: "Date & Time (IST):",
    a4AddrLabel: "Address:",
    thSn: "#",
    thItem: "Medicine / Product",
    thQty: "Qty",
    thMrp: "MRP (₹)",
    thDisc: "Discount",
    thAmt: "Amount (₹)",
    calcMrpTotalLabel: "Total MRP Amount:",
    calcSavedLabel: "Your Direct Savings (Discount):",
    calcFinalLabel: "Estimated Net Payable:",
    a4SafetyTitle: "⚠️ Customer Medicine Verification Checklist:",
    a4SafetyNote: "Please verify <strong>Expiry Date, Batch No., and intact Packaging Seal</strong> before accepting medicines. Prescription-only medicines are dispensed strictly against a valid doctor's prescription.",
    a4Note: "<strong>Note:</strong> This is an online / counter estimate slip (not a GST/Tax Invoice). Final billing is subject to counter stock availability and a valid prescription.",
    a4BottomGreeting: "Thank You • Healthy Family, Happy Life",
    orderTag: "EASY DIGITAL SERVICE • QUICK ORDER",
    orderTitle: "Check Medicine Availability or Send Prescription",
    orderDesc: "Send your medicine list or doctor's prescription photo on WhatsApp before visiting. We will confirm availability right away.",
    step1Title: "Enter Name & Medicines",
    step1Desc: "Fill in your name, mobile number, and required medicine names.",
    step2Title: "Select Prescription Photo",
    step2Desc: "Choose a clear photo of your doctor's prescription from your phone.",
    step3Title: "Send Directly on WhatsApp",
    step3Desc: "Your request opens in WhatsApp in one tap (attach the selected photo in chat).",
    rxAlert: '⚠️ <strong>Important Note:</strong> A valid doctor\'s prescription is mandatory for prescription-only medicines.',
    formTitle: "📋 Medicine / Prescription Request Form",
    formSub: "Submitting prepares your message directly for WhatsApp",
    lblName: "Your Full Name *",
    phName: "Example: Ramesh Kumar",
    lblPhone: "Mobile Number *",
    phPhone: "10-digit mobile number",
    lblVillage: "Village / Address",
    phVillage: "e.g., Chatro, Deori Road",
    lblMed: "Medicine Name or Details *",
    phMed: "Write medicine names or mention that you are attaching prescription...",
    uploadTitle: "📷 Select Prescription Photo (Optional)",
    uploadSub: "Tap here to choose an image (Max 8 MB)",
    photoAttachTip: "Attach this selected image inside the opened WhatsApp chat before sending.",
    btnRemovePhoto: "Remove",
    btnSendWa: "📲 Send Request on WhatsApp",
    remBadge: "⏰ Free Service for Regular Patients",
    remTitle: "Monthly Medicine Reminder Service",
    remDesc: 'If someone in your family takes monthly medicines for <strong>BP, Diabetes, Thyroid, or Heart</strong>, submit your refill day and alert timing via WhatsApp; saved records stay in Admin.',
    savedRemTitle: "📌 Saved Monthly Reminders (Admin)",
    btnClearRem: "Clear All",
    phRemName: "Patient Full Name (e.g., Savita Devi) *",
    phRemBookedBy: "Family Member / Relation (Optional, e.g., Deepak — Son)",
    phRemPhone: "Mobile Number (10 digits) *",
    phRemDay: "Refill Day (1-31, e.g., 15) *",
    optAlert2: "Alert 2 Days Before",
    optAlert1: "Alert 1 Day Before",
    optAlert0: "Alert On Refill Day",
    phRemNote: "Medicine / Dosage Note (e.g., Telma 40 + Thyronorm 50, BP / Sugar)",
    btnSetRem: "🔔 Send Reminder",
    faqTag: "FREQUENTLY ASKED QUESTIONS • FAQ",
    faqTitle: "Common Customer Questions",
    q1: "1. Do we get a 15% discount on all medicines?",
    a1: "Yes, up to 15% direct discount is offered on almost all generic, branded medicines, and healthcare products (select regulated/special items may vary).",
    q2: "2. Can I send a prescription on WhatsApp to check medicine prices?",
    a2: "Absolutely! Use the form above or message 6205468760 on WhatsApp with your prescription photo to check availability and estimated bill.",
    q3: "3. Where is Maa Laxmi Medicos located?",
    a3: "Our store is located Near Hanuman Mandir, Chatro Deori Road, Chatro, Dist. Giridih, Jharkhand (PIN: 815314).",
    q4: "4. Are baby care and diabetic care items available?",
    a4: "Yes, all major baby care (diapers, baby food, lotions) and diabetic care (glucometers, strips, supplements) products are always in stock.",
    q5: "5. What are the store timings and pickup/delivery rules?",
    a5: "The store is open daily from 8:00 AM to 9:00 PM. You can confirm medicines on WhatsApp for quick pickup; call ahead for local availability.",
    contactTag: "ADDRESS & CONTACT",
    contactHeading: "Maa Laxmi Medicos",
    contactSub: "Visit our store or contact us directly for any medicine enquiry:",
    addrLabel: "Store Address:",
    addrVal: "Near Hanuman Mandir, Chatro Deori Road, Chatro, Dist. Giridih, Jharkhand - 815314",
    phoneLabel: "Mobile / WhatsApp Number:",
    timeLabel: "Store Timings:",
    timeVal: "8:00 AM to 9:00 PM (Open All 7 Days)",
    btnCall: "📞 Call Now",
    btnWa: "💬 WhatsApp Us",
    btnMap: "🗺️ Get Directions",
    disclaimer: '<strong>Medical Disclaimer:</strong> Information provided on this website is for general convenience and awareness only. Always consult a Registered Medical Practitioner before taking any medication.',
    footerCopy: '© 2026 <strong>Maa Laxmi Medicos</strong> • Chatro, Giridih (815314)',
    footerTag: "Your Health Our Priority • आपकी सेहत हमारी प्राथमिकता",
    devCredit: 'Designed &amp; Developed by <strong>Subham Kumar Ray</strong>',
    dockCall: "📞 Call Store",
    dockWa: "💬 WhatsApp Rx",
    storeOpen: "Store is Open Now (Till 9 PM)",
    storeClosed: "Store Closed • Opens at 8:00 AM",
    ownerCredit: "<strong>Proprietor:</strong> Bipin Roy (बिपिन राय)",
    ownerLabel: "Proprietor / Owner:",
    ownerVal: "Bipin Roy (बिपिन राय)"
  }
};

let currentLang = localStorage.getItem("mlm_lang") || "hi";
let isAdminUnlocked = sessionStorage.getItem(SESSION_ADMIN_KEY) === "true";
let adminPasswordSession = sessionStorage.getItem(SESSION_PASS_KEY) || "";

let currentBillSummary = {
  billNo: "MLM-001",
  custName: "",
  custPhone: "",
  custAddr: "",
  payMode: "Cash",
  items: [],
  grossTotal: 0,
  totalDiscount: 0,
  netTotal: 0
};

function callSheetApiJsonp(payload) {
  return new Promise((resolve, reject) => {
    const cbName = "mlm_jsonp_cb_" + Date.now() + "_" + Math.floor(Math.random() * 100000);
    const scriptEl = document.createElement("script");
    let finished = false;

    const cleanup = () => {
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
      try {
        delete window[cbName];
      } catch (e) {
        window[cbName] = undefined;
      }
    };

    const timer = setTimeout(() => {
      if (!finished) {
        finished = true;
        cleanup();
        reject(new Error("JSONP_TIMEOUT"));
      }
    }, 12000);

    window[cbName] = function (data) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      cleanup();
      resolve(data);
    };

    const url = new URL(APPS_SCRIPT_URL);
    url.searchParams.set("callback", cbName);
    Object.keys(payload || {}).forEach((k) => {
      const val = payload[k];
      if (val !== undefined && val !== null) {
        url.searchParams.set(k, typeof val === "object" ? JSON.stringify(val) : String(val));
      }
    });

    scriptEl.src = url.toString();
    scriptEl.onerror = function () {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      cleanup();
      reject(new Error("JSONP_LOAD_ERROR"));
    };

    document.body.appendChild(scriptEl);
  });
}

async function callSheetApi(payload) {
  if (window.location.protocol === "file:") {
    return callSheetApiJsonp(payload);
  }
  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.json();
  } catch (err) {
    return callSheetApiJsonp(payload);
  }
}

function getLocalBills() {
  try {
    const raw = localStorage.getItem(STORAGE_BILLS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function setLocalBills(bills) {
  localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify((bills || []).slice(0, 30)));
}

function getLocalReminders() {
  try {
    const raw = localStorage.getItem(STORAGE_REMINDERS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function setLocalReminders(reminders) {
  localStorage.setItem(STORAGE_REMINDERS_KEY, JSON.stringify((reminders || []).slice(0, 50)));
}

function syncNextBillSeqFromHistory(bills) {
  let maxNum = parseInt(localStorage.getItem("mlm_bill_seq") || "1", 10);
  if (isNaN(maxNum) || maxNum < 1) maxNum = 1;

  (bills || []).forEach((b) => {
    const match = String(b.billNo || "").match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!isNaN(n) && n >= maxNum) {
        maxNum = n + 1;
      }
    }
  });

  localStorage.setItem("mlm_bill_seq", String(maxNum));
}

async function refreshAdminDataFromSheet() {
  if (!isAdminUnlocked || !adminPasswordSession) return;
  try {
    const data = await callSheetApi({
      action: "login",
      password: adminPasswordSession
    });
    if (data && data.ok) {
      if (Array.isArray(data.bills)) {
        setLocalBills(data.bills);
        syncNextBillSeqFromHistory(data.bills);
      }
      if (Array.isArray(data.reminders)) {
        setLocalReminders(data.reminders);
      }
      updateA4Bill();
      renderSavedBills();
      renderSavedReminders();
    }
  } catch (err) {
    renderSavedBills();
    renderSavedReminders();
  }
}

function syncAdminView() {
  const adminToggleBtn = document.getElementById("adminToggleBtn");
  const adminActiveBar = document.getElementById("adminActiveBar");
  const calcSection = document.getElementById("calculator");
  const adminRemindersPanel = document.getElementById("adminRemindersPanel");
  const dict = translations[currentLang];

  if (adminToggleBtn) {
    adminToggleBtn.classList.toggle("unlocked", isAdminUnlocked);
    adminToggleBtn.textContent = isAdminUnlocked ? dict.btnAdminUnlocked : dict.btnAdminLogin;
  }

  if (adminActiveBar) {
    adminActiveBar.style.display = isAdminUnlocked ? "block" : "none";
  }

  if (calcSection) {
    calcSection.style.display = isAdminUnlocked ? "block" : "none";
  }

  if (adminRemindersPanel) {
    adminRemindersPanel.style.display = isAdminUnlocked ? "block" : "none";
  }

  document.querySelectorAll(".admin-only-nav").forEach((el) => {
    el.style.display = isAdminUnlocked ? "inline-flex" : "none";
  });

  if (isAdminUnlocked) {
    updateA4Bill();
    renderSavedBills();
    renderSavedReminders();
  }
}

function openAdminModal() {
  const modal = document.getElementById("adminPinModal");
  const input = document.getElementById("adminPinInput");
  const err = document.getElementById("adminPinError");
  if (err) err.textContent = "";
  if (input) input.value = "";
  if (modal) {
    modal.style.display = "flex";
    setTimeout(() => input && input.focus(), 50);
  }
}

function closeAdminModal() {
  const modal = document.getElementById("adminPinModal");
  if (modal) modal.style.display = "none";
}

function lockAdminSession() {
  isAdminUnlocked = false;
  adminPasswordSession = "";
  sessionStorage.removeItem(SESSION_ADMIN_KEY);
  sessionStorage.removeItem(SESSION_PASS_KEY);
  syncAdminView();
}

function getIndianDateTime() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const timeStr = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  return `${dateStr} • ${timeStr} IST`;
}

function formatBillSeq(num) {
  const safeNum = Math.max(1, parseInt(num, 10) || 1);
  return String(safeNum).padStart(3, "0");
}

function getCurrentBillNumber() {
  let num = parseInt(localStorage.getItem("mlm_bill_seq") || "1", 10);
  if (isNaN(num) || num < 1) {
    num = 1;
    localStorage.setItem("mlm_bill_seq", "1");
  }
  return `MLM-${formatBillSeq(num)}`;
}

function incrementBillNumber() {
  let num = parseInt(localStorage.getItem("mlm_bill_seq") || "1", 10);
  if (isNaN(num) || num < 1) num = 1;
  num += 1;
  localStorage.setItem("mlm_bill_seq", String(num));
  const billNoDisplay = document.getElementById("billNoDisplay");
  if (billNoDisplay) {
    billNoDisplay.textContent = `Bill No: MLM-${formatBillSeq(num)}`;
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function isValidIndianMobile(phone) {
  return /^[6-9][0-9]{9}$/.test(phone.trim());
}

function validatePhoneInput(inputEl, hintEl) {
  if (!inputEl || !hintEl) return true;
  const val = inputEl.value.trim();
  if (!val) {
    hintEl.textContent = "";
    return true;
  }
  if (!isValidIndianMobile(val)) {
    hintEl.textContent = currentLang === "hi"
      ? "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।"
      : "Enter a valid 10-digit mobile number.";
    return false;
  }
  hintEl.textContent = "";
  return true;
}

function formatPayModeLabel(mode) {
  if (mode === "UPI") return "UPI / Online";
  if (mode === "Pending") return currentLang === "hi" ? "Counter Payment (बाकी)" : "Pay at Counter";
  return currentLang === "hi" ? "Cash (नकद)" : "Cash";
}

function createBillRowHtml(item = {}) {
  const dict = translations[currentLang];
  const nameVal = escapeHtml(item.name || "");
  const qtyVal = Math.max(1, parseInt(item.qty, 10) || 1);
  const mrpVal = item.mrp !== undefined && item.mrp !== "" ? item.mrp : "";
  const discVal = item.disc !== undefined && item.disc !== "" ? item.disc : 15;

  return `
    <div class="bill-item-row">
      <input type="text" class="item-name-input" value="${nameVal}" placeholder="${dict.phItemName}" />
      <input type="number" class="item-qty-input" value="${qtyVal}" min="1" title="Qty" />
      <input type="number" class="item-mrp-input" value="${mrpVal}" placeholder="${dict.phItemMrp}" min="0" step="0.01" />
      <input type="number" class="item-disc-input" value="${discVal}" min="0" max="100" step="0.5" title="Discount %" />
      <button type="button" class="btn-remove-row" title="Remove" onclick="removeBillRow(this)">✕</button>
    </div>
  `;
}

function applyCourseDays(days) {
  if (!isAdminUnlocked) return;
  const qtyInputs = document.querySelectorAll(".item-qty-input");
  qtyInputs.forEach((el) => {
    const nameEl = el.parentElement.querySelector(".item-name-input");
    const mrpEl = el.parentElement.querySelector(".item-mrp-input");
    if ((nameEl && nameEl.value.trim()) || (mrpEl && parseFloat(mrpEl.value) > 0)) {
      el.value = days;
    }
  });
  updateA4Bill();
}

function updateA4Bill() {
  const nameInput = document.getElementById("billCustName");
  const phoneInput = document.getElementById("billCustPhone");
  const addrInput = document.getElementById("billCustAddr");
  const payModeSelect = document.getElementById("billPayMode");

  const outName = document.getElementById("outCustName");
  const outPhone = document.getElementById("outCustPhone");
  const outAddr = document.getElementById("outCustAddr");
  const outPayMode = document.getElementById("outPayMode");
  const outDate = document.getElementById("outBillDate");
  const billNoDisplay = document.getElementById("billNoDisplay");
  const tbody = document.getElementById("a4TableBody");

  const outTotalMrp = document.getElementById("outTotalMrp");
  const savedAmount = document.getElementById("savedAmount");
  const finalAmount = document.getElementById("finalAmount");

  if (!tbody) return;

  const billNo = getCurrentBillNumber();
  const displayName = (nameInput && nameInput.value.trim()) ||
    (currentLang === "hi" ? "सामान्य ग्राहक" : "Walk-in Customer");
  const displayPhone = (phoneInput && phoneInput.value.trim()) || "—";
  const displayAddr = (addrInput && addrInput.value.trim()) || "Chatro, Giridih (815314)";
  const rawPayMode = (payModeSelect && payModeSelect.value) || "Cash";
  const displayPayMode = formatPayModeLabel(rawPayMode);

  if (outName) outName.textContent = displayName;
  if (outPhone) outPhone.textContent = displayPhone;
  if (outAddr) outAddr.textContent = displayAddr;
  if (outPayMode) outPayMode.textContent = displayPayMode;
  if (outDate) outDate.textContent = getIndianDateTime();
  if (billNoDisplay) billNoDisplay.textContent = `Bill No: ${billNo}`;

  const rows = document.querySelectorAll(".bill-item-row");
  let htmlRows = "";
  let grossTotal = 0;
  let totalDiscount = 0;
  let netTotal = 0;
  let index = 1;
  const parsedItems = [];

  rows.forEach((row) => {
    const nameEl = row.querySelector(".item-name-input");
    const qtyEl = row.querySelector(".item-qty-input");
    const mrpEl = row.querySelector(".item-mrp-input");
    const discEl = row.querySelector(".item-disc-input");

    const itemName = nameEl ? nameEl.value.trim() : "";
    const qty = Math.max(1, parseInt(qtyEl ? qtyEl.value : 1, 10) || 1);
    const mrpPerUnit = Math.max(0, parseFloat(mrpEl ? mrpEl.value : 0) || 0);
    let discPct = parseFloat(discEl ? discEl.value : 15);
    if (isNaN(discPct)) discPct = 15;
    discPct = Math.min(100, Math.max(0, discPct));

    const rowMrp = Math.round(mrpPerUnit * qty);
    const rowDisc = Math.round((rowMrp * discPct) / 100);
    const rowNet = Math.max(0, rowMrp - rowDisc);

    if (itemName || rowMrp > 0) {
      grossTotal += rowMrp;
      totalDiscount += rowDisc;
      netTotal += rowNet;

      const cleanLabel = itemName || (currentLang === "hi" ? "दवाई / आइटम" : "Medicine / Item");
      parsedItems.push({
        name: itemName,
        qty,
        mrp: mrpPerUnit,
        disc: discPct,
        rowMrp,
        rowDisc,
        rowNet
      });

      htmlRows += `
        <tr>
          <td>${index++}</td>
          <td>${escapeHtml(cleanLabel)}</td>
          <td>${qty}</td>
          <td>₹ ${rowMrp}</td>
          <td>₹ ${rowDisc} (${discPct}%)</td>
          <td>₹ ${rowNet}</td>
        </tr>
      `;
    }
  });

  if (!htmlRows) {
    htmlRows = `
      <tr>
        <td>1</td>
        <td>${currentLang === "hi" ? "उदाहरण दवाई (MRP दर्ज करें)" : "Sample Medicine (Enter MRP)"}</td>
        <td>1</td>
        <td>₹ 0</td>
        <td>₹ 0 (15%)</td>
        <td>₹ 0</td>
      </tr>
    `;
  }

  tbody.innerHTML = htmlRows;
  if (outTotalMrp) outTotalMrp.textContent = `₹ ${grossTotal}`;
  if (savedAmount) savedAmount.textContent = `₹ ${totalDiscount}`;
  if (finalAmount) finalAmount.textContent = `₹ ${netTotal}`;

  currentBillSummary = {
    billNo,
    custName: displayName,
    custPhone: displayPhone,
    custAddr: displayAddr,
    payMode: rawPayMode,
    payModeLabel: displayPayMode,
    items: parsedItems,
    grossTotal,
    totalDiscount,
    netTotal
  };
}

function resetBillToFresh() {
  const nameEl = document.getElementById("billCustName");
  const phoneEl = document.getElementById("billCustPhone");
  const addrEl = document.getElementById("billCustAddr");
  const payModeEl = document.getElementById("billPayMode");
  const phoneHintEl = document.getElementById("billPhoneHint");
  const container = document.getElementById("billItemsContainer");

  if (nameEl) nameEl.value = "";
  if (phoneEl) phoneEl.value = "";
  if (addrEl) addrEl.value = "";
  if (payModeEl) payModeEl.value = "Cash";
  if (phoneHintEl) phoneHintEl.textContent = "";

  if (container) {
    container.innerHTML = createBillRowHtml({ disc: 15 });
  }

  updateA4Bill();
}

async function saveCurrentBillToHistory() {
  if (!isAdminUnlocked) return;
  if (!currentBillSummary.items.length || currentBillSummary.grossTotal <= 0) return;

  const entry = {
    id: String(Date.now()),
    billNo: currentBillSummary.billNo,
    custName: currentBillSummary.custName,
    custPhone: currentBillSummary.custPhone,
    custAddr: currentBillSummary.custAddr,
    payMode: currentBillSummary.payMode || "Cash",
    items: currentBillSummary.items,
    grossTotal: currentBillSummary.grossTotal,
    totalDiscount: currentBillSummary.totalDiscount,
    netTotal: currentBillSummary.netTotal,
    savedAt: getIndianDateTime()
  };

  const localBills = getLocalBills().filter((b) => b.billNo !== entry.billNo);
  localBills.unshift(entry);
  setLocalBills(localBills);
  renderSavedBills();

  if (adminPasswordSession) {
    try {
      const resp = await callSheetApi({
        action: "saveBill",
        password: adminPasswordSession,
        bill: entry
      });
      if (resp && resp.ok && Array.isArray(resp.bills)) {
        setLocalBills(resp.bills);
        renderSavedBills();
      }
    } catch (e) {}
  }
}

function loadSavedBill(id) {
  if (!isAdminUnlocked) return;
  const bills = getLocalBills();
  const found = bills.find((b) => b.id === id);
  if (!found) return;

  const nameInput = document.getElementById("billCustName");
  const phoneInput = document.getElementById("billCustPhone");
  const addrInput = document.getElementById("billCustAddr");
  const payModeSelect = document.getElementById("billPayMode");
  const container = document.getElementById("billItemsContainer");

  if (nameInput) nameInput.value = found.custName === "सामान्य ग्राहक" || found.custName === "Walk-in Customer" ? "" : found.custName;
  if (phoneInput) phoneInput.value = found.custPhone === "—" ? "" : found.custPhone;
  if (addrInput) addrInput.value = found.custAddr || "";
  if (payModeSelect) payModeSelect.value = found.payMode || "Cash";

  if (container && Array.isArray(found.items) && found.items.length > 0) {
    container.innerHTML = found.items.map((it) => createBillRowHtml(it)).join("");
  }
  updateA4Bill();
}

async function deleteSavedBill(id) {
  if (!isAdminUnlocked) return;
  const bills = getLocalBills().filter((b) => b.id !== id);
  setLocalBills(bills);
  renderSavedBills();

  if (adminPasswordSession) {
    try {
      const resp = await callSheetApi({
        action: "deleteBill",
        password: adminPasswordSession,
        id: id
      });
      if (resp && resp.ok && Array.isArray(resp.bills)) {
        setLocalBills(resp.bills);
        renderSavedBills();
      }
    } catch (e) {}
  }
}

function renderSavedBills() {
  const listEl = document.getElementById("savedBillsList");
  if (!listEl || !isAdminUnlocked) return;

  const bills = getLocalBills();
  if (!bills.length) {
    listEl.innerHTML = `<small style="color: var(--muted);">${currentLang === "hi" ? "अभी कोई सेव बिल नहीं है। प्रिंट या WhatsApp बिल भेजने पर Google Sheet में सेव होगा।" : "No saved bills yet. Bills appear here after printing or sharing."}</small>`;
    return;
  }

  listEl.innerHTML = bills.map((b) => `
    <div class="saved-bill-card">
      <div class="saved-bill-meta">
        <strong>${escapeHtml(b.billNo)} • ${escapeHtml(b.custName)} (${escapeHtml(b.payMode || "Cash")})</strong>
        <small>Net: ₹${b.netTotal} (Saved ₹${b.totalDiscount}) • ${escapeHtml(b.savedAt)}</small>
      </div>
      <div class="saved-card-actions">
        <button type="button" class="mini-action-btn" onclick="loadSavedBill('${b.id}')">${currentLang === "hi" ? "खोलें" : "Load"}</button>
        <button type="button" class="mini-action-btn del" onclick="deleteSavedBill('${b.id}')">✕</button>
      </div>
    </div>
  `).join("");
}

function buildBillWhatsAppText() {
  const s = currentBillSummary;
  const lines = s.items.map((it, idx) => {
    const label = it.name || (currentLang === "hi" ? "दवाई / आइटम" : "Item");
    return `${idx + 1}. ${label} x${it.qty} | MRP ₹${it.rowMrp} | ${it.disc}% Off (-₹${it.rowDisc}) = *₹${it.rowNet}*`;
  });

  if (currentLang === "hi") {
    return `*माँ लक्ष्मी मेडिकोज — दवाई एस्टीमेट पर्ची*%0A` +
      `🧾 *बिल नं:* ${encodeURIComponent(s.billNo)}%0A` +
      `👤 *ग्राहक:* ${encodeURIComponent(s.custName)}%0A` +
      `📞 *मोबाइल:* ${encodeURIComponent(s.custPhone)}%0A` +
      `📍 *पता:* ${encodeURIComponent(s.custAddr)}%0A` +
      `💳 *Payment Mode:* ${encodeURIComponent(s.payModeLabel || s.payMode)}%0A%0A` +
      `*आइटम्स:*%0A${encodeURIComponent(lines.join("\n"))}%0A%0A` +
      `💰 *कुल MRP:* ₹${s.grossTotal}%0A` +
      `🎉 *कुल बचत:* ₹${s.totalDiscount}%0A` +
      `✅ *अनुमानित देय राशि:* *₹${s.netTotal}*%0A%0A` +
      `⚠️ _दवाई लेते समय Expiry Date और Seal ज़रूर जांच लें। यह केवल एस्टीमेट पर्ची है (GST/Tax Invoice नहीं)।_`;
  }

  return `*Maa Laxmi Medicos — Medicine Estimate Slip*%0A` +
    `🧾 *Bill No:* ${encodeURIComponent(s.billNo)}%0A` +
    `👤 *Customer:* ${encodeURIComponent(s.custName)}%0A` +
    `📞 *Mobile:* ${encodeURIComponent(s.custPhone)}%0A` +
    `📍 *Address:* ${encodeURIComponent(s.custAddr)}%0A` +
    `💳 *Payment Mode:* ${encodeURIComponent(s.payModeLabel || s.payMode)}%0A%0A` +
    `*Items:*%0A${encodeURIComponent(lines.join("\n"))}%0A%0A` +
    `💰 *Total MRP:* ₹${s.grossTotal}%0A` +
    `🎉 *Total Savings:* ₹${s.totalDiscount}%0A` +
    `✅ *Net Payable:* *₹${s.netTotal}*%0A%0A` +
    `⚠️ _Please check Expiry Date & Seal before accepting medicines. Estimate slip only (not a GST/Tax Invoice)._`;
}

function formatAlertBeforeLabel(daysBefore) {
  const d = Number(daysBefore) || 0;
  if (currentLang === "hi") {
    if (d === 2) return "2 दिन पहले";
    if (d === 1) return "1 दिन पहले";
    return "उसी तारीख को";
  }
  if (d === 2) return "2 days before";
  if (d === 1) return "1 day before";
  return "On refill day";
}

function formatReminderStatusLabel(status) {
  if (status === "sent") return "Sent";
  if (status === "refilled") return "Refilled";
  return "Pending";
}

function getEffectiveAlertDay(dayNum, alertBefore) {
  const refillDay = Math.min(31, Math.max(1, Number(dayNum) || 1));
  const offset = Math.max(0, Number(alertBefore) || 0);
  const target = refillDay - offset;
  return target >= 1 ? target : Math.max(1, 30 + target);
}

async function saveReminderItem(item) {
  const list = getLocalReminders();
  list.unshift(item);
  setLocalReminders(list);
  if (isAdminUnlocked) renderSavedReminders();

  if (adminPasswordSession) {
    try {
      const resp = await callSheetApi({
        action: "saveReminder",
        password: adminPasswordSession,
        reminder: item
      });
      if (resp && resp.ok && Array.isArray(resp.reminders)) {
        setLocalReminders(resp.reminders);
        if (isAdminUnlocked) renderSavedReminders();
      }
    } catch (e) {}
  }
}

async function updateReminderStatus(id, nextStatus) {
  if (!isAdminUnlocked) return;
  const list = getLocalReminders().map((r) => (r.id === id ? { ...r, status: nextStatus } : r));
  setLocalReminders(list);
  renderSavedReminders();

  if (adminPasswordSession) {
    try {
      const resp = await callSheetApi({
        action: "updateReminderStatus",
        password: adminPasswordSession,
        id: id,
        status: nextStatus
      });
      if (resp && resp.ok && Array.isArray(resp.reminders)) {
        setLocalReminders(resp.reminders);
        renderSavedReminders();
      }
    } catch (e) {}
  }
}

function cycleReminderStatus(id) {
  if (!isAdminUnlocked) return;
  const item = getLocalReminders().find((r) => r.id === id);
  if (!item) return;
  const current = item.status || "pending";
  const next = current === "pending" ? "sent" : current === "sent" ? "refilled" : "pending";
  updateReminderStatus(id, next);
}

async function deleteReminderItem(id) {
  if (!isAdminUnlocked) return;
  const list = getLocalReminders().filter((r) => r.id !== id);
  setLocalReminders(list);
  renderSavedReminders();

  if (adminPasswordSession) {
    try {
      const resp = await callSheetApi({
        action: "deleteReminder",
        password: adminPasswordSession,
        id: id
      });
      if (resp && resp.ok && Array.isArray(resp.reminders)) {
        setLocalReminders(resp.reminders);
        renderSavedReminders();
      }
    } catch (e) {}
  }
}

function sendReminderOnWhatsApp(id) {
  if (!isAdminUnlocked) return;
  const item = getLocalReminders().find((r) => r.id === id);
  if (!item) return;

  const cleanPhone = String(item.phone || "").replace(/\D/g, "");
  if (!isValidIndianMobile(cleanPhone)) {
    alert(
      currentLang === "hi"
        ? "इस मरीज का मान्य 10 अंकों का मोबाइल नंबर उपलब्ध नहीं है।"
        : "Valid 10-digit patient mobile number not found."
    );
    return;
  }

  updateReminderStatus(id, "sent");

  const patientWaNumber = `91${cleanPhone}`;
  const greetingName = item.bookedBy
    ? `${item.bookedBy} (${item.name} के लिए)`
    : item.name;
  const greetingNameEn = item.bookedBy
    ? `${item.bookedBy} (for ${item.name})`
    : item.name;

  const msg = currentLang === "hi"
    ? `*नमस्ते ${encodeURIComponent(greetingName)} जी* 🙏%0A%0A` +
      `*माँ लक्ष्मी मेडिकोज (चतरो, गिरिडीह)* की ओर से आपको याद दिलाया जा रहा है कि आपकी नियमित दवाई की मंथली रिफिल तारीख (*हर माह की ${encodeURIComponent(String(item.day))} तारीख*) करीब है।%0A%0A` +
      `💊 *दवाई विवरण:* ${encodeURIComponent(item.note || "नियमित दवाई")}%0A` +
      `🎉 सभी दवाईयों पर *15% तक सीधी छूट* उपलब्ध है।%0A%0A` +
      `दवाई पहले से तैयार रखने के लिए इसी नंबर पर रिप्लाई करें या कॉल करें: *6205468760*%0A` +
      `— *बिपिन राय (माँ लक्ष्मी मेडिकोज)*`
    : `*Hello ${encodeURIComponent(greetingNameEn)}* 🙏%0A%0A` +
      `This is a friendly monthly refill reminder from *Maa Laxmi Medicos (Chatro, Giridih)*. Your regular medicine refill date (*Day ${encodeURIComponent(String(item.day))} of every month*) is coming up.%0A%0A` +
      `💊 *Medicine Details:* ${encodeURIComponent(item.note || "Regular medicine")}%0A` +
      `🎉 Get *up to 15% direct discount* on all medicines.%0A%0A` +
      `Reply here or call *6205468760* so we can keep your medicines ready.%0A` +
      `— *Bipin Roy (Maa Laxmi Medicos)*`;

  window.open(`https://wa.me/${patientWaNumber}?text=${msg}`, "_blank", "noopener,noreferrer");
}

function isDayNearOrToday(dayNum, alertBefore = 2) {
  const nowIst = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const todayDay = nowIst.getDate();
  const effectiveDay = getEffectiveAlertDay(dayNum, alertBefore);
  const diff = Math.abs(todayDay - effectiveDay);
  return diff <= 2 || diff >= 28;
}

function renderSavedReminders() {
  const listEl = document.getElementById("savedRemindersList");
  if (!listEl || !isAdminUnlocked) return;

  const list = getLocalReminders();
  if (!list.length) {
    listEl.innerHTML = `<small style="color: rgba(255,255,255,0.85);">${currentLang === "hi" ? "अभी कोई सेव रिमाइंडर नहीं है।" : "No saved reminders yet."}</small>`;
    return;
  }

  listEl.innerHTML = list.map((r) => {
    const statusKey = r.status || "pending";
    const statusText = formatReminderStatusLabel(statusKey);
    const alertLabel = formatAlertBeforeLabel(r.alertBefore ?? 2);
    const dueBadge = statusKey !== "refilled" && isDayNearOrToday(r.day, r.alertBefore ?? 2)
      ? `<span class="rem-due-tag"> • ${currentLang === "hi" ? "अलर्ट का समय" : "Due"}</span>`
      : "";
    const bookedByHtml = r.bookedBy
      ? ` <span class="rem-booked-by">(${escapeHtml(r.bookedBy)})</span>`
      : "";

    return `
      <div class="reminder-item-card status-${statusKey} ${statusKey !== "refilled" && isDayNearOrToday(r.day, r.alertBefore ?? 2) ? "due-soon" : ""}">
        <div class="rem-card-main">
          <div class="rem-card-top">
            <strong>${escapeHtml(r.name)}</strong>${bookedByHtml}
            <button type="button" class="rem-status-badge status-${statusKey}" onclick="cycleReminderStatus('${r.id}')" title="${currentLang === "hi" ? "स्टेटस बदलें" : "Change status"}">${statusText}</button>
          </div>
          <div class="rem-card-sub">
            <span>${currentLang === "hi" ? "तारीख" : "Day"} ${escapeHtml(String(r.day))} • ${escapeHtml(alertLabel)}</span>${dueBadge}
          </div>
          <small style="color:var(--muted);">${escapeHtml(r.phone)}${r.note ? " • " + escapeHtml(r.note) : ""}</small>
        </div>
        <div class="saved-card-actions">
          <button type="button" class="mini-action-btn" onclick="sendReminderOnWhatsApp('${r.id}')" title="WhatsApp Patient">📲</button>
          <button type="button" class="mini-action-btn del" onclick="deleteReminderItem('${r.id}')" title="Delete">✕</button>
        </div>
      </div>
    `;
  }).join("");
}

function removeBillRow(btn) {
  if (!isAdminUnlocked) return;
  const container = document.getElementById("billItemsContainer");
  if (!container) return;
  const rows = container.querySelectorAll(".bill-item-row");
  if (rows.length > 1) {
    btn.parentElement.remove();
    updateA4Bill();
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("mlm_lang", lang);
  document.documentElement.lang = lang;

  const dict = translations[lang];

  const langBtnText = document.getElementById("langBtnText");
  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langBtnText) langBtnText.textContent = dict.btnLabel;
  if (langToggleBtn && dict.btnAria) {
    langToggleBtn.setAttribute("aria-label", dict.btnAria);
    langToggleBtn.setAttribute("title", dict.btnAria);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  updateStoreStatus();
  syncAdminView();
}

function updateStoreStatus() {
  const statusText = document.getElementById("statusText");
  const pulseDot = document.querySelector(".pulse-dot");
  if (statusText && pulseDot) {
    const now = new Date();
    const istHour = parseInt(
      now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false }),
      10
    );
    const dict = translations[currentLang];
    if (istHour >= 8 && istHour < 21) {
      statusText.textContent = dict.storeOpen;
      pulseDot.style.background = "#34d399";
    } else {
      statusText.textContent = dict.storeClosed;
      pulseDot.style.background = "#f87171";
    }
  }
}

function selectCategory(categoryName) {
  const medDetails = document.getElementById("medDetails");
  const orderSection = document.getElementById("order");
  if (medDetails && orderSection) {
    medDetails.value = currentLang === "hi"
      ? `मुझे "${categoryName}" से जुड़ी दवाई / प्रोडक्ट की जानकारी चाहिए।`
      : `I would like to enquire about medicines/products under "${categoryName}".`;
    orderSection.scrollIntoView({ behavior: "smooth" });
    medDetails.focus();
  }
}

function filterCategories() {
  const inputEl = document.getElementById("categorySearchInput");
  const noMatchEl = document.getElementById("noCategoryMatch");
  const cards = document.querySelectorAll("#categoryGrid .category-card");
  const term = (inputEl ? inputEl.value : "").trim().toLowerCase();

  let visibleCount = 0;
  cards.forEach((card) => {
    const text = (card.innerText + " " + (card.getAttribute("data-keywords") || "")).toLowerCase();
    const match = !term || text.includes(term);
    card.style.display = match ? "" : "none";
    if (match) visibleCount += 1;
  });

  if (noMatchEl) {
    noMatchEl.style.display = visibleCount === 0 ? "block" : "none";
  }
}

window.addEventListener("beforeprint", function () {
  if (!isAdminUnlocked) return;
  updateA4Bill();
});

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("img[data-fallback-src]").forEach((img) => {
    img.addEventListener("error", function () {
      const fb = img.getAttribute("data-fallback-src");
      if (fb && img.src !== fb) {
        img.src = fb;
      }
    });
  });

  applyLanguage(currentLang);

  if (isAdminUnlocked && adminPasswordSession) {
    refreshAdminDataFromSheet();
  }

  setInterval(function () {
    updateStoreStatus();
    if (isAdminUnlocked) {
      const outDate = document.getElementById("outBillDate");
      if (outDate) outDate.textContent = getIndianDateTime();
    }
  }, 30000);

  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", function () {
      const nextLang = currentLang === "hi" ? "en" : "hi";
      applyLanguage(nextLang);
    });
  }

  const adminToggleBtn = document.getElementById("adminToggleBtn");
  const adminPinForm = document.getElementById("adminPinForm");
  const adminPinInput = document.getElementById("adminPinInput");
  const adminPinError = document.getElementById("adminPinError");
  const closeAdminModalBtn = document.getElementById("closeAdminModalBtn");
  const cancelAdminModalBtn = document.getElementById("cancelAdminModalBtn");
  const lockAdminBtn = document.getElementById("lockAdminBtn");

  if (adminToggleBtn) {
    adminToggleBtn.addEventListener("click", function () {
      if (isAdminUnlocked) {
        lockAdminSession();
      } else {
        openAdminModal();
      }
    });
  }

  if (closeAdminModalBtn) closeAdminModalBtn.addEventListener("click", closeAdminModal);
  if (cancelAdminModalBtn) cancelAdminModalBtn.addEventListener("click", closeAdminModal);

  if (lockAdminBtn) {
    lockAdminBtn.addEventListener("click", lockAdminSession);
  }

  if (adminPinForm) {
    adminPinForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const entered = (adminPinInput ? adminPinInput.value : "").trim();
      if (!entered) return;

      const submitBtn = adminPinForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (adminPinError) adminPinError.textContent = "";

      try {
        const resp = await callSheetApi({
          action: "login",
          password: entered
        });

        if (resp && resp.ok) {
          isAdminUnlocked = true;
          adminPasswordSession = entered;
          sessionStorage.setItem(SESSION_ADMIN_KEY, "true");
          sessionStorage.setItem(SESSION_PASS_KEY, entered);

          if (Array.isArray(resp.bills)) {
            setLocalBills(resp.bills);
            syncNextBillSeqFromHistory(resp.bills);
          }
          if (Array.isArray(resp.reminders)) {
            setLocalReminders(resp.reminders);
          }

          closeAdminModal();
          syncAdminView();
        } else if (adminPinError) {
          adminPinError.textContent = currentLang === "hi"
            ? "गलत Admin Password! कृपया सही Password दर्ज करें।"
            : "Invalid Admin Password. Please try again.";
        }
      } catch (err) {
        if (adminPinError) {
          adminPinError.textContent = currentLang === "hi"
            ? "सर्वर से कनेक्ट नहीं हो सका। कृपया इंटरनेट या Apps Script URL जांचें।"
            : "Could not connect to server. Please check your connection or Web App URL.";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      navLinks.classList.toggle("show");
      menuToggle.textContent = navLinks.classList.contains("show") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
      });
    });

    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
      }
    });
  }

  const catSearchInput = document.getElementById("categorySearchInput");
  const resetCatBtn = document.getElementById("resetCategoryFilterBtn");
  if (catSearchInput) catSearchInput.addEventListener("input", filterCategories);
  if (resetCatBtn && catSearchInput) {
    resetCatBtn.addEventListener("click", function () {
      catSearchInput.value = "";
      filterCategories();
    });
  }

  document.querySelectorAll("#quickEssentialsChips .quick-chip").forEach((chip) => {
    chip.addEventListener("click", function () {
      const q = chip.getAttribute("data-query") || "";
      selectCategory(q);
    });
  });

  const billPhoneInput = document.getElementById("billCustPhone");
  const billPhoneHint = document.getElementById("billPhoneHint");
  if (billPhoneInput) {
    billPhoneInput.addEventListener("input", function () {
      validatePhoneInput(billPhoneInput, billPhoneHint);
      updateA4Bill();
    });
  }

  ["billCustName", "billCustAddr"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateA4Bill);
  });

  const billPayMode = document.getElementById("billPayMode");
  if (billPayMode) {
    billPayMode.addEventListener("change", updateA4Bill);
  }

  const billItemsContainer = document.getElementById("billItemsContainer");
  if (billItemsContainer) {
    billItemsContainer.addEventListener("input", updateA4Bill);
  }

  const addBillRowBtn = document.getElementById("addBillRowBtn");
  if (addBillRowBtn && billItemsContainer) {
    addBillRowBtn.addEventListener("click", function () {
      if (!isAdminUnlocked) return;
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = createBillRowHtml({ disc: 15 });
      billItemsContainer.appendChild(tempDiv.firstElementChild);
      updateA4Bill();
    });
  }

  const printA4BillBtn = document.getElementById("printA4BillBtn");
  if (printA4BillBtn) {
    printA4BillBtn.addEventListener("click", async function () {
      if (!isAdminUnlocked) return;
      updateA4Bill();
      const hasValidBill = currentBillSummary.items.length > 0 && currentBillSummary.grossTotal > 0;
      await saveCurrentBillToHistory();
      window.print();
      if (hasValidBill) {
        setTimeout(function () {
          incrementBillNumber();
          resetBillToFresh();
        }, 300);
      }
    });
  }

  const shareBillWaBtn = document.getElementById("shareBillWaBtn");
  if (shareBillWaBtn) {
    shareBillWaBtn.addEventListener("click", async function () {
      if (!isAdminUnlocked) return;
      updateA4Bill();
      const hasValidBill = currentBillSummary.items.length > 0 && currentBillSummary.grossTotal > 0;
      const waText = buildBillWhatsAppText();
      await saveCurrentBillToHistory();
      window.open(`https://wa.me/${STORE_WHATSAPP}?text=${waText}`, "_blank", "noopener,noreferrer");
      if (hasValidBill) {
        incrementBillNumber();
        resetBillToFresh();
      }
    });
  }

  const clearBillBtn = document.getElementById("clearBillBtn");
  if (clearBillBtn && billItemsContainer) {
    clearBillBtn.addEventListener("click", function () {
      if (!isAdminUnlocked) return;
      resetBillToFresh();
    });
  }

  const clearAllSavedBillsBtn = document.getElementById("clearAllSavedBillsBtn");
  if (clearAllSavedBillsBtn) {
    clearAllSavedBillsBtn.addEventListener("click", async function () {
      if (!isAdminUnlocked) return;
      setLocalBills([]);
      renderSavedBills();
      if (adminPasswordSession) {
        try {
          await callSheetApi({ action: "clearBills", password: adminPasswordSession });
        } catch (e) {}
      }
    });
  }

  const rxPhoto = document.getElementById("rxPhoto");
  const photoPreviewBox = document.getElementById("photoPreviewBox");
  const photoPreviewImg = document.getElementById("photoPreviewImg");
  const photoFileName = document.getElementById("photoFileName");
  const removePhotoBtn = document.getElementById("removePhotoBtn");
  const orderFormStatus = document.getElementById("orderFormStatus");

  function clearRxPhoto() {
    if (rxPhoto) rxPhoto.value = "";
    if (photoPreviewImg) photoPreviewImg.src = "";
    if (photoFileName) photoFileName.textContent = "";
    if (photoPreviewBox) photoPreviewBox.style.display = "none";
  }

  if (removePhotoBtn) {
    removePhotoBtn.addEventListener("click", clearRxPhoto);
  }

  if (rxPhoto && photoPreviewBox) {
    rxPhoto.addEventListener("change", function () {
      const file = rxPhoto.files[0];
      if (!file) return;

      if (file.size > MAX_PHOTO_BYTES) {
        clearRxPhoto();
        if (orderFormStatus) {
          orderFormStatus.className = "inline-feedback error";
          orderFormStatus.textContent = currentLang === "hi"
            ? "फोटो 8 MB से बड़ी है। कृपया छोटी या कंप्रेस्ड फोटो चुनें।"
            : "Photo exceeds 8 MB. Please select a smaller image.";
        }
        return;
      }

      if (orderFormStatus) {
        orderFormStatus.className = "inline-feedback";
        orderFormStatus.textContent = "";
      }

      photoFileName.textContent = file.name;
      const reader = new FileReader();
      reader.onload = function (e) {
        photoPreviewImg.src = e.target.result;
        photoPreviewBox.style.display = "flex";
      };
      reader.readAsDataURL(file);
    });
  }

  const medicineForm = document.getElementById("medicineForm");
  if (medicineForm) {
    medicineForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim();
      const phone = document.getElementById("custPhone").value.trim();
      const village = document.getElementById("custVillage").value.trim() || (currentLang === "hi" ? "नहीं बताया" : "Not specified");
      const details = document.getElementById("medDetails").value.trim();

      if (!name || !details) {
        if (orderFormStatus) {
          orderFormStatus.className = "inline-feedback error";
          orderFormStatus.textContent = currentLang === "hi"
            ? "कृपया अपना नाम और दवाई का विवरण भरें।"
            : "Please enter your name and medicine details.";
        }
        return;
      }

      if (!isValidIndianMobile(phone)) {
        if (orderFormStatus) {
          orderFormStatus.className = "inline-feedback error";
          orderFormStatus.textContent = currentLang === "hi"
            ? "कृपया 10 अंकों का सही मोबाइल नंबर डालें।"
            : "Please enter a valid 10-digit mobile number.";
        }
        return;
      }

      const selectedFileName = rxPhoto && rxPhoto.files.length > 0 ? rxPhoto.files[0].name : "";
      const hasPhotoText = selectedFileName
        ? (currentLang === "hi"
          ? `हाँ — फ़ाइल: ${selectedFileName} (मैं अभी WhatsApp चैट में फोटो अटैच कर रहा/रही हूँ)`
          : `Yes — File: ${selectedFileName} (Attaching photo in WhatsApp chat)`)
        : (currentLang === "hi" ? "नहीं" : "No");

      if (orderFormStatus) {
        orderFormStatus.className = "inline-feedback success";
        orderFormStatus.textContent = currentLang === "hi"
          ? "WhatsApp मैसेज तैयार हो गया है। (यदि फोटो चुनी है तो चैट में अटैच करें)"
          : "WhatsApp message ready. (Attach your photo inside the chat if selected)";
      }

      const msg = currentLang === "hi"
        ? `*नमस्ते माँ लक्ष्मी मेडिकोज (संचालक: बिपिन राय)* 🙏%0A%0A` +
          `*नई दवाई / पर्चा रिक्वेस्ट:*%0A` +
          `👤 *नाम:* ${encodeURIComponent(name)}%0A` +
          `📞 *मोबाइल:* ${encodeURIComponent(phone)}%0A` +
          `📍 *गांव/पता:* ${encodeURIComponent(village)}%0A` +
          `💊 *दवाई विवरण:* ${encodeURIComponent(details)}%0A` +
          `📄 *पर्चा फोटो:* ${encodeURIComponent(hasPhotoText)}`
        : `*Hello Maa Laxmi Medicos (Proprietor: Bipin Roy)* 🙏%0A%0A` +
          `*New Medicine / Prescription Request:*%0A` +
          `👤 *Name:* ${encodeURIComponent(name)}%0A` +
          `📞 *Mobile:* ${encodeURIComponent(phone)}%0A` +
          `📍 *Village/Address:* ${encodeURIComponent(village)}%0A` +
          `💊 *Medicine Details:* ${encodeURIComponent(details)}%0A` +
          `📄 *Prescription Photo:* ${encodeURIComponent(hasPhotoText)}`;

      window.open(`https://wa.me/${STORE_WHATSAPP}?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  const reminderForm = document.getElementById("reminderForm");
  const remFormStatus = document.getElementById("remFormStatus");
  if (reminderForm) {
    reminderForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const name = document.getElementById("remName").value.trim();
      const bookedBy = (document.getElementById("remBookedBy")?.value || "").trim();
      const phone = document.getElementById("remPhone").value.trim();
      const dayVal = parseInt(document.getElementById("remDay").value.trim(), 10);
      const alertBefore = parseInt(document.getElementById("remAlertBefore")?.value || "2", 10);
      const note = document.getElementById("remMedNote").value.trim();

      if (!name || isNaN(dayVal) || dayVal < 1 || dayVal > 31) {
        if (remFormStatus) {
          remFormStatus.className = "inline-feedback error";
          remFormStatus.textContent = currentLang === "hi"
            ? "कृपया मरीज का नाम और 1 से 31 के बीच की तारीख भरें।"
            : "Please enter patient name and a day between 1 and 31.";
        }
        return;
      }

      if (!isValidIndianMobile(phone)) {
        if (remFormStatus) {
          remFormStatus.className = "inline-feedback error";
          remFormStatus.textContent = currentLang === "hi"
            ? "कृपया 10 अंकों का सही मोबाइल नंबर डालें।"
            : "Please enter a valid 10-digit mobile number.";
        }
        return;
      }

      const newItem = {
        id: String(Date.now()),
        name,
        bookedBy,
        phone,
        day: dayVal,
        alertBefore: isNaN(alertBefore) ? 2 : alertBefore,
        note,
        status: "pending"
      };
      await saveReminderItem(newItem);

      const alertText = formatAlertBeforeLabel(newItem.alertBefore);
      if (remFormStatus) {
        remFormStatus.className = "inline-feedback success";
        remFormStatus.textContent = currentLang === "hi"
          ? `रिमाइंडर (${dayVal} तारीख • ${alertText}) सेव हो गया और WhatsApp खुल रहा है।`
          : `Reminder (Day ${dayVal} • ${alertText}) saved and opening WhatsApp.`;
      }

      const bookedByLine = bookedBy
        ? (currentLang === "hi"
          ? `👨‍👩‍👧 *परिवार / संपर्क:* ${encodeURIComponent(bookedBy)}%0A`
          : `👨‍👩‍👧 *Family / Contact:* ${encodeURIComponent(bookedBy)}%0A`)
        : "";

      const msg = currentLang === "hi"
        ? `*नमस्ते माँ लक्ष्मी मेडिकोज (संचालक: बिपिन राय)* 🙏%0A%0A` +
          `*मंथली दवाई रिमाइंडर रिक्वेस्ट:*%0A` +
          `👤 *मरीज का नाम:* ${encodeURIComponent(name)}%0A` +
          bookedByLine +
          `📞 *मोबाइल:* ${encodeURIComponent(phone)}%0A` +
          `📅 *हर महीने की तारीख:* ${encodeURIComponent(String(dayVal))} (${encodeURIComponent(alertText)})%0A` +
          `💊 *दवाई / खुराक:* ${encodeURIComponent(note || "नियमित दवाई")}`
        : `*Hello Maa Laxmi Medicos (Proprietor: Bipin Roy)* 🙏%0A%0A` +
          `*Monthly Medicine Reminder Request:*%0A` +
          `👤 *Patient Name:* ${encodeURIComponent(name)}%0A` +
          bookedByLine +
          `📞 *Mobile:* ${encodeURIComponent(phone)}%0A` +
          `📅 *Monthly Refill Day:* ${encodeURIComponent(String(dayVal))} (${encodeURIComponent(alertText)})%0A` +
          `💊 *Medicine / Dosage:* ${encodeURIComponent(note || "Regular refill")}`;

      window.open(`https://wa.me/${STORE_WHATSAPP}?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  const clearAllRemindersBtn = document.getElementById("clearAllRemindersBtn");
  if (clearAllRemindersBtn) {
    clearAllRemindersBtn.addEventListener("click", async function () {
      if (!isAdminUnlocked) return;
      setLocalReminders([]);
      renderSavedReminders();
      if (adminPasswordSession) {
        try {
          await callSheetApi({ action: "clearReminders", password: adminPasswordSession });
        } catch (e) {}
      }
    });
  }

  document.querySelectorAll(".faq-question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle("active");
      btn.setAttribute("aria-expanded", String(isOpen));
      const icon = btn.querySelector(".icon");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });
});
