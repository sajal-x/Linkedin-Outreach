import puppeteer from 'puppeteer';
import fs from 'fs';

const browser = await puppeteer.launch({
    headless: false,
    slowMo: 30,
});

const page = await browser.newPage();
page.setDefaultTimeout(60000);

await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
);

// Load saved cookies instead of logging in
const cookies = JSON.parse(fs.readFileSync('./data/cookies.json'));
await page.setCookie(...cookies);
console.log('🍪 Cookies loaded');

// Go straight to feed — no login needed
await page.goto('https://www.linkedin.com/feed', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});

await new Promise(r => setTimeout(r, 3000));

if (page.url().includes('/feed')) {
    console.log('✅ Session restored — no login needed!');
    await page.screenshot({ path: 'feed-via-cookies.png' });
} else {
    console.log('❌ Session expired — need to login again');
    console.log('URL:', page.url());
}

await new Promise(r => setTimeout(r, 3000));
await browser.close();