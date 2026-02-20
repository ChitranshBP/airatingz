import React from 'react';
import { FiStar } from 'react-icons/fi';

const SocialProof = () => {
  const logos = [
    { name: 'HubSpot', text: 'HubSpot' },
    { name: 'Shopify', text: 'Shopify' },
    { name: 'Stripe', text: 'stripe' },
    { name: 'Airbnb', text: 'airbnb' },
    { name: 'Intercom', text: 'Intercom' },
    { name: 'Grammarly', text: 'Grammarly' },
  ];

  return (
    <section className="py-8 bg-white border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted mb-8">
          Trusted by 5,000+ Category Leaders
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-40 grayscale">
          {logos.map((logo) => (
            <div key={logo.name} className="text-xl font-black tracking-tighter text-brand-text cursor-default">
              {logo.text}
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex text-brand-secondary">
              {[1, 2, 3, 4, 5].map((i) => (
                <FiStar key={i} className="fill-current w-4 h-4" />
              ))}
            </div>
            <span className="font-bold text-brand-text text-sm">4.9/5 Rating</span>
          </div>
          <div className="h-4 w-px bg-brand-border hidden sm:block"></div>
          <div className="text-brand-muted text-xs font-bold">
            Based on <span className="text-brand-text">1,200+ Verified Reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;