import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import SocialProof from '../components/sections/SocialProof';
import Features from '../components/sections/Features';
import PlatformOverview from '../components/sections/PlatformOverview';
import ProcessSteps from '../components/sections/ProcessSteps';
import Integrations from '../components/sections/Integrations';
import Pricing from '../components/sections/Pricing';
import FinalCTA from '../components/sections/FinalCTA';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-brand-background text-brand-text selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <PlatformOverview />
        <ProcessSteps />
        <Integrations />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;