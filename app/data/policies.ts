export const policyLinks = [
  { href: "/privacy", label: "Privacy Policy", id: "privacy" },
  { href: "/returns", label: "Return & Refund", id: "returns" },
  { href: "/shipping", label: "Shipping & Service", id: "shipping" },
  { href: "/terms", label: "Terms & Conditions", id: "terms" },
] as const;

export type PolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PolicyContent = {
  id: (typeof policyLinks)[number]["id"];
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  highlights: { title: string; text: string }[];
  sections: PolicySection[];
};

export const policies: Record<(typeof policyLinks)[number]["id"], PolicyContent> = {
  privacy: {
    id: "privacy",
    eyebrow: "Your privacy comes first",
    title: "Privacy Policy",
    intro:
      "FemaleBazaar is a discreet innerwear shop. We only collect what we need to deliver your order, keep your account safe, and make shopping easier.",
    updated: "16 August 2026",
    highlights: [
      { title: "Discreet always", text: "Parcels do not show product names on the outside." },
      { title: "No public sharing", text: "We do not sell your personal details to other brands." },
      { title: "You stay in control", text: "Ask us anytime to update or remove your data." },
    ],
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          "FemaleBazaar is an online store for bras, panties, lingerie sets, and sleepwear in Pakistan. This policy explains how we handle personal information when you visit femalebazaar.com, create an account, place an order, or contact support.",
        ],
      },
      {
        title: "Information we collect",
        paragraphs: [
          "We collect details that help us complete your order and keep the shop running smoothly.",
        ],
        bullets: [
          "Name, mobile number, email, city, and delivery address",
          "Order items, size, color, payment method, and order notes",
          "Account login details if you register",
          "Reviews, wishlist, cart, and support messages you send us",
          "Basic visit data such as page viewed, device, and city timezone, so we can improve the site",
        ],
      },
      {
        title: "How we use your information",
        paragraphs: [
          "Your information is used only for store operations, never for public display of private details.",
        ],
        bullets: [
          "Deliver orders and send tracking or WhatsApp updates",
          "Confirm payments, refunds, returns, and replacements",
          "Create or recover your customer account",
          "Show relevant products, coupons, and service messages",
          "Keep the website secure and stop fraud or misuse",
        ],
      },
      {
        title: "Payments and bank details",
        paragraphs: [
          "Cash on Delivery does not need card details. For bank transfer, we only store the proof you upload, such as account title, transaction ID, and screenshot, so our team can confirm payment.",
          "We do not save full card numbers on our servers. Card payments, if offered, are processed through the payment provider shown at checkout.",
        ],
      },
      {
        title: "Who can see your data",
        paragraphs: [
          "Only FemaleBazaar staff who need it for packing, support, or accounts can see order details. Couriers receive your name, phone, and address so they can deliver the parcel. They do not receive a public product description on the package.",
        ],
      },
      {
        title: "Cookies and site tools",
        paragraphs: [
          "We use simple browser storage for cart, wishlist, login, and coupon popups. This helps the shop remember your bag when you come back. You can clear this data from your browser anytime.",
        ],
      },
      {
        title: "How long we keep data",
        paragraphs: [
          "Order records are kept so we can handle returns, reviews, and tax or legal needs. Account data stays until you ask us to close the account. Visit logs are used only to understand store traffic.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "Email femalebazaar06@gmail.com if you want to see, correct, or delete your personal information, or if you want to stop marketing messages. We may still keep order records required for business and law.",
        ],
      },
    ],
  },
  returns: {
    id: "returns",
    eyebrow: "Easy returns, no awkward questions",
    title: "Return & Refund Policy",
    intro:
      "If a piece does not fit or arrive as expected, we will help you exchange or return it. We keep the process simple, private, and fair.",
    updated: "16 August 2026",
    highlights: [
      { title: "7 days", text: "Request a return or exchange within 7 days of delivery." },
      { title: "Free exchange", text: "Size or color exchange is free on unused eligible items." },
      { title: "Private handling", text: "Returns are packed and processed with the same discreet care." },
    ],
    sections: [
      {
        title: "What you can return",
        paragraphs: [
          "Most unused items can be returned or exchanged if they are in original condition, with tags and hygiene liner still in place.",
        ],
        bullets: [
          "Wrong size, color, or item sent by mistake",
          "Damaged, stained, or defective product on arrival",
          "Missing piece from a set",
        ],
      },
      {
        title: "What we cannot accept",
        paragraphs: [
          "For hygiene and safety, some items cannot go back into stock after use.",
        ],
        bullets: [
          "Worn, washed, or damaged by the customer",
          "Items without tags or hygiene sticker",
          "Sale items marked as final sale, unless they arrived damaged",
          "Underwear that has been tried beyond a gentle fit check",
        ],
      },
      {
        title: "How to start a return",
        paragraphs: [
          "Open your account dashboard or email femalebazaar06@gmail.com within 7 days of delivery. Share your order number, product name, and a clear photo if the item is damaged.",
          "Our team will confirm pickup or the return address. Please pack the item in discreet packaging, just as you received it.",
        ],
      },
      {
        title: "Refunds",
        paragraphs: [
          "Once we receive and check the item, approved refunds are started within 3 to 5 working days.",
        ],
        bullets: [
          "Bank transfer orders are refunded to the same bank account used for payment",
          "Cash on Delivery orders are refunded by bank transfer after you share account details",
          "Shipping is refunded only if we sent the wrong or damaged item",
          "Coupon discounts stay applied on the refund amount",
        ],
      },
      {
        title: "Exchanges",
        paragraphs: [
          "If you need another size or color, we will send the replacement after the first item is received, or in the same movement when stock allows. If the new item costs more, you pay the difference. If it costs less, we refund the extra.",
        ],
      },
    ],
  },
  shipping: {
    id: "shipping",
    eyebrow: "Soft parcels, careful delivery",
    title: "Shipping & Service Policy",
    intro:
      "Every order leaves in discreet packaging. We ship across Pakistan with trusted couriers and keep you updated from packing to doorstep.",
    updated: "16 August 2026",
    highlights: [
      { title: "Pakistan-wide", text: "We deliver to cities and most towns across Pakistan." },
      { title: "2–5 working days", text: "Most orders arrive within 2 to 5 working days after dispatch." },
      { title: "Plain packaging", text: "The box does not mention lingerie or product names." },
    ],
    sections: [
      {
        title: "Delivery time",
        paragraphs: [
          "Orders are usually packed within 1 working day. Courier timing then depends on your city.",
        ],
        bullets: [
          "Major cities: 2 to 3 working days after dispatch",
          "Other cities and towns: 3 to 5 working days",
          "Remote areas may take a little longer",
          "Sunday and public holidays are not counted as working days",
        ],
      },
      {
        title: "Shipping charges",
        paragraphs: [
          "Standard shipping is charged at checkout. If your order reaches the free-shipping amount shown on the site, delivery becomes free. Coupons that include free shipping also remove the delivery fee.",
          "Cash on Delivery and bank transfer may show different totals if a bank discount is applied. The amount on checkout is the amount you pay.",
        ],
      },
      {
        title: "Couriers and tracking",
        paragraphs: [
          "We ship with trusted Pakistan couriers such as Leopard and TCS when those services are turned on. After dispatch, you receive a tracking number on WhatsApp or email. Please keep your phone on so the rider can reach you.",
        ],
      },
      {
        title: "Failed delivery",
        paragraphs: [
          "If nobody is available, the courier usually tries again. Please share a complete address, nearby landmark, and an active number. If a parcel comes back because of a wrong address or repeated failed attempts, extra shipping may apply on the next send.",
        ],
      },
      {
        title: "Service promise",
        paragraphs: [
          "Our support team is here for size help, order changes, and delivery questions. We reply within 24 hours on working days. For a change of address, tell us before the order is packed.",
        ],
        bullets: [
          "Email: femalebazaar06@gmail.com",
          "Hours: Monday to Saturday, 10am to 6pm",
          "We never share photos of your order contents on social media without permission",
        ],
      },
    ],
  },
  terms: {
    id: "terms",
    eyebrow: "Clear rules, fair shopping",
    title: "Terms & Conditions",
    intro:
      "These terms apply when you browse FemaleBazaar, create an account, or place an order. By using the site, you agree to shop with us in a fair and lawful way.",
    updated: "16 August 2026",
    highlights: [
      { title: "Pakistan store", text: "Orders are for delivery inside Pakistan only." },
      { title: "Honest checkout", text: "Please use a real name, phone, and address." },
      { title: "Stock can change", text: "If an item sells out, we will offer a swap or refund." },
    ],
    sections: [
      {
        title: "Using the website",
        paragraphs: [
          "You may browse, add items to cart, and place orders for personal use. Do not misuse the site, copy our photos without permission, or try to break login, coupons, or payment steps.",
        ],
      },
      {
        title: "Accounts",
        paragraphs: [
          "You can shop as a guest if guest checkout is on. We may create an account with your order email so you can track later. Keep your password private. You are responsible for orders placed from your account.",
        ],
      },
      {
        title: "Orders and pricing",
        paragraphs: [
          "An order is confirmed when we accept it and send a confirmation. Prices are in Pakistani Rupees and may include shipping or tax shown at checkout. We can cancel an order if stock is unavailable, payment is not verified, or details look unsafe or incomplete. In that case we refund any amount already paid.",
        ],
      },
      {
        title: "Payments",
        paragraphs: [
          "We currently offer Cash on Delivery and Bank Transfer when those methods are enabled in store settings. For bank transfer, please send the exact checkout total and upload a clear screenshot. Orders stay pending until payment is verified, usually within 30 minutes on working hours.",
        ],
      },
      {
        title: "Coupons and sales",
        paragraphs: [
          "Coupons have rules such as minimum spend, product limits, and expiry. One coupon per order unless we say otherwise. We can stop a coupon if it is misused. Sale prices are valid while stock lasts.",
        ],
      },
      {
        title: "Reviews",
        paragraphs: [
          "You may review a product after you buy it. Reviews should be honest and kind. We can hide or remove reviews that are fake, abusive, or include private information.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "Product photos, logos, and text on FemaleBazaar belong to us or our partners. You may not copy them for another shop.",
        ],
      },
      {
        title: "Limitation of liability",
        paragraphs: [
          "We work carefully, but delays can happen due to courier, weather, or events outside our control. Our responsibility for an order is limited to the amount you paid for that order, except where Pakistan law says otherwise.",
        ],
      },
      {
        title: "Changes",
        paragraphs: [
          "We may update these terms, shipping, or return rules. The latest version will always be on this page. Continued use of the site means you accept the updated terms.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "Questions about these terms can be sent to femalebazaar06@gmail.com. We are based in Pakistan and these terms are governed by the laws of Pakistan.",
        ],
      },
    ],
  },
};
