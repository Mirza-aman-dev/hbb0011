import React from 'react';
import Reveal from '../components/Reveal';

const Services = () => {
  const servicesList = [
    {
      icon: "architecture",
      title: "ARCHITECTURAL DESIGN",
      desc: "Creating visionary designs that balance aesthetics with functionality and sustainability."
    },
    {
      icon: "construction",
      title: "CONSTRUCTION",
      desc: "Executing projects with precision, using the highest quality materials and state-of-the-art techniques."
    },
    {
      icon: "handshake",
      title: "PROPERTY MANAGEMENT",
      desc: "Comprehensive management services to ensure your investment maintains its value and appeal."
    },
    {
      icon: "support_agent",
      title: "CONSULTING",
      desc: "Expert advice for real estate investments, market analysis, and portfolio optimization."
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              OUR <span className="text-secondary font-medium">SERVICES</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8"></div>
            <p className="font-body-md text-on-surface-variant max-w-2xl">
              From conception to completion, we offer a full spectrum of real estate services tailored to meet the highest standards of luxury and efficiency.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => (
            <Reveal key={index} delay={0.1 * (index + 1)}>
              <div className="glass-panel p-10 flex flex-col h-full hover:border-secondary transition-colors duration-300 group">
                <span className="material-symbols-outlined text-[40px] text-outline-variant group-hover:text-secondary transition-colors mb-6 font-light">
                  {service.icon}
                </span>
                <h3 className="font-label-caps text-[16px] text-on-surface mb-4 tracking-widest">{service.title}</h3>
                <p className="font-body-md text-on-surface-variant flex-grow">
                  {service.desc}
                </p>
                <div className="mt-8 flex items-center gap-2 cursor-pointer group-hover:text-secondary text-on-surface-variant transition-colors">
                  <span className="font-label-caps text-[10px]">LEARN MORE</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
