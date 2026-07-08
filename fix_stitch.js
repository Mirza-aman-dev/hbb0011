const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !['About.js', 'Projects.js', 'Services.js', 'Contact.js', 'Home.js', 'PrivacyPolicy.js', 'TermsOfService.js', 'Disclaimer.js'].includes(f));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Strip the generic wrapper:
  // Match: <div className="min-h-screen bg-transparent text-on-surface">
  content = content.replace(/<div className="min-h-screen bg-transparent text-on-surface">/, '<>');
  
  // Replace the closing div. 
  // It looks like:
  //     </div>
  //   );
  // };
  content = content.replace(/<\/div>\s*\);\s*\};\s*export default/, '</>\n  );\n};\n\nexport default');

  // Apply dark mode overrides
  content = content.replace(/bg-white/g, 'bg-surface-container');
  content = content.replace(/bg-gray-50/g, 'bg-surface-container-low');
  content = content.replace(/bg-gray-100/g, 'bg-surface-container-low');
  content = content.replace(/text-gray-900/g, 'text-on-surface');
  content = content.replace(/text-gray-800/g, 'text-on-surface');
  content = content.replace(/text-gray-600/g, 'text-on-surface-variant');
  content = content.replace(/text-gray-500/g, 'text-on-surface-variant');
  content = content.replace(/border-gray-200/g, 'border-outline-variant/30');
  content = content.replace(/border-gray-300/g, 'border-outline-variant/30');

  fs.writeFileSync(filePath, content);
  console.log('Fixed', file);
});
