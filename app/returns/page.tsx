import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "Return or exchange unused FemaleBazaar innerwear within 7 days. Simple, private, and fair.",
};

export default function ReturnsRoute() {
  return <PolicyPage policy={policies.returns} />;
}
