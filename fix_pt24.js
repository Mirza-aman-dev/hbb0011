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

  // Remove pt-24 from the root wrapper
  content = content.replace(/className="pt-24 min-h-screen/g, 'className="min-h-screen');
  
  fs.writeFileSync(path.join(pagesDir, file), content);
  console.log(`Fixed wrapper for ${file}`);
});
