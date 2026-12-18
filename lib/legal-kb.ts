import type { Locale } from "@/lib/i18n";

export type TopicId = "fir" | "cyber" | "domestic" | "consumer" | "tenant" | "workplace";

export interface ContextualHelplineChip {
  number: string;
  label: Record<Locale, string>;
  urgent: boolean;
}

export interface LegalTopic {
  id: TopicId;
  helplineNumber: string;
  contextualHelplines: ContextualHelplineChip[];
  portalUrl: string;
  portalName: string;
  keywords: string[];
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  rights: Record<Locale, string[]>;
  steps: Record<Locale, string[]>;
  documents: Record<Locale, string[]>;
  lawReference: Record<Locale, string>;
  lawPlainExplanation: Record<Locale, string>;
  defaultRecipient: string;
  defaultSubject: string;
  defaultRelief: string;
}

export const LEGAL_TOPICS: LegalTopic[] = [
  {
    id: "fir",
    helplineNumber: "112",
    contextualHelplines: [
      {
        number: "112",
        label: { en: "112 Police Emergency", hi: "112 पुलिस आपातकाल", kn: "112 ಪೊಲೀಸ್ ತುರ್ತು" },
        urgent: true,
      },
      {
        number: "15100",
        label: { en: "15100 NALSA Legal Aid", hi: "15100 NALSA कानूनी मदद", kn: "15100 NALSA ಕಾನೂನು ಸಹಾಯ" },
        urgent: false,
      },
    ],
    portalUrl: "https://digitalpolice.gov.in",
    portalName: "Digital Police Portal",
    keywords: [
      "fir",
      "police",
      "station",
      "arrest",
      "refused",
      "zero fir",
      "thana",
      "complaint",
      "custody",
      "bail",
      "bnss",
      "crpc",
      "पुलिस",
      "थाना",
      "एफआईआर",
      "गिरफ्तारी",
      "ಪೊಲೀಸ್",
      "ಠಾಣೆ",
      "ಬಂಧನ",
    ],
    title: {
      en: "FIR & Police Rights",
      hi: "FIR और पुलिस संबंधी अधिकार",
      kn: "FIR ಮತ್ತು ಪೊಲೀಸ್ ಹಕ್ಕುಗಳು",
    },
    summary: {
      en: "How to register a cognizable offence, handle FIR refusal, and know your rights during police questioning or arrest.",
      hi: "संज्ञेय अपराध की FIR दर्ज कराने, पुलिस द्वारा मना करने पर उपाय और पूछताछ के अधिकार।",
      kn: "ಅಪರಾಧದ FIR ದಾಖಲಿಸುವುದು, ಪೊಲೀಸರು ನಿರಾಕರಿಸಿದರೆ ಕೈಗೊಳ್ಳಬೇಕಾದ ಕ್ರಮ ಮತ್ತು ಬಂಧನದ ಹಕ್ಕುಗಳು.",
    },
    rights: {
      en: [
        "Right to a Zero FIR at any police station regardless of where the incident occurred (BNSS Section 173).",
        "Right to receive a free, signed copy of the registered FIR immediately.",
        "If the Station House Officer refuses to register an FIR, you can send the written complaint to the Superintendent of Police (SP) by registered post or apply to a Magistrate under BNSS Section 175(3).",
        "During arrest, police must prepare an arrest memo attested by a family member or witness and produce the person before a Magistrate within 24 hours.",
      ],
      hi: [
        "घटना कहीं भी हुई हो, आप किसी भी थाने में Zero FIR दर्ज करा सकते हैं (BNSS धारा 173)।",
        "दर्ज FIR की निःशुल्क और हस्ताक्षरित प्रति तुरंत पाने का अधिकार है।",
        "यदि थाना प्रभारी FIR लिखने से मना करे, तो लिखित शिकायत रजिस्टर्ड डाक से SP को भेजें या मजिस्ट्रेट के समक्ष आवेदन करें (BNSS धारा 175(3))।",
        "गिरफ्तारी पर अरेस्ट मेमो बनवाना और 24 घंटे के भीतर मजिस्ट्रेट के सामने पेश करना अनिवार्य है।",
      ],
      kn: [
        "ಘಟನೆ ಎಲ್ಲಿ ನಡೆದಿದ್ದರೂ ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸುವ ಹಕ್ಕಿದೆ (BNSS ಸೆಕ್ಷನ್ 173).",
        "ದಾಖಲಾದ FIR ನ ಉಚಿತ ಮತ್ತು ಸಹಿ ಮಾಡಿದ ಪ್ರತಿಯನ್ನು ತಕ್ಷಣ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",
        "ಠಾಣಾಧಿಕಾರಿ FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದರೆ, ಲಿಖಿತ ದೂರನ್ನು SP ಅವರಿಗೆ ನೋಂದಾಯಿತ ಅಂಚೆ ಮೂಲಕ ಕಳುಹಿಸಿ ಅಥವಾ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
        "ಬಂಧನದ ಸಮಯದಲ್ಲಿ ಅರೆಸ್ಟ್ ಮೆಮೊ ತಯಾರಿಸಬೇಕು ಮತ್ತು 24 ಗಂಟೆಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸಬೇಕು.",
      ],
    },
    steps: {
      en: [
        "Write a clear chronological summary of the incident with date, time, location, and names of witnesses.",
        "Submit two copies at the nearest police station and insist on a stamped receiving receipt (GD/Diary number).",
        "If refused, email or send the written complaint via Speed Post to the District SP/DCP and keep the postal receipt.",
        "If still unregistered, approach the jurisdictional Judicial Magistrate or call NALSA (15100) for a free legal aid lawyer.",
      ],
      hi: [
        "घटना की तारीख, समय, स्थान और गवाहों के नाम के साथ स्पष्ट लिखित विवरण तैयार करें।",
        "नजदीकी थाने में दो प्रतियां दें और मुहर लगी पावती (GD/डायरी नंबर) अवश्य लें।",
        "मना करने पर जिला SP/DCP को स्पीड पोस्ट या ईमेल से शिकायत भेजें और रसीद सुरक्षित रखें।",
        "कार्रवाई न होने पर मजिस्ट्रेट के पास आवेदन करें या निःशुल्क वकील के लिए 15100 (NALSA) पर कॉल करें।",
      ],
      kn: [
        "ಘಟನೆಯ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಮತ್ತು ಸಾಕ್ಷಿಗಳ ವಿವರಗಳೊಂದಿಗೆ ಸ್ಪಷ್ಟ ಲಿಖಿತ ದೂರು ತಯಾರಿಸಿ.",
        "ಸಮೀಪದ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಎರಡು ಪ್ರತಿಗಳನ್ನು ಸಲ್ಲಿಸಿ, ಸೀಲ್ ಹಾಕಿದ ಸ್ವೀಕೃತಿ (NCR/GD ಸಂಖ್ಯೆ) ಪಡೆಯಿರಿ.",
        "ನಿರಾಕರಿಸಿದರೆ ಜಿಲ್ಲಾ SP/DCP ಅವರಿಗೆ ಸ್ಪೀಡ್ ಪೋಸ್ಟ್ ಅಥವಾ ಇಮೇಲ್ ಕಳುಹಿಸಿ ರಸೀದಿ ಉಳಿಸಿಕೊಳ್ಳಿ.",
        "ಇನ್ನೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಅಥವಾ ಉಚಿತ ವಕೀಲರಿಗಾಗಿ 15100 (NALSA) ಗೆ ಕರೆ ಮಾಡಿ.",
      ],
    },
    documents: {
      en: [
        "Government photo ID (Aadhaar / Voter ID / PAN)",
        "Two signed copies of the written complaint",
        "Medical / MLC report (if there was physical injury)",
        "Photos, CCTV details, call logs, or witness contact details",
      ],
      hi: [
        "सरकारी पहचान पत्र (आधार / वोटर आईडी / पैन)",
        "लिखित शिकायत की दो हस्ताक्षरित प्रतियां",
        "चोट लगने की स्थिति में मेडिकल / MLC रिपोर्ट",
        "फोटो, CCTV विवरण, कॉल रिकॉर्ड या गवाहों का संपर्क",
      ],
      kn: [
        "ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ / ಪ್ಯಾನ್)",
        "ಲಿಖಿತ ದೂರಿನ ಎರಡು ಸಹಿ ಮಾಡಿದ ಪ್ರತಿಗಳು",
        "ಗಾಯವಾಗಿದ್ದರೆ ವೈದ್ಯಕೀಯ / MLC ವರದಿ",
        "ಫೋಟೋ, CCTV ವಿವರ, ಕರೆ ದಾಖಲೆ ಅಥವಾ ಸಾಕ್ಷಿಗಳ ವಿವರ",
      ],
    },
    lawReference: {
      en: "BNSS Sections 173 & 175 (replaced CrPC 154 & 156); D.K. Basu guidelines.",
      hi: "BNSS धारा 173 और 175 (पूर्व CrPC 154 व 156); डी.के. बसु दिशानिर्देश।",
      kn: "BNSS ಸೆಕ್ಷನ್ 173 ಮತ್ತು 175 (ಹಿಂದಿನ CrPC 154 & 156); D.K. Basu ಮಾರ್ಗಸೂಚಿಗಳು.",
    },
    lawPlainExplanation: {
      en: "What this means: BNSS (India's criminal procedure law since July 2024) lets you file a Zero FIR at any police station even outside the incident area, and lets a Magistrate order an investigation if police refuse.",
      hi: "सरल अर्थ: जुलाई 2024 से लागू BNSS कानून के तहत कोई भी थाना क्षेत्राधिकार का बहाना बनाकर FIR से मना नहीं कर सकता (Zero FIR), और मना करने पर मजिस्ट्रेट जांच का आदेश दे सकते हैं।",
      kn: "ಸರಳ ಅರ್ಥ: ಜುಲೈ 2024 ರಿಂದ ಜಾರಿಯಲ್ಲಿರುವ BNSS ಕಾನೂನಿನ ಪ್ರಕಾರ ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆ ವ್ಯಾಪ್ತಿಯ ನೆಪ ಹೇಳಿ FIR ನಿರಾಕರಿಸುವಂತಿಲ್ಲ (Zero FIR), ಮತ್ತು ನಿರಾಕರಿಸಿದರೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ತನಿಖೆಗೆ ಆದೇಶಿಸಬಹುದು.",
    },
    defaultRecipient: "The Station House Officer (SHO), [Police Station Name]",
    defaultSubject: "Request for Registration of FIR Regarding Cognizable Offence",
    defaultRelief:
      "Kindly register an FIR under the applicable provisions of law, provide me a free signed copy of the FIR, and initiate immediate investigation.",
  },
  {
    id: "cyber",
    helplineNumber: "1930",
    contextualHelplines: [
      {
        number: "1930",
        label: { en: "1930 Cyber Fraud Freeze", hi: "1930 साइबर ठगी हेल्पलाइन", kn: "1930 ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ" },
        urgent: true,
      },
      {
        number: "112",
        label: { en: "112 Police Emergency", hi: "112 पुलिस आपातकाल", kn: "112 ಪೊಲೀಸ್ ತುರ್ತು" },
        urgent: true,
      },
    ],
    portalUrl: "https://cybercrime.gov.in",
    portalName: "National Cyber Crime Reporting Portal",
    keywords: [
      "cyber",
      "fraud",
      "scam",
      "upi",
      "otp",
      "bank",
      "phishing",
      "hacked",
      "online",
      "cyberbullying",
      "blackmail",
      "money stolen",
      "साइबर",
      "धोखाधड़ी",
      "ठगी",
      "पैसे कट",
      "ऑनलाइन",
      "ಸೈಬರ್",
      "ವಂಚನೆ",
      "ಹಣ ಕಳೆದು",
      "ಆನ್‌ಲೈನ್",
    ],
    title: {
      en: "Cybercrime & Online Financial Fraud",
      hi: "साइबर अपराध और ऑनलाइन ठगी",
      kn: "ಸೈಬರ್ ಅಪರಾಧ ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆ",
    },
    summary: {
      en: "Act within the golden hour to freeze stolen UPI/bank transfers, preserve digital proof, and report online harassment.",
      hi: "UPI या बैंक ठगी में तुरंत खाता फ्रीज कराने, डिजिटल सबूत बचाने और साइबर उत्पीड़न की शिकायत की प्रक्रिया।",
      kn: "UPI/ಬ್ಯಾಂಕ್ ವಂಚನೆಯಲ್ಲಿ ತಕ್ಷಣ ಹಣ ತಡೆಹಿಡಿಯುವುದು, ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ ದೂರು.",
    },
    rights: {
      en: [
        "RBI zero-liability circular protects customers against unauthorized electronic transactions reported promptly to the bank.",
        "Calling 1930 immediately triggers an inter-bank freeze alert on the fraudster's receiving account.",
        "Victims of online stalking, morphed images, or cyberbullying can file an anonymous or identified complaint on cybercrime.gov.in.",
      ],
      hi: [
        "तुरंत बैंक को सूचित करने पर अनधिकृत लेनदेन में RBI के जीरो-लायबिलिटी नियम लागू होते हैं।",
        "1930 पर तुरंत कॉल करने से ठग के खाते में पैसा फ्रीज होने की संभावना बढ़ जाती है।",
        "ऑनलाइन ब्लैकमेलिंग या साइबर उत्पीड़न की शिकायत cybercrime.gov.in पर सीधे दर्ज की जा सकती है।",
      ],
      kn: [
        "ಅನಧಿಕೃತ ವಹಿವಾಟನ್ನು ತಕ್ಷಣ ಬ್ಯಾಂಕಿಗೆ ವರದಿ ಮಾಡಿದರೆ RBI ಜೀರೋ-ಲಯಬಿಲಿಟಿ ರಕ್ಷಣೆ ಅನ್ವಯಿಸುತ್ತದೆ.",
        "1930 ಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡುವುದರಿಂದ ವಂಚಕರ ಖಾತೆಯಲ್ಲಿನ ಹಣವನ್ನು ಫ್ರೀಜ್ ಮಾಡಲು ಸಹಾಯವಾಗುತ್ತದೆ.",
        "ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ ಅಥವಾ ನಕಲಿ ಫೋಟೋ ದೂರುಗಳನ್ನು cybercrime.gov.in ನಲ್ಲಿ ದಾಖಲಿಸಬಹುದು.",
      ],
    },
    steps: {
      en: [
        "Call 1930 immediately (ideally within 1-2 hours) with transaction ID/UTR, date, exact amount, and your bank details.",
        "Register the full complaint on cybercrime.gov.in and note down the Acknowledgement Number.",
        "Notify your bank's fraud desk via phone and email to block compromised cards/UPI and log a formal dispute.",
        "Do not delete chats, SMS alerts, call logs, URLs, or screenshots; take full-screen captures showing timestamps and phone numbers.",
      ],
      hi: [
        "लेनदेन ID/UTR, समय, राशि और बैंक विवरण के साथ तुरंत 1930 पर कॉल करें।",
        "cybercrime.gov.in पर विस्तृत शिकायत दर्ज करें और पावती संख्या (Acknowledgement Number) नोट करें।",
        "अपने बैंक को तुरंत फोन व ईमेल से सूचित कर कार्ड/UPI ब्लॉक कराएं और विवाद दर्ज करें।",
        "चैट, SMS, कॉल लॉग, लिंक या स्क्रीनशॉट न मिटाएं; तारीख और नंबर दिखने वाले स्क्रीनशॉट सुरक्षित रखें।",
      ],
      kn: [
        "UTR/ವಹಿವಾಟು ಸಂಖ್ಯೆ, ದಿನಾಂಕ, ಮೊತ್ತ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳೊಂದಿಗೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.",
        "cybercrime.gov.in ನಲ್ಲಿ ಪೂರ್ಣ ದೂರು ದಾಖಲಿಸಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು (Acknowledgement Number) ಉಳಿಸಿಕೊಳ್ಳಿ.",
        "ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಕ್ಷಣ ಕರೆ ಮತ್ತು ಇಮೇಲ್ ಮಾಡಿ ಕಾರ್ಡ್/UPI ಬ್ಲಾಕ್ ಮಾಡಿಸಿ ಮತ್ತು ವಿವಾದ ದಾಖಲಿಸಿ.",
        "ಚಾಟ್, SMS, ಕರೆ ದಾಖಲೆ, ಲಿಂಕ್ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಳಿಸಬೇಡಿ; ದಿನಾಂಕ ಮತ್ತು ಸಂಖ್ಯೆ ಕಾಣುವಂತೆ ಉಳಿಸಿ.",
      ],
    },
    documents: {
      en: [
        "Bank statement / UPI transaction screenshot showing UTR number",
        "SMS / email debit alerts",
        "Fraudster's phone number, UPI ID, URL, or social media profile link",
        "1930 / cybercrime.gov.in acknowledgement copy",
      ],
      hi: [
        "UTR नंबर के साथ बैंक स्टेटमेंट / UPI स्क्रीनशॉट",
        "पैसे कटने का SMS / ईमेल अलर्ट",
        "ठग का मोबाइल नंबर, UPI ID, वेबसाइट लिंक या प्रोफ़ाइल स्क्रीनशॉट",
        "1930 / cybercrime.gov.in की पावती प्रति",
      ],
      kn: [
        "UTR ಸಂಖ್ಯೆ ತೋರಿಸುವ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ / UPI ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
        "ಹಣ ಕಡಿತವಾದ SMS / ಇಮೇಲ್ ಸಂದೇಶ",
        "ವಂಚಕರ ಫೋನ್ ಸಂಖ್ಯೆ, UPI ID, ಲಿಂಕ್ ಅಥವಾ ಪ್ರೊಫೈಲ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
        "1930 / cybercrime.gov.in ಸ್ವೀಕೃತಿ ಪ್ರತಿ",
      ],
    },
    lawReference: {
      en: "IT Act, 2000 (Sections 66C, 66D, 66E); BNS Section 318 (Cheating).",
      hi: "IT अधिनियम, 2000 (धारा 66C, 66D, 66E); BNS धारा 318 (धोखाधड़ी)।",
      kn: "IT ಕಾಯ್ದೆ, 2000 (ಸೆಕ್ಷನ್ 66C, 66D, 66E); BNS ಸೆಕ್ಷನ್ 318 (ವಂಚನೆ).",
    },
    lawPlainExplanation: {
      en: "What this means: Identity theft, fake KYC/impersonation scams, and non-consensual private image sharing are punishable under the IT Act and BNS Section 318; speed of reporting to 1930 is what lets banks freeze stolen money before withdrawal.",
      hi: "सरल अर्थ: फर्जी KYC, पहचान की चोरी और ऑनलाइन ठगी IT एक्ट व BNS धारा 318 के तहत अपराध हैं; 1930 पर जितनी जल्दी रिपोर्ट होगी, बैंक उतनी जल्दी पैसा निकालना रोक सकते हैं।",
      kn: "ಸರಳ ಅರ್ಥ: ನಕಲಿ KYC, ಗುರುತಿನ ಕಳ್ಳತನ ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು IT ಕಾಯ್ದೆ ಮತ್ತು BNS ಸೆಕ್ಷನ್ 318 ರಡಿ ಶಿಕ್ಷಾರ್ಹ; 1930 ಗೆ ಬೇಗ ವರದಿ ಮಾಡಿದಷ್ಟೂ ಹಣ ಫ್ರೀಜ್ ಆಗುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.",
    },
    defaultRecipient: "The Cyber Crime Police Station / Nodal Officer",
    defaultSubject: "Complaint Regarding Online Financial Fraud / Cybercrime",
    defaultRelief:
      "Kindly register this cybercrime complaint, initiate account freeze/lien on the recipient bank accounts, trace the perpetrator, and assist in recovery of funds.",
  },
  {
    id: "domestic",
    helplineNumber: "181",
    contextualHelplines: [
      {
        number: "181",
        label: { en: "181 Women Helpline", hi: "181 महिला हेल्पलाइन", kn: "181 ಮಹಿಳಾ ಸಹಾಯವಾಣಿ" },
        urgent: true,
      },
      {
        number: "112",
        label: { en: "112 Immediate Rescue", hi: "112 तत्काल पुलिस", kn: "112 ತಕ್ಷಣದ ರಕ್ಷಣೆ" },
        urgent: true,
      },
      {
        number: "15100",
        label: { en: "15100 Free Advocate", hi: "15100 निःशुल्क वकील", kn: "15100 ಉಚಿತ ವಕೀಲರು" },
        urgent: false,
      },
    ],
    portalUrl: "https://nalsa.gov.in",
    portalName: "NALSA / One Stop Centres",
    keywords: [
      "domestic",
      "violence",
      "dowry",
      "husband",
      "in-laws",
      "harassment",
      "498a",
      "abuse",
      "beating",
      "protection order",
      "maintenance",
      "dahej",
      "घरेलू",
      "हिंसा",
      "दहेज",
      "उत्पीड़न",
      "मारपीट",
      "ಕೌಟುಂಬಿಕ",
      "ಹಿಂಸೆ",
      "ವರದಕ್ಷಿಣೆ",
      "ಕಿರುಕುಳ",
    ],
    title: {
      en: "Domestic Violence & Dowry Harassment",
      hi: "घरेलू हिंसा और दहेज उत्पीड़न",
      kn: "ಕೌಟುಂಬಿಕ ಹಿಂಸೆ ಮತ್ತು ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳ",
    },
    summary: {
      en: "Protection orders, residence rights, medical support, and criminal remedies for physical, emotional, or economic abuse.",
      hi: "शारीरिक, मानसिक या आर्थिक उत्पीड़न और दहेज मांग के विरुद्ध सुरक्षा आदेश, आवास अधिकार और कानूनी उपाय।",
      kn: "ದೈಹಿಕ, ಮಾನಸಿಕ ಅಥವಾ ಆರ್ಥಿಕ ದೌರ್ಜನ್ಯ ಮತ್ತು ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳದ ವಿರುದ್ಧ ರಕ್ಷಣಾ ಆದೇಶ ಮತ್ತು ಕಾನೂನು ಪರಿಹಾರ.",
    },
    rights: {
      en: [
        "Right to reside in the shared household even if the property is not in your name (PWDVA 2005, Section 17).",
        "Right to seek immediate Protection Orders, Monetary Relief / Maintenance, and Child Custody from a Magistrate.",
        "Women are entitled to free legal aid regardless of income under Section 12 of the Legal Services Authorities Act.",
        "Dowry demands and cruelty are cognizable criminal offences under BNS Section 85 (formerly IPC 498A) and the Dowry Prohibition Act.",
      ],
      hi: [
        "साझा घर में रहने का अधिकार है, भले ही संपत्ति आपके नाम न हो (घरेलू हिंसा अधिनियम 2005, धारा 17)।",
        "मजिस्ट्रेट से सुरक्षा आदेश, भरण-पोषण (गुजारा भत्ता) और बच्चों की अभिरक्षा मांगने का अधिकार है।",
        "आय चाहे जो हो, महिलाओं को NALSA (15100) से निःशुल्क कानूनी सहायता पाने का अधिकार है।",
        "दहेज की मांग और क्रूरता BNS धारा 85 (पूर्व IPC 498A) और दहेज निषेध अधिनियम के तहत दंडनीय अपराध हैं।",
      ],
      kn: [
        "ಆಸ್ತಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೂ ಹಂಚಿಕೆಯ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ಹಕ್ಕಿದೆ (PWDVA 2005, ಸೆಕ್ಷನ್ 17).",
        "ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮೂಲಕ ರಕ್ಷಣಾ ಆದೇಶ, ಜೀವನಾಂಶ ಮತ್ತು ಮಕ್ಕಳ ಪಾಲನೆ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",
        "ಆದಾಯ ಎಷ್ಟೇ ಇದ್ದರೂ ಮಹಿಳೆಯರಿಗೆ NALSA (15100) ಮೂಲಕ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",
        "ವರದಕ್ಷಿಣೆ ಬೇಡಿಕೆ ಮತ್ತು ಕ್ರೌರ್ಯವು BNS ಸೆಕ್ಷನ್ 85 (ಹಿಂದಿನ IPC 498A) ಅಡಿಯಲ್ಲಿ ಶಿಕ್ಷಾರ್ಹ ಅಪರಾಧವಾಗಿದೆ.",
      ],
    },
    steps: {
      en: [
        "If in immediate physical danger, move to a safe place and dial 112 or Women Helpline 181.",
        "Get a medical examination at a government hospital and request a Medico-Legal Certificate (MLC) for any injuries.",
        "Contact the District Protection Officer or nearest Sakhi One Stop Centre to file a Domestic Incident Report (DIR).",
        "Preserve messages, call recordings, photos of injuries, medical bills, and a list of stridhan/dowry items.",
      ],
      hi: [
        "तत्काल शारीरिक खतरा होने पर सुरक्षित स्थान पर जाएं और 112 या महिला हेल्पलाइन 181 पर कॉल करें।",
        "सरकारी अस्पताल में मेडिकल जांच कराएं और चोटों के लिए MLC रिपोर्ट प्राप्त करें।",
        "जिला संरक्षण अधिकारी (Protection Officer) या सखी वन स्टॉप सेंटर से संपर्क कर DIR दर्ज कराएं।",
        "मैसेज, कॉल रिकॉर्डिंग, चोट की तस्वीरें, मेडिकल बिल और स्त्रीधन की सूची सुरक्षित रखें।",
      ],
      kn: [
        "ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿದ್ದರೆ ಸುರಕ್ಷಿತ ಸ್ಥಳಕ್ಕೆ ತೆರಳಿ 112 ಅಥವಾ ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181 ಗೆ ಕರೆ ಮಾಡಿ.",
        "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ ಗಾಯಗಳಿಗೆ MLC ವರದಿ ಪಡೆಯಿರಿ.",
        "ಜಿಲ್ಲಾ ರಕ್ಷಣಾ ಅಧಿಕಾರಿ ಅಥವಾ ಸಖಿ ಒನ್ ಸ್ಟಾಪ್ ಸೆಂಟರ್ ಸಂಪರ್ಕಿಸಿ DIR ದಾಖಲಿಸಿ.",
        "ಸಂದೇಶಗಳು, ಕರೆ ದಾಖಲೆ, ಗಾಯದ ಫೋಟೋಗಳು, ವೈದ್ಯಕೀಯ ಬಿಲ್ ಮತ್ತು ಸ್ತ್ರೀಧನದ ಪಟ್ಟಿ ಉಳಿಸಿಕೊಳ್ಳಿ.",
      ],
    },
    documents: {
      en: [
        "Identity proof & marriage proof (certificate, photos, or invitation card)",
        "Medical / MLC reports and prescriptions",
        "Timeline of incidents with dates and witnesses",
        "Screenshots of threats, demands, or bank transfers",
      ],
      hi: [
        "पहचान पत्र और विवाह प्रमाण (प्रमाणपत्र, फोटो या निमंत्रण पत्र)",
        "मेडिकल / MLC रिपोर्ट और दवाओं के पर्चे",
        "तारीखों और गवाहों के साथ घटनाओं का विवरण",
        "धमकी, दहेज मांग या बैंक ट्रांसफर के स्क्रीनशॉट",
      ],
      kn: [
        "ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ವಿವಾಹ ದಾಖಲೆ (ಪ್ರಮಾಣಪತ್ರ, ಫೋಟೋ ಅಥವಾ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ)",
        "ವೈದ್ಯಕೀಯ / MLC ವರದಿಗಳು ಮತ್ತು ಔಷಧಿ ಚೀಟಿ",
        "ದಿನಾಂಕ ಮತ್ತು ಸಾಕ್ಷಿಗಳೊಂದಿಗೆ ಘಟನೆಗಳ ವಿವರ",
        "ಬೆದರಿಕೆ, ಬೇಡಿಕೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
      ],
    },
    lawReference: {
      en: "PWDVA, 2005; BNS Section 85 (replaced IPC 498A); Dowry Prohibition Act, 1961.",
      hi: "घरेलू हिंसा अधिनियम, 2005; BNS धारा 85 (पूर्व IPC 498A); दहेज निषेध अधिनियम, 1961।",
      kn: "PWDVA, 2005; BNS ಸೆಕ್ಷನ್ 85 (ಹಿಂದಿನ IPC 498A); ವರದಕ್ಷಿಣೆ ನಿಷೇಧ ಕಾಯ್ದೆ, 1961.",
    },
    lawPlainExplanation: {
      en: "What this means: PWDVA 2005 covers physical, verbal, emotional, and financial abuse and lets a Magistrate pass fast civil protection and maintenance orders, while BNS Section 85 enables criminal police action for cruelty or dowry harassment.",
      hi: "सरल अर्थ: घरेलू हिंसा अधिनियम 2005 शारीरिक, मानसिक व आर्थिक उत्पीड़न में आवास और गुजारा भत्ता दिलाता है, जबकि BNS धारा 85 क्रूरता व दहेज मांग पर पुलिस कार्रवाई का अधिकार देती है।",
      kn: "ಸರಳ ಅರ್ಥ: PWDVA 2005 ದೈಹಿಕ, ಮಾನಸಿಕ ಹಾಗೂ ಆರ್ಥಿಕ ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣೆ ಮತ್ತು ಜೀವನಾಂಶ ನೀಡುತ್ತದೆ; BNS ಸೆಕ್ಷನ್ 85 ವರದಕ್ಷಿಣೆ ಮತ್ತು ಕ್ರೌರ್ಯಕ್ಕೆ ಪೊಲೀಸ್ ಕ್ರಮಕ್ಕೆ ಅವಕಾಶ ನೀಡುತ್ತದೆ.",
    },
    defaultRecipient: "The Protection Officer / Station House Officer, Women Police Station",
    defaultSubject: "Application for Protection Order & Action Against Domestic Violence / Harassment",
    defaultRelief:
      "Kindly record a Domestic Incident Report (DIR), provide immediate safety and shelter support, and take appropriate legal action under PWDVA 2005 and applicable criminal provisions.",
  },
  {
    id: "consumer",
    helplineNumber: "1915",
    contextualHelplines: [
      {
        number: "1915",
        label: { en: "1915 Consumer Helpline", hi: "1915 उपभोक्ता हेल्पलाइन", kn: "1915 ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ" },
        urgent: false,
      },
    ],
    portalUrl: "https://edaakhil.nic.in",
    portalName: "e-Daakhil / NCH Portal",
    keywords: [
      "consumer",
      "refund",
      "defective",
      "product",
      "warranty",
      "ecommerce",
      "delivery",
      "seller",
      "invoice",
      "service",
      "overcharging",
      "उपभोक्ता",
      "रिफंड",
      "खराब",
      "उत्पाद",
      "वारंटी",
      "ಗ್ರಾಹಕ",
      "ಮರುಪಾವತಿ",
      "ದೋಷಪೂರಿತ",
      "ಉತ್ಪನ್ನ",
    ],
    title: {
      en: "Consumer Complaint & Refunds",
      hi: "उपभोक्ता शिकायत और रिफंड",
      kn: "ಗ್ರಾಹಕ ದೂರು ಮತ್ತು ಮರುಪಾವತಿ",
    },
    summary: {
      en: "How to challenge defective goods, denied refunds, warranty refusal, or deficient services without needing a lawyer.",
      hi: "खराब उत्पाद, रिफंड से इनकार, वारंटी या सेवा में कमी पर बिना वकील के उपभोक्ता शिकायत दर्ज करने की प्रक्रिया।",
      kn: "ದೋಷಪೂರಿತ ಉತ್ಪನ್ನ, ಮರುಪಾವತಿ ನಿರಾಕರಣೆ ಅಥವಾ ಸೇವಾ ನ್ಯೂನತೆಗೆ ವಕೀಲರಿಲ್ಲದೆ ಗ್ರಾಹಕ ದೂರು ಸಲ್ಲಿಸುವ ವಿಧಾನ.",
    },
    rights: {
      en: [
        "You can file a consumer complaint from the district where you live or work, not just where the seller is located (Consumer Protection Act 2019).",
        "No court fee is charged for claims up to Rs. 5 lakh before the District Consumer Commission.",
        "You can appear in person or file online through e-Daakhil / e-Jagriti without hiring an advocate.",
      ],
      hi: [
        "आप अपने निवास या कार्यस्थल के जिले में उपभोक्ता शिकायत दर्ज कर सकते हैं (उपभोक्ता संरक्षण अधिनियम 2019)।",
        "जिला उपभोक्ता आयोग में 5 लाख रुपये तक के दावे के लिए कोई कोर्ट फीस नहीं लगती।",
        "आप बिना वकील के स्वयं या e-Daakhil पोर्टल के माध्यम से ऑनलाइन शिकायत दाखिल कर सकते हैं।",
      ],
      kn: [
        "ನೀವು ವಾಸಿಸುವ ಅಥವಾ ಕೆಲಸ ಮಾಡುವ ಜಿಲ್ಲೆಯಲ್ಲಿಯೇ ಗ್ರಾಹಕ ದೂರು ಸಲ್ಲಿಸಬಹುದು (ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ 2019).",
        "ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲಿ 5 ಲಕ್ಷ ರೂ. ವರೆಗಿನ ದಾವೆಗಳಿಗೆ ಯಾವುದೇ ನ್ಯಾಯಾಲಯ ಶುಲ್ಕವಿಲ್ಲ.",
        "ವಕೀಲರಿಲ್ಲದೆ ನೀವೇ ಖುದ್ದಾಗಿ ಅಥವಾ e-Daakhil ಪೋರ್ಟಲ್ ಮೂಲಕ ಆನ್‌ಲೈನ್ ದೂರು ಸಲ್ಲಿಸಬಹುದು.",
      ],
    },
    steps: {
      en: [
        "Send a clear written email or notice to the company's grievance officer giving 15 days to refund, replace, or repair.",
        "Log a pre-litigation complaint on consumerhelpline.gov.in or dial 1915 with your invoice and ticket numbers.",
        "If unresolved, file a formal complaint online on e-Daakhil (edaakhil.nic.in) within 2 years of the cause of action.",
        "Attach the invoice, payment proof, warranty card, and copies of all email/chat replies.",
      ],
      hi: [
        "कंपनी के शिकायत अधिकारी को ईमेल या लिखित नोटिस भेजकर 15 दिनों में रिफंड/बदलाव की मांग करें।",
        "बिल और शिकायत संख्या के साथ consumerhelpline.gov.in पर या 1915 पर कॉल कर शिकायत दर्ज करें।",
        "समाधान न होने पर घटना के 2 वर्ष के भीतर e-Daakhil (edaakhil.nic.in) पर औपचारिक शिकायत दाखिल करें।",
        "बिल, भुगतान प्रमाण, वारंटी कार्ड और सभी ईमेल/चैट के स्क्रीनशॉट संलग्न करें।",
      ],
      kn: [
        "ಕಂಪನಿಯ ದೂರು ಅಧಿಕಾರಿಗೆ 15 ದಿನಗಳೊಳಗೆ ಮರುಪಾವತಿ ಅಥವಾ ಬದಲಾವಣೆ ಕೋರಿ ಲಿಖಿತ ಇಮೇಲ್/ನೋಟಿಸ್ ಕಳುಹಿಸಿ.",
        "ಬಿಲ್ ಮತ್ತು ಟಿಕೆಟ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ consumerhelpline.gov.in ನಲ್ಲಿ ಅಥವಾ 1915 ಗೆ ಕರೆ ಮಾಡಿ ದೂರು ದಾಖಲಿಸಿ.",
        "ಪರಿಹಾರ ಸಿಗದಿದ್ದರೆ 2 ವರ್ಷದೊಳಗೆ e-Daakhil (edaakhil.nic.in) ನಲ್ಲಿ ಔಪಚಾರಿಕ ದೂರು ಸಲ್ಲಿಸಿ.",
        "ರಸೀದಿ, ಪಾವತಿ ದಾಖಲೆ, ವಾರಂಟಿ ಕಾರ್ಡ್ ಮತ್ತು ಇಮೇಲ್/ಚಾಟ್ ಪ್ರತಿಯನ್ನು ಲಗತ್ತಿಸಿ.",
      ],
    },
    documents: {
      en: [
        "Tax invoice / purchase receipt and order ID",
        "Payment confirmation (UPI / card / bank statement)",
        "Warranty card or product listing screenshot",
        "Written grievance email/notice and seller's refusal reply",
      ],
      hi: [
        "टैक्स इनवॉइस / खरीद की रसीद और ऑर्डर ID",
        "भुगतान प्रमाण (UPI / कार्ड / बैंक स्टेटमेंट)",
        "वारंटी कार्ड या उत्पाद विवरण का स्क्रीनशॉट",
        "लिखित शिकायत ईमेल/नोटिस और विक्रेता का जवाब",
      ],
      kn: [
        "ಖರೀದಿ ರಸೀದಿ / ಬಿಲ್ ಮತ್ತು ಆರ್ಡರ್ ID",
        "ಪಾವತಿ ದಾಖಲೆ (UPI / ಕಾರ್ಡ್ / ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್)",
        "ವಾರಂಟಿ ಕಾರ್ಡ್ ಅಥವಾ ಉತ್ಪನ್ನದ ವಿವರ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
        "ಕಳುಹಿಸಿದ ಲಿಖಿತ ನೋಟಿಸ್ ಮತ್ತು ಮಾರಾಟಗಾರರ ಉತ್ತರ",
      ],
    },
    lawReference: {
      en: "Consumer Protection Act, 2019 (Sections 34 & 35); E-Commerce Rules, 2020.",
      hi: "उपभोक्ता संरक्षण अधिनियम, 2019 (धारा 34 व 35); ई-कॉमर्स नियम, 2020।",
      kn: "ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2019 (ಸೆಕ್ಷನ್ 34 ಮತ್ತು 35); ಇ-ಕಾಮರ್ಸ್ ನಿಯಮಗಳು, 2020.",
    },
    lawPlainExplanation: {
      en: "What this means: You do not need to travel to the company's headquarters or hire a lawyer; claims up to Rs. 5 lakh have zero filing fee at your own district commission via e-Daakhil.",
      hi: "सरल अर्थ: कंपनी किसी भी शहर में हो, आप अपने जिले से ही e-Daakhil पर बिना वकील के शिकायत कर सकते हैं और 5 लाख रुपये तक के दावे पर कोई फीस नहीं लगती।",
      kn: "ಸರಳ ಅರ್ಥ: ಕಂಪನಿ ಬೇರೆ ರಾಜ್ಯದಲ್ಲಿದ್ದರೂ ನೀವು ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲೇ e-Daakhil ಮೂಲಕ ವಕೀಲರಿಲ್ಲದೆ ದೂರು ಸಲ್ಲಿಸಬಹುದು; 5 ಲಕ್ಷ ರೂ. ವರೆಗಿನ ದಾವೆಗೆ ಶುಲ್ಕವಿಲ್ಲ.",
    },
    defaultRecipient: "The Grievance Officer / Manager, [Company or Seller Name]",
    defaultSubject: "Formal Consumer Grievance Notice for Refund / Replacement",
    defaultRelief:
      "Kindly process a full refund or replacement within 15 days of receipt of this notice, failing which I shall file a formal complaint before the District Consumer Disputes Redressal Commission.",
  },
  {
    id: "tenant",
    helplineNumber: "15100",
    contextualHelplines: [
      {
        number: "15100",
        label: { en: "15100 NALSA Legal Aid", hi: "15100 NALSA कानूनी सहायता", kn: "15100 NALSA ಕಾನೂನು ಸಹಾಯ" },
        urgent: false,
      },
      {
        number: "112",
        label: { en: "112 If Threatened / Forced Out", hi: "112 धमकी या जबरन बेदखली पर", kn: "112 ಬೆದರಿಕೆ / ಬಲವಂತ ತೆರವು ಇದ್ದರೆ" },
        urgent: true,
      },
    ],
    portalUrl: "https://nalsa.gov.in",
    portalName: "NALSA Legal Aid / State Rent Authority",
    keywords: [
      "tenant",
      "landlord",
      "rent",
      "deposit",
      "security deposit",
      "eviction",
      "property",
      "land",
      "flat",
      "house",
      "encroachment",
      "किराया",
      "मकान मालिक",
      "डिपॉजिट",
      "जमीन",
      "संपत्ति",
      "ಬಾಡಿಗೆ",
      "ಮಾಲೀಕ",
      "ಡೆಪಾಸಿಟ್",
      "ಆಸ್ತಿ",
      "ಭೂಮಿ",
    ],
    title: {
      en: "Tenant, Deposit & Property Disputes",
      hi: "किरायेदार, डिपॉजिट और संपत्ति विवाद",
      kn: "ಬಾಡಿಗೆದಾರ, ಡೆಪಾಸಿಟ್ ಮತ್ತು ಆಸ್ತಿ ವಿವಾದಗಳು",
    },
    summary: {
      en: "Recovering withheld security deposits, resisting illegal eviction or utility cut-offs, and verifying land records.",
      hi: "रोके गए सिक्योरिटी डिपॉजिट की वापसी, अवैध बेदखली/बिजली-पानी कटौती से सुरक्षा और जमीन के कागजात की जांच।",
      kn: "ಬಾಕಿ ಇರುವ ಡೆಪಾಸಿಟ್ ವಾಪಸ್ ಪಡೆಯುವುದು, ಅಕ್ರಮ ತೆರವು ಅಥವಾ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತ ತಡೆಯುವುದು ಮತ್ತು ಭೂ ದಾಖಲೆ ಪರಿಶೀಲನೆ.",
    },
    rights: {
      en: [
        "A landlord cannot forcibly evict a lawful tenant or disconnect essential utilities (water/electricity) without due process of law.",
        "Unreasonable deductions from a security deposit beyond documented actual damages can be challenged via written notice and civil/rent authority proceedings.",
        "Always verify land title via your state's official portal (e.g. Bhoomi in Karnataka, Bhulekh in UP/Bihar) before any property transaction or dispute filing.",
      ],
      hi: [
        "मकान मालिक कानूनी प्रक्रिया के बिना किरायेदार को जबरन नहीं निकाल सकता और न ही बिजली-पानी काट सकता है।",
        "बिना वास्तविक नुकसान के सिक्योरिटी डिपॉजिट काटने पर लिखित नोटिस और सिविल/रेंट अथॉरिटी में दावा किया जा सकता है।",
        "संपत्ति विवाद में अपने राज्य के आधिकारिक भू-अभिलेख पोर्टल (जैसे भूलेख / भूमि) से खतौनी व मालिकाना हक की जांच करें।",
      ],
      kn: [
        "ಕಾನೂನು ಪ್ರಕ್ರಿಯೆ ಇಲ್ಲದೆ ಮನೆ ಮಾಲೀಕರು ಬಾಡಿಗೆದಾರರನ್ನು ಬಲವಂತವಾಗಿ ಹೊರಹಾಕುವಂತಿಲ್ಲ ಅಥವಾ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸುವಂತಿಲ್ಲ.",
        "ಸೂಕ್ತ ಕಾರಣವಿಲ್ಲದೆ ಡೆಪಾಸಿಟ್ ಹಣ ಕಡಿತಗೊಳಿಸಿದರೆ ಲಿಖಿತ ನೋಟಿಸ್ ಮತ್ತು ಕಾನೂನು ಕ್ರಮದ ಮೂಲಕ ವಾಪಸ್ ಪಡೆಯಬಹುದು.",
        "ಭೂಮಿ ವಿವಾದಗಳಲ್ಲಿ ರಾಜ್ಯದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (ಕರ್ನಾಟಕದಲ್ಲಿ Bhoomi) ಮೂಲಕ RTC/ಪಹಣಿ ದಾಖಲೆ ಪರಿಶೀಲಿಸಿ.",
      ],
    },
    steps: {
      en: [
        "Collect your rent agreement, deposit bank transfer proof, move-in/move-out photos, and key handover acknowledgement.",
        "Send a formal written demand notice by email and Registered Post (RPAD) giving 15 days for refund or compliance.",
        "If utilities are cut or illegal force is threatened, call 112 and submit a police complaint for unlawful interference.",
        "For unresolved deposit recovery or boundary/title disputes, approach the local Rent Authority, Lok Adalat, or Civil Court (via 15100 if eligible).",
      ],
      hi: [
        "रेंट एग्रीमेंट, डिपॉजिट ट्रांसफर रसीद, मकान छोड़ते समय की फोटो और चाबी सौंपने का प्रमाण इकट्ठा करें।",
        "ईमेल और रजिस्टर्ड डाक से 15 दिनों की समयसीमा देते हुए औपचारिक लिखित नोटिस भेजें।",
        "यदि बिजली-पानी काटा जाए या धमकी दी जाए, तो 112 पर कॉल करें और थाने में लिखित शिकायत दें।",
        "समाधान न होने पर रेंट अथॉरिटी, लोक अदालत या सिविल कोर्ट में जाएं (पात्र होने पर 15100 से निःशुल्क सहायता)।",
      ],
      kn: [
        "ಬಾಡಿಗೆ ಒಪ್ಪಂದ, ಡೆಪಾಸಿಟ್ ಪಾವತಿ ರಸೀದಿ, ಮನೆ ಬಿಡುವಾಗ ತೆಗೆದ ಫೋಟೋ ಮತ್ತು ಕೀ ಹಸ್ತಾಂತರದ ದಾಖಲೆ ಸಂಗ್ರಹಿಸಿ.",
        "15 ದಿನಗಳ ಗಡುವು ನೀಡಿ ಇಮೇಲ್ ಮತ್ತು ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) ಮೂಲಕ ಲಿಖಿತ ನೋಟಿಸ್ ಕಳುಹಿಸಿ.",
        "ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತ ಅಥವಾ ಬೆದರಿಕೆ ಇದ್ದರೆ 112 ಗೆ ಕರೆ ಮಾಡಿ ಪೊಲೀಸ್ ದೂರು ನೀಡಿ.",
        "ಪರಿಹಾರವಾಗದಿದ್ದರೆ ರೆಂಟ್ ಅಥಾರಿಟಿ, ಲೋಕ ಅದಾಲತ್ ಅಥವಾ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ ಸಂಪರ್ಕಿಸಿ (ಅರ್ಹರಿಗೆ 15100 ಉಚಿತ ಸಹಾಯ).",
      ],
    },
    documents: {
      en: [
        "Signed Rent / Lease Agreement",
        "Bank transfer receipts for security deposit and monthly rent",
        "Timestamped move-out photos / video of the premises",
        "WhatsApp/email chats and Registered Post notice receipt",
      ],
      hi: [
        "हस्ताक्षरित रेंट / लीज़ एग्रीमेंट",
        "सिक्योरिटी डिपॉजिट और मासिक किराए के बैंक भुगतान की रसीद",
        "मकान खाली करते समय की तारीख सहित फोटो/वीडियो",
        "व्हाट्सएप/ईमेल चैट और रजिस्टर्ड पोस्ट नोटिस की रसीद",
      ],
      kn: [
        "ಸಹಿ ಮಾಡಿದ ಬಾಡಿಗೆ / ಲೀಸ್ ಒಪ್ಪಂದ",
        "ಡೆಪಾಸಿಟ್ ಮತ್ತು ಮಾಸಿಕ ಬಾಡಿಗೆ ಪಾವತಿಸಿದ ಬ್ಯಾಂಕ್ ರಸೀದಿ",
        "ಮನೆ ಖಾಲಿ ಮಾಡುವಾಗ ತೆಗೆದ ದಿನಾಂಕ ಸಹಿತ ಫೋಟೋ/ವೀಡಿಯೊ",
        "ವಾಟ್ಸಾಪ್/ಇಮೇಲ್ ಸಂದೇಶ ಮತ್ತು ನೋಂದಾಯಿತ ಅಂಚೆ ರಸೀದಿ",
      ],
    },
    lawReference: {
      en: "State Rent Control Acts / Model Tenancy Act, 2021; Transfer of Property Act, 1882.",
      hi: "राज्य किराया नियंत्रण अधिनियम / मॉडल टेनेंसी एक्ट, 2021; संपत्ति हस्तांतरण अधिनियम, 1882।",
      kn: "ರಾಜ್ಯ ಬಾಡಿಗೆ ನಿಯಂತ್ರಣ ಕಾಯ್ದೆ / ಮಾಡೆಲ್ ಟೆನೆನ್ಸಿ ಆ್ಯಕ್ಟ್, 2021; ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ, 1882.",
    },
    lawPlainExplanation: {
      en: "What this means: Even without a court case, a clear Registered Post (RPAD) notice backed by transfer receipts and move-out photos resolves most deposit disputes, and Lok Adalat offers low-cost mediation.",
      hi: "सरल अर्थ: बैंक रसीद और मकान छोड़ते समय की फोटो के साथ रजिस्टर्ड पोस्ट (RPAD) नोटिस भेजने से अधिकतर डिपॉजिट विवाद सुलझ जाते हैं, और लोक अदालत में बिना भारी खर्च समाधान संभव है।",
      kn: "ಸರಳ ಅರ್ಥ: ಬ್ಯಾಂಕ್ ರಸೀದಿ ಮತ್ತು ಮನೆ ಬಿಡುವ ಫೋಟೋಗಳೊಂದಿಗೆ ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) ನೋಟಿಸ್ ಕಳುಹಿಸುವುದರಿಂದ ಹೆಚ್ಚಿನ ಡೆಪಾಸಿಟ್ ವಿವಾದಗಳು ಬಗೆಹರಿಯುತ್ತವೆ; ಲೋಕ ಅದಾಲತ್ ಕಡಿಮೆ ವೆಚ್ಚದ ಪರಿಹಾರ ನೀಡುತ್ತದೆ.",
    },
    defaultRecipient: "[Landlord / Property Owner Name & Address]",
    defaultSubject: "Formal Notice for Refund of Security Deposit / Lawful Tenancy Rights",
    defaultRelief:
      "Kindly refund the balance security deposit within 15 days of receiving this notice, failing which I will initiate recovery proceedings before the appropriate Rent Authority / Civil Court.",
  },
  {
    id: "workplace",
    helplineNumber: "15100",
    contextualHelplines: [
      {
        number: "181",
        label: { en: "181 Women Support", hi: "181 महिला सहायता", kn: "181 ಮಹಿಳಾ ಸಹಾಯ" },
        urgent: true,
      },
      {
        number: "15100",
        label: { en: "15100 NALSA Legal Aid", hi: "15100 NALSA कानूनी सहायता", kn: "15100 NALSA ಕಾನೂನು ಸಹಾಯ" },
        urgent: false,
      },
    ],
    portalUrl: "https://shebox.wcd.gov.in",
    portalName: "SHe-Box / Samadhan Portal",
    keywords: [
      "workplace",
      "salary",
      "wages",
      "unpaid",
      "posh",
      "employer",
      "fired",
      "termination",
      "office",
      "boss",
      "labour",
      "वेतन",
      "सैलरी",
      "कार्यस्थल",
      "नौकरी",
      "मजदूरी",
      "ವೇತನ",
      "ಸಂಬಳ",
      "ಕೆಲಸದ ಸ್ಥಳ",
      "ಕಂಪನಿ",
    ],
    title: {
      en: "Workplace Harassment & Unpaid Wages",
      hi: "कार्यस्थल उत्पीड़न और बकाया वेतन",
      kn: "ಕೆಲಸದ ಸ್ಥಳದ ಕಿರುಕುಳ ಮತ್ತು ಬಾಕಿ ವೇತನ",
    },
    summary: {
      en: "Remedies for unpaid salary/full-and-final dues and sexual harassment complaints under the POSH Act, 2013.",
      hi: "बकाया वेतन/फुल-एंड-फाइनल भुगतान और कार्यस्थल पर यौन उत्पीड़न (POSH अधिनियम, 2013) के तहत शिकायत की प्रक्रिया।",
      kn: "ಬಾಕಿ ವೇತನ ಪಾವತಿ ಮತ್ತು ಕೆಲಸದ ಸ್ಥಳದಲ್ಲಿ ಲೈಂಗಿಕ ಕಿರುಕುಳ (POSH ಕಾಯ್ದೆ, 2013) ದೂರು ಸಲ್ಲಿಸುವ ವಿಧಾನ.",
    },
    rights: {
      en: [
        "Every workplace with 10 or more employees must have an Internal Committee (IC) under the POSH Act, 2013; smaller workplaces are covered by the District Local Committee (LC).",
        "A POSH complaint should be filed within 3 months of the last incident (extendable by another 3 months for valid reasons), and proceedings are strictly confidential.",
        "Employers cannot arbitrarily withhold earned wages; unpaid salary claims can be filed before the Labour Commissioner or through the Ministry of Labour's Samadhan portal.",
      ],
      hi: [
        "10 या अधिक कर्मचारियों वाले हर कार्यस्थल में POSH अधिनियम, 2013 के तहत आंतरिक समिति (IC) होना अनिवार्य है; छोटे कार्यस्थलों के लिए जिला स्थानीय समिति (LC) होती है।",
        "POSH शिकायत अंतिम घटना के 3 महीने के भीतर दी जानी चाहिए और इसकी कार्यवाही पूरी तरह गोपनीय रहती है।",
        "नियोक्ता अर्जित वेतन मनमाने ढंग से नहीं रोक सकता; बकाया वेतन के लिए श्रम आयुक्त या समाधान पोर्टल पर शिकायत की जा सकती है।",
      ],
      kn: [
        "10 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉದ್ಯೋಗಿಗಳಿರುವ ಪ್ರತಿಯೊಂದು ಸಂಸ್ಥೆಯಲ್ಲಿ POSH ಕಾಯ್ದೆ 2013 ರ ಅಡಿ ಆಂತರಿಕ ಸಮಿತಿ (IC) ಇರಬೇಕು; ಸಣ್ಣ ಸಂಸ್ಥೆಗಳಿಗೆ ಜಿಲ್ಲಾ ಸ್ಥಳೀಯ ಸಮಿತಿ (LC) ಇರುತ್ತದೆ.",
        "POSH ದೂರನ್ನು ಕೊನೆಯ ಘಟನೆಯ 3 ತಿಂಗಳೊಳಗೆ ಸಲ್ಲಿಸಬೇಕು ಮತ್ತು ವಿಚಾರಣೆ ಸಂಪೂರ್ಣ ಗೌಪ್ಯವಾಗಿರುತ್ತದೆ.",
        "ಉದ್ಯೋಗದಾತರು ದುಡಿದ ವೇತನವನ್ನು ಅಕ್ರಮವಾಗಿ ತಡೆಹಿಡಿಯುವಂತಿಲ್ಲ; ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು ಅಥವಾ Samadhan ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬಹುದು.",
      ],
    },
    steps: {
      en: [
        "For unpaid wages: email HR/management with exact dates, salary slips, and bank statements requesting settlement within 10-15 days.",
        "If unpaid, file a complaint on samadhan.labour.gov.in or with your State Labour Commissioner's office.",
        "For workplace sexual harassment: submit a written complaint to the Internal Committee (IC) or directly on SHe-Box (shebox.wcd.gov.in).",
        "Keep copies of offer letters, attendance logs, work emails, and messages on your personal device before losing work email access.",
      ],
      hi: [
        "बकाया वेतन के लिए: HR/प्रबंधन को वेतन पर्ची और अवधि के साथ 10-15 दिनों में भुगतान हेतु ईमेल भेजें।",
        "भुगतान न होने पर samadhan.labour.gov.in या राज्य श्रम आयुक्त कार्यालय में शिकायत दर्ज करें।",
        "कार्यस्थल पर यौन उत्पीड़न के लिए: आंतरिक समिति (IC) या सीधे SHe-Box (shebox.wcd.gov.in) पर लिखित शिकायत करें।",
        "ऑफर लेटर, वेतन पर्ची, उपस्थिति और संबंधित ईमेल की प्रतियां अपने व्यक्तिगत डिवाइस पर सुरक्षित रखें।",
      ],
      kn: [
        "ಬಾಕಿ ವೇತನಕ್ಕಾಗಿ: 10-15 ದಿನಗಳಲ್ಲಿ ಪಾವತಿ ಕೋರಿ HR/ಆಡಳಿತ ಮಂಡಳಿಗೆ ವೇತನ ಚೀಟಿ ವಿವರದೊಂದಿಗೆ ಇಮೇಲ್ ಕಳುಹಿಸಿ.",
        "ಪಾವತಿಯಾಗದಿದ್ದರೆ samadhan.labour.gov.in ಅಥವಾ ರಾಜ್ಯ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರ ಕಚೇರಿಯಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.",
        "ಕೆಲಸದ ಸ್ಥಳದ ಲೈಂಗಿಕ ಕಿರುಕುಳಕ್ಕೆ: ಆಂತರಿಕ ಸಮಿತಿ (IC) ಅಥವಾ ನೇರವಾಗಿ SHe-Box (shebox.wcd.gov.in) ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.",
        "ಆಫರ್ ಲೆಟರ್, ವೇತನ ಚೀಟಿ, ಹಾಜರಾತಿ ಮತ್ತು ಇಮೇಲ್ ಪ್ರತಿಗಳನ್ನು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿಕೊಳ್ಳಿ.",
      ],
    },
    documents: {
      en: [
        "Appointment / Offer letter and employment ID",
        "Payslips and bank account statement showing prior salary credits",
        "Resignation / relieving emails or attendance proof",
        "Saved emails, messages, or witness names for harassment complaints",
      ],
      hi: [
        "नियुक्ति / ऑफर लेटर और कर्मचारी पहचान पत्र",
        "वेतन पर्ची और पिछले वेतन का बैंक स्टेटमेंट",
        "त्यागपत्र / रिलीविंग ईमेल या उपस्थिति प्रमाण",
        "उत्पीड़न शिकायत हेतु ईमेल, चैट स्क्रीनशॉट या गवाहों के नाम",
      ],
      kn: [
        "ನೇಮಕಾತಿ / ಆಫರ್ ಲೆಟರ್ ಮತ್ತು ಉದ್ಯೋಗಿ ಗುರುತಿನ ಚೀಟಿ",
        "ವೇತನ ಚೀಟಿ ಮತ್ತು ಹಿಂದಿನ ಸಂಬಳ ಜಮೆಯಾದ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್",
        "ರಾಜೀನಾಮೆ / ಬಿಡುಗಡೆ ಇಮೇಲ್ ಅಥವಾ ಹಾಜರಾತಿ ದಾಖಲೆ",
        "ಕಿರುಕುಳ ದೂರಿಗೆ ಸಂಬಂಧಿಸಿದ ಇಮೇಲ್, ಸಂದೇಶ ಅಥವಾ ಸಾಕ್ಷಿಗಳ ವಿವರ",
      ],
    },
    lawReference: {
      en: "POSH Act, 2013; Code on Wages, 2019; State Shops & Establishments Acts.",
      hi: "POSH अधिनियम, 2013; वेतन संहिता, 2019; राज्य दुकान एवं प्रतिष्ठान अधिनियम।",
      kn: "POSH ಕಾಯ್ದೆ, 2013; ವೇತನ ಸಂಹಿತೆ, 2019; ರಾಜ್ಯ ಅಂಗಡಿ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ಕಾಯ್ದೆ.",
    },
    lawPlainExplanation: {
      en: "What this means: POSH applies to offices, remote work, and domestic workers alike (via the District Local Committee if there is no HR committee), and the Labour Commissioner can summon employers to settle unpaid dues.",
      hi: "सरल अर्थ: POSH कानून दफ्तर, वर्क-फ्रॉम-होम और घरेलू कामगारों सभी पर लागू होता है, और श्रम आयुक्त बकाया वेतन के लिए नियोक्ता को नोटिस जारी कर सकते हैं।",
      kn: "ಸರಳ ಅರ್ಥ: POSH ಕಾಯ್ದೆ ಕಚೇರಿ, ಮನೆ-ಕೆಲಸ ಮತ್ತು ಎಲ್ಲಾ ಉದ್ಯೋಗಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ; ಬಾಕಿ ವೇತನಕ್ಕಾಗಿ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು ಸಂಸ್ಥೆಗೆ ನೋಟಿಸ್ ನೀಡಬಹುದು.",
    },
    defaultRecipient: "The Internal Committee / Labour Commissioner / HR Head",
    defaultSubject: "Formal Complaint Regarding Unpaid Wages / Workplace Harassment",
    defaultRelief:
      "Kindly inquire into this matter promptly, release all pending lawful dues / ensure a safe working environment, and communicate the action taken in writing.",
  },
];

export function getTopicById(id: TopicId): LegalTopic {
  return LEGAL_TOPICS.find((topic) => topic.id === id) ?? LEGAL_TOPICS[0];
}

export function matchLegalTopic(query: string): LegalTopic | null {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;

  let bestTopic: LegalTopic | null = null;
  let bestScore = 0;

  for (const topic of LEGAL_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return bestScore > 0 ? bestTopic : null;
}
