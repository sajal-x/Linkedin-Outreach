
'use client';

import Script from 'next/script';

export default function LandingPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: `

  <!-- CURSOR GLOW -->
  <div class="cursor-glow" id="cursorGlow"></div>

  <!-- NAV -->
  <nav class="nav" id="navbar">
    <div class="nav-inner">
      <a href="#!" class="nav-logo">
        <span class="logo-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="url(#lg)" stroke="none"/><defs><linearGradient id="lg" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs></svg>
        </span>
        OutreachOS
      </a>
      <ul class="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="/dashboard">How It Works</a></li>
      </ul>
      <button class="nav-hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" id="mobileMenu">
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="/dashboard">How It Works</a></li>
    </ul>
  </div>

  <!-- HERO -->
  <section class="hero" id="hero">
    <div class="hero-bg">
      <div class="grid-overlay"></div>
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <!-- Floating particles -->
      <div class="particles" id="particles"></div>
    </div>

    <div class="hero-inner">
      <div class="hero-badge reveal-up">
        <span class="badge-dot"></span>
        <span>AI-Powered LinkedIn Automation</span>
      </div>

      <h1 class="hero-headline reveal-up" style="--delay:0.1s">
        Your personal
        <span class="gradient-text typewriter" id="typewriter">LinkedIn Outreach OS</span>
      </h1>

      <p class="hero-sub reveal-up" style="--delay:0.2s">
        OutreachOS automates your LinkedIn outreach with AI-personalized messages, smart follow-ups, and real-time analytics — all on autopilot.
      </p>

      <div class="hero-actions reveal-up" style="--delay:0.3s">
        <a href="/dashboard" class="btn-hero-ghost">
          <span class="play-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
          </span>
          See how it works
        </a>
      </div>

      <!-- DASHBOARD PREVIEW -->
      <div class="hero-dashboard reveal-up" style="--delay:0.5s" id="dashPreview">
        <div class="dashboard-mock">
          <div class="mock-bar">
            <span class="mock-dot red"></span>
            <span class="mock-dot yellow"></span>
            <span class="mock-dot green"></span>
            <span class="mock-url">outreachos.app/dashboard</span>
          </div>
          <div class="mock-body">
            <!-- Sidebar -->
            <div class="mock-sidebar">
              <div class="mock-logo-mini"></div>
              <div class="mock-nav-items">
                <div class="mock-nav-item active"></div>
                <div class="mock-nav-item"></div>
                <div class="mock-nav-item"></div>
                <div class="mock-nav-item"></div>
                <div class="mock-nav-item"></div>
              </div>
              <div class="mock-status-dot"></div>
            </div>
            <!-- Content -->
            <div class="mock-content">
              <div class="mock-stats-row">
                <div class="mock-stat" style="--acent:#6366f1">
                  <div class="mock-stat-label"></div>
                  <div class="mock-stat-val" data-count="847">0</div>
                  <div class="mock-stat-change positive">+12%</div>
                </div>
                <div class="mock-stat" style="--acent:#a855f7">
                  <div class="mock-stat-label"></div>
                  <div class="mock-stat-val" data-count="312">0</div>
                  <div class="mock-stat-change positive">+8%</div>
                </div>
                <div class="mock-stat" style="--acent:#22d3ee">
                  <div class="mock-stat-label"></div>
                  <div class="mock-stat-val" data-count="94">0</div>
                  <div class="mock-stat-change positive">+23%</div>
                </div>
                <div class="mock-stat" style="--acent:#10b981">
                  <div class="mock-stat-label"></div>
                  <div class="mock-stat-val" data-count="41">0</div>
                  <div class="mock-stat-change positive">+5%</div>
                </div>
              </div>

              <div class="mock-chart-row">
                <div class="mock-chart">
                  <div class="mock-chart-title"></div>
                  <div class="mock-bars">
                    <div class="mock-bar-item" style="--h:40%;--c:#6366f1"></div>
                    <div class="mock-bar-item" style="--h:65%;--c:#6366f1"></div>
                    <div class="mock-bar-item" style="--h:45%;--c:#6366f1"></div>
                    <div class="mock-bar-item" style="--h:80%;--c:#a855f7"></div>
                    <div class="mock-bar-item" style="--h:60%;--c:#6366f1"></div>
                    <div class="mock-bar-item" style="--h:90%;--c:#a855f7"></div>
                    <div class="mock-bar-item" style="--h:75%;--c:#6366f1"></div>
                  </div>
                </div>
                <div class="mock-feed">
                  <div class="mock-feed-title"></div>
                  <div class="mock-feed-item">
                    <div class="mock-avatar" style="background:#6366f1"></div>
                    <div class="mock-feed-text">
                      <div class="mock-line long"></div>
                      <div class="mock-line short"></div>
                    </div>
                    <div class="mock-badge green-badge"></div>
                  </div>
                  <div class="mock-feed-item">
                    <div class="mock-avatar" style="background:#a855f7"></div>
                    <div class="mock-feed-text">
                      <div class="mock-line med"></div>
                      <div class="mock-line short"></div>
                    </div>
                    <div class="mock-badge blue-badge"></div>
                  </div>
                  <div class="mock-feed-item">
                    <div class="mock-avatar" style="background:#22d3ee"></div>
                    <div class="mock-feed-text">
                      <div class="mock-line long"></div>
                      <div class="mock-line short"></div>
                    </div>
                    <div class="mock-badge purple-badge"></div>
                  </div>
                  <div class="mock-feed-item">
                    <div class="mock-avatar" style="background:#10b981"></div>
                    <div class="mock-feed-text">
                      <div class="mock-line med"></div>
                      <div class="mock-line short"></div>
                    </div>
                    <div class="mock-badge green-badge"></div>
                  </div>
                </div>
              </div>

              <!-- Pipeline funnel mini -->
              <div class="mock-funnel">
                <div class="mock-funnel-step" style="--w:100%;--c:#6366f1"><span>Leads Scraped</span><strong>847</strong></div>
                <div class="mock-funnel-step" style="--w:78%;--c:#7c3aed"><span>Connected</span><strong>660</strong></div>
                <div class="mock-funnel-step" style="--w:55%;--c:#a855f7"><span>DM Sent</span><strong>466</strong></div>
                <div class="mock-funnel-step" style="--w:32%;--c:#c084fc"><span>Replied</span><strong>271</strong></div>
                <div class="mock-funnel-step" style="--w:15%;--c:#e879f9"><span>Converted</span><strong>41</strong></div>
              </div>
            </div>
          </div>
        </div>
        <div class="dashboard-glow"></div>
        <!-- Floating notification cards -->
        <div class="floating-card card-1">
          <div class="fc-icon">🎉</div>
          <div class="fc-text">
            <strong>New Reply!</strong>
            <span>Sarah from Stripe replied</span>
          </div>
        </div>
        <div class="floating-card card-2">
          <div class="fc-icon">⚡</div>
          <div class="fc-text">
            <strong>Campaign Active</strong>
            <span>12 DMs sent today</span>
          </div>
        </div>
        <div class="floating-card card-3">
          <div class="fc-icon">🤖</div>
          <div class="fc-text">
            <strong>AI Personalized</strong>
            <span>Message generated</span>
          </div>
        </div>
      </div>
    </div>
  </section>



  <!-- FEATURES -->
  <section class="features" id="features">
    <div class="section-inner">
      <div class="section-header">
        <div class="section-tag reveal-up">Features</div>
        <h2 class="section-title reveal-up" style="--delay:0.05s">Everything you need to<br/><span class="gradient-text">dominate LinkedIn outreach</span></h2>
        <p class="section-sub reveal-up" style="--delay:0.1s">From lead scraping to AI-personalized DMs to conversion tracking — all in one powerful workspace.</p>
      </div>

      <div class="features-grid">
        <div class="feature-card reveal-up large-card" style="--delay:0.0s" id="fc1">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">🤖</div>
          <h3>AI-Personalized Messages</h3>
          <p>Every DM is crafted by AI using the lead's actual profile data — their recent posts, job title, company, and shared connections.</p>
          <div class="feature-demo">
            <div class="demo-message-card">
              <div class="demo-msg-header">
                <div class="demo-avatar">SJ</div>
                <span>Outreach to Sarah Johnson</span>
                <span class="ai-badge">AI</span>
              </div>
              <div class="demo-msg-body typing-effect" id="typingDemo">
                Hey Sarah! I noticed your recent post about scaling B2B sales — loved your take on cold outreach...
              </div>
              <div class="demo-msg-tags">
                <span class="var-chip">{{first_name}}</span>
                <span class="var-chip">{{recent_post}}</span>
                <span class="var-chip">{{company}}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="feature-card reveal-up" style="--delay:0.05s">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">📊</div>
          <h3>Campaign Analytics</h3>
          <p>Real-time dashboards showing acceptance rate, reply rate, conversion rate and ROI per campaign.</p>
          <div class="mini-chart">
            <div class="mini-bar" style="--h:55%;--c:#6366f1" data-label="Mon"></div>
            <div class="mini-bar" style="--h:70%;--c:#7c3aed" data-label="Tue"></div>
            <div class="mini-bar" style="--h:45%;--c:#6366f1" data-label="Wed"></div>
            <div class="mini-bar" style="--h:85%;--c:#a855f7" data-label="Thu"></div>
            <div class="mini-bar" style="--h:60%;--c:#6366f1" data-label="Fri"></div>
            <div class="mini-bar" style="--h:92%;--c:#a855f7" data-label="Sat"></div>
            <div class="mini-bar" style="--h:78%;--c:#6366f1" data-label="Sun"></div>
          </div>
        </div>

        <div class="feature-card reveal-up" style="--delay:0.1s">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">🛡️</div>
          <h3>Safety First</h3>
          <p>Built-in rate limiting, human-like delays, and LinkedIn-safe sending patterns keep your account protected.</p>
          <div class="safety-meter">
            <div class="safety-row">
              <span>Daily Limit</span>
              <div class="safety-bar"><div class="safety-fill" style="--pct:60%;--c:#10b981"></div></div>
              <span class="safety-val">12/20</span>
            </div>
            <div class="safety-row">
              <span>Risk Level</span>
              <div class="safety-bar"><div class="safety-fill" style="--pct:15%;--c:#10b981"></div></div>
              <span class="safety-val safe-label">Safe</span>
            </div>
            <div class="safety-row">
              <span>Account Health</span>
              <div class="safety-bar"><div class="safety-fill" style="--pct:95%;--c:#22d3ee"></div></div>
              <span class="safety-val">95%</span>
            </div>
          </div>
        </div>

        <div class="feature-card reveal-up" style="--delay:0.15s">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">🎯</div>
          <h3>Smart Lead Targeting</h3>
          <p>Filter leads by industry, title, company size, location, and engagement signals. Import from LinkedIn Search or CSV.</p>
          <div class="tag-cloud">
            <span class="persona-tag blue">Web3 Founders</span>
            <span class="persona-tag purple">SaaS CTOs</span>
            <span class="persona-tag cyan">Growth PMs</span>
            <span class="persona-tag green">Sales Leaders</span>
            <span class="persona-tag pink">VC Associates</span>
            <span class="persona-tag orange">Agency Owners</span>
          </div>
        </div>

        <div class="feature-card reveal-up" style="--delay:0.2s">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">🔄</div>
          <h3>Auto Follow-Ups</h3>
          <p>Set up multi-step sequences: connect → DM → follow-up 1 → follow-up 2, all on autopilot with custom delays.</p>
          <div class="sequence-flow">
            <div class="seq-step active">Connect</div>
            <div class="seq-arrow">→</div>
            <div class="seq-step">DM 1</div>
            <div class="seq-arrow">→</div>
            <div class="seq-step">+3d</div>
            <div class="seq-arrow">→</div>
            <div class="seq-step">DM 2</div>
          </div>
        </div>

        <div class="feature-card reveal-up" style="--delay:0.25s">
          <div class="feature-card-bg"></div>
          <div class="feature-icon">⚡</div>
          <h3>Instant Notifications</h3>
          <p>Get alerted the moment someone replies. Never let a hot lead go cold with real-time Slack and email alerts.</p>
          <div class="notif-list">
            <div class="notif-item">
              <span class="notif-dot green"></span>
              <span>Alex replied to your DM</span>
              <span class="notif-time">now</span>
            </div>
            <div class="notif-item">
              <span class="notif-dot blue"></span>
              <span>Campaign "Web3" hit 50 sends</span>
              <span class="notif-time">2m</span>
            </div>
            <div class="notif-item">
              <span class="notif-dot purple"></span>
              <span>New lead converted!</span>
              <span class="notif-time">5m</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PIPELINE HOW IT WORKS -->
  <section class="pipeline" id="pipeline">
    <div class="pipeline-bg">
      <div class="blob blob-4"></div>
      <div class="blob blob-5"></div>
    </div>
    <div class="section-inner">
      <div class="section-header">
        <div class="section-tag reveal-up">How It Works</div>
        <h2 class="section-title reveal-up" style="--delay:0.05s">From cold lead to booked meeting<br/><span class="gradient-text">in 4 simple steps</span></h2>
      </div>

      <div class="steps-grid">
        <div class="step-card reveal-up" style="--delay:0s">
          <div class="step-num">01</div>
          <div class="step-icon">🔍</div>
          <h3>Import Leads</h3>
          <p>Paste a LinkedIn search URL or upload a CSV. OutreachOS scrapes profiles, validates them, and enriches with public data.</p>
          <div class="step-line"></div>
        </div>
        <div class="step-card reveal-up" style="--delay:0.1s">
          <div class="step-num">02</div>
          <div class="step-icon">🧠</div>
          <h3>AI Crafts Messages</h3>
          <p>Our AI reads each profile and writes a hyper-personalized message referencing their actual work, posts, and background.</p>
          <div class="step-line"></div>
        </div>
        <div class="step-card reveal-up" style="--delay:0.2s">
          <div class="step-num">03</div>
          <div class="step-icon">📤</div>
          <h3>Sends on Autopilot</h3>
          <p>OutreachOS sends connection requests and DMs with human-like timing to keep your account safe and deliverability high.</p>
          <div class="step-line"></div>
        </div>
        <div class="step-card reveal-up" style="--delay:0.3s">
          <div class="step-num">04</div>
          <div class="step-icon">💰</div>
          <h3>Track & Convert</h3>
          <p>Monitor every reply in real-time. Use our pipeline view to move leads from "Replied" to "Booked" to "Closed".</p>
        </div>
      </div>

      <!-- Visual funnel -->
      <div class="funnel-visual reveal-up" style="--delay:0.2s">
        <h3 class="funnel-title">Average campaign performance</h3>
        <div class="funnel-container">
          <div class="funnel-bar" data-width="100" style="--fc:#6366f1">
            <div class="funnel-bar-inner">
              <span class="funnel-label">Leads Imported</span>
              <span class="funnel-num" data-count="1000">0</span>
            </div>
          </div>
          <div class="funnel-bar" data-width="78" style="--fc:#7c3aed">
            <div class="funnel-bar-inner">
              <span class="funnel-label">Connection Accepted</span>
              <span class="funnel-num" data-count="780">0</span>
            </div>
          </div>
          <div class="funnel-bar" data-width="55" style="--fc:#a855f7">
            <div class="funnel-bar-inner">
              <span class="funnel-label">DM Delivered</span>
              <span class="funnel-num" data-count="550">0</span>
            </div>
          </div>
          <div class="funnel-bar" data-width="32" style="--fc:#c084fc">
            <div class="funnel-bar-inner">
              <span class="funnel-label">Replied</span>
              <span class="funnel-num" data-count="320">0</span>
            </div>
          </div>
          <div class="funnel-bar" data-width="12" style="--fc:#e879f9">
            <div class="funnel-bar-inner">
              <span class="funnel-label">Meeting Booked 🎯</span>
              <span class="funnel-num" data-count="120">0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>







  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-bottom">
      <span>OutreachOS — Personal Workspace</span>
      <span class="footer-badge">Built for myself ⚡</span>
    </div>
  </footer>

  ` }} />
      <Script id="landing-script" strategy="lazyOnload">
        {`/* ============================================================
   OutreachOS Landing Page — script.js
   ============================================================ */

'use strict';

/* ---- CURSOR GLOW ---- */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

/* ---- NAV SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ---- HAMBURGER MOBILE MENU ---- */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});
// Close on link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ---- FLOATING PARTICLES ---- */
const particlesContainer = document.getElementById('particles');
function createParticle() {
  const p = document.createElement('div');
  const size = Math.random() * 4 + 1;
  const x    = Math.random() * 100;
  const duration = Math.random() * 20 + 15;
  const delay    = Math.random() * 10;
  p.style.cssText = \`
    position: absolute;
    width: \${size}px; height: \${size}px;
    border-radius: 50%;
    left: \${x}%;
    bottom: -10px;
    background: rgba(\${Math.random() > 0.5 ? '99,102,241' : '168,85,247'}, \${Math.random() * 0.6 + 0.2});
    box-shadow: 0 0 \${size * 3}px rgba(99,102,241,0.5);
    animation: particleRise \${duration}s \${delay}s linear infinite;
    pointer-events: none;
  \`;
  particlesContainer.appendChild(p);
}
// Add keyframe dynamically
const style = document.createElement('style');
style.textContent = \`
  @keyframes particleRise {
    0%   { transform: translateY(0) translateX(0); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 0.5; }
    100% { transform: translateY(-100vh) translateX(\${Math.random() > 0.5 ? 60 : -60}px); opacity: 0; }
  }
\`;
document.head.appendChild(style);
for (let i = 0; i < 25; i++) createParticle();

/* ---- TYPEWRITER EFFECT ---- */
const typewriterEl = document.getElementById('typewriter');
const phrases = [
  'Best Sales Channel',
  'Top Revenue Driver',
  'Biggest Growth Lever',
  'Most Powerful Asset',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typewrite() {
  const currentPhrase = phrases[phraseIdx];
  if (isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIdx--);
    if (charIdx < 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typewrite, 500);
      return;
    }
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIdx++);
    if (charIdx > currentPhrase.length) {
      isDeleting = true;
      setTimeout(typewrite, 2200);
      return;
    }
  }
  setTimeout(typewrite, isDeleting ? 60 : 90);
}
setTimeout(typewrite, 1000);

/* ---- SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ---- COUNT-UP ANIMATION ---- */
function animateCount(el, target, suffix = '', duration = 2000) {
  let start = null;
  const startVal = 0;
  const isMillion = target >= 100000;
  const displayTarget = isMillion ? Math.round(target / 100000) / 10 : target;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
    const val = Math.round(startVal + (displayTarget - startVal) * eased);
    if (isMillion) {
      el.textContent = (startVal + (displayTarget - startVal) * eased).toFixed(1) + 'M';
    } else {
      el.textContent = val.toLocaleString() + suffix;
    }
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const count  = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      animateCount(el, count, suffix);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

/* ---- MOCK DASHBOARD STAT COUNT-UP ---- */
const mockStatObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      let start = null;
      function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / 1800, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      mockStatObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.mock-stat-val[data-count]').forEach(el => mockStatObserver.observe(el));

/* ---- FUNNEL BARS WIDTH ANIMATE ---- */
const funnelBars = document.querySelectorAll('.funnel-bar');
const funnelObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.funnel-bar');
      bars.forEach((bar, i) => {
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.maxWidth = width + '%';
          bar.style.transition = \`max-width 1.6s cubic-bezier(0.22,1,0.36,1) \${i * 0.12}s\`;
        }, 100);
      });
      funnelObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const funnelVisual = document.querySelector('.funnel-container');
if (funnelVisual) {
  // Set initial maxWidth: 0 on each bar
  funnelBars.forEach(bar => { bar.style.maxWidth = '0%'; });
  funnelObserver.observe(funnelVisual.closest('.funnel-visual'));
}

/* ---- PRICING TOGGLE ---- */
const pricingToggle = document.getElementById('pricingToggle');
const monthlyLabel  = document.getElementById('monthlyLabel');
const annualLabel   = document.getElementById('annualLabel');
let isAnnual = false;

pricingToggle?.addEventListener('click', () => {
  isAnnual = !isAnnual;
  pricingToggle.classList.toggle('annual', isAnnual);
  monthlyLabel.classList.toggle('active', !isAnnual);
  annualLabel.classList.toggle('active', isAnnual);

  document.querySelectorAll('.price-num').forEach(el => {
    const monthly = parseInt(el.dataset.monthly);
    const annual  = parseInt(el.dataset.annual);
    const target  = isAnnual ? annual : monthly;
    const current = parseInt(el.textContent);
    let start = null;

    function animPrice(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 500, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(current + (target - current) * eased);
      if (progress < 1) requestAnimationFrame(animPrice);
    }
    requestAnimationFrame(animPrice);
  });
});

/* ---- TYPING EFFECT FOR AI DEMO ---- */
const typingDemoEl = document.getElementById('typingDemo');
const demoMessages = [
  "Hey Sarah! I noticed your recent post about scaling B2B sales — loved your take on cold outreach. I help SaaS founders like you book 3-5x more calls with AI-personalized LinkedIn outreach. Worth a quick chat?",
  "Hi Marcus! Your work at PropelGrowth on demand gen is impressive. I saw your post about outreach ROI — we've helped 200+ teams hit 40%+ reply rates. Would love to show you how.",
  "Hey Priya! Congrats on the Series A! I imagine scaling the sales team is top of mind right now. We help teams like Velosoft automate LinkedIn outreach with zero account risk. Open to a 15-min demo?",
];
let demoIdx = 0;

function runTypingDemo() {
  if (!typingDemoEl) return;
  const msg = demoMessages[demoIdx % demoMessages.length];
  typingDemoEl.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    typingDemoEl.textContent += msg[i++];
    if (i >= msg.length) {
      clearInterval(interval);
      setTimeout(() => {
        demoIdx++;
        runTypingDemo();
      }, 4000);
    }
  }, 30);
}
setTimeout(runTypingDemo, 1500);

/* ---- SEQUENCE STEP ANIMATION ---- */
const seqSteps = document.querySelectorAll('.seq-step');
let seqIdx = 0;
function animSeq() {
  seqSteps.forEach((s, i) => s.classList.toggle('active', i === seqIdx));
  seqIdx = (seqIdx + 1) % seqSteps.length;
}
if (seqSteps.length) setInterval(animSeq, 1500);

/* ---- NOTIFICATION PULSE ---- */
const notifItems = document.querySelectorAll('.notif-item');
let notifIdx = 0;
function pulseNotif() {
  notifItems.forEach(n => n.style.background = 'rgba(255,255,255,0.03)');
  if (notifItems[notifIdx]) {
    notifItems[notifIdx].style.background = 'rgba(99,102,241,0.12)';
    notifItems[notifIdx].style.borderColor = 'rgba(99,102,241,0.3)';
    setTimeout(() => {
      if (notifItems[notifIdx]) {
        notifItems[notifIdx].style.background = 'rgba(255,255,255,0.03)';
        notifItems[notifIdx].style.borderColor = '';
      }
    }, 1000);
  }
  notifIdx = (notifIdx + 1) % notifItems.length;
}
if (notifItems.length) setInterval(pulseNotif, 2000);

/* ---- SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- FEATURE CARD HOVER GLOW ---- */
document.querySelectorAll('.feature-card, .testi-card, .step-card, .pricing-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    const bg = card.querySelector('.feature-card-bg');
    if (bg) bg.style.background = \`radial-gradient(circle at \${x}% \${y}%, rgba(99,102,241,0.1), transparent 60%)\`;
  });
  card.addEventListener('mouseleave', () => {
    const bg = card.querySelector('.feature-card-bg');
    if (bg) bg.style.background = '';
  });
});

/* ---- PARALLAX ON HERO BLOBS ---- */
const blobs = document.querySelectorAll('.blob');
window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
  blobs.forEach((blob, i) => {
    const speed = 0.05 + i * 0.02;
    blob.style.transform = \`translateY(\${scroll * speed}px)\`;
  });
}, { passive: true });

/* ---- MINI BAR ANIMATION ---- */
document.querySelectorAll('.mini-bar').forEach((bar, i) => {
  bar.style.setProperty('--i', i);
});

/* ---- NAV CTA GLOW PULSE ---- */
const navCta = document.getElementById('navCta');
if (navCta) {
  setInterval(() => {
    navCta.style.boxShadow = '0 0 30px rgba(99,102,241,0.7)';
    setTimeout(() => { navCta.style.boxShadow = ''; }, 800);
  }, 4000);
}

/* ---- DASHBOARD LIVE UPDATE SIMULATION ---- */
function randomBetween(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
setInterval(() => {
  const statVals = document.querySelectorAll('.mock-stat-val');
  if (statVals.length) {
    const idx = randomBetween(0, statVals.length - 1);
    const current = parseInt(statVals[idx].textContent.replace(/,/g,''));
    const change  = randomBetween(1, 5);
    statVals[idx].textContent = (current + change).toLocaleString();
    statVals[idx].style.color = '#10b981';
    setTimeout(() => { statVals[idx].style.color = ''; }, 600);
  }
}, 3000);

/* ---- NOTIFICATION LIVE FEED ---- */
const feedItems = document.querySelectorAll('.mock-feed-item');
const feedMessages = [
  ['#6366f1', 'Connected', 'green-badge'],
  ['#a855f7', 'DM Sent', 'purple-badge'],
  ['#22d3ee', 'Replied ✓', 'blue-badge'],
  ['#10b981', 'Converted!', 'green-badge'],
];
let feedRotate = 0;
setInterval(() => {
  if (!feedItems.length) return;
  const item  = feedItems[feedRotate % feedItems.length];
  const msg   = feedMessages[Math.floor(Math.random() * feedMessages.length)];
  const avatar = item.querySelector('.mock-avatar');
  const badge  = item.querySelector('.mock-badge');
  if (avatar) avatar.style.background = msg[0];
  if (badge)  { badge.className = 'mock-badge ' + msg[2]; }
  item.style.opacity = '0.5';
  setTimeout(() => { item.style.opacity = '1'; }, 200);
  feedRotate++;
}, 2500);

console.log('%c OutreachOS 🚀 ', 'background: linear-gradient(135deg,#6366f1,#a855f7); color:#fff; padding:6px 10px; border-radius:6px; font-weight:700; font-size:14px;');
`}
      </Script>
    </>
  );
}
