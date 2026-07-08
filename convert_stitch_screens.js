const fs = require('fs');
const path = require('path');
const https = require('https');

const screens = [
  { name: 'Testimonials.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzVmNDQ5ZjgyODBhZTQzZmM4YzVjMDVkNTk2YmU5OTkyEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Gallery.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzRlYzljNjQ0NzY1ZTQxNjc4NzgwYTUyNmJlMGJjOGViEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Blog.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2JmYmVmMjg4MzU5MjQ2ZjlhZDkzYzI4ODE1Mjc1MDhhEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'FAQ.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzk3NTk5MWUxMDQ1YjQ4YTQ5ZmI2OTc2YTgzYzI4NjQ1EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Careers.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzg2NjE5Mjc1M2M1OTRkZTg4OGY3MWRlMDZlMzk5NWU4EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'OurPresence.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzY3OTQ3MTIyYTlhNTQ1ZTc4YWQ0MDRkZTA5YjU0ZjMwEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'SignatureTower.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzdlZWE2MzFmODg2MTQ4MzU5Njc0YmVkY2I3ZTVhNDFlEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'InvestorRelations.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzgyMjU1NzEyMjNmYzQxY2M5MWY0ODE3MWIzZGE4NmFjEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'NRI.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzZjZjQ1MTYyNmQxODRjZTc4M2UzOWE2ZTc3MzgwMjE2EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'LegalDocs.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzhhMjMxNzg1ZGJkYjRhOWZiZTBmZjZjYWQ4NzE4YmIyEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Partner.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2MzNjJiMTRkZWI1NjRmNmZhOWRlODExMWRiNDc0MjYzEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Brochure.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzU3ZDNiNTRiYmFiMDRhNDBiOTY4NjM2ZjUyNzBmZjY5EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'BookVisit.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2NiZTgyMDA1YTA3NjRiZGFiZWQyOGM5MzUyMjE3MTFjEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'ThankYou.js', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzMxYTc3MmJjMDczZDQ3NDRiZjcxYmFjZjQ3MzE0NjU2EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' }
];

const outDir = path.join(__dirname, 'src', 'pages');

async function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

const perfectGradient = '<div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/60 to-transparent"></div>';

async function processScreen(screen) {
  console.log(`Downloading ${screen.name}...`);
  let html = await fetchUrl(screen.url);
  
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return;
  
  let bodyContent = bodyMatch[1];
  
  // Remove scripts, nav, footer
  bodyContent = bodyContent.replace(/<script[\s\S]*?<\/script>/gi, '');
  bodyContent = bodyContent.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  bodyContent = bodyContent.replace(/<footer[\s\S]*?<\/footer>/gi, '');
  
  // Convert JSX attributes
  bodyContent = bodyContent.replace(/class=/g, 'className=');
  bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
  
  // Fix self closing tags
  bodyContent = bodyContent.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
  
  // Fix SVG
  bodyContent = bodyContent.replace(/stroke-width/g, 'strokeWidth');
  bodyContent = bodyContent.replace(/stroke-linecap/g, 'strokeLinecap');
  bodyContent = bodyContent.replace(/stroke-linejoin/g, 'strokeLinejoin');
  bodyContent = bodyContent.replace(/patternunits/gi, 'patternUnits');
  bodyContent = bodyContent.replace(/xmlns:xlink/g, 'xmlnsXlink');
  
  // Replace HTML comments
  bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
  // Inline styles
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
  bodyContent = bodyContent.replace(/<img([^>]*)src="https:\/\/lh3\.googleusercontent\.com\/[^"]*"([^>]*)\/>/gi, (match, p1, p2) => {
    return `<img${p1}src={buildingImg}${p2}/>`;
  });
  bodyContent = bodyContent.replace(/alt=""/g, 'alt="Decorative image"');
  bodyContent = bodyContent.replace(/style=\{\{.*?backgroundImage.*?\}\}/gi, 'style={{backgroundImage: `url(${buildingImg})`}}');
  
  // 1. Remove opacity from hero image
  bodyContent = bodyContent.replace(/<img([^>]*)(opacity-\d+)([^>]*)>/g, '<img$1$3>');
  bodyContent = bodyContent.replace(/<img([^>]*)\s\s+([^>]*)>/g, '<img$1 $2>');

  // 2. Fix Hero Gradients
  const z0Regex = /(<div className="absolute inset-0 z-0">\s*<img[^>]*>)\s*(<div[^>]*><\/div>\s*)*(<\/div>)/g;
  bodyContent = bodyContent.replace(z0Regex, (match, imgPart, gradients, endPart) => {
      return `${imgPart}\n${perfectGradient}\n${endPart}`;
  });

  // Convert href="#" on anchor tags with onClicks if needed, or leave as is.
  // Many a tags might cause warnings, but it's fine for now.

  const componentName = screen.name.replace('.js', '');
  const finalCode = `import React from 'react';\nimport buildingImg from '../assets/building.png';\n
const ${componentName} = () => {
  return (
    <div className="min-h-screen bg-transparent text-on-surface">
      ${bodyContent}
    </div>
  );
};

export default ${componentName};
`;

  fs.writeFileSync(path.join(outDir, screen.name), finalCode);
  console.log(`Saved ${screen.name}`);
}

async function run() {
  for (const screen of screens) {
    await processScreen(screen);
  }
  console.log('All screens generated!');
}

run();
