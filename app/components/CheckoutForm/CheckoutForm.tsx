import React, { useContext, useEffect, useState } from "react";
import styles from "./styles.module.css";
import { CustomerContext } from "@/app/CustomerContext";
import ReactGoogleAutocomplete from "react-google-autocomplete";
import { Customer, location } from "@/app/types";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getLocations } from "@/app/api";
import Steps from "@components/Steps/Steps";
import {
  DELIVERY_ZONES,
  MAX_DELIVERY_FEE,
  MIN_DELIVERY_FEE,
  deliveryFee,
  isOtherArea,
} from "@/app/delivery";

export default function CheckoutForm() {
  const [locations, setLocations] = useState<location[]>([]);
  const fetchLocations = async () => {
    const res = await getLocations();
    setLocations(res.data.locations);
  };
  useEffect(() => {
    fetchLocations();
  }, []);
  const router = useRouter();
  const { customer, setCustomer, orderType } = useContext(CustomerContext);
  const [formError, setFormError] = useState<string | null>(null);

  const handleAddressSelect = (place: google.maps.places.PlaceResult) => {
    setCustomer((prevState: Customer) => ({
      ...prevState,
      address: place?.formatted_address,
    }));
  };
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setCustomer((prevState: Customer) => ({
      ...prevState,
      [id]: value,
    }));
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setCustomer((prevState: Customer) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Custom validation logic
    if (!/^\d{10}$/.test(customer.phoneNumber)) {
      setFormError("אנא הזן מספר טלפון תקין");
      return;
    }
    setFormError(null); // Clear any previous form error

    // Your form submission logic here
    router.push("/checkout/summary");
    setFormError(null); // Clear any previous form error
  };

  const isDelivery = orderType === "delivery";
  const city = customer.deliveryCity;
  const otherArea = isOtherArea(city);

  return (
    <div className="page page-narrow">
      <Steps current={1} />
      <Link href="/checkout" className={styles.back}>
        שינוי אופן קבלה
      </Link>
      <h1 className="page-title">
        {isDelivery ? "פרטים למשלוח" : "פרטים לאיסוף עצמי"}
      </h1>
      <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div className="field">
            <label htmlFor="firstName" className="field-label">
              שם פרטי
            </label>
            <input
              className="input"
              placeholder="הכנס שם פרטי"
              type="text"
              id="firstName"
              autoComplete="given-name"
              enterKeyHint="next"
              value={customer.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="lastName" className="field-label">
              שם משפחה
            </label>
            <input
              className="input"
              placeholder="הכנס שם משפחה"
              type="text"
              id="lastName"
              autoComplete="family-name"
              enterKeyHint="next"
              value={customer.lastName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="phoneNumber" className="field-label">
            מספר טלפון
          </label>
          <input
            className="input"
            placeholder="הכנס מספר טלפון"
            type="tel"
            inputMode="numeric"
            id="phoneNumber"
            autoComplete="tel-national"
            enterKeyHint="next"
            value={customer.phoneNumber}
            onChange={handleInputChange}
            aria-invalid={formError ? true : undefined}
            aria-describedby={formError ? "form-error" : undefined}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="email" className="field-label">
            כתובת מייל
          </label>
          <input
            className="input"
            placeholder="הכנס כתובת מייל"
            type="email"
            id="email"
            autoComplete="email"
            enterKeyHint="next"
            value={customer.email}
            onChange={handleInputChange}
            required
          />
        </div>
        {isDelivery ? (
          <>
            <div className="field">
              <label htmlFor="deliveryCity" className="field-label">
                עיר
              </label>
              <select
                className="input"
                id="deliveryCity"
                value={customer.deliveryCity ? customer.deliveryCity : ""}
                onChange={handleSelectChange}
                aria-describedby="delivery-zones"
                required
              >
                <option value="" disabled hidden>
                  בחר עיר
                </option>
                {DELIVERY_ZONES.map((zone) => (
                  <optgroup key={zone.fee} label={`משלוח ${zone.fee} ₪`}>
                    {zone.cities.map((zoneCity) => (
                      <option key={zoneCity} value={zoneCity}>
                        {zoneCity}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <p id="delivery-zones" className={styles.hint}>
                {!city
                  ? `מחיר המשלוח לפי אזור: ${MIN_DELIVERY_FEE}-${MAX_DELIVERY_FEE} ₪.`
                  : otherArea
                    ? `משלוח לאזור אחר במרכז או בשפלה: ${deliveryFee(city)} ₪, בתיאום מראש. ניצור קשר לתיאום המשלוח.`
                    : `משלוח ל${city}: ${deliveryFee(city)} ₪.`}
              </p>
            </div>
            <div className="field">
              <label htmlFor="address" className="field-label">
                כתובת משלוח
              </label>
              <ReactGoogleAutocomplete
                className="input"
                onChange={handleInputChange}
                id="address"
                defaultValue={customer.address ? customer.address : ""}
                apiKey={process.env.GOOGLE_API_KEY}
                onPlaceSelected={handleAddressSelect}
                options={{
                  types: ["address"],
                  componentRestrictions: { country: "il" },
                }}
                language="he"
                placeholder={otherArea ? "רחוב, מספר ועיר" : "רחוב ומספר בית"}
                required
              />
            </div>
          </>
        ) : (
          <div className="field">
            <label htmlFor="pickupSpot" className="field-label">
              נקודת איסוף
            </label>
            <select
              className="input"
              id="pickupSpot"
              value={customer.pickupSpot ? customer.pickupSpot : ""}
              onChange={handleSelectChange}
              required
            >
              <option value="" disabled hidden>
                בחר נקודת איסוף
              </option>
              {locations.map((location) => (
                <option key={location.id} value={location.name}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {formError && (
          <p id="form-error" className={styles.error} role="alert">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className={`btn btn-lg btn-block ${styles.submit}`}
        >
          סיכום הזמנה
        </button>
      </form>
    </div>
  );
}
