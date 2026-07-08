const fs = require('fs');
const https = require('https');
const path = require('path');

const screens = [
  { name: 'Contact', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2Q5MTQ0YzkzNzE1NzQxNDBiNzAzOTQxNTBiYzI2YzNiEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Projects', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzUyZWM0ZGQyNmM3NTQyOWI4Y2YwMDY3ZTY4MjVjMGY3EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Services', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2NhNDY1Y2Y4N2E1ZTQ0OTZhZGNlZGZmZjlmMTZiMTYxEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'About', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2NhOGRiM2UwN2JmZDRhMGI5YmNlYjE1N2UzNmQxNjczEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Careers', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzg2NjE5Mjc1M2M1OTRkZTg4OGY3MWRlMDZlMzk5NWU4EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'FAQ', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzk3NTk5MWUxMDQ1YjQ4YTQ5ZmI2OTc2YTgzYzI4NjQ1EgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Blog', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2JmYmVmMjg4MzU5MjQ2ZjlhZDkzYzI4ODE1Mjc1MDhhEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Gallery', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzRlYzljNjQ0NzY1ZTQxNjc4NzgwYTUyNmJlMGJjOGViEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
  { name: 'Testimonials', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzVmNDQ5ZjgyODBhZTQzZmM4YzVjMDVkNTk2YmU5OTkyEgsSBxD36bvuuAwYAZIBIwoKcHJvamVjdF9pZBIVQhMzNjk3OTcyODUwMjA1MjM2Nzk0&filename=&opi=89354086' },
];

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  for (const screen of screens) {
    console.log(`Downloading ${screen.name}...`);
    const html = await fetchHTML(screen.url);
    
    // Extract body content
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let bodyContent = bodyMatch ? bodyMatch[1] : html;
    
    // Remove scripts, nav, footer
    bodyContent = bodyContent.replace(/<script[\s\S]*?<\/script>/gi, '');
    bodyContent = bodyContent.replace(/<nav[\s\S]*?<\/nav>/gi, '');
    bodyContent = bodyContent.replace(/<footer[\s\S]*?<\/footer>/gi, '');
    
    // Fix image paths
    bodyContent = bodyContent.replace(/src="\.\/assets\/images\//g, 'src="');
    
    // Fix class to className
    bodyContent = bodyContent.replace(/class=/g, 'className=');
    // Fix for to htmlFor
    bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
    // Fix inline styles
    bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
      if (p1.includes('background-image')) {
        const urlMatch = p1.match(/url\(['"]?(.*?)['"]?\)/);
        if (urlMatch) {
          return `style={{backgroundImage: \`url(\${buildingImg})\`}}`;
        }
      }
      return '';
    });
    
    // Convert light mode classes to dark theme
    bodyContent = bodyContent.replace(/bg-white/g, 'bg-surface-container');
    bodyContent = bodyContent.replace(/bg-gray-50/g, 'bg-surface-container-low');
    bodyContent = bodyContent.replace(/bg-gray-100/g, 'bg-surface-container-low');
    bodyContent = bodyContent.replace(/text-gray-900/g, 'text-on-surface');
    bodyContent = bodyContent.replace(/text-gray-800/g, 'text-on-surface');
    bodyContent = bodyContent.replace(/text-gray-600/g, 'text-on-surface-variant');
    bodyContent = bodyContent.replace(/text-gray-500/g, 'text-on-surface-variant');
    bodyContent = bodyContent.replace(/border-gray-200/g, 'border-outline-variant/30');
    bodyContent = bodyContent.replace(/border-gray-300/g, 'border-outline-variant/30');
    
    const componentCode = `import React from 'react';
import buildingImg from '../assets/building.png';
import logo from '../assets/logo.png';

const ${screen.name} = () => {
  return (
    <>
      ${bodyContent}
    </>
  );
};

export default ${screen.name};
`;
    
    const filePath = path.join(__dirname, 'src', 'pages', `${screen.name}.js`);
    fs.writeFileSync(filePath, componentCode);
    console.log(`Saved ${screen.name}.js`);
  }
}

run().catch(console.error);
