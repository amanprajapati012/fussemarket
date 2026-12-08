import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import CategoryHub from "@/app/src/components/services/category/CategoryHub";

export const metadata: Metadata = {
  title: "Testing & QA Services",
  description: "Manual testing, automation testing and continuous testing services for web, mobile and API products.",
};

export default function Page() {
  return (
    <>
      <CategoryHub slug="testing-qa" />
      <CTA />
    </>
  );
}
