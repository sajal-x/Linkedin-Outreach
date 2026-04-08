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
    slowMo: 30,
    ignoreDefaultArgs: ['--enable-automation'],
});

const page = await browser.newPage();
page.setDefaultTimeout(60000);

// Mask automation
await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

console.log('🚀 Chrome launched with your real profile');

await page.goto('https://www.linkedin.com/mynetwork/invite-connect/connections/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});

await new Promise(r => setTimeout(r, 5000));

// Scroll multiple times to load all connections
console.log('⏬ Scrolling to load all connections...');
let previousHeight = 0;
for (let i = 0; i < 10; i++) {
    await page.evaluate(() => window.scrollBy(0, 1200));
    await new Promise(r => setTimeout(r, 2000));

    const currentHeight = await page.evaluate(() => document.body.scrollHeight);
    if (currentHeight === previousHeight) {
        console.log(`   Reached bottom at scroll ${i + 1}`);
        break;
    }
    previousHeight = currentHeight;
    console.log(`   Scroll ${i + 1} done...`);
}

// Scrape using the link-based approach since LinkedIn uses hashed classes
const connections = await page.evaluate(() => {
    const results = [];
    const seen = new Set();

    // Get all profile links
    const links = document.querySelectorAll('a[href*="/in/"]');

    links.forEach(link => {
        const href = link.href;

        // Clean the URL — remove query params
        const cleanUrl = href.split('?')[0].replace(/\/$/, '');

        // Skip duplicates
        if (seen.has(cleanUrl)) return;

        // Skip non-profile links (search, jobs etc)
        if (!cleanUrl.match(/linkedin\.com\/in\/[^/]+$/)) return;

        // Get the name and headline from the link's inner content
        const nameEl = link.querySelector('span[aria-hidden="true"]') ||
            link.querySelector('span:first-child') ||
            link;

        const name = nameEl?.innerText?.trim()?.split('\n')[0] || '';
        if (!name || name.length < 2) return;

        // Walk up to find the parent card container
        let container = link;
        for (let i = 0; i < 6; i++) {
            container = container?.parentElement;
            if (!container) break;
        }

        // Get headline from sibling text nodes in the container
        const allText = container?.innerText?.split('\n').map(t => t.trim()).filter(Boolean) || [];
        const nameIndex = allText.findIndex(t => t.includes(name.split(' ')[0]));
        const headline = allText[nameIndex + 1] || '';

        seen.add(cleanUrl);
        results.push({
            name,
            headline,
            profileUrl: cleanUrl,
        });
    });

    return results;
});

console.log(`\n✅ Found ${connections.length} connections\n`);

connections.slice(0, 10).forEach((c, i) => {
    console.log(`${i + 1}. ${c.name}`);
    console.log(`   Headline: ${c.headline}`);
    console.log(`   Profile:  ${c.profileUrl}`);
    console.log('');
});

if (connections.length > 10) {
    console.log(`   ... and ${connections.length - 10} more`);
}

fs.mkdirSync('./data', { recursive: true });
fs.writeFileSync('./data/connections.json', JSON.stringify(connections, null, 2));
console.log(`\n💾 Saved to data/connections.json`);

await page.screenshot({ path: 'connections-debug.png', fullPage: true });
await new Promise(r => setTimeout(r, 3000));
await browser.close();
