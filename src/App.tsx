import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DiagnosisAndTreeSection } from './components/DiagnosisAndTreeSection';
import { ScienceAndPraeSection } from './components/ScienceAndPraeSection';
import { ResourcesAndExperiencesSection } from './components/ResourcesAndExperiencesSection';
import { EvaluationAndCreditsSection } from './components/EvaluationAndCreditsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1F2D24]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#23533A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <HeroSection />
        <DiagnosisAndTreeSection />
        <ScienceAndPraeSection />
        <ResourcesAndExperiencesSection />
        <EvaluationAndCreditsSection />
      </main>
    </div>
  );
}
