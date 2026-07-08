import React from 'react';
import { Link } from 'react-router-dom';
import buildingImg from '../assets/building.png';

const BookVisit = () => {
  return (
    <div className="bg-[#041424] min-h-screen w-full font-sans text-white">
      
      {/* 1. Hero Section (No Founder Image) */}
      <section className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 flex items-center overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 z-0">
          <img src={buildingImg} alt="Luxury Real Estate" className="w-full h-full object-cover opacity-20 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041424] via-[#041424]/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-widest mb-6 uppercase">
            <Link to="/" className="text-white hover:text-[#D4AF37]">Home</Link>
            <span className="text-gray-500 material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-[#D4AF37]">Book a Site Visit</span>
          </div>

          <div className="max-w-3xl text-left">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight uppercase">
              Book a <br/><span className="text-[#D4AF37]">Site Visit</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 mb-4 font-light italic">
              Experience our iconic projects firsthand.
            </p>
            <p className="text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
              Step into the world of HBB0011 Realty Realtors. Visit our projects, explore the spaces, and envision your future with us.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Benefits Strip */}
      <section className="py-12 bg-[#06121e] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { icon: 'map', title: 'Personalized Site Tour' },
            { icon: 'support_agent', title: 'Expert Consultation' },
            { icon: 'architecture', title: 'Explore Amenities' },
            { icon: 'location_on', title: 'Prime Locations' },
            { icon: 'event', title: 'Flexible Scheduling' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#D4AF37] text-3xl font-light mb-3">{item.icon}</span>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest leading-relaxed">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Form */}
          <div className="lg:col-span-7 bg-[#06121e] border border-gray-800 p-8 sm:p-12 rounded-sm shadow-xl">
            <h2 className="text-2xl text-white font-bold mb-2 uppercase tracking-wide">Book Your Site Visit</h2>
            <p className="text-gray-400 text-sm mb-10">Fill in your details and our team will get in touch with you to confirm your visit.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-white text-sm focus:border-[#D4AF37] focus:outline-none transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-white text-sm focus:border-[#D4AF37] focus:outline-none transition-colors" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-white text-sm focus:border-[#D4AF37] focus:outline-none transition-colors" />
                <input type="date" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-gray-400 text-sm focus:border-[#D4AF37] focus:outline-none transition-colors" />
                <input type="time" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-gray-400 text-sm focus:border-[#D4AF37] focus:outline-none transition-colors" />
                <select className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-gray-400 text-sm focus:border-[#D4AF37] focus:outline-none transition-colors">
                  <option>Select Project</option>
                  <option>Signature Tower</option>
                  <option>HBB Canal View</option>
                </select>
              </div>
              <textarea rows="4" placeholder="Special Requirements" className="w-full bg-[#041424] border border-gray-700 rounded-sm px-4 py-4 text-white text-sm focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"></textarea>
              
              <div className="flex items-start gap-3">
                <input type="checkbox" id="terms" className="mt-1 accent-[#D4AF37]" />
                <label htmlFor="terms" className="text-gray-400 text-xs">I agree to the <Link to="/privacy" className="text-[#D4AF37] hover:underline">Privacy Policy</Link> and <Link to="/terms" className="text-[#D4AF37] hover:underline">Terms & Conditions</Link>.</label>
              </div>

              <button type="submit" className="w-full bg-[#D4AF37] text-[#041424] font-bold text-xs uppercase tracking-widest py-4 rounded-sm hover:bg-white transition-colors flex items-center justify-center gap-2">
                Book Site Visit <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#06121e] border border-gray-800 p-8 rounded-sm">
              <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Why Visit Our Projects?</h4>
              <ul className="space-y-4">
                {[
                  'Get a real feel of our construction quality',
                  'Explore thoughtfully designed spaces',
                  'Understand the neighborhood benefits',
                  'Interact with our experts',
                  'Make informed decisions'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400 text-xs sm:text-sm">
                    <span className="material-symbols-outlined text-[#D4AF37] text-base">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Request Callback */}
            <div className="border border-gray-800 rounded-sm p-8 flex items-center gap-6 bg-[#06121e]">
              <span className="material-symbols-outlined text-[#D4AF37] text-4xl">headset_mic</span>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-1">Need Help?</h4>
                <p className="text-gray-400 text-[10px] uppercase tracking-wide mb-2">Schedule a call back</p>
                <button className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-white">
                  Request Callback <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
};

export default BookVisit;