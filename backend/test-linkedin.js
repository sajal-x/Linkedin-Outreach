import puppeteer from 'puppeteer';
import fs from 'fs';

const browser = await puppeteer.launch({
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    userDataDir: 'C:\\PuppeteerProfile',
    args: [
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--profile-directory=Default',
    ],
    slowMo: 50,
    ignoreDefaultArgs: ['--enable-automation'],
});

const page = await browser.newPage();

// Increase default timeout to 60 seconds
page.setDefaultTimeout(60000);
page.setDefaultNavigationTimeout(60000);

await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
);

// Go to login page
await page.goto('https://www.linkedin.com/login', {
    waitUntil: 'domcontentloaded',   // ← less strict than networkidle2
    timeout: 60000
});

console.log('Login page loaded');
await new Promise(r => setTimeout(r, 2000));

// Type credentials
await page.type('#username', 'sajalkumar507@gmail.com', { delay: 80 });
await new Promise(r => setTimeout(r, 500));
await page.type('#password', 'ORiEN007#', { delay: 80 });
await new Promise(r => setTimeout(r, 500));

// Click sign in — don't use waitForNavigation, just wait manually
await page.click('[type=submit]');
console.log('Clicked sign in, waiting...');

// Wait 8 seconds manually instead of waitForNavigation
await new Promise(r => setTimeout(r, 8000));

const url = page.url();
console.log('Current URL:', url);

if (url.includes('/feed')) {
    console.log('✅ Logged in successfully!');
    const cookies = await page.cookies();
    fs.mkdirSync('./data', { recursive: true });
    fs.writeFileSync('./data/cookies.json', JSON.stringify(cookies, null, 2));
    console.log('🍪 Cookies saved to data/cookies.json');
    await page.screenshot({ path: 'linkedin-feed.png' });
} else if (url.includes('checkpoint') || url.includes('challenge')) {
    console.log('⚠️  LinkedIn wants verification (CAPTCHA or 2FA)');
    console.log('Complete it manually in the browser window...');
    await page.screenshot({ path: 'checkpoint.png' });
    // Keep open for 30 seconds so you can solve it manually
    await new Promise(r => setTimeout(r, 30000));
} else if (url.includes('login')) {
    console.log('❌ Still on login page — wrong credentials or blocked');
    await page.screenshot({ path: 'login-failed.png' });
} else {
    console.log('🤔 Unknown page:', url);
    await page.screenshot({ path: 'unknown.png' });
}

await new Promise(r => setTimeout(r, 3000));
await browser.close();