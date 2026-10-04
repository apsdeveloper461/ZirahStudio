import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Shipping & Service Policy",
  description:
    "Find ZIRAH STUDIO delivery details, shipping coverage, and customer support information.",
};

export default function ShippingRoute() {
  return <PolicyPage policy={policies.shipping} />;
}
