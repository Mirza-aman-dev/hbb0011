import React from 'react';
import { Link } from 'react-router-dom';
import buildingImg from '../assets/building.png';

const Careers = () => {
  return (
    <div className="bg-[#041424] min-h-screen w-full font-sans text-white">
      
      {/* 1. Hero Section (No Founder Image) */}
      <section className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 lg:min-h-[70vh] flex items-center overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 z-0">
          <img src={buildingImg} alt="Luxury Corporate Architecture" className="w-full h-full object-cover opacity-20 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041424] via-[#041424]/90 lg:via-[#041424]/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-bold tracking-widest mb-6 uppercase">
              <Link to="/" className="text-white hover:text-[#D4AF37]">Home</Link>
              <span className="text-gray-500 material-symbols-outlined text-sm">chevron_right</span>
              <span className="text-[#D4AF37]">Careers</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight uppercase">
              Build Your Career.<br/>
              <span className="text-[#D4AF37]">Shape the Future.</span>
            </h1>
            
            <p className="text-sm sm:text-base text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              At HBB0011 Realty Realtors, we foster a culture of trust, innovation, and growth. Join a visionary team where every individual has the opportunity to excel and make a meaningful impact.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Stats Banner */}
      <section className="py-12 bg-[#06121e] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 divide-x divide-gray-800">
          {[
            { icon: 'groups', val: '500+', label: 'Happy Team Members' },
            { icon: 'military_tech', val: '10+', label: 'Years of Excellence' },
            { icon: 'trending_up', val: '50+', label: 'Career Opportunities' },
            { icon: 'menu_book', val: 'Continuous', label: 'Learning & Growth' },
            { icon: 'handshake', val: 'People', label: 'First Culture' }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center px-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-3xl font-light mb-3">{stat.icon}</span>
              <p className="text-xl sm:text-2xl font-bold text-white mb-1">{stat.val}</p>
              <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* 3. Why Work With Us & Benefits Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
          <div className="lg:col-span-7 bg-[#06121e] border border-gray-800 p-8 sm:p-12 rounded-sm">
            <h2 className="text-xl sm:text-2xl text-white font-bold mb-8 uppercase tracking-widest">Why Work With Us?</h2>
            <ul className="space-y-6">
              {[
                'Work on iconic projects across prime locations',
                'Collaborate with industry experts',
                'Transparent culture and open communication',
                'Rewards, recognition and career growth',
                'Training programs to enhance your skills'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-gray-300 text-sm">
                  <span className="material-symbols-outlined text-[#D4AF37] mt-0.5">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {['Career Growth', 'Learning & Development', 'Health Insurance', 'Paid Time Off', 'Performance Bonuses', 'Team Celebrations'].map((b, i) => (
              <div key={i} className="bg-[#06121e] border border-gray-800 p-6 rounded-sm flex flex-col items-center text-center hover:border-[#D4AF37]/50 transition-colors">
                <span className="material-symbols-outlined text-[#D4AF37] text-3xl mb-3">verified</span>
                <span className="text-[10px] text-white font-bold uppercase tracking-widest">{b}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Current Openings */}
        <section className="mb-24">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 border-b border-gray-800 pb-6 gap-4">
            <h2 className="text-2xl text-white font-bold uppercase tracking-widest">Current Openings</h2>
            <Link to="#" className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors">
              View All Openings <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Sales Executive', icon: 'work' },
              { title: 'Site Engineer', icon: 'engineering' },
              { title: 'Digital Marketing', icon: 'campaign' }
            ].map((job, i) => (
              <div key={i} className="bg-[#06121e] border border-gray-800 rounded-sm p-8 hover:border-[#D4AF37] transition-colors group flex flex-col justify-between">
                <div>
                  <span className="material-symbols-outlined text-[#D4AF37] text-3xl mb-6">{job.icon}</span>
                  <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-3">{job.title}</h3>
                  <p className="text-gray-400 text-xs mb-6">Kochi, India</p>
                </div>
                <Link to="#" className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                  Apply Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            ))}

            {/* Open Application Card */}
            <div className="bg-[#D4AF37] rounded-sm p-8 flex flex-col justify-center items-center text-center">
              <h3 className="text-[#041424] font-bold text-sm uppercase tracking-widest mb-4">Don't see a role that fits?</h3>
              <button className="bg-[#041424] text-white font-bold text-[10px] uppercase tracking-widest py-4 px-6 rounded-sm hover:bg-black transition-colors flex items-center gap-2">
                Send Resume <span className="material-symbols-outlined text-sm">upload</span>
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* 5. CTA Section */}
      <section className="bg-[#06121e] py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl text-white font-light uppercase mb-2">Be a part of our <span className="font-bold">growing team</span></h2>
            <p className="text-gray-400 text-sm">Join HBB0011 Realty Realtors and help us build a better tomorrow.</p>
          </div>
          <button className="bg-[#D4AF37] text-[#041424] font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-sm hover:bg-white transition-colors flex items-center gap-2">
            Explore Opportunities <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Careers;