import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms for orders, payments, accounts, and use of the ZIRAH STUDIO store.",
};

export default function TermsRoute() {
  return <PolicyPage policy={policies.terms} />;
}
