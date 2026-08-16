import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The rules for shopping at FemaleBazaar, including orders, payments, coupons, and accounts.",
};

export default function TermsRoute() {
  return <PolicyPage policy={policies.terms} />;
}
