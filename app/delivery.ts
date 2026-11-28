// Delivery zones. Only these cities get delivery.
export const HOME_CITY = "ראשון לציון";
export const DELIVERY_CITIES = [
  HOME_CITY,
  "רחובות",
  "נס ציונה",
  "תל אביב",
  "הרצליה",
] as const;

// Minimum products total (before delivery fee) for delivery orders.
// Pickup keeps the regular cart minimum.
export const DELIVERY_MINIMUM = 120;

export const HOME_CITY_FEE = 30;
export const OTHER_CITY_FEE = 40;

export const deliveryFee = (city?: string) =>
  city === HOME_CITY ? HOME_CITY_FEE : OTHER_CITY_FEE;

// Make sure the chosen city is part of the address the bakery receives.
export const addressWithCity = (address?: string, city?: string) => {
  if (!address) return address;
  if (!city || address.includes(city)) return address;
  return `${address}, ${city}`;
};
