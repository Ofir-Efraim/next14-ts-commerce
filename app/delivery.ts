// Delivery zones, grouped by fee (₪).
export const OTHER_AREA = "אזור אחר במרכז או בשפלה";

export const DELIVERY_ZONES = [
  { fee: 30, cities: ["ראשון לציון"] },
  {
    fee: 40,
    cities: [
      "רחובות",
      "נס ציונה",
      "תל אביב",
      "הרצליה",
      "משמר דוד",
      "סביון",
      "קריית אונו",
      "אור יהודה",
      "גני תקווה",
    ],
  },
  { fee: 45, cities: [OTHER_AREA], byArrangement: true },
  { fee: 50, cities: ["כפר אוריה", "ירושלים"] },
] as const;

const FEES = DELIVERY_ZONES.map((zone) => zone.fee);
export const MIN_DELIVERY_FEE = Math.min(...FEES);
export const MAX_DELIVERY_FEE = Math.max(...FEES);

// Minimum products total (before delivery fee) for delivery orders.
// Pickup keeps the regular cart minimum.
export const DELIVERY_MINIMUM = 120;

const zoneOf = (city?: string) =>
  DELIVERY_ZONES.find((zone) =>
    (zone.cities as readonly string[]).includes(city ?? ""),
  );

// Unknown city falls back to the "other area" fee.
export const deliveryFee = (city?: string) =>
  zoneOf(city)?.fee ?? zoneOf(OTHER_AREA)!.fee;

export const isOtherArea = (city?: string) => city === OTHER_AREA;

// Make sure the chosen city is part of the address the bakery receives.
export const addressWithCity = (address?: string, city?: string) => {
  if (!address) return address;
  if (isOtherArea(city)) return `${address} (${OTHER_AREA}, בתיאום)`;
  if (!city || address.includes(city)) return address;
  return `${address}, ${city}`;
};
