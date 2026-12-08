import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import CategoryHub from "@/app/src/components/services/category/CategoryHub";

export const metadata: Metadata = {
  title: "Software & Product Development Services",
  description: "Custom, enterprise, web, mobile and cloud application development plus end-to-end product engineering.",
};

export default function Page() {
  return (
    <>
      <CategoryHub slug="software-product-development" />
      <CTA />
    </>
  );
}
