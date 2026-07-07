import React from 'react';
import Reveal from '../components/Reveal';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16 text-center">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              GET IN <span className="text-secondary font-medium">TOUCH</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8 mx-auto"></div>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
              We are here to assist you with any inquiries regarding our premium properties, investment opportunities, or general questions.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
          <Reveal delay={0.2}>
            <div className="glass-panel p-10 h-full flex flex-col justify-center">
              <h2 className="font-headline-lg text-[28px] text-on-surface font-light mb-8">CONTACT DETAILS</h2>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[24px]">location_on</span>
                  <div>
                    <h6 className="font-label-caps text-[14px] text-on-surface mb-2 tracking-widest">OFFICE LOCATION</h6>
                    <p className="font-body-md text-[14px] text-on-surface-variant">
                      HBB0011 Realty Realtors Pvt. Ltd.<br />
                      Level 42, The Horizon Tower<br />
                      Cyber City, Sector 24<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[24px]">phone</span>
                  <div>
                    <h6 className="font-label-caps text-[14px] text-on-surface mb-2 tracking-widest">PHONE</h6>
                    <a href="tel:+919916710011" className="font-body-md text-[14px] text-on-surface-variant hover:text-primary transition-colors">
                      +91 99167 10011
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[24px]">mail</span>
                  <div>
                    <h6 className="font-label-caps text-[14px] text-on-surface mb-2 tracking-widest">EMAIL</h6>
                    <a href="mailto:info@hbb0011realty.com" className="font-body-md text-[14px] text-on-surface-variant hover:text-primary transition-colors">
                      info@hbb0011realty.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="glass-panel p-10">
              <h2 className="font-headline-lg text-[24px] text-on-surface font-light mb-6">SEND A MESSAGE</h2>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="font-label-caps text-[10px] text-on-surface-variant tracking-widest block mb-2">FULL NAME</label>
                  <input type="text" className="w-full bg-surface-container-highest border border-outline-variant/50 rounded-md px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] text-on-surface-variant tracking-widest block mb-2">EMAIL ADDRESS</label>
                  <input type="email" className="w-full bg-surface-container-highest border border-outline-variant/50 rounded-md px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] text-on-surface-variant tracking-widest block mb-2">MESSAGE</label>
                  <textarea rows="4" className="w-full bg-surface-container-highest border border-outline-variant/50 rounded-md px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-colors" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="btn-primary font-label-caps text-label-caps px-8 py-4 w-full mt-2 flex items-center justify-center gap-2 group">
                  SEND INQUIRY
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">send</span>
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default Contact;
