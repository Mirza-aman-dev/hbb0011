import React from 'react';
import { theme } from '../../constants/theme';

const SectionHeader = ({ subtitle, titleLine1, titleLine2, titleHighlight }) => {
  return (
    <div className="mb-8">
      {subtitle && (
        <h3 className={`${theme.typography.subHeading} mb-6`}>
          {subtitle}
        </h3>
      )}
      <h2 className={theme.typography.sectionTitle}>
        {titleLine1} {titleLine1 && <br />}
        {titleLine2 && <span>{titleLine2} </span>}
        {titleHighlight && <span className="font-medium text-secondary">{titleHighlight}</span>}
      </h2>
      <div className="w-12 h-px bg-secondary mt-8 mb-8"></div>
    </div>
  );
};

export default SectionHeader;