import type { Metadata } from "next";
import PolicyPage from "../components/policy/PolicyPage";
import { policies } from "../data/policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ZIRAH STUDIO collects, uses, and protects your account and order information.",
};

export default function PrivacyRoute() {
  return <PolicyPage policy={policies.privacy} />;
}
