const puppeteer = require('puppeteer');

(async () => {
  // Port matches package.json: "http-server -p 8080"
  const url     = 'http://localhost:8080';
  const browser = await puppeteer.launch({ headless: true });
  const page    = await browser.newPage();

  page.on('console', msg => {
    try { console.log('PAGE LOG:', msg.text()); } catch (e) {}
  });
  page.on('pageerror', err => {
    console.error('PAGE ERROR:', err.stack || err.message);
  });

  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });

    // Start fresh
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle2' });

    // Login page should be visible — fill name and click login button
    await page.waitForSelector('#loginName', { timeout: 5000 });
    await page.type('#loginName', 'Test User');

    // loginAs() is the correct entry point (no login() function)
    await page.evaluate(() => {
      if (typeof loginAs === 'function') loginAs('siswa');
      else throw new Error('loginAs() not found');
    });

    // Wait for studentView to become visible
    await page.waitForFunction(
      () => {
        const el = document.getElementById('studentView');
        return el && el.classList.contains('active');
      },
      { timeout: 5000 }
    );

    // Stat IDs now exist in the HTML
    const xpBefore = await page.$eval('#xpLarge', el => parseInt(el.textContent, 10) || 0);

    await page.evaluate(() => { if (typeof addXP === 'function') addXP(50); });
    await new Promise(r => setTimeout(r, 600));

    const xpAfter = await page.$eval('#xpLarge', el => parseInt(el.textContent, 10) || 0);
    if (xpAfter <= xpBefore) throw new Error('XP did not increase: before=' + xpBefore + ' after=' + xpAfter);

    // Check name displayed in profile area
    const displayedName = await page.$eval('#namaSiswa', el => el.textContent.trim());
    if (displayedName !== 'Test User') throw new Error('Name mismatch: ' + displayedName);

    console.log('✅ UI test passed');
    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ UI test failed:', err.message || err);
    await browser.close();
    process.exit(2);
  }
})();
