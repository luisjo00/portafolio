// El español vive en index.html. Aquí está el inglés y el cambio de idioma.
// ?lang=en abre la página directamente en inglés.
const EN = {
  _titulo: 'Luis Rodríguez: AI automation and web development',
  _descripcion: 'Portfolio of Luis Rodríguez. Two products of his own in production, built with AI agents: a payment announcer for shops and an online store with automatic delivery.',
  saltar: 'Skip to content',
  nav: 'Sections',
  idioma: 'Language',
  nav_otros: 'Other work',
  nav_como: 'How I work',
  nav_contacto: 'Contact',
  h1: 'I build software with AI agents, ship it, and answer for it when it breaks.',
  intro1: 'I have worked in the field in telecommunications, from 2021 to 2023 and since 2024, installing and moving home services in Cúcuta, Colombia. I hold a vocational Systems Technician diploma from SENA, Colombia’s national training service (2018). I taught myself to build software with AI agents, and today I run two products of mine: an app that says out loud the payments a shop receives, and an online store that charges and delivers by itself.',
  intro2: 'I’m looking for remote work in AI automation, web development, or technical support and operations. Full time, part time or contract.',
  d1t: 'Location', d1: 'Cúcuta, Colombia (UTC−5)',
  d2t: 'Spanish', d2: 'Native',
  d3t: 'English', d3: 'Written: I read and write it, but I can’t hold spoken meetings',
  d5t: 'Education', d5: 'Systems Technician, SENA',
  d4t: 'Contact',
  t_problema: 'Problem', t_construi: 'What I built', t_hecho: 'How it works', t_evidencia: 'Evidence', t_fallo: 'A bug and its fix',
  dg_entra: 'In', dg_procesa: 'Processing', dg_sale: 'Out',

  lh_bajada: 'Online store for digital products with automatic payment and delivery. It sells on the web and on WhatsApp.',
  lh_f1: 'My own project, in production', lh_f2: 'Since June 2026',
  lh_alt1: 'A customer guide on a computer, with the store menu and a table to fill in.',
  lh_alt2: 'The same guide seen on a phone.',
  lh_cap1: 'A customer guide on a computer and on a phone. Cropped screenshots of the site, December 26, 2026. The store is in Spanish.',
  lh_p1: 'Selling digital products by hand means checking whether the payment arrived, finding the access details, sending them over chat, remembering when they expire and giving every customer the same answers, at any hour. One person can’t keep up, and a slip costs money: you deliver something nobody paid for, or you charge for something that never arrives.',
  lh_c1: 'The whole store: catalog, online payment, automatic delivery and admin panel.',
  lh_c2: 'A WhatsApp bot with AI that quotes, sells and delivers inside the chat, and hands the conversation to a person when needed.',
  lh_c3: 'Browser robots that place orders and renewals on third-party websites, step by step, as a person would.',
  lh_c4: 'An Android app to answer the chats from a phone.',
  lh_c5: 'An MCP server that lets an AI agent check how the operation is going. It doesn’t move money or write to customers.',
  lh_dg: 'LuHome architecture',
  lh_g1t: 'Web store', lh_g1: 'Next.js, React, TypeScript',
  lh_g2: 'Bot in n8n with OpenAI',
  lh_g3t: 'Payment gateway', lh_g3: 'Reports each charge',
  lh_g4t: 'Core application', lh_g4: 'Orders, prices, payments and delivery',
  lh_g5: 'Supabase, 207 migrations',
  lh_g6t: 'Queue and robots', lh_g6: 'Node.js and Playwright',
  lh_g7t: 'Customer delivery', lh_g7: 'By email, web or chat',
  lh_g8t: 'Panel and Android app', lh_g8: 'To answer and review',
  lh_g9t: 'Telegram alerts', lh_g9: 'When something needs a person',
  lh_g10: 'The application runs on a Linux server I manage, with Docker and Cloudflare Tunnel. The database is backed up every 6 hours.',
  lh_h1: 'The AI model does the talking but doesn’t set prices: the server reads them again from the current list on every order. And if a robot can’t tell whether a purchase went through, it doesn’t repeat it. It leaves it for a person to review.',
  lh_n1: '30,323', lh_e1: 'automated tests passing, across 911 files, in the run of December 26, 2026',
  lh_n2: '2,311', lh_e2: 'commits since June 11, 2026',
  lh_e3: 'numbered database migrations',
  lh_n4: 'Sep 17, 2026', lh_e4: 'first real WhatsApp sale delivered in the same chat',
  lh_alt3: 'Checkout page with the order total, the customer’s email and the button to pay online.',
  lh_cap2: 'Checkout page, cropped. The screenshot stops before payment: no order was created.',
  lh_x1: 'People write on WhatsApp in pieces: “hi”, “good morning”, “how much is it”. At first the bot answered each piece separately. Now it waits for a short silence, joins the messages and replies once, with a cap for people who never stop typing.',
  lh_x2: 'The wait started at 12 seconds. I measured the conversations and only 5.7% of messages came between 8 and 12.5 seconds after the previous one, so I lowered it to 8.',

  kk_bajada: 'An Android phone on the counter reads the bank’s notification and says the payment out loud. The owner sees the sales on a web dashboard.',
  kk_f1: 'My own project, in free beta with real payments', kk_f2: 'Since September 2026',
  kk_alt1: 'KlinKlin dashboard: the latest payment in very large type, the day’s total and the list of payments, each marked “Sonó” (announced).',
  kk_alt2: 'Sales screen on a phone, with bars per hour and totals per bank.',
  kk_cap1: 'The real dashboard, running on my computer with made-up data. The product is in Spanish.',
  kk_p1: 'In Colombia many people pay in shops with a transfer from their phone. Whoever is serving has to stop, open the bank app and look for the payment, or trust the screenshot they are shown. If the owner has the phone with the bank app, the employee can’t even check.',
  kk_c1: 'The Android app that listens for bank notifications and says them in a clear voice.',
  kk_c2: 'The server that decides whether a notification is a payment, avoids duplicates and keeps every doubtful case for review.',
  kk_c3: 'The live dashboard, with sales per hour, per bank and a daily report that downloads for Excel.',
  kk_c4: 'Signed notifications to other systems: that is how LuHome, my online store, learns about a transfer without anyone checking the bank.',
  kk_dg: 'KlinKlin architecture',
  kk_g1t: 'Bank notification', kk_g1: 'Push or SMS',
  kk_g2t: 'Android app', kk_g2: 'Kotlin, retries when offline',
  kk_g3t: 'Fixed rules', kk_g3: 'Fastify and TypeScript. A single function authorizes the voice',
  kk_g4: 'Prisma, 16 migrations',
  kk_g5t: 'Voice at the counter', kk_g5: '“Fifty thousand pesos”, in Spanish',
  kk_g6t: 'Live dashboard', kk_g6: 'React and WebSocket',
  kk_g7t: 'Other systems', kk_g7: 'Signed webhooks',
  kk_g8: 'A watchdog checks the server, the database and the phones every minute, and writes to me on Telegram when something goes down and when it comes back.',
  kk_h1: 'Here AI decides nothing. If the speaker announced a payment that never happened, the shop would give goods away. So it only speaks when a written, tested rule recognizes the payment. Everything else stays silent, waiting for review.',
  kk_e1: 'server tests passing on GitHub Actions on December 25, 2026, plus those of the dashboard, the Android app and the scripts',
  kk_e2: 'sample notifications to test the rules, either real and anonymized or made up; 31 are traps that must stay silent',
  kk_e3: 'commits since September 6, 2026',
  kk_n4: 'Dec 24, 2026', kk_e4: 'latest test restore of a database backup: it matched production',
  kk_alt3: 'Daily report with the total, the comparison with other days and the payments per bank.',
  kk_cap2: 'Daily report, with made-up data.',
  kk_x1: 'Several screens said whether the phone on the counter was listening, and each one worked it out with its own limits. The dashboard also relied on the clock of the shop’s computer: if that was wrong, it showed a healthy phone in red.',
  kk_x2: 'I moved that decision to a single file on the server, and the dashboard now only displays it. I also set the tests to run by themselves on every change, because their absence is what let the bug through.',

  o_t: 'Other work',
  o1t: 'WhatsApp bot with AI',
  o1a: 'This is LuHome’s salesperson. It looks up catalog, prices and orders with server tools, puts the order together and delivers in the chat. When a person takes over a conversation, the bot goes quiet in that chat so the two never talk at once.',
  o1b: 'n8n, OpenAI, WhatsApp Cloud API, PostgreSQL',
  o2t: 'Browser robots',
  o2a: 'They do on a web page what a person would do. They work from a queue. If the site fails, they wait longer before each retry, from 5 seconds up to 10 minutes, and a failing order doesn’t hold up the ones behind it. If failures keep coming, the robot stops and sends an alert.',
  o2b: 'Playwright, Node.js, PM2',
  o3t: 'Automation for field technicians',
  o3a: 'It came out of my own job. The technician sends the work order on Telegram; AI reads it, the bot asks for whatever is missing and a robot enters it in the portal. Safety forms are always confirmed by the technician. It is in production, offered by subscription, and has 272 test files.',
  o3b: 'Python, Node.js, Playwright, Claude API, Telegram',

  w_t: 'How I work',
  w1t: 'I direct AI agents',
  w1: 'I use Claude Code. Most of the code is written by the agents, not by me by hand. My part is understanding the problem, deciding what gets built, splitting it into tasks and giving precise instructions. In LuHome I have 13 agents with a defined job, such as review, database and deployment.',
  w2t: 'I review and test',
  w2: 'An agent saying it’s done isn’t enough. I ask for tests, look at the result running and correct it. Automatic checks go over style and types, and block a commit that contains a key.',
  w3t: 'I deploy with a way back',
  w3: 'Every delicate change comes with a prior backup and a written way to undo it. New features usually ship with a switch, so I can turn them off without deploying again.',
  w4t: 'I run what I build',
  w4: 'There is monitoring, alerts and backups. When something fails I fix it, and I write down what happened and which test keeps it from happening again.',
  w5t: 'The code',
  w5: 'The repositories are private because they handle payments and customer data. Code available in an interview.',

  c_t: 'Contact',
  c1: 'Write to me in Spanish or English. In writing, I answer in both.',
  c_correo: 'Email',
  pie: 'Trademarks shown in the screenshots belong to their owners.',
};

const partes = [
  ...[...document.querySelectorAll('[data-i]')].map((el) => ({ clave: el.dataset.i, poner: (t) => { el.textContent = t; }, es: el.textContent })),
  ...[...document.querySelectorAll('[data-i-alt]')].map((el) => ({ clave: el.dataset.iAlt, poner: (t) => { el.alt = t; }, es: el.alt })),
  ...[...document.querySelectorAll('[data-i-aria]')].map((el) => ({ clave: el.dataset.iAria, poner: (t) => el.setAttribute('aria-label', t), es: el.getAttribute('aria-label') })),
];
const descripcion = document.querySelector('meta[name="description"]');
partes.push(
  { clave: '_titulo', poner: (t) => { document.title = t; }, es: document.title },
  { clave: '_descripcion', poner: (t) => { descripcion.content = t; }, es: descripcion.content },
);

function ponerIdioma(lang) {
  document.documentElement.lang = lang;
  for (const p of partes) p.poner(lang === 'en' ? (EN[p.clave] ?? p.es) : p.es);
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
}

for (const b of document.querySelectorAll('[data-lang]')) {
  b.addEventListener('click', () => {
    ponerIdioma(b.dataset.lang);
    const u = new URL(location.href);
    if (b.dataset.lang === 'en') u.searchParams.set('lang', 'en');
    else u.searchParams.delete('lang');
    try { history.replaceState(null, '', u); } catch { /* al abrir el archivo sin servidor */ }
  });
}
if (new URLSearchParams(location.search).get('lang') === 'en') ponerIdioma('en');
