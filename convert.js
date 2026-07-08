const fs = require('fs');
const path = require('path');

const filesToConvert = [
  { html: 'about_us.html', js: 'About.js' },
  { html: 'contact_us.html', js: 'Contact.js' },
  { html: 'our_projects.html', js: 'Projects.js' },
  { html: 'our_services.html', js: 'Services.js' },
  { html: 'careers.html', js: 'Careers.js' },
  { html: 'testimonials.html', js: 'Testimonials.js' },
  { html: 'faq.html', js: 'FAQ.js' },
  { html: 'gallery.html', js: 'Gallery.js' },
  { html: 'blog.html', js: 'Blog.js' },
  { html: 'landing.html', js: 'Landing.js' }
];

const htmlDir = path.join(__dirname, 'stitch_html');
const outDir = path.join(__dirname, 'src', 'pages');

filesToConvert.forEach(fileMap => {
  const htmlPath = path.join(htmlDir, fileMap.html);
  if (!fs.existsSync(htmlPath)) {
    console.log(`Skipping ${fileMap.html}, not found.`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf8');
  
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return;
  
  let bodyContent = bodyMatch[1];
  
  // Remove scripts
  bodyContent = bodyContent.replace(/<script[\s\S]*?<\/script>/gi, '');
  
  // Remove nav (our Navbar takes care of this)
  bodyContent = bodyContent.replace(/<nav[^>]*id="mainNav"[^>]*>([\s\S]*?)<\/nav>/gi, '');
  // sometimes nav doesn't have id="mainNav"
  bodyContent = bodyContent.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  
  // Remove Footer (assuming we have a global footer or we keep it? User says keep primary theme. We will keep footer in the page for now or remove it if there's a global one. The layout has a footer?)
  // Let's remove the shared Footer component since we probably have one, wait, does hbb0011 have a Footer? Yes, src/components/Footer.js exists.
  bodyContent = bodyContent.replace(/<footer[\s\S]*?<\/footer>/gi, '');
  
  // Convert class= to className=
  bodyContent = bodyContent.replace(/class=/g, 'className=');
  // Convert for= to htmlFor=
  bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
  
  // Fix self closing tags like img, br, hr, input
  bodyContent = bodyContent.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');

  // Remove HTML comments or replace them with JSX comments
  bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
  // Fix SVG attributes
  bodyContent = bodyContent.replace(/stroke-width/g, 'strokeWidth');
  bodyContent = bodyContent.replace(/stroke-linecap/g, 'strokeLinecap');
  bodyContent = bodyContent.replace(/stroke-linejoin/g, 'strokeLinejoin');
  bodyContent = bodyContent.replace(/patternunits/gi, 'patternUnits');
  bodyContent = bodyContent.replace(/xmlns:xlink/g, 'xmlnsXlink');

  // Fix style attributes
  // Replace style="font-variation-settings: 'wght' 300;" with style={{fontVariationSettings: "'wght' 300"}}
  bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    const rules = p1.split(';').filter(Boolean);
    const styleObj = {};
    rules.forEach(rule => {
      let [key, val] = rule.split(':');
      if (key && val) {
        key = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        styleObj[key] = val.trim();
      }
    });
    return `style={${JSON.stringify(styleObj)}}`;
  });

  // Replace images
  const isClientPicAllowed = fileMap.js === 'About.js' || fileMap.js === 'Landing.js';
  
  bodyContent = bodyContent.replace(/<img([^>]*)src="https:\/\/lh3\.googleusercontent\.com\/[^"]*"([^>]*)\/>/gi, (match, p1, p2) => {
    const altMatch = match.match(/(?:alt|data-alt)="([^"]*)"/i);
    const altText = altMatch ? altMatch[1].toLowerCase() : '';
    
    const isPerson = altText.includes('founder') || altText.includes('habeeb') || altText.includes('headshot') || altText.includes('portrait') || altText.includes('ceo') || altText.includes('business owner');
    
    if (isPerson) {
      if (isClientPicAllowed) {
        return `<img${p1}src={habeebImg}${p2}/>`;
      } else {
        return ''; // Remove image
      }
    } else {
      return `<img${p1}src={buildingImg}${p2}/>`;
    }
  });
  
  // Clean up any empty alt attributes for accessibility
  bodyContent = bodyContent.replace(/alt=""/g, 'alt="Decorative image"');
  
  // Fix inline styles with url("https...")
  bodyContent = bodyContent.replace(/style=\{\{.*?backgroundImage.*?\}\}/gi, 'style={{backgroundImage: `url(${buildingImg})`}}');

  // Import images at top
  let imports = `import React from 'react';\n`;
  if (bodyContent.includes('{habeebImg}')) {
    imports += `import habeebImg from '../assets/habeeb.jpeg';\n`;
  }
  if (bodyContent.includes('{buildingImg}')) {
    imports += `import buildingImg from '../assets/building.png';\n`;
  }

  // Wrap in a component
  const componentName = fileMap.js.replace('.js', '');
  const finalCode = `${imports}
const ${componentName} = () => {
  return (
    <div className="pt-24 min-h-screen bg-background text-on-surface">
      ${bodyContent}
    </div>
  );
};

export default ${componentName};
`;

  fs.writeFileSync(path.join(outDir, fileMap.js), finalCode);
  console.log(`Converted ${fileMap.html} to ${fileMap.js}`);
});
