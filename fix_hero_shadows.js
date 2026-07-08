const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const pagesToUpdate = [
  'Projects.js', 'Services.js', 'Contact.js', 
  'Careers.js', 'Testimonials.js', 'FAQ.js', 'Gallery.js', 
  'Blog.js', 'Landing.js', 'SignatureTower.js', 'OurPresence.js',
  'NRI.js', 'Partner.js', 'BookVisit.js', 'Brochure.js', 'LegalDocs.js'
];

// The perfect home page gradient
const perfectGradient = '<div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/60 to-transparent"></div>';

fs.readdirSync(pagesDir).forEach(file => {
  if (!pagesToUpdate.includes(file)) return;

  let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');

  // 1. Remove opacity classes from hero images.
  // We look for img tags that are inside the z-0 container (the background container)
  // Actually, we can just remove 'opacity-40', 'opacity-50', 'opacity-60', 'opacity-70', 'opacity-80' from img tags.
  content = content.replace(/<img([^>]*)opacity-\d+([^>]*)>/g, '<img$1$2>');
  // Clean up any double spaces left behind
  content = content.replace(/<img([^>]*)\s\s+([^>]*)>/g, '<img$1 $2>');

  // 2. Replace any hero gradients with the perfect one.
  // In Projects.js we have:
  // <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
  // <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-transparent"></div>
  // Let's replace the whole block of gradients inside the absolute inset-0 z-0 div
  
  // A safe way is to find the <div className="absolute inset-0 z-0"> and its contents.
  const z0Regex = /(<div className="absolute inset-0 z-0">\s*<img[^>]*>)\s*(<div[^>]*><\/div>\s*)*(<\/div>)/g;
  
  content = content.replace(z0Regex, (match, imgPart, gradients, endPart) => {
      return `${imgPart}\n${perfectGradient}\n${endPart}`;
  });

  fs.writeFileSync(path.join(pagesDir, file), content);
  console.log(`Fixed hero shadow for ${file}`);
});
