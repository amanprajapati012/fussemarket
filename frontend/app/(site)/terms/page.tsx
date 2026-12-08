import type { Metadata } from "next";

import LegalPage from "@/app/src/components/legal/LegalPage";
import { terms } from "@/app/src/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: terms.description,
};

export default function Page() {
  return <LegalPage doc={terms} current="/terms" />;
}
