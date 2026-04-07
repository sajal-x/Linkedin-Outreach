const fs = require('fs');

const htmlContent = fs.readFileSync('E:/Outreach App/index.html', 'utf8');
const scriptContent = fs.readFileSync('E:/Outreach App/script.js', 'utf8');

const bodyMatch = htmlContent.match(/<body>([\s\S]*?)<script src="script\.js"><\/script>\s*<\/body>/i);
let bodyHtml = bodyMatch ? bodyMatch[1] : htmlContent;

bodyHtml = bodyHtml.replace(/href="#"/g, 'href="#!"');
bodyHtml = bodyHtml.replace(/href="#pipeline"/g, 'href="/dashboard"');

const pageJsx = `
'use client';

import Script from 'next/script';

export default function LandingPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: \`${bodyHtml.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
      <Script id="landing-script" strategy="lazyOnload">
        {\`${scriptContent.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`}
      </Script>
    </>
  );
}
`;

fs.writeFileSync('E:/Outreach App/frontend/src/app/page.jsx', pageJsx);
console.log('Successfully created page.jsx');
