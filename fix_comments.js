const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  
  if (content.includes('{{/*')) {
    content = content.replace(/\{\{\/\*/g, '{/*');
    changed = true;
  }
  if (content.includes('*/}}')) {
    content = content.replace(/\*\/\}\}/g, '*/}');
    changed = true;
  }
  
  // also fix <!-- ... --> if there are any left!
  if (content.includes('<!--')) {
    content = content.replace(/<!--(.*?)-->/g, '{/*$1*/}');
    changed = true;
  }
  
  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed syntax in', file);
  }
});
