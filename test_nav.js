const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log(msg.type(), msg.text()));
  
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
  
  console.log('Navigating to Signature Tower via click...');
  // Click the MORE dropdown
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const moreBtn = buttons.find(b => b.textContent.includes('MORE'));
    if (moreBtn) moreBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 500));
  
  // Click the Signature link
  await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('a'));
    const sigLink = links.find(l => l.textContent.includes('Signature'));
    if (sigLink) sigLink.click();
  });
  
  await new Promise(r => setTimeout(r, 2000));
  
  const html = await page.content();
  console.log('HTML Length:', html.length);
  
  const rootHtml = await page.evaluate(() => document.getElementById('root').innerHTML.substring(0, 500));
  console.log('Root HTML snippet:', rootHtml);
  
  await browser.close();
})();
