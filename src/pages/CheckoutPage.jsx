import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShoppingBag } from "lucide-react";

import "../styles/shop.css";
import SmartImage from "../components/ui/SmartImage";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatINR } from "../utils/format";
import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD } from "../utils/constants";

const INITIAL = {
  email: "",
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pin: "",
  payment: "upi",
};

const PAYMENTS = [
  { id: "upi", label: "UPI" },
  { id: "card", label: "Credit / Debit card" },
  { id: "cod", label: "Cash on delivery" },
];

function validate(v) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "Enter a valid email address.";
  if (v.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(v.phone.trim())) errors.phone = "Enter a valid 10-digit mobile number.";
  if (v.address.trim().length < 6) errors.address = "Enter your full address.";
  if (v.city.trim().length < 2) errors.city = "Enter your city.";
  if (v.state.trim().length < 2) errors.state = "Enter your state.";
  if (!/^\d{6}$/.test(v.pin.trim())) errors.pin = "Enter a 6-digit PIN code.";
  return errors;
}

function Field({ name, label, values, errors, onChange, type = "text", autoComplete, inputMode, full = false }) {
  const error = errors[name];
  return (
    <div className={`field ${full ? "field--full" : ""}`}>
      <label htmlFor={`co-${name}`}>{label}</label>
      <input
        id={`co-${name}`}
        name={name}
        type={type}
        value={values[name]}
        onChange={onChange}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `co-${name}-error` : undefined}
      />
      {error && (
        <p id={`co-${name}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { showToast } = useToast();

  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`co-${firstInvalid}`)?.focus();
      return;
    }

    setPlacing(true);
    const snapshot = { total, count: items.reduce((n, i) => n + i.qty, 0), email: values.email.trim() };

    // Demo only: pretend to process the order
    timer.current = setTimeout(() => {
      setOrder({ id: `VNT-${Date.now().toString().slice(-8)}`, ...snapshot });
      clearCart();
      setPlacing(false);
      showToast("Order placed successfully");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1400);
  };

  if (order) {
    return (
      <section className="co co__success container">
        <span className="co__tick" aria-hidden="true">
          <Check size={36} />
        </span>
        <p className="eyebrow">Order confirmed</p>
        <h1 className="display co__success-title">Thank you</h1>
        <p className="co__success-text">
          Your order <strong>{order.id}</strong> for {order.count} {order.count === 1 ? "item" : "items"} ({formatINR(order.total)}) is
          confirmed. A confirmation would be sent to {order.email}.
        </p>
        <p className="co__demo">This is a demo store. No payment was taken and no data was stored or sent.</p>
        <div className="soon__actions">
          <Link to="/shop" className="btn">
            Continue shopping
          </Link>
          <Link to="/" className="btn btn--outline">
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="co co__empty container">
        <ShoppingBag size={48} strokeWidth={1.2} aria-hidden="true" />
        <h1 className="display">Your bag is empty</h1>
        <p>Add a few pieces before heading to checkout.</p>
        <Link to="/shop" className="btn">
          Shop the collection
        </Link>
      </section>
    );
  }

  return (
    <section className="co container">
      <h1 className="display co__title">Checkout</h1>

      <div className="co__grid">
        <form className="co__form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Contact</legend>
            <Field name="email" label="Email address" type="email" autoComplete="email" full values={values} errors={errors} onChange={handleChange} />
          </fieldset>

          <fieldset>
            <legend>Delivery address</legend>
            <div className="co__row">
              <Field name="name" label="Full name" autoComplete="name" values={values} errors={errors} onChange={handleChange} />
              <Field name="phone" label="Mobile number" type="tel" inputMode="numeric" autoComplete="tel-national" values={values} errors={errors} onChange={handleChange} />
            </div>
            <Field name="address" label="Address" autoComplete="street-address" full values={values} errors={errors} onChange={handleChange} />
            <div className="co__row co__row--3">
              <Field name="city" label="City" autoComplete="address-level2" values={values} errors={errors} onChange={handleChange} />
              <Field name="state" label="State" autoComplete="address-level1" values={values} errors={errors} onChange={handleChange} />
              <Field name="pin" label="PIN code" inputMode="numeric" autoComplete="postal-code" values={values} errors={errors} onChange={handleChange} />
            </div>
          </fieldset>

          <fieldset>
            <legend>Payment method</legend>
            <div className="pay">
              {PAYMENTS.map((p) => (
                <label key={p.id}>
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={values.payment === p.id}
                    onChange={handleChange}
                  />
                  {p.label}
                </label>
              ))}
            </div>
            <p className="co__demo">Demo store: no payment is taken and we never ask for card details here.</p>
          </fieldset>

          <button type="submit" className="btn btn--block" disabled={placing}>
            {placing ? "Placing order..." : `Place order · ${formatINR(total)}`}
          </button>
        </form>

        <aside className="co__summary" aria-label="Order summary">
          <h2 className="display">Order summary</h2>

          <ul>
            {items.map((item) => (
              <li key={item.key} className="sum-item">
                <span className="sum-item__img media">
                  <SmartImage src={item.image} alt="" />
                  <span className="sum-item__qty">{item.qty}</span>
                </span>
                <span className="sum-item__info">
                  <strong>{item.name}</strong>
                  <small>
                    Size {item.size} · {item.color}
                  </small>
                </span>
                <span>{formatINR(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="sum-row">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="sum-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
          </div>
          <div className="sum-row sum-row--total">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}