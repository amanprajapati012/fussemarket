import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import CategoryHub from "@/app/src/components/services/category/CategoryHub";

export const metadata: Metadata = {
  title: "Strategy & Managed Support Services",
  description: "Digital transformation, business technology consulting, application, infrastructure and customer support.",
};

export default function Page() {
  return (
    <>
      <CategoryHub slug="strategy-managed-support" />
      <CTA />
    </>
  );
}
