const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/signature-tower', { waitUntil: 'networkidle0' });
  
  const navbarVisible = await page.evaluate(() => {
    const nav = document.querySelector('nav');
    if (!nav) return 'No nav element';
    const rect = nav.getBoundingClientRect();
    return `Nav rect: x=${rect.x}, y=${rect.y}, width=${rect.width}, height=${rect.height}`;
  });
  
  console.log('Navbar visibility:', navbarVisible);
  
  const footerVisible = await page.evaluate(() => {
    const footer = document.querySelector('footer');
    if (!footer) return 'No footer element';
    const rect = footer.getBoundingClientRect();
    return `Footer rect: x=${rect.x}, y=${rect.y}, width=${rect.width}, height=${rect.height}`;
  });
  
  console.log('Footer visibility:', footerVisible);
  
  await browser.close();
})();
