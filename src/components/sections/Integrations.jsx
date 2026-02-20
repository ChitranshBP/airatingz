import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { FiArrowRight, FiChevronUp } from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const integrationLogos = [
  "https://cdn2.revw.me/img/integration-logos/google.svg",
  "https://cdn2.revw.me/img/integration-logos/facebook.svg",
  "https://cdn2.revw.me/img/integration-logos/trustpilot.svg",
  "https://cdn2.revw.me/img/integration-logos/yelp.svg",
  "https://cdn2.revw.me/img/integration-logos/yellowpages.png",
  "https://cdn2.revw.me/img/integration-logos/trip_advisor.png",
  "https://cdn2.revw.me/img/integration-logos/yell_sm.png",
  "https://cdn2.revw.me/img/integration-logos/thumbtack_sm.png",
  "https://cdn2.revw.me/img/integration-logos/zillow_sm.png",
  "https://cdn2.revw.me/img/integration-logos/bbb.svg",
  "https://cdn2.revw.me/img/integration-logos/homeadvisor_sm.png",
  "https://cdn2.revw.me/img/integration-logos/houzz.svg",
  "https://cdn2.revw.me/img/integration-logos/trustedshops_sm.png",
  "https://cdn2.revw.me/img/integration-logos/amazon.svg",
  "https://cdn2.revw.me/img/integration-logos/booking.svg",
  "https://cdn2.revw.me/img/integration-logos/angieslist.png",
  "https://cdn2.revw.me/img/integration-logos/serviceseeking_com_au_sm.png",
  "https://cdn2.revw.me/img/integration-logos/reviews_io_sm.png",
  "https://cdn2.revw.me/img/integration-logos/apple_app_store.svg",
  "https://cdn2.revw.me/img/integration-logos/apple_podcasts.svg",
  "https://cdn2.revw.me/img/integration-logos/trustatrader_sm.png",
  "https://cdn2.revw.me/img/integration-logos/rated_people_sm.png",
  "https://cdn2.revw.me/img/integration-logos/airbnb.svg",
  "https://cdn2.revw.me/img/integration-logos/hotels.svg",
  "https://cdn2.revw.me/img/integration-logos/g2.svg",
  "https://cdn2.revw.me/img/integration-logos/capterra.svg",
  "https://cdn2.revw.me/img/integration-logos/open_table.svg",
  "https://cdn2.revw.me/img/integration-logos/ed_munds.svg",
  "https://cdn2.revw.me/img/integration-logos/checkatrade.png",
  "https://cdn2.revw.me/img/integration-logos/vitals.png",
  "https://cdn2.revw.me/img/integration-logos/webmd.png",
  "https://cdn2.revw.me/img/integration-logos/testimonials.svg",
  "https://cdn2.revw.me/img/integration-logos/just-eat.png",
  "https://cdn2.revw.me/img/integration-logos/hammer.png",
  "https://cdn2.revw.me/img/integration-logos/zocdoc.png",
  "https://cdn2.revw.me/img/integration-logos/vrbo.svg",
  "https://cdn2.revw.me/img/integration-logos/mindbody.png",
  "https://cdn2.revw.me/img/integration-logos/legelisten.avif",
  "https://cdn2.revw.me/img/integration-logos/deliveroo.png",
  "https://cdn2.revw.me/img/integration-logos/agoda.png",
  "https://cdn2.revw.me/img/integration-logos/getagent.png",
  "https://cdn2.revw.me/img/integration-logos/zomato.png",
  "https://cdn2.revw.me/img/integration-logos/doctify.jpeg",
  "https://cdn2.revw.me/img/integration-logos/healthgrades.svg",
  "https://cdn2.revw.me/img/integration-logos/ratemds.png",
  "https://cdn2.revw.me/img/integration-logos/booksy.svg",
  "https://cdn2.revw.me/img/integration-logos/patient_connect.png",
  "https://cdn2.revw.me/img/integration-logos/realself.png",
  "https://cdn2.revw.me/img/integration-logos/rover.png",
  "https://cdn2.revw.me/img/integration-logos/homestars.png",
  "https://cdn2.revw.me/img/integration-logos/repairpal.svg",
  "https://cdn2.revw.me/img/integration-logos/anwalt.png",
  "https://cdn2.revw.me/img/integration-logos/advocado.png",
  "https://cdn2.revw.me/img/integration-logos/kununu.png",
  "https://cdn2.revw.me/img/integration-logos/treatwell.png",
  "https://cdn2.revw.me/img/integration-logos/fresha.png",
  "https://cdn2.revw.me/img/integration-logos/hipages.png",
  "https://cdn2.revw.me/img/integration-logos/jameda.png",
  "https://cdn2.revw.me/img/integration-logos/airtasker.png",
  "https://cdn2.revw.me/img/integration-logos/planity.png"
];

const Integrations = () => {
  const [showAll, setShowAll] = useState(false);


  return (
    <section className="py-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${showAll ? 'grid-cols-1' : 'lg:grid-cols-2'} gap-12 lg:gap-20 items-center transition-all duration-500`}>
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-left w-full">
            <h2 className="text-3xl md:text-5xl font-black text-brand-text mb-6 leading-tight">
              Seamless integrations <br /> <span className="text-brand-primary">modern webhooks</span>
            </h2>
            <p className="text-lg text-brand-muted font-medium mb-8 leading-relaxed max-w-lg">
              Whatever you're using to manage your GTM motion, we integrate with it.
            </p>
            <div className="relative w-full">
              <button onClick={() => setShowAll(!showAll)} className="inline-flex items-center gap-2 text-brand-primary font-bold text-lg hover:gap-3 transition-all group">
                {showAll ? 'Hide integrations' : 'See all integrations'}
                <SafeIcon icon={showAll ? FiChevronUp : FiArrowRight} className={`transition-transform duration-300 ${showAll ? '' : 'group-hover:translate-x-1'}`} />
              </button>
              <AnimatePresence>
                {showAll && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-6 overflow-hidden bg-brand-background/50 rounded-2xl border border-brand-border p-6 w-full">
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
                      {integrationLogos.map((logo, idx) => (
                        <div key={idx} className="bg-white rounded-lg border border-brand-border/50 p-2 flex items-center justify-center aspect-square hover:border-brand-primary/30 transition-all shadow-sm">
                          <img src={logo} alt="Integration" className="w-full h-full object-contain p-1" />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {!showAll && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative h-[450px] w-full flex items-center justify-center overflow-hidden"
            >
              {/* Masking gradients */}
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent z-10"></div>
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10"></div>

              <div className="grid grid-cols-3 gap-6 w-full max-w-md mx-auto transform -rotate-6 scale-100 opacity-80">
                {[0, 1, 2].map((colIndex) => (
                  <div key={colIndex} className={`flex flex-col gap-6 ${colIndex % 2 === 0 ? 'animate-marquee-slow' : 'animate-marquee-reverse'}`}>
                    {/* Duplicate list for seamless loop */}
                    {[...integrationLogos, ...integrationLogos].slice(colIndex * 15, (colIndex + 1) * 15).map((logo, index) => (
                      <div key={index} className="bg-white rounded-xl shadow-sm border border-brand-border/40 p-3 flex items-center justify-center aspect-square w-20 h-20 mx-auto transition-transform hover:scale-110">
                        <img src={logo} alt="Integration" className="w-full h-full object-contain p-1" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Integrations;