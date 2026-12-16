export const INDIAN_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", shortLabel: "Eng" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", shortLabel: "हिन्दी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", shortLabel: "বাংলা" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", shortLabel: "తెలుగు" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", shortLabel: "मराठी" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", shortLabel: "தமிழ்" },
  { code: "ur", name: "Urdu", nativeName: "اردو", shortLabel: "اردو" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", shortLabel: "ગુજરાતી" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", shortLabel: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", shortLabel: "മലയാളം" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", shortLabel: "ଓଡ଼ିଆ" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", shortLabel: "ਪੰਜਾਬੀ" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", shortLabel: "অসমীয়া" },
  { code: "mai", name: "Maithili", nativeName: "मैथिली", shortLabel: "मैथिली" },
  { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", shortLabel: "ᱥᱟᱱᱛᱟᱲᱤ" },
  { code: "ne", name: "Nepali", nativeName: "नेपाली", shortLabel: "नेपाली" },
  { code: "gom", name: "Konkani", nativeName: "कोंकणी", shortLabel: "कोंकणी" },
  { code: "sd", name: "Sindhi", nativeName: "سنڌي", shortLabel: "سنڌي" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", shortLabel: "डोगरी" },
  { code: "mni-Mtei", name: "Manipuri (Meitei)", nativeName: "ꯃꯩꯇꯩꯂꯣꯟ", shortLabel: "ꯃꯩꯇꯩ" },
  { code: "bho", name: "Bhojpuri", nativeName: "भोजपुरी", shortLabel: "भोजपुरी" },
  { code: "sa", name: "Sanskrit", nativeName: "संस्कृतम्", shortLabel: "संस्कृतम्" },
  { code: "lus", name: "Mizo", nativeName: "Mizo ṭawng", shortLabel: "Mizo" },
  { code: "kha", name: "Khasi", nativeName: "Ka Ktien Khasi", shortLabel: "Khasi" },
];

export const GOOGLE_INCLUDED_LANGUAGES = INDIAN_LANGUAGES.map((l) => l.code).join(",");

export function setGoogleTranslateCookie(langCode) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const expirePast = "expires=Thu, 01 Jan 1970 00:00:00 GMT";

  if (!langCode || langCode === "en") {
    document.cookie = `googtrans=; ${expirePast}; path=/`;
    if (host && host !== "localhost") {
      document.cookie = `googtrans=; ${expirePast}; path=/; domain=.${host}`;
      document.cookie = `googtrans=; ${expirePast}; path=/; domain=${host}`;
    }
    return;
  }

  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host && host !== "localhost") {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}`;
    document.cookie = `googtrans=${value}; path=/; domain=${host}`;
  }
}

export function getSavedLanguageCode() {
  if (typeof window === "undefined") return "en";
  try {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
    if (cookieMatch?.[1]) {
      const exists = INDIAN_LANGUAGES.some((l) => l.code === cookieMatch[1]);
      if (exists) return cookieMatch[1];
    }
    const stored = localStorage.getItem("blimpLanguage");
    if (stored && INDIAN_LANGUAGES.some((l) => l.code === stored)) {
      return stored;
    }
  } catch {
    // ignore storage/cookie access errors
  }
  return "en";
}
