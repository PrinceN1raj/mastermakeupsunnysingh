"use client";

import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesGrid from "@/components/ServicesGrid";
import HomePortfolio from "@/components/HomePortfolio";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesGrid />
      <HomePortfolio />
      <Testimonials />
    </>
  );
}
