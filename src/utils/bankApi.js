const BANK_NAMES_URL =
  "https://raw.githubusercontent.com/razorpay/ifsc/master/src/banknames.json";
const IFSC_LOOKUP_BASE_URL = "https://ifsc.razorpay.com";
const INDIAN_IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

let cachedBanks = null;
let banksInFlightPromise = null;
const ifscCache = new Map();

export function isValidIndianIfsc(value) {
  return INDIAN_IFSC_REGEX.test(String(value || "").trim().toUpperCase());
}

/**
 * Fetches the full list of Indian banks directly from Razorpay's open-source
 * IFSC directory (banknames.json) and caches it in memory.
 */
export async function fetchAllIndianBanks() {
  if (cachedBanks) return cachedBanks;
  if (banksInFlightPromise) return banksInFlightPromise;

  banksInFlightPromise = (async () => {
    const response = await fetch(BANK_NAMES_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch bank list (${response.status})`);
    }
    const rawMap = await response.json();

    const byName = new Map();
    Object.entries(rawMap || {}).forEach(([code, rawName]) => {
      const name = String(rawName || "").trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (!byName.has(key)) {
        byName.set(key, { name, codes: [code] });
      } else {
        byName.get(key).codes.push(code);
      }
    });

    cachedBanks = Array.from(byName.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "en", { sensitivity: "base" })
    );
    return cachedBanks;
  })();

  try {
    return await banksInFlightPromise;
  } finally {
    banksInFlightPromise = null;
  }
}

/**
 * Looks up branch, bank name, address, and payment rail capabilities for a
 * valid 11-character Indian IFSC code using Razorpay's public IFSC API.
 */
export async function lookupIfscDetails(rawIfsc) {
  const ifsc = String(rawIfsc || "").trim().toUpperCase();
  if (!isValidIndianIfsc(ifsc)) {
    return { status: "invalid_format" };
  }

  if (ifscCache.has(ifsc)) {
    return ifscCache.get(ifsc);
  }

  const response = await fetch(`${IFSC_LOOKUP_BASE_URL}/${encodeURIComponent(ifsc)}`);
  if (response.status === 404) {
    const result = { status: "not_found", ifsc };
    ifscCache.set(ifsc, result);
    return result;
  }
  if (!response.ok) {
    throw new Error(`IFSC lookup failed (${response.status})`);
  }

  const data = await response.json();
  const branch = String(data?.BRANCH || "").trim();
  const address = String(data?.ADDRESS || "").trim();
  const city = String(data?.CITY || "").trim();
  const state = String(data?.STATE || "").trim();

  let formattedAddress = "";
  if (branch && address) {
    formattedAddress = address.toLowerCase().includes(branch.toLowerCase())
      ? address
      : `${branch}, ${address}`;
  } else {
    formattedAddress = address || [branch, city, state].filter(Boolean).join(", ");
  }

  const result = {
    status: "found",
    ifsc: data?.IFSC || ifsc,
    bank: String(data?.BANK || "").trim(),
    bankCode: String(data?.BANKCODE || "").trim(),
    branch,
    address,
    city,
    state,
    district: String(data?.DISTRICT || "").trim(),
    micr: String(data?.MICR || "").trim(),
    swift: String(data?.SWIFT || "").trim(),
    imps: Boolean(data?.IMPS),
    neft: Boolean(data?.NEFT),
    rtgs: Boolean(data?.RTGS),
    upi: Boolean(data?.UPI),
    formattedAddress,
  };

  ifscCache.set(ifsc, result);
  return result;
}
