const fs = require('fs');
const path = require('path');

const files = ['About.js', 'Projects.js', 'Services.js', 'Contact.js'];
const dir = path.join(__dirname, 'src', 'pages');

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove the wrapper bg-white
  content = content.replace(/<div className="min-h-screen bg-white text-gray-900">/, '<div className="flex-grow flex flex-col w-full">');
  
  // Fix hero section text colors
  // The first hero section has text-gray-900 and text-gray-600
  content = content.replace(/<h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 uppercase tracking-wider">/g, '<h1 className="text-5xl md:text-7xl font-bold text-on-surface mb-6 uppercase tracking-wider">');
  content = content.replace(/<p className="text-xl text-gray-600 font-light tracking-wide">/g, '<p className="text-xl text-on-surface-variant font-light tracking-wide">');

  // Remove duplicate hero section
  // It looks like:
  //       <div className="pt-20 px-6 md:px-margin-desktop">
  //   
  //       {/* Hero Section */}
  //       <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
  // ...
  //       </section>
  
  // A regex to match the second hero section (the one AFTER pt-20)
  const regex = /<div className="pt-20 px-6 md:px-margin-desktop">\s*\{\/\* Hero Section \*\/\}\s*<section[\s\S]*?<\/section>/;
  content = content.replace(regex, '<div className="pt-20 px-6 md:px-margin-desktop w-full max-w-container-max mx-auto flex-grow">');
  
  fs.writeFileSync(filePath, content);
  console.log('Fixed', file);
});
