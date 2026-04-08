// backend/refresh-session.js
import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs';

puppeteer.use(StealthPlugin());

const PASSWORD = 'ORiEN007#';

const browser = await puppeteer.launch({
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    userDataDir: 'C:\\PuppeteerProfile',
    args: [
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--profile-directory=Default',
    ],
    slowMo: 80,
    ignoreDefaultArgs: ['--enable-automation'],
});

const page = await browser.newPage();
page.setDefaultTimeout(60000);

console.log('🌐 Opening LinkedIn...');
await page.goto('https://www.linkedin.com/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
});
await new Promise(r => setTimeout(r, 4000));
await page.screenshot({ path: 'login-page.png' });

const url = page.url();
console.log('📍 URL:', url);

// ── Already logged in ────────────────────────────────────────────
if (url.includes('/feed')) {
    console.log('✅ Already logged in!');
    const cookies = await page.cookies();
    fs.mkdirSync('./data', { recursive: true });
    fs.writeFileSync('./data/cookies.json', JSON.stringify(cookies, null, 2));
    console.log(`🍪 ${cookies.length} cookies saved`);
    await browser.close();
    process.exit(0);
}

// ── Check what kind of login page we have ────────────────────────
const pageType = await page.evaluate(() => {
    const hasEmail = !!document.querySelector('input[name="session_key"]:not([type="hidden"])');
    const hasPassword = !!document.querySelector('#password, input[name="session_password"]');
    const hasWelcome = document.body.innerText.includes('Welcome back');
    const hasContinue = !!document.querySelector('[data-litms-control-urn*="continue"]') ||
        document.body.innerText.includes('Continue as');
    return { hasEmail, hasPassword, hasWelcome, hasContinue };
});

console.log('📋 Page type:', pageType);

// ── "Welcome back" — only password visible ───────────────────────
if (pageType.hasWelcome && pageType.hasPassword) {
    console.log('👤 Welcome back page detected — entering password only');

    const pwField = await page.$('#password') ||
        await page.$('input[name="session_password"]') ||
        await page.$('input[type="password"]');

    if (!pwField) {
        console.log('❌ Password field not found');
        await browser.close();
        process.exit(1);
    }

    // Click directly on the visible password input
    await pwField.focus();
    await new Promise(r => setTimeout(r, 500));
    await page.keyboard.type(PASSWORD, { delay: 80 });
    console.log('🔑 Password typed');
    await new Promise(r => setTimeout(r, 800));

    // Click Sign In button
    const signInBtn = await page.$('button[type="submit"]') ||
        await page.$('button.btn__primary--large');

    if (signInBtn) {
        await signInBtn.click();
        console.log('🖱️  Clicked Sign In');
    } else {
        await page.keyboard.press('Enter');
        console.log('⌨️  Pressed Enter to submit');
    }

    // ── Normal login — email + password both visible ─────────────────
} else if (pageType.hasEmail && pageType.hasPassword) {
    console.log('📧 Normal login page — entering email + password');

    const emailField = await page.$('input[name="session_key"]') ||
        await page.$('input[type="email"]');

    await emailField.focus();
    await new Promise(r => setTimeout(r, 500));
    await page.keyboard.type('sajalkumar507@gmail.com', { delay: 80 });
    await new Promise(r => setTimeout(r, 600));

    const pwField = await page.$('#password');
    await pwField.focus();
    await new Promise(r => setTimeout(r, 500));
    await page.keyboard.type(PASSWORD, { delay: 80 });
    await new Promise(r => setTimeout(r, 800));

    const signInBtn = await page.$('button[type="submit"]');
    if (signInBtn) await signInBtn.click();
    else await page.keyboard.press('Enter');

    // ── "Continue as Sajal" Google button ───────────────────────────
} else if (pageType.hasContinue) {
    console.log('🔵 Continue as Sajal button detected — clicking it');
    const continueBtn = await page.$('[data-litms-control-urn*="continue"]') ||
        await page.evaluateHandle(() => {
            return Array.from(document.querySelectorAll('button, a'))
                .find(el => el.innerText?.includes('Continue as'));
        });
    if (continueBtn) await continueBtn.click();

} else {
    console.log('❓ Unknown login page type — check login-page.png');
    await browser.close();
    process.exit(1);
}

// ── Wait for result ──────────────────────────────────────────────
console.log('⏳ Waiting for login...');
await new Promise(r => setTimeout(r, 8000));

const finalUrl = page.url();
console.log('📍 Final URL:', finalUrl);
await page.screenshot({ path: 'after-login.png' });

if (finalUrl.includes('checkpoint') || finalUrl.includes('challenge')) {
    console.log('⚠️  Verification required — complete it in the browser (60s)...');
    await new Promise(r => setTimeout(r, 60000));
}

if (!page.url().includes('/feed')) {
    console.log('❌ Login failed — URL:', page.url());
    console.log('   Check after-login.png');
    await browser.close();
    process.exit(1);
}

console.log('✅ Logged in!');

// ── Save cookies ─────────────────────────────────────────────────
await page.goto('https://www.linkedin.com/feed', {
    waitUntil: 'domcontentloaded',
});
await new Promise(r => setTimeout(r, 3000));

const cookies = await page.cookies();
fs.mkdirSync('./data', { recursive: true });
fs.writeFileSync('./data/cookies.json', JSON.stringify(cookies, null, 2));
console.log(`🍪 ${cookies.length} cookies saved to data/cookies.json`);
console.log('\n✅ Session ready! Now run: node test-send-dm.js');

await new Promise(r => setTimeout(r, 2000));
await browser.close();