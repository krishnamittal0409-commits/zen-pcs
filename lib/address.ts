// lib/address.ts
// Structured Indian postal address types, validation, and persistence helpers

export interface AddressData {
  fullName: string;
  phone: string;
  flatBuilding: string; // Flat, House No., Building, Floor, Suite
  streetArea: string; // Street, Road, Sector, Colony, Area
  landmark?: string; // Landmark, e.g. Near Metro / Hospital (Optional)
  city: string; // City / District
  state: string; // State / Union Territory
  pincode: string; // 6-digit Indian PIN code
  addressType: "Home" | "Office" | "Studio";
}

export const INDIAN_STATES: string[] = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  // Union Territories
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export const INITIAL_ADDRESS: AddressData = {
  fullName: "",
  phone: "",
  flatBuilding: "",
  streetArea: "",
  landmark: "",
  city: "",
  state: "Delhi (NCT)",
  pincode: "",
  addressType: "Home",
};

/**
 * Validates a structured Indian postal address.
 * Enforces:
 * - Full Name >= 3 chars
 * - Phone strictly 10 digits starting with 6, 7, 8, or 9
 * - Flat/Building >= 2 chars
 * - Street/Area >= 3 chars
 * - City >= 2 chars
 * - Valid State
 * - PIN code strictly 6 numeric digits
 */
export function validateAddress(addr: AddressData): { isValid: boolean; error: string | null } {
  if (!addr.fullName.trim() || addr.fullName.trim().length < 3) {
    return {
      isValid: false,
      error: "Please enter your full recipient name (minimum 3 characters).",
    };
  }

  // Clean phone to digits
  const cleanPhone = addr.phone.replace(/\D/g, "").slice(-10);
  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    return {
      isValid: false,
      error: "Please enter a valid 10-digit Indian mobile number (e.g. 9876543210).",
    };
  }

  if (!addr.flatBuilding.trim() || addr.flatBuilding.trim().length < 2) {
    return {
      isValid: false,
      error: "Please enter your Flat, House No., or Building name.",
    };
  }

  if (!addr.streetArea.trim() || addr.streetArea.trim().length < 3) {
    return {
      isValid: false,
      error: "Please enter your Street, Sector, Road, or Area name.",
    };
  }

  if (!addr.city.trim() || addr.city.trim().length < 2) {
    return {
      isValid: false,
      error: "Please enter your City or District.",
    };
  }

  if (!addr.state.trim()) {
    return {
      isValid: false,
      error: "Please select your State or Union Territory.",
    };
  }

  const cleanPin = addr.pincode.trim();
  if (!/^\d{6}$/.test(cleanPin)) {
    return {
      isValid: false,
      error: "Please enter a valid 6-digit Indian Postal PIN code (e.g. 110001).",
    };
  }

  return { isValid: true, error: null };
}

/**
 * Formats structured address into a unified delivery label string
 * for storage in Supabase `orders.customer_address` and rendering on GST Invoices.
 */
export function formatDeliveryAddress(addr: AddressData): string {
  const parts: string[] = [
    addr.flatBuilding.trim(),
    addr.streetArea.trim(),
    addr.landmark?.trim() ? `Landmark: ${addr.landmark.trim()}` : "",
    `${addr.city.trim()}, ${addr.state.trim()} - ${addr.pincode.trim()}`,
    `[Type: ${addr.addressType || "Home"}]`,
  ].filter(Boolean);

  return parts.join(", ");
}

const STORAGE_PREFIX = "zen_saved_address_";

/**
 * Loads the user's saved address from browser LocalStorage.
 */
export function getSavedAddress(userId: string): AddressData | null {
  if (typeof window === "undefined" || !userId) return null;
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && parsed.flatBuilding && parsed.pincode) {
      return parsed as AddressData;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Saves the structured address to browser LocalStorage.
 */
export function saveAddressToStorage(userId: string, addr: AddressData): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(addr));
  } catch (err) {
    console.error("Failed to save address to localStorage", err);
  }
}

/**
 * Clears the saved address for the user.
 */
export function clearSavedAddress(userId: string): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${userId}`);
  } catch (err) {
    console.error("Failed to clear saved address", err);
  }
}
