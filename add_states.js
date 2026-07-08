const fs = require('fs');
const path = require('path');

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const filePath = path.join(__dirname, 'src', 'pages', 'OurPresence.js');
let content = fs.readFileSync(filePath, 'utf8');

// The original file has a StatesSection with a grid of cards:
// <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// ... cards ...
// </div>

const cardsHtml = states.map(state => `
<div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 group hover:border-secondary/50 transition-colors">
  <div className="w-full h-40 mb-6 rounded-lg overflow-hidden relative">
    <img alt="${state}" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={buildingImg}/>
    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
  </div>
  <div className="flex items-start justify-between mb-4">
    <div>
      <h4 className="text-lg font-semibold text-on-surface mb-2 uppercase">${state}</h4>
      <p className="text-xs text-on-surface-variant mb-4 line-clamp-3">Premium projects across major cities and emerging locations in ${state}.</p>
    </div>
    <span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
  </div>
  <a className="text-sm font-label-caps text-secondary hover:text-white transition-colors flex items-center gap-1" href="#">
    VIEW PROJECTS
  </a>
</div>
`).join('\n');

const regex = /(<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">)[\s\S]*?(<\/div>\s*\{?\/\*\s*END: StatesSection\s*\*\/\})/i;

content = content.replace(regex, `$1\n${cardsHtml}\n$2`);

fs.writeFileSync(filePath, content);
console.log('Added all states to OurPresence.js');
