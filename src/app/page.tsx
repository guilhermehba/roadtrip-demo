"use client";

import { useState } from "react";
import { journeyConfig, journeyStates } from "@/data/journey";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import InteractiveBrazilMap from "@/components/sections/InteractiveBrazilMap";
import StateJourneyPanel from "@/components/sections/StateJourneyPanel";
import Gallery from "@/components/sections/Gallery";
import SupportSection from "@/components/sections/SupportSection";

const initialUf = journeyConfig?.currentStateUf ?? journeyStates[0]?.uf ?? "";

export default function Page() {
  const [selectedUf, setSelectedUf] = useState(initialUf);

  const selectedState =
    journeyStates.find((state) => state.uf === selectedUf) ?? journeyStates[0];

  return (
    <div className="min-h-screen bg-slate-950 text-amber-100">
      <Header />

      <main>
        <Hero />

        <InteractiveBrazilMap
          states={journeyStates}
          selectedUf={selectedUf}
          onSelectState={setSelectedUf}
        />

        <StateJourneyPanel state={selectedState} />

        <Gallery />

        <SupportSection />
      </main>

      <Footer />
    </div>
  );
}