import type { Metadata } from "next";

import LegalPage from "@/app/src/components/legal/LegalPage";
import { privacyPolicy } from "@/app/src/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacyPolicy.description,
};

export default function Page() {
  return <LegalPage doc={privacyPolicy} current="/privacy-policy" />;
}
