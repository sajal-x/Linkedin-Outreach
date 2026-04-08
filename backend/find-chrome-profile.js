// backend/find-chrome-profile.js
import fs from 'fs';
import path from 'path';

const userDataDir = 'C:\\Users\\sajal\\AppData\\Local\\Google\\Chrome\\User Data';

// List all profile folders
const entries = fs.readdirSync(userDataDir);
const profiles = entries.filter(e => e.startsWith('Profile') || e === 'Default');

console.log('📂 Chrome profiles found:\n');

profiles.forEach(profile => {
    const prefsPath = path.join(userDataDir, profile, 'Preferences');
    if (fs.existsSync(prefsPath)) {
        try {
            const prefs = JSON.parse(fs.readFileSync(prefsPath, 'utf8'));
            const email = prefs?.account_info?.[0]?.email || 'unknown';
            const name = prefs?.profile?.name || 'unnamed';
            console.log(`  📁 ${profile}`);
            console.log(`     Name:  ${name}`);
            console.log(`     Email: ${email}`);
            console.log('');
        } catch {
            console.log(`  📁 ${profile} — could not read prefs`);
        }
    }
});