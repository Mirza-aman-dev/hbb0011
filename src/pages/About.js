import React from 'react';
import Reveal from '../components/Reveal';
import buildingImage from '../assets/building.png';

const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              ABOUT <span className="text-secondary font-medium">US</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8"></div>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Reveal delay={0.2}>
            <div className="relative h-[400px] border border-outline-variant/30 overflow-hidden">
               <img 
                 className="w-full h-full object-cover" 
                 src={buildingImage} 
                 alt="Our Story"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
            </div>
          </Reveal>
          
          <div className="flex flex-col justify-center">
            <Reveal delay={0.4}>
              <h3 className="font-label-caps text-label-caps text-secondary tracking-[0.3em] mb-6">OUR STORY</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Founded a decade ago, HBB0011 Realty began with a singular vision: to revolutionize the real estate landscape through uncompromising quality and architectural innovation. We recognized that true luxury lies not just in the materials used, but in the thought put into every square inch of space.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Our journey has been one of continuous evolution, pushing the boundaries of what is possible in residential and commercial developments. Every project we undertake is a testament to our dedication to excellence, sustainable practices, and community building.
              </p>
              <div className="grid grid-cols-2 gap-8 mt-8">
                <div>
                  <h4 className="font-headline-lg text-[24px] text-secondary font-light mb-2">VISION</h4>
                  <p className="font-body-md text-[13px] text-on-surface-variant">To be the most trusted and visionary real estate developer globally.</p>
                </div>
                <div>
                  <h4 className="font-headline-lg text-[24px] text-secondary font-light mb-2">MISSION</h4>
                  <p className="font-body-md text-[13px] text-on-surface-variant">Creating spaces that elevate lifestyles and stand as architectural landmarks.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
