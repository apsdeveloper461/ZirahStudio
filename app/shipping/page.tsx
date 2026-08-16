import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Shipping & Service Policy",
  description:
    "Discreet packaging, Pakistan-wide delivery, and FemaleBazaar customer service details.",
};

export default function ShippingRoute() {
  return <PolicyPage policy={policies.shipping} />;
}
