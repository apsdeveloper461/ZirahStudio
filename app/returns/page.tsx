import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "Review ZIRAH STUDIO return and refund terms, eligibility, and timelines before placing an order.",
};

export default function ReturnsRoute() {
  return <PolicyPage policy={policies.returns} />;
}
