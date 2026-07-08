const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/signature-tower', { waitUntil: 'networkidle0' });
  
  await page.screenshot({ path: '/Users/mirzaaman/Desktop/hbb0011/screenshot.png' });
  
  await browser.close();
})();
