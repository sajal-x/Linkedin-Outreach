import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,   // false = you can SEE the browser open
  slowMo: 50,        // slows actions by 50ms so you can watch
});

const page = await browser.newPage();

await page.goto('https://google.com');
console.log('Title:', await page.title());

await browser.close();