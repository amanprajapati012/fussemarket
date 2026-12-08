import type { Metadata } from "next";

import Boilerplate from "@/app/src/components/company/brand/Boilerplate";
import Colors from "@/app/src/components/company/brand/Colors";
import Guidelines from "@/app/src/components/company/brand/Guidelines";
import Logo from "@/app/src/components/company/brand/Logo";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Brand Desk",
  description: "Fusse Market logo, colours, usage guidelines and company boilerplate for press and partners.",
};

export default function BrandDeskPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand Desk"
        title="Our brand assets"
        description="Logos, colours and guidelines for press, partners and anyone representing Fusse Market."
      />
      <Logo />
      <Colors />
      <Guidelines />
      <Boilerplate />
    </>
  );
}
