import { Link } from "react-router-dom";

import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD, SUPPORT_EMAIL } from "../utils/constants";
import { formatINR } from "../utils/format";

const CONTENT = {
  support: {
    eyebrow: "Help",
    title: "Customer Support",
    intro: "Questions about an order, sizing or a drop? We are here to help.",
    sections: [
      {
        heading: "Contact us",
        body: `Email ${SUPPORT_EMAIL}. We reply within 24 hours, Monday to Saturday, 10 AM to 7 PM IST.`,
      },
      {
        heading: "Order help",
        body: "Have your order number ready and tell us what you need: tracking, address changes or cancellations. We can edit or cancel an order before it is dispatched.",
      },
      {
        heading: "Sizing",
        body: "Our fits are intentionally oversized. For a relaxed fit, take your usual size. For a closer fit, size down once.",
      },
    ],
  },
  shipping: {
    eyebrow: "Policies",
    title: "Shipping & Returns",
    intro: "Simple, fast and fair.",
    sections: [
      {
        heading: "Shipping",
        body: `Free shipping on orders above ${formatINR(FREE_SHIPPING_THRESHOLD)}. Below that, a flat ${formatINR(FLAT_SHIPPING)} applies. Orders are dispatched within 48 hours and arrive in 3 to 7 business days across India.`,
      },
      {
        heading: "Returns & exchanges",
        body: "You can return or exchange unworn items with tags within 7 days of delivery. Limited-edition drops can be exchanged for size only.",
      },
      {
        heading: "Refunds",
        body: "Approved refunds are sent to your original payment method within 5 to 7 business days after we receive the item.",
      },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: "Your data stays yours. This is a demo store, and the notes below describe how it behaves.",
    sections: [
      {
        heading: "Information we collect",
        body: "In a live store this would include your name, contact details and delivery address, only to fulfil your orders.",
      },
      {
        heading: "Browser storage",
        body: "This demo saves your bag and wishlist in your browser's local storage. That data stays on your device and is never sent to a server.",
      },
      {
        heading: "Your choices",
        body: "You can clear your saved bag and wishlist at any time by clearing this site's data in your browser settings.",
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro: "By using this website you agree to the terms below. This is demo content for a portfolio project.",
    sections: [
      {
        heading: "Use of the site",
        body: "Browse, shop and enjoy. Please do not misuse the site or attempt to disrupt its operation.",
      },
      {
        heading: "Orders and pricing",
        body: "All prices are shown in INR. We may cancel orders affected by pricing or stock errors and will refund any payment in full.",
      },
      {
        heading: "Intellectual property",
        body: "The VANTA name, designs and content are protected. Do not copy or reuse them without permission.",
      },
    ],
  },
};

export default function InfoPage({ page }) {
  const content = CONTENT[page];
  if (!content) return null;

  return (
    <article className="info container">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1 className="display info__title">{content.title}</h1>
      <p className="info__intro">{content.intro}</p>

      {content.sections.map((s) => (
        <section key={s.heading} className="info__section">
          <h2>{s.heading}</h2>
          <p>{s.body}</p>
        </section>
      ))}

      <Link to="/shop" className="btn">
        Continue shopping
      </Link>
    </article>
  );
}