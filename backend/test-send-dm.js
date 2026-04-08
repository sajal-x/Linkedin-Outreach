import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs';

// Apply stealth — masks all bot signals
puppeteer.use(StealthPlugin());

const TEST_PROFILE_URL = 'https://www.linkedin.com/in/arpita-gupta-9427a4343/';
const TEST_MESSAGE = 'Hey Arpita, this is a test message. Ignore this 🙏';

const browser = await puppeteer.launch({
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    userDataDir: 'C:\\PuppeteerProfile',
    args: [
        '--profile-directory=Default',
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--disable-infobars',
        '--start-maximized',
    ],
    ignoreDefaultArgs: ['--enable-automation'],
    slowMo: 100,
});

const page = await browser.newPage();
page.setDefaultTimeout(60000);

// Load cookies
const cookies = JSON.parse(fs.readFileSync('./data/cookies.json'));
await page.setCookie(...cookies);
console.log('🍪 Cookies loaded');

// Go to profile
await page.goto(TEST_PROFILE_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
});
await new Promise(r => setTimeout(r, 5000));

const url = page.url();
console.log('📍 URL:', url);

if (url.includes('login') || url.includes('authwall')) {
    console.log('❌ Not logged in — re-run test-linkedin.js to refresh cookies');
    await browser.close();
    process.exit(1);
}

await page.screenshot({ path: 'profile-loaded.png' });
console.log('✅ Profile loaded');

// ── Close popup helper ───────────────────────────────────────────
async function closeAnyPopup() {
    const selectors = [
        'button.artdeco-modal__dismiss',
        'button[aria-label="Dismiss"]',
        'button[aria-label="Close"]',
        '[data-test-modal-close-btn]',
    ];
    for (const sel of selectors) {
        const btn = await page.$(sel);
        if (btn) {
            await btn.click();
            console.log(`   Closed popup: "${sel}"`);
            await new Promise(r => setTimeout(r, 2000));
            return;
        }
    }
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 1000));
}

// Close any popup on profile load
await closeAnyPopup();
await new Promise(r => setTimeout(r, 2000));

// ── Click Message button ─────────────────────────────────────────
console.log('🔍 Finding Message button...');

const messageBtn = await page.$('button[aria-label*="Message"]');
if (!messageBtn) {
    console.log('❌ Message button not found');
    const btns = await page.evaluate(() =>
        Array.from(document.querySelectorAll('button'))
            .map(b => b.innerText?.trim()).filter(Boolean).slice(0, 15)
    );
    console.log('Buttons on page:', btns);
    await browser.close();
    process.exit(1);
}

await messageBtn.click();
console.log('🖱️  Clicked Message');
await new Promise(r => setTimeout(r, 4000));

// Close premium popup if it appeared
await closeAnyPopup();
await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'after-click.png' });

// ── Check if chat window opened at bottom ────────────────────────
console.log('🔍 Looking for chat window...');

// Scroll to bottom of page to ensure chat panel is visible
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 1000));

// Check if messaging overlay opened
const chatWindow = await page.$('.msg-overlay-conversation-bubble--is-active') ||
    await page.$('.msg-overlay-bubble-header') ||
    await page.$('.msg-convo-wrapper') ||
    await page.$('[class*="msg-overlay"]');

if (chatWindow) {
    console.log('✅ Chat window detected');
} else {
    console.log('⚠️  Chat window not detected — trying direct messaging URL instead');

    // Alternative: go directly to messaging page instead of using the button
    const profileId = TEST_PROFILE_URL.split('/in/')[1]?.replace(/\/$/, '');
    await page.goto(`https://www.linkedin.com/messaging/thread/new/?recipient=${profileId}`, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
    });
    await new Promise(r => setTimeout(r, 5000));
    await page.screenshot({ path: 'messaging-page.png' });
    console.log('📸 messaging-page.png — check if messaging page loaded');
}

// ── Find message input ───────────────────────────────────────────
console.log('🔍 Looking for message input...');
await new Promise(r => setTimeout(r, 2000));

let msgBox = null;
const inputSelectors = [
    '.msg-form__contenteditable',
    '.msg-form__msg-content-container [contenteditable]',
    'div.msg-form [contenteditable]',
    '[data-artdeco-is-focused] [contenteditable]',
    'div[contenteditable="true"]',
    '[role="textbox"]',
    '.msg-overlay-conversation-bubble [contenteditable]',
    '.msg-convo-wrapper [contenteditable]',
];

for (const sel of inputSelectors) {
    const el = await page.$(sel);
    if (el) {
        // Verify it's visible
        const visible = await page.evaluate(e => {
            const r = e.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
        }, el);
        if (visible) {
            msgBox = el;
            console.log(`✅ Found message box: "${sel}"`);
            break;
        }
    }
}

if (!msgBox) {
    const debug = await page.evaluate(() =>
        Array.from(document.querySelectorAll('[contenteditable], [role="textbox"], textarea'))
            .map(e => {
                const r = e.getBoundingClientRect();
                return {
                    tag: e.tagName,
                    classes: e.className?.substring(0, 80),
                    visible: r.width > 0 && r.height > 0,
                    size: `${Math.round(r.width)}x${Math.round(r.height)}`,
                    top: Math.round(r.top),
                };
            })
    );
    console.log('❌ No visible message box found');
    console.log('📋 All editable elements:', debug);
    await page.screenshot({ path: 'debug-final.png' });
    await browser.close();
    process.exit(1);
}

// ── Type message ─────────────────────────────────────────────────
await msgBox.click();
await new Promise(r => setTimeout(r, 800));
await page.keyboard.type(TEST_MESSAGE, { delay: 60 });
console.log('✍️  Message typed');
await new Promise(r => setTimeout(r, 2000));
await page.screenshot({ path: 'message-typed.png' });

// ── Send ─────────────────────────────────────────────────────────
const sendBtn =
    await page.$('button.msg-form__send-button') ||
    await page.$('button[aria-label="Send"]') ||
    await page.$('button[aria-label*="Send"]');

if (!sendBtn) {
    // Try Enter key as fallback
    console.log('⚠️  Send button not found — trying Enter key');
    await page.keyboard.press('Enter');
} else {
    await sendBtn.click();
    console.log('✅ Send button clicked');
}

await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'message-sent.png' });
console.log('\n✅ Done! Check message-sent.png and your LinkedIn inbox');

await new Promise(r => setTimeout(r, 3000));
await browser.close();