import React from 'react';
import Reveal from '../components/Reveal';

const Investors = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              FOR <span className="text-secondary font-medium">INVESTORS</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8"></div>
          </div>
        </Reveal>

        <div className="glass-panel p-10 md:p-16">
          <Reveal delay={0.2}>
            <div className="max-w-3xl">
              <h2 className="font-headline-lg text-[28px] text-on-surface font-light mb-6">PARTNER WITH EXCELLENCE</h2>
              <p className="font-body-md text-on-surface-variant mb-8">
                HBB0011 Realty offers unparalleled investment opportunities in the ultra-luxury real estate sector. Our track record of delivering premium properties on time and with exceptional ROI makes us the partner of choice for discerning investors.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                <div>
                  <span className="font-headline-lg text-[32px] text-secondary font-light block mb-2">15%</span>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">AVG. ANNUAL ROI</span>
                </div>
                <div>
                  <span className="font-headline-lg text-[32px] text-secondary font-light block mb-2">$500M+</span>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">ASSETS UNDER MGT</span>
                </div>
                <div>
                  <span className="font-headline-lg text-[32px] text-secondary font-light block mb-2">100%</span>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">TRANSPARENCY</span>
                </div>
              </div>

              <button className="btn-primary font-label-caps text-label-caps px-8 py-4 w-fit inline-flex items-center justify-center gap-2 group">
                  DOWNLOAD INVESTOR DECK
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-y-1 transition-transform">download</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default Investors;
