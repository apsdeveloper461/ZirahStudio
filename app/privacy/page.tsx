import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FemaleBazaar collects, uses, and protects your personal information with discreet care.",
};

export default function PrivacyRoute() {
  return <PolicyPage policy={policies.privacy} />;
}
