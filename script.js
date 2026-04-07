/* ============================================================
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
  p.style.cssText = `
    position: absolute;
    width: ${size}px; height: ${size}px;
    border-radius: 50%;
    left: ${x}%;
    bottom: -10px;
    background: rgba(${Math.random() > 0.5 ? '99,102,241' : '168,85,247'}, ${Math.random() * 0.6 + 0.2});
    box-shadow: 0 0 ${size * 3}px rgba(99,102,241,0.5);
    animation: particleRise ${duration}s ${delay}s linear infinite;
    pointer-events: none;
  `;
  particlesContainer.appendChild(p);
}
// Add keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes particleRise {
    0%   { transform: translateY(0) translateX(0); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 0.5; }
    100% { transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? 60 : -60}px); opacity: 0; }
  }
`;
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
          bar.style.transition = `max-width 1.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.12}s`;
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
    if (bg) bg.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(99,102,241,0.1), transparent 60%)`;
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
    blob.style.transform = `translateY(${scroll * speed}px)`;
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
