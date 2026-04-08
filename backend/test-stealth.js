import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

const browser = await puppeteer.launch({
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: [
        '--user-data-dir=C:\\PuppeteerProfile',
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
    ],
    ignoreDefaultArgs: ['--enable-automation'],
});

const page = await browser.newPage();

// Test if stealth is working — visit bot detection site
await page.goto('https://bot.sannysoft.com', { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'stealth-test.png', fullPage: true });

const webdriver = await page.evaluate(() => navigator.webdriver);
console.log('navigator.webdriver:', webdriver); // should be undefined or false

console.log('📸 Check stealth-test.png — green = passing, red = detected');
await new Promise(r => setTimeout(r, 3000));
await browser.close();