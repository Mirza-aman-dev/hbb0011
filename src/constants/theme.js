// src/constants/theme.js

export const theme = {
  // Layout & Padding
  layout: {
    container: "max-w-container-max mx-auto",
    pagePadding: "px-6 md:px-margin-desktop",
    section: "py-20 md:py-32 px-6 md:px-margin-desktop relative",
  },
  
  // Typography
  typography: {
    heroTitle: "font-display-lg text-display-lg text-on-surface leading-tight",
    sectionTitle: "font-headline-lg text-[36px] md:text-[42px] leading-tight text-on-surface font-light",
    subHeading: "font-label-caps text-label-caps text-secondary tracking-[0.3em]",
    body: "font-body-md text-body-md text-on-surface-variant",
    smallCaps: "font-label-caps text-[10px] tracking-[0.2em]",
  },
  
  // UI Effects & Backgrounds
  effects: {
    glassPanel: "bg-surface-container/40 backdrop-blur-md border border-outline-variant/30 shadow-xl",
    navScrolled: "bg-primary-container/90 border-b border-outline-variant/20 backdrop-blur-md shadow-md",
    navTransparent: "bg-transparent dark:bg-transparent backdrop-blur-md",
    imageHoverZoom: "transition-transform duration-700 hover:scale-105",
    fadeOverlay: "bg-gradient-to-t from-background via-background/40 to-transparent",
  },
  
  // Buttons & Links
  buttons: {
    primary: "btn-primary font-label-caps text-label-caps px-8 py-4 flex items-center gap-2 group transition-all",
    outline: "font-label-caps text-label-caps text-on-surface border border-outline-variant px-8 py-4 flex items-center gap-2 hover:border-secondary hover:text-secondary transition-colors group bg-transparent",
    textLink: "group flex items-center gap-3 w-max font-label-caps text-label-caps text-secondary",
  }
};