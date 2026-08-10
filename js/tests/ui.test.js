const puppeteer = require('puppeteer');

(async ()=>{
  const url = 'http://localhost:8000';
  const browser = await puppeteer.launch({headless: true});
  const page = await browser.newPage();
  // capture page console and errors for debugging
  page.on('console', msg => {
    try{ console.log('PAGE LOG:', msg.text()); }catch(e){}
  });
  page.on('pageerror', err => {
    console.error('PAGE ERROR:', err.stack || err.message);
  });

  try{
    await page.goto(url, {waitUntil: 'networkidle2', timeout: 10000});

    // clear storage and reload
    await page.evaluate(()=>localStorage.clear());
    await page.reload({waitUntil:'networkidle2'});

    // Fill name and call login() directly in page context
    await page.waitForSelector('#studentName', {timeout:5000});
    const loginType = await page.evaluate(()=> typeof window.login);
    console.log('LOGIN TYPE:', loginType);
    await page.evaluate(()=>{
      const el = document.getElementById('studentName');
      if(el) el.value = 'Test User';
    });
    if((await page.evaluate(()=> typeof window.login)) === 'function'){
      await page.evaluate(()=> login());
    } else {
      throw new Error('login() is not defined on the page');
    }

    // wait for dashboard visible
    await page.waitForSelector('#dashboard:not(.hidden)', {timeout:5000});

    const headerName = await page.$eval('#namaSiswa', el=>el.innerText.trim());
    if(headerName !== 'Test User') throw new Error('Header name mismatch: '+headerName);

    // Check profile values exist
    const xpBefore = await page.$eval('#xpLarge', el=>el.innerText.trim());

    // Trigger addXP and wait briefly
    await page.evaluate(()=>{ if(typeof addXP === 'function') addXP(50); });
    await new Promise(r=>setTimeout(r,600));

    const xpAfter = await page.$eval('#xpLarge', el=>el.innerText.trim());
    if(parseInt(xpAfter,10) <= parseInt(xpBefore,10)) throw new Error('XP did not increase');

    const profileBarWidth = await page.$eval('#profileXpProgress', el=>el.style.width || window.getComputedStyle(el).width);
    if(!profileBarWidth || profileBarWidth === '0%' || profileBarWidth === '0px'){
      throw new Error('Profile progress bar did not change');
    }

    console.log('UI test passed');
    await browser.close();
    process.exit(0);
  }catch(err){
    console.error('UI test failed:', err.message || err);
    await browser.close();
    process.exit(2);
  }
})();
