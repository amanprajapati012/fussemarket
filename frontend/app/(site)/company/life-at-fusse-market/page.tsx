import type { Metadata } from "next";

import Culture from "@/app/src/components/company/life/Culture";
import Gallery from "@/app/src/components/company/life/Gallery";
import Perks from "@/app/src/components/company/life/Perks";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Life at Fusse Market",
  description: "Culture, perks and moments from inside Fusse Market. See what working with us is like.",
};

export default function LifePage() {
  return (
    <>
      <PageHero
        eyebrow="Life at Fusse Market"
        title="Where good people do their best work"
        description="A supportive, curious team that enjoys building great things together."
      />
      <Culture />
      <Perks />
      <Gallery />
    </>
  );
}
