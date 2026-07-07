import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

// Note: Ensure the logo image is in src/assets/logo_no_bg.png
import logo from '../assets/logo_no_bg.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 w-full z-50 px-6 md:px-8 py-4 transition-all duration-300 ${
    scrolled ? 'bg-primary-container/90 border-b border-outline-variant/20 backdrop-blur-md' : 'bg-transparent dark:bg-transparent backdrop-blur-md'
  }`;

  const getNavLinkClass = ({ isActive }) =>
    `font-label-caps text-label-caps transition-all duration-300 ${
      isActive
        ? 'text-secondary border-b border-secondary pb-1 hover:text-primary'
        : 'text-on-surface hover:text-secondary'
    }`;

  return (
    <nav className={navClasses} id="main-nav">
      <div className="max-w-container-max mx-auto flex justify-between items-center h-16">
        
        {/* Left: Logo & Brand */}
        <Link to="/" className="flex items-center gap-4 cursor-pointer group">
          <div className="h-12 w-auto flex-shrink-0">
            <img 
              src={logo} 
              alt="HBB0011 REALTY Logo" 
              className="h-full w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" 
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface tracking-wider">HBB0011</span>
            <span className="font-label-caps text-[8px] md:text-[10px] text-on-surface-variant tracking-[0.3em] opacity-70">REALTY REALTORS PVT. LTD.</span>
          </div>
        </Link>
        
        {/* Center: Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={getNavLinkClass}>HOME</NavLink>
          <NavLink to="/about" className={getNavLinkClass}>ABOUT US</NavLink>
          <NavLink to="/projects" className={getNavLinkClass}>PROJECTS</NavLink>
          <NavLink to="/services" className={getNavLinkClass}>SERVICES</NavLink>
          <NavLink to="/investors" className={getNavLinkClass}>INVESTORS</NavLink>
          <NavLink to="/careers" className={getNavLinkClass}>CAREERS</NavLink>
        </div>
        
        {/* Right: Contact Info (Desktop) */}
        <div className="hidden xl:flex items-center gap-6 glass-panel px-6 py-2 rounded-full">
          <a href="tel:+919916710011" className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-[18px] text-secondary group-hover:scale-110 transition-transform">phone</span>
            <span className="font-label-caps text-[10px] text-on-surface group-hover:text-secondary transition-colors">+91 99167 10011</span>
          </a>
          <div className="w-px h-4 bg-outline-variant"></div>
          <a href="mailto:info@hbb0011realty.com" className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-[18px] text-secondary group-hover:scale-110 transition-transform">mail</span>
            <span className="font-label-caps text-[10px] text-on-surface group-hover:text-secondary transition-colors">info@hbb0011realty.com</span>
          </a>
        </div>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-on-surface p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-primary-container border-b border-outline-variant/20 p-6 flex flex-col gap-4 shadow-lg">
          <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>HOME</NavLink>
          <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>ABOUT US</NavLink>
          <NavLink to="/projects" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>PROJECTS</NavLink>
          <NavLink to="/services" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>SERVICES</NavLink>
          <NavLink to="/investors" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>INVESTORS</NavLink>
          <NavLink to="/careers" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>CAREERS</NavLink>
          <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)} className={getNavLinkClass}>CONTACT US</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
