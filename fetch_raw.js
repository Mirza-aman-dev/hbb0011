const https = require('https');
const fs = require('fs');

const url = 'https://stitch.googleapis.com/v1/projects/3697972850205236794/screens/107905b3e9364a69a8aefef22bb30fbc/html';
https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    fs.writeFileSync('raw_testimonials.html', data);
    console.log('Saved raw_testimonials.html');
  });
}).on('error', (e) => {
  console.error(e);
});
