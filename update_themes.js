const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const pagesToUpdate = [
  'About.js', 'Contact.js', 'Projects.js', 'Services.js', 
  'Careers.js', 'Testimonials.js', 'FAQ.js', 'Gallery.js', 
  'Blog.js', 'Landing.js'
];

fs.readdirSync(pagesDir).forEach(file => {
  if (!pagesToUpdate.includes(file)) return;

  let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');

  // 1. Fix header shadow/gradient styling
  // Replace hero-overlay
  content = content.replace(
    /<div className="absolute inset-0 hero-overlay"><\/div>/g,
    '<div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/60 to-transparent"></div>'
  );

  // Replace Contact.js specific overlay if it exists
  content = content.replace(
    /<div className="absolute inset-0 bg-gradient-to-r from-background via-background\/80 to-transparent"><\/div>/g,
    '<div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/60 to-transparent"></div>'
  );
  
  // Replace Projects.js specific overlay if it exists
  content = content.replace(
    /<div className="absolute inset-0 bg-gradient-to-t from-background via-background\/20 to-transparent opacity-80"><\/div>/g,
    '<div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/60 to-transparent opacity-80"></div>'
  );

  // 2. Refactor theme to Black + White
  // Change root wrapper
  content = content.replace(/className="pt-24 min-h-screen bg-background text-on-surface"/g, 'className="pt-24 min-h-screen bg-white text-gray-900"');
  
  // Replace text colors
  // For headings that are text-on-surface, change to text-gray-900
  content = content.replace(/text-on-surface/g, 'text-gray-900');
  
  // For body text that is text-on-surface-variant, change to text-gray-600
  content = content.replace(/text-on-surface-variant/g, 'text-gray-600');

  // 3. Fix dark sections (Headers) to retain white text
  // We can do this by appending !important utility classes or dynamically replacing back where needed.
  // Let's find header tags and revert them.
  content = content.replace(/<header[\s\S]*?<\/header>/g, (headerContent) => {
    return headerContent
      .replace(/text-gray-900/g, 'text-white')
      .replace(/text-gray-600/g, 'text-gray-300');
  });

  // Revert footers
  content = content.replace(/<footer[\s\S]*?<\/footer>/g, (footerContent) => {
    return footerContent
      .replace(/text-gray-900/g, 'text-white')
      .replace(/text-gray-600/g, 'text-gray-300');
  });

  fs.writeFileSync(path.join(pagesDir, file), content);
  console.log(`Updated theme for ${file}`);
});
