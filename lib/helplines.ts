import type { Locale } from "@/lib/i18n";

export interface HelplineEntry {
  id: string;
  number: string;
  urgent: boolean;
  portalUrl?: string;
  portalLabel?: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  hours: Record<Locale, string>;
}

export const INDIAN_HELPLINES: HelplineEntry[] = [
  {
    id: "emergency-112",
    number: "112",
    urgent: true,
    portalUrl: "https://112.gov.in",
    portalLabel: "112.gov.in",
    name: {
      en: "National Emergency Response (ERSS)",
      hi: "राष्ट्रीय आपातकालीन सेवा (ERSS)",
      kn: "ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸ್ಪಂದನಾ ಸೇವೆ (ERSS)",
    },
    description: {
      en: "Single emergency number for Police, Fire, and Medical assistance across India.",
      hi: "पूरे भारत में पुलिस, अग्निशमन और चिकित्सा आपातकाल के लिए एकल नंबर।",
      kn: "ಭಾರತದಾದ್ಯಂತ ಪೊಲೀಸ್, ಅಗ್ನಿಶಾಮಕ ಮತ್ತು ವೈದ್ಯಕೀಯ ತುರ್ತು ಸಹಾಯಕ್ಕೆ ಏಕೈಕ ಸಂಖ್ಯೆ.",
    },
    hours: {
      en: "24x7, pan-India",
      hi: "24x7, पूरे भारत में",
      kn: "24x7, ಭಾರತದಾದ್ಯಂತ",
    },
  },
  {
    id: "cyber-1930",
    number: "1930",
    urgent: true,
    portalUrl: "https://cybercrime.gov.in",
    portalLabel: "cybercrime.gov.in",
    name: {
      en: "National Cybercrime Helpline",
      hi: "राष्ट्रीय साइबर अपराध हेल्पलाइन",
      kn: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ",
    },
    description: {
      en: "Report UPI, banking, card, or online financial fraud immediately to freeze suspect accounts.",
      hi: "UPI, बैंक या ऑनलाइन वित्तीय ठगी की तुरंत रिपोर्ट करें ताकि संदिग्ध खाता फ्रीज हो सके।",
      kn: "UPI, ಬ್ಯಾಂಕ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ಹಣಕಾಸು ವಂಚನೆಯನ್ನು ತಕ್ಷಣ ವರದಿ ಮಾಡಿ ಖಾತೆ ಫ್ರೀಜ್ ಮಾಡಿಸಿ.",
    },
    hours: {
      en: "24x7, immediate freeze desk",
      hi: "24x7, त्वरित सहायता",
      kn: "24x7, ತಕ್ಷಣದ ಸಹಾಯ",
    },
  },
  {
    id: "women-181",
    number: "181",
    urgent: true,
    portalUrl: "https://wcd.nic.in",
    portalLabel: "wcd.nic.in",
    name: {
      en: "Women Helpline (Domestic Violence & Distress)",
      hi: "महिला हेल्पलाइन (घरेलू हिंसा व सहायता)",
      kn: "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ (ಕೌಟುಂಬಿಕ ಹಿಂಸೆ ಮತ್ತು ರಕ್ಷಣೆ)",
    },
    description: {
      en: "Support for women facing domestic violence, dowry harassment, stalking, or emergency shelter needs via One Stop Centres.",
      hi: "घरेलू हिंसा, दहेज उत्पीड़न या संकट की स्थिति में वन स्टॉप सेंटर और पुलिस सहायता।",
      kn: "ಕೌಟುಂಬಿಕ ಹಿಂಸೆ, ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳ ಅಥವಾ ತುರ್ತು ಆಶ್ರಯಕ್ಕಾಗಿ ಒನ್ ಸ್ಟಾಪ್ ಸೆಂಟರ್ ಸಹಾಯ.",
    },
    hours: {
      en: "24x7, toll-free",
      hi: "24x7, टोल-फ्री",
      kn: "24x7, ಟೋಲ್-ಫ್ರೀ",
    },
  },
  {
    id: "child-1098",
    number: "1098",
    urgent: true,
    portalUrl: "https://wcd.nic.in",
    portalLabel: "Childline India",
    name: {
      en: "Childline India",
      hi: "चाइल्डलाइन इंडिया",
      kn: "ಚೈಲ್ಡ್‌ಲೈನ್ ಇಂಡಿಯಾ",
    },
    description: {
      en: "Emergency outreach, rescue, and protection for children in distress, abuse, or child labour.",
      hi: "संकट, शोषण या बाल श्रम में फंसे बच्चों की सुरक्षा और बचाव के लिए हेल्पलाइन।",
      kn: "ಸಂಕಷ್ಟ, ದೌರ್ಜನ್ಯ ಅಥವಾ ಬಾಲಕಾರ್ಮಿಕ ಸ್ಥಿತಿಯಲ್ಲಿರುವ ಮಕ್ಕಳ ರಕ್ಷಣೆಗಾಗಿ ಸಹಾಯವಾಣಿ.",
    },
    hours: {
      en: "24x7, toll-free",
      hi: "24x7, टोल-फ्री",
      kn: "24x7, ಟೋಲ್-ಫ್ರೀ",
    },
  },
  {
    id: "nalsa-15100",
    number: "15100",
    urgent: false,
    portalUrl: "https://nalsa.gov.in",
    portalLabel: "nalsa.gov.in",
    name: {
      en: "NALSA Free Legal Aid Helpline",
      hi: "NALSA निःशुल्क कानूनी सहायता",
      kn: "NALSA ಉಚಿತ ಕಾನೂನು ಸಹಾಯವಾಣಿ",
    },
    description: {
      en: "Free advocate and legal representation for women, children, SC/ST, persons with disabilities, and eligible low-income citizens.",
      hi: "महिलाओं, बच्चों, SC/ST, दिव्यांगों और पात्र कम आय वर्ग के लिए निःशुल्क वकील और कानूनी सहायता।",
      kn: "ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, SC/ST, ವಿಕಲಚೇತನರು ಮತ್ತು ಅರ್ಹ ಕಡಿಮೆ ಆದಾಯದ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ವಕೀಲರು.",
    },
    hours: {
      en: "National Legal Services Authority",
      hi: "राष्ट्रीय विधिक सेवा प्राधिकरण",
      kn: "ರಾಷ್ಟ್ರೀಯ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರ",
    },
  },
  {
    id: "consumer-1915",
    number: "1915",
    urgent: false,
    portalUrl: "https://consumerhelpline.gov.in",
    portalLabel: "consumerhelpline.gov.in",
    name: {
      en: "National Consumer Helpline (NCH)",
      hi: "राष्ट्रीय उपभोक्ता हेल्पलाइन (NCH)",
      kn: "ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ (NCH)",
    },
    description: {
      en: "Pre-litigation grievance redressal for defective goods, service failures, refund denials, and unfair trade practices.",
      hi: "खराब सामान, सेवा में कमी या रिफंड न मिलने पर उपभोक्ता शिकायत पंजीकरण।",
      kn: "ದೋಷಪೂರಿತ ಉತ್ಪನ್ನ, ಸೇವಾ ನ್ಯೂನತೆ ಅಥವಾ ಮರುಪಾವತಿ ನಿರಾಕರಣೆ ಕುರಿತು ಗ್ರಾಹಕ ದೂರು.",
    },
    hours: {
      en: "08:00 AM to 08:00 PM (all days except national holidays)",
      hi: "सुबह 8:00 से रात 8:00 बजे तक",
      kn: "ಬೆಳಿಗ್ಗೆ 8:00 ರಿಂದ ರಾತ್ರಿ 8:00 ರವರೆಗೆ",
    },
  },
];
