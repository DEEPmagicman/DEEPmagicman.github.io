'use strict';
// Enhancement only: all portfolio content remains available without JavaScript.
document.documentElement.classList.add('js');
const revealNodes = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealNodes.forEach(node => observer.observe(node));
} else revealNodes.forEach(node => node.classList.add('is-visible'));

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width: 651px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

let toastTimer;
function notify(message) {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer); toast.textContent = message; toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3600);
}

document.querySelectorAll('[data-demo]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-demo]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('[data-panel]').forEach(panel => { panel.hidden = panel.dataset.panel !== button.dataset.demo; });
  });
});
const saveButton = document.querySelector('#demo-save');
saveButton.setAttribute('aria-pressed', 'false');
saveButton.addEventListener('click', () => {
  const saved = saveButton.getAttribute('aria-pressed') !== 'true';
  saveButton.setAttribute('aria-pressed', String(saved));
  saveButton.textContent = saved ? 'A little inspiration, saved. ✓' : 'Save a little inspiration +';
  notify(saved ? 'A small interaction. A little delight.' : 'Ready for your next bit of inspiration.');
});
const payButton = document.querySelector('#demo-pay');
let paymentReset;
payButton.addEventListener('click', () => {
  clearTimeout(paymentReset);
  payButton.textContent = 'Demo complete ✓';
  notify('Just an interface study. No payment was made.');
  paymentReset = setTimeout(() => { payButton.textContent = 'Try the payment demo'; }, 3000);
});
const connectButton = document.querySelector('#demo-connect');
connectButton.addEventListener('click', () => {
  const offline = connectButton.getAttribute('aria-pressed') !== 'true';
  connectButton.setAttribute('aria-pressed', String(offline));
  connectButton.textContent = offline ? 'Reconnect' : 'Go offline';
  document.querySelector('#offline-status').textContent = offline ? 'Offline. Your saved library is still here.' : 'Saved locally. Ready when you are.';
  notify(offline ? 'Offline demo: your saved content stays available.' : 'Back online. Ready to sync.');
});

const projects = {
  mysevakart: {
    title: 'MySevaKart', subtitle: 'Connecting shopping, store operations, and delivery for the Mayapur community.',
    context: 'A community commerce ecosystem for Mayapur’s devotees, residents, and visitors, with separate Customer, Admin, and Rider applications.',
    contributionHeading: 'The three connected experiences',
    contributions: ['Customer: browse groceries and daily essentials, place orders, and follow order status.', 'Admin: manage products, availability, incoming orders, and delivery coordination.', 'Rider: receive assigned orders, navigate pickup and delivery, and update delivery status.'],
    focus: 'Three roles, one order journey. The customer experience connects with the store’s operational workflow and the rider’s delivery workflow. Each experience focuses on its own role while supporting the same community.',
    attribution: 'One ecosystem serving the Mayapur community. App capabilities are described in the official listings.',
    links: [
      { label: 'Customer app', url: 'https://apps.apple.com/in/app/mysevakart-mayapur/id6794259586' },
      { label: 'Admin app', url: 'https://apps.apple.com/in/app/mysevakart-admin/id6793419863' },
      { label: 'Rider app', url: 'https://apps.apple.com/in/app/mysevakart-rider/id6794230112' }
    ]
  },
  facetimeme: {
    title: 'FaceTimeMe', subtitle: 'Video calling, real-time data, and backend support across platforms.',
    context: 'An application with video-calling functionality and user flows supported by Firebase.',
    contributions: ['Developed video-calling functionality using Agora and VoIP.', 'Used Firebase Firestore and Realtime Database to manage user flows.', 'Integrated Firebase Cloud Functions using Node.js for cross-platform token generation.'],
    focus: 'My contribution connected the native calling experience with real-time data and supporting backend functions.'
  },
  cozie: {
    title: 'Cozie', subtitle: 'Native Apple Watch development and HealthKit synchronization.',
    context: 'An Apple Watch experience connected with a companion application.',
    contributions: ['Developed a native Apple Watch application using a Swift app extension.', 'Integrated HealthKit to synchronize data with the application.'],
    focus: 'This work extended the application into the Apple Watch ecosystem and connected it with HealthKit data.'
  },
  basidiamed: {
    title: 'BasidiaMed', subtitle: 'Interactive web content and native course-purchase functionality.',
    context: 'An iOS application with web-based interactive experiences and purchasable courses.',
    contributions: ['Developed web-based interactive functionality inside a native WebView.', 'Integrated App Store in-app purchases for course purchases.'],
    focus: 'My contribution brought together embedded web experiences and native App Store purchasing.'
  },
  speakeasy: {
    title: 'Speakeasy', subtitle: 'My main project. Team leadership, client collaboration, and hands-on iOS engineering.',
    context: 'A connected hospitality ecosystem spanning the Speakeasy: Events & IRL consumer app, Speakeasy Manager, an App Clip for on-the-go ordering, and the web platform.',
    contributions: ['Built the consumer app, Manager app, and App Clip.', 'Led the team and worked closely with the client.', 'Helped clarify product flows and guide web and backend structure with the team.', 'Implemented payment and in-person payment experiences, including Stripe card payments, native Apple Pay, and Stripe Terminal capabilities such as Tap to Pay-related functionality.', 'Worked on App Clips, Universal Links, and Apple Wallet integrations.', 'Contributed to real-time data synchronization across application flows.', 'Implemented single sign-on involving Okta, Auth0, and SAML.', 'Worked on app performance and application-size optimization.'],
    focus: 'My role connected client conversations, team decisions, and implementation. I helped align product flows and web/backend structure while contributing directly to the native app, payments, and Apple platform integrations.',
    links: [
      { label: 'Consumer app', url: 'https://apps.apple.com/in/app/speakeasy-events-irl/id1642351956' },
      { label: 'Manager app', url: 'https://apps.apple.com/in/app/speakeasy-manager/id6443429728' },
      { label: 'Web platform', url: 'https://www.speakeasygo.com' }
    ]
  },
  confirmtkt: {
    title: 'ConfirmTkt', subtitle: 'iOS contributions to booking workflows, payment integration, and app performance.',
    context: 'A train-booking product with API-driven data workflows and payment interactions.',
    contributions: ['Implemented REST API-driven create, read, update, and delete workflows.', 'Integrated PayU payment flows, including UPI.', 'Worked on performance improvements, memory usage, and application-size optimization.'],
    focus: 'My work combined API integration and payment flows with attention to the resource constraints of a mobile application.',
    url: 'https://apps.apple.com/in/app/confirmtkt-train-booking-app/id1037974704'
  },
  kukufm: {
    title: 'Kuku FM', subtitle: 'iOS contributions to iPad interfaces and offline listening.',
    context: 'An audio-content experience that needs to work across devices and beyond a continuous internet connection.',
    contributions: ['Worked on iPad UI enhancements.', 'Contributed to local offline-download functionality using Core Data.'],
    focus: 'My contribution focused on adapting the interface for iPad and supporting locally stored content for offline use.',
    url: 'https://apps.apple.com/in/app/kuku-fm-audiobooks-stories/id1551919780'
  }
};
const dialog = document.querySelector('#project-dialog');
let dialogTrigger;
function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  dialogTrigger = trigger;
  // All values below are authored locally, never visitor-supplied.
  document.querySelector('#dialog-content').innerHTML = `<h2 id="dialog-title" class="dialog-title">${project.title}</h2><p class="dialog-subtitle">${project.subtitle}</p><div class="dialog-block"><h3>The product context</h3><p>${project.context}</p></div><div class="dialog-block"><h3>${project.contributionHeading || 'My contribution'}</h3><ul>${project.contributions.map(item => `<li>${item}</li>`).join('')}</ul></div><div class="dialog-block"><h3>Engineering focus</h3><p>${project.focus}</p></div><div class="dialog-footer"><p>${project.attribution || 'Team contribution at Square Infosoft. The app is the work of a wider product team.'}</p>${project.links ? `<div class="dialog-product-links">${project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener" class="button button-dark">${link.label}</a>`).join('')}</div>` : `<a href="${project.url || 'mailto:deepgandhi999@gmail.com'}" ${project.url ? 'target="_blank" rel="noopener"' : ''} class="button button-dark">${project.url ? 'View on the App Store' : 'Talk about this work'}</a>`}</div>`;
  dialog.classList.remove('is-closing');
  dialog.showModal();
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project, button)));
let dialogClosing = false;
function closeProject() {
  if (!dialog.open || dialogClosing) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dialog.close(); return; }
  dialogClosing = true;
  dialog.classList.add('is-closing');
  const finish = () => { if (dialog.open) dialog.close(); };
  const animation = dialog.animate([
    { opacity: 1, transform: 'translateY(0) scale(1)' },
    { opacity: 0, transform: 'translateY(12px) scale(.98)' }
  ], { duration: 220, easing: 'cubic-bezier(.4, 0, 1, 1)' });
  animation.finished.then(finish, finish);
}
document.querySelector('#close-dialog').addEventListener('click', closeProject);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});
dialog.addEventListener('close', () => { dialogClosing = false; dialog.classList.remove('is-closing'); if (dialogTrigger) dialogTrigger.focus(); });

const email = 'deepgandhi999@gmail.com';
document.querySelector('#copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(email); notify('Email copied. Let’s start a conversation.'); }
  catch { notify('You can reach me at ' + email); }
});
function updateTime() {
  const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  document.querySelector('#local-time').textContent = `${time} IST`;
}
updateTime(); setInterval(updateTime, 60000);
document.querySelector('#year').textContent = new Date().getFullYear();

// Pointer-local glow: no tracking on touch, no scroll listener, no animation loop at rest.
const glowQuery = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const glowTargets = document.querySelectorAll('.glow-card, .store-project, .project-small');
function trackGlow(event) {
  if (!glowQuery.matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
  card.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
}
glowTargets.forEach(card => card.addEventListener('pointermove', trackGlow, { passive: true }));

// Animate the optional interests without changing native disclosure semantics.
const favorites = document.querySelector('.favorites');
const favoritesBody = favorites.querySelector('.favorites-body');
let favoritesAnimation;
let favoritesOpening = favorites.open;
favorites.querySelector('summary').addEventListener('click', event => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    favoritesOpening = !favorites.open;
    return;
  }
  event.preventDefault();
  const opening = !favoritesOpening;
  favoritesOpening = opening;
  const currentHeight = favorites.open ? favoritesBody.getBoundingClientRect().height : 0;
  if (favoritesAnimation) favoritesAnimation.cancel();
  if (opening) favorites.open = true;
  const targetHeight = opening ? favoritesBody.scrollHeight : 0;
  favoritesAnimation = favoritesBody.animate([
    { height: `${currentHeight}px`, opacity: currentHeight ? 1 : 0 },
    { height: `${targetHeight}px`, opacity: opening ? 1 : 0 }
  ], { duration: opening ? 420 : 300, easing: opening ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.4,0,1,1)' });
  favoritesAnimation.onfinish = () => { if (!opening) favorites.open = false; favoritesAnimation = null; };
});

// A quiet December-only snowfall, omitted when reduced motion is preferred.
const snowMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function updateSeasonalSnow() {
  const month = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', month: 'numeric' }).format(new Date());
  const existing = document.querySelector('.seasonal-snow');
  if (month !== '12' || snowMotion.matches) {
    if (existing) existing.remove();
    return;
  }
  if (existing) return;
  const layer = document.createElement('div');
  layer.className = 'seasonal-snow';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 20; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.setProperty('--snow-x', `${(i * 37 + 7) % 100}%`);
    flake.style.setProperty('--snow-size', `${3 + (i % 3)}px`);
    flake.style.setProperty('--snow-duration', `${18 + (i * 7 % 15)}s`);
    flake.style.setProperty('--snow-delay', `${-(i * 3 % 28)}s`);
    flake.style.setProperty('--snow-drift', `${i % 2 ? 22 : -20}px`);
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
}
updateSeasonalSnow();
snowMotion.addEventListener('change', updateSeasonalSnow);

// A small, optional change of light in the after-hours illustration.
const sceneToggle = document.querySelector('#scene-toggle');
sceneToggle.addEventListener('click', () => {
  const evening = sceneToggle.getAttribute('aria-pressed') !== 'true';
  sceneToggle.setAttribute('aria-pressed', String(evening));
  document.querySelector('.quiet-hills').dataset.scene = evening ? 'evening' : 'day';
  document.querySelector('#scene-caption').textContent = evening ? 'An evening in the hills' : 'A little escape to the hills';
  sceneToggle.innerHTML = evening ? 'Bring back the daylight <span aria-hidden="true">☀</span>' : 'Bring on the evening <span aria-hidden="true">☾</span>';
});

// Touch and keyboard visitors can reveal the same color as hover.
const colorToggle = document.querySelector('#color-toggle');
colorToggle.addEventListener('click', () => {
  const colored = colorToggle.getAttribute('aria-pressed') !== 'true';
  colorToggle.setAttribute('aria-pressed', String(colored));
  document.querySelector('.quiet-hills').classList.toggle('color-revealed', colored);
  colorToggle.innerHTML = colored ? 'Show sketch <span aria-hidden="true">✳</span>' : 'Reveal color <span aria-hidden="true">✳</span>';
});

// Reveal a small area of color where a mouse or pen moves over the art.
const hillsArt = document.querySelector('.quiet-hills-art');
const pointerReveal = window.matchMedia('(hover: hover) and (pointer: fine)');
hillsArt.addEventListener('pointermove', event => {
  if (!pointerReveal.matches || event.pointerType === 'touch') return;
  const rect = hillsArt.getBoundingClientRect();
  hillsArt.style.setProperty('--reveal-x', `${event.clientX - rect.left}px`);
  hillsArt.style.setProperty('--reveal-y', `${event.clientY - rect.top}px`);
  hillsArt.classList.add('is-revealing');
}, { passive: true });
hillsArt.addEventListener('pointerleave', () => hillsArt.classList.remove('is-revealing'));

// Follow the system until the visitor chooses a theme; remember explicit choices.
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('.theme-toggle');
const themeSystemButton = document.querySelector('.theme-system');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function activeTheme() { return document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'); }
function updateThemeControls() {
  const theme = activeTheme();
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
  themeSystemButton.hidden = !document.documentElement.dataset.theme;
  themeMeta.content = theme === 'dark' ? '#13251e' : '#f7f9f6';
}
function changeTheme(next, origin) {
  const apply = () => {
    if (next === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try { if (next === 'system') localStorage.removeItem('portfolio-theme'); else localStorage.setItem('portfolio-theme', next); } catch (e) {}
    updateThemeControls();
  };
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return; }
  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.documentElement.style.setProperty('--theme-x', `${x}px`);
  document.documentElement.style.setProperty('--theme-y', `${y}px`);
  document.documentElement.style.setProperty('--theme-radius', `${radius}px`);
  document.startViewTransition(apply);
}
themeButton.addEventListener('click', () => changeTheme(activeTheme() === 'dark' ? 'light' : 'dark', themeButton));
themeSystemButton.addEventListener('click', () => changeTheme('system', themeSystemButton));
systemTheme.addEventListener('change', updateThemeControls);
updateThemeControls();
