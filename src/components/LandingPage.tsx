"use client";

// Orquesta las secciones de la landing y el interés preseleccionado.

import { useState } from "react";
import Hero from "./Hero";
import StudioShowcase from "./StudioShowcase";
import HowItWorks from "./HowItWorks";
import ProductCapabilities from "./ProductCapabilities";
import UseCases from "./UseCases";
import EcosystemPrivacy from "./EcosystemPrivacy";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import Contact from "./Contact";

const LandingPage = () => {
  const [selectedInterest, setSelectedInterest] = useState("");

  const handleSelectInterest = (interest: string) => {
    setSelectedInterest(interest);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Hero onSelectInterest={handleSelectInterest} />
      <StudioShowcase />
      <ProductCapabilities />
      <HowItWorks />
      <UseCases />
      <EcosystemPrivacy />
      <Pricing onSelectInterest={handleSelectInterest} />
      <FAQ />
      <Contact preselectedInterest={selectedInterest} />
    </>
  );
};

export default LandingPage;
