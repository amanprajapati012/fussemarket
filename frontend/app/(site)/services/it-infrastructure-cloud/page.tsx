import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import CategoryHub from "@/app/src/components/services/category/CategoryHub";

export const metadata: Metadata = {
  title: "IT Infrastructure & Cloud Services",
  description: "Cloud, hybrid and on-premises infrastructure, integration, migration and DevOps services.",
};

export default function Page() {
  return (
    <>
      <CategoryHub slug="it-infrastructure-cloud" />
      <CTA />
    </>
  );
}
