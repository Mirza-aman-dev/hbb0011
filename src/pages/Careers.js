import React from 'react';
import Reveal from '../components/Reveal';

const Careers = () => {
  const jobs = [
    { title: "SENIOR ARCHITECT", location: "Mumbai, India", type: "Full-Time" },
    { title: "PROJECT MANAGER", location: "Dubai, UAE", type: "Full-Time" },
    { title: "INTERIOR DESIGNER", location: "Remote", type: "Contract" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              JOIN OUR <span className="text-secondary font-medium">TEAM</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8"></div>
            <p className="font-body-md text-on-surface-variant max-w-2xl">
              We are always looking for passionate, innovative, and driven individuals to join us in shaping the future of real estate. Build your career with a company that values excellence.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          {jobs.map((job, index) => (
            <Reveal key={index} delay={0.1 * (index + 1)}>
              <div className="glass-panel p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-secondary transition-colors duration-300">
                <div>
                  <h3 className="font-label-caps text-[16px] text-on-surface tracking-widest mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-on-surface-variant text-[12px] font-label-caps">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-on-surface-variant text-[12px] font-label-caps">
                      <span className="material-symbols-outlined text-[14px]">work</span>
                      {job.type}
                    </span>
                  </div>
                </div>
                <button className="font-label-caps text-label-caps text-on-surface border border-outline-variant px-6 py-3 hover:border-secondary hover:text-secondary transition-colors">
                  APPLY NOW
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Careers;
