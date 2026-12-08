import type { Metadata } from "next";

import LegalPage from "@/app/src/components/legal/LegalPage";
import { refundPolicy } from "@/app/src/data/legal";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: refundPolicy.description,
};

export default function Page() {
  return <LegalPage doc={refundPolicy} current="/cancellation-and-refund-policy" />;
}
