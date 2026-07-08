import React from 'react';
import { Link } from 'react-router-dom';
import { theme } from '../../constants/theme';

const AnimatedLink = ({ to, text }) => {
  return (
    <Link to={to} className={theme.buttons.textLink}>
      <span>{text}</span>
      <div className="w-8 h-px bg-secondary group-hover:w-16 transition-all duration-300"></div>
    </Link>
  );
};

export default AnimatedLink;