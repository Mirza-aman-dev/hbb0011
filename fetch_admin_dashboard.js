const fs = require('fs');
const path = require('path');
const https = require('https');

const screenUrl = 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzkwOGViZTBmMzIwZjQ3YzdhOTg0Y2RhNWM2Zjc3OGZhEgsSBxD36bvuuAwYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTg3NTcwMjc0NTMzMzA4NzU5MQ&filename=&opi=96797242';

async function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  console.log('Downloading AdminDashboard...');
  let html = await fetchUrl(screenUrl);
  
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) {
    console.log('No body found.');
    return;
  }
  
  let bodyContent = bodyMatch[1];
  
  // Basic react conversion
  bodyContent = bodyContent.replace(/class=/g, 'className=');
  bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
  bodyContent = bodyContent.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
  
  bodyContent = bodyContent.replace(/stroke-width/g, 'strokeWidth');
  bodyContent = bodyContent.replace(/stroke-linecap/g, 'strokeLinecap');
  bodyContent = bodyContent.replace(/stroke-linejoin/g, 'strokeLinejoin');
  bodyContent = bodyContent.replace(/patternunits/gi, 'patternUnits');
  bodyContent = bodyContent.replace(/xmlns:xlink/g, 'xmlnsXlink');
  
  bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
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
  
  const finalCode = `import React from 'react';\n
const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-transparent">
      ${bodyContent}
    </div>
  );
};

export default AdminDashboard;
`;

  const outPath = path.join(__dirname, 'src', 'pages', 'admin', 'AdminDashboard.js');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, finalCode);
  console.log('AdminDashboard saved to', outPath);
}

run();
