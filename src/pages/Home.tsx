import React from 'react';
import { ConceptSection } from '../components/organisms/ConceptSection';
import { Footer } from '../components/organisms/Footer';
import { HeroSection } from '../components/organisms/HeroSection';
import { MgnifySpotlight } from '../components/organisms/MgnifySpotlight';
import { TopNavBar } from '../components/organisms/TopNavBar';
import { WorkflowSection } from '../components/organisms/WorkflowSection';

export const Home: React.FC = () => {
  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-accent focus:text-on-accent focus:font-semibold focus:text-sm"
      >
        Lewati ke konten utama
      </a>
      <TopNavBar />
      <main
        id="konten-utama"
        className="flex-grow w-full max-w-manual mx-auto px-4 sm:px-6 lg:px-8"
      >
        <HeroSection />
        <MgnifySpotlight />
        <ConceptSection />
        <WorkflowSection />
      </main>
      <Footer />
    </>
  );
};
