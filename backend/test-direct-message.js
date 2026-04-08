// backend/test-direct-message.js
import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs';

puppeteer.use(StealthPlugin());

// Extract just the profile slug from the URL
// e.g. 'arpita-gupta-9427a4343' from 'linkedin.com/in/arpita-gupta-9427a4343'
const PROFILE_SLUG = 'arpita-gupta-9427a4343';
const TEST_MESSAGE = 'Hey, testing my automation app. Ignore this 🙏';

const browser = await puppeteer.launch({
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    userDataDir: 'C:\\PuppeteerProfile',
    args: [
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--profile-directory=Default',
    ],
    slowMo: 100,
    ignoreDefaultArgs: ['--enable-automation'],
});

const page = await browser.newPage();
page.setDefaultTimeout(60000);

// Load cookies
const cookies = JSON.parse(fs.readFileSync('./data/cookies.json'));
await page.setCookie(...cookies);
console.log('🍪 Cookies loaded');

// ── Go directly to messaging page — skip profile button entirely ──
console.log('📨 Opening messaging composer directly...');
await page.goto('https://www.linkedin.com/messaging/', {
  waitUntil: 'domcontentloaded',
  timeout: 60000,
});
await new Promise(r => setTimeout(r, 4000));

const url = page.url();
console.log('📍 URL:', url);

if (url.includes('login') || url.includes('authwall')) {
  console.log('❌ Not logged in — run refresh-session.js first');
  await browser.close();
  process.exit(1);
}

await page.screenshot({ path: 'messaging-home.png' });
console.log('✅ Messaging page loaded');

// ── Click "New message" / compose button ─────────────────────────
console.log('🔍 Finding compose button...');
await new Promise(r => setTimeout(r, 2000));

const composeSelectors = [
  'button[aria-label*="Compose"]',
  'button[aria-label*="compose"]',
  'button[aria-label*="New message"]',
  'button[aria-label*="new message"]',
  '.msg-conversations-container__compose-btn',
  '[data-control-name="compose_message"]',
];

let composeBtn = null;
for (const sel of composeSelectors) {
  composeBtn = await page.$(sel);
  if (composeBtn) {
    console.log(`✅ Compose button: "${sel}"`);
    break;
  }
}

if (!composeBtn) {
  console.log('❌ Compose button not found');
  const btns = await page.evaluate(() =>
    Array.from(document.querySelectorAll('button'))
      .map(b => ({ text: b.innerText?.trim(), label: b.getAttribute('aria-label') }))
      .filter(b => b.text || b.label)
      .slice(0, 20)
  );
  console.log('All buttons:', btns);
  await page.screenshot({ path: 'debug-compose.png' });
  await browser.close();
  process.exit(1);
}

await composeBtn.click();
console.log('🖱️  Clicked Compose');
await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'compose-opened.png' });

// ── Search for recipient ─────────────────────────────────────────
console.log('🔍 Finding recipient search box...');

const searchSelectors = [
  '.msg-connections-typeahead__search-field',
  'input[placeholder*="Search"]',
  'input[placeholder*="search"]',
  'input[aria-label*="Search"]',
  '.compose-form__typeahead-input',
  '[role="combobox"]',
];

let searchBox = null;
for (const sel of searchSelectors) {
  searchBox = await page.$(sel);
  if (searchBox) {
    console.log(`✅ Search box: "${sel}"`);
    break;
  }
}

if (!searchBox) {
  console.log('❌ Search box not found — check compose-opened.png');
  await browser.close();
  process.exit(1);
}

// Type recipient name
const recipientName = 'Arpita Gupta';
await searchBox.click();
await new Promise(r => setTimeout(r, 500));
await page.keyboard.type(recipientName, { delay: 80 });
console.log(`🔍 Searching for "${recipientName}"...`);
await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'search-results.png' });

// ── Click first result ────────────────────────────────────────────
const resultSelectors = [
  '.msg-connections-typeahead__list-item',
  '.basic-typeahead__selectable',
  '[data-control-name="compose_message_connection"]',
  'li.msg-connections-typeahead__list-item',
  '.compose-form__typeahead-item',
];

let firstResult = null;
for (const sel of resultSelectors) {
  firstResult = await page.$(sel);
  if (firstResult) {
    console.log(`✅ Search result: "${sel}"`);
    break;
  }
}

if (!firstResult) {
  console.log('❌ No search results — check search-results.png');
  const items = await page.evaluate(() =>
    Array.from(document.querySelectorAll('li, [role="option"], [role="listitem"]'))
      .map(el => ({ text: el.innerText?.trim()?.substring(0, 60), classes: el.className?.substring(0, 60) }))
      .filter(el => el.text)
      .slice(0, 10)
  );
  console.log('List items found:', items);
  await browser.close();
  process.exit(1);
}

await firstResult.click();
console.log('✅ Recipient selected');
await new Promise(r => setTimeout(r, 2000));

// ── Find message box ─────────────────────────────────────────────
console.log('🔍 Finding message input...');
await new Promise(r => setTimeout(r, 2000));

let msgBox = null;
const msgSelectors = [
  '.msg-form__contenteditable',
  'div[contenteditable="true"]',
  '[role="textbox"]',
  '.msg-form [contenteditable]',
];

for (const sel of msgSelectors) {
  const el = await page.$(sel);
  if (el) {
    const visible = await page.evaluate(e => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }, el);
    if (visible) {
      msgBox = el;
      console.log(`✅ Message box: "${sel}"`);
      break;
    }
  }
}

if (!msgBox) {
  console.log('❌ Message box not found');
  await page.screenshot({ path: 'debug-msgbox.png' });
  await browser.close();
  process.exit(1);
}

// ── Type and send ─────────────────────────────────────────────────
await msgBox.click();
await new Promise(r => setTimeout(r, 500));
await page.keyboard.type(TEST_MESSAGE, { delay: 60 });
console.log('✍️  Message typed');
await new Promise(r => setTimeout(r, 1500));
await page.screenshot({ path: 'message-typed.png' });

const sendBtn =
  await page.$('button.msg-form__send-button') ||
  await page.$('button[aria-label="Send"]')    ||
  await page.$('button[aria-label*="Send"]');

if (sendBtn) {
  await sendBtn.click();
} else {
  console.log('⚠️  Send button not found — pressing Enter');
  await page.keyboard.press('Enter');
}

await new Promise(r => setTimeout(r, 3000));
await page.screenshot({ path: 'message-sent.png' });
console.log('\n✅ Done! Check message-sent.png and your LinkedIn inbox');

await new Promise(r => setTimeout(r, 2000));
await browser.close();