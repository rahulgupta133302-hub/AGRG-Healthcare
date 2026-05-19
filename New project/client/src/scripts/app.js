const site = {
  name: 'AGRG Healthcare',
  phone: '8168335776',
  email: 'contact@agrghealthcare.demo',
  address: 'S Kenmore Avenue, Los Angeles, California 90005',
  socials: ['LinkedIn', 'Facebook', 'Twitter']
};

const rcmServices = [
  {
    title: 'Medical Billing',
    summary: 'Clean claim submission, payment posting, denial tracking, and AR follow-up for steady cash flow.',
    metric: '98%',
    detail: 'First-pass clean claim target',
    slug: 'billing'
  },
  {
    title: 'Medical Coding',
    summary: 'ICD-10, CPT, and HCPCS coding support with compliance-first reviews and specialty awareness.',
    metric: '24h',
    detail: 'Priority coding turnaround',
    slug: 'coding'
  },
  {
    title: 'Claim Processing',
    summary: 'End-to-end claim scrubbing, payer submission, rejection handling, and reimbursement tracking.',
    metric: '35%',
    detail: 'Lower denial leakage',
    slug: 'claims'
  },
  {
    title: 'RCM Consulting',
    summary: 'Workflow audits, payer trend analysis, staff process maps, and reporting for stronger margins.',
    metric: '12+',
    detail: 'Operational checkpoints',
    slug: 'consulting'
  }
];

const itServices = [
  {
    title: 'Web Development',
    summary: 'Responsive websites, portals, landing pages, and dashboards for healthcare practices and service teams.'
  },
  {
    title: 'UI/UX Designing',
    summary: 'Clear patient and staff workflows, intuitive forms, practical screens, and accessible layouts.'
  },
  {
    title: 'SEO Services',
    summary: 'Local visibility, technical SEO, content structure, and performance tuning for practice growth.'
  },
  {
    title: 'App Development',
    summary: 'Appointment, reporting, intake, and internal workflow apps built around real operational needs.'
  }
];

const team = [
  {
    name: 'Rahul Kumar',
    role: 'Doctor',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Laksh',
    role: 'Doctor',
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Yashu Kapil',
    role: 'Account Manager - US Domain',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80'
  }
];

const ehrPlatforms = [
  'AdvancedMD',
  'Allscripts',
  'Cerner',
  'eClinicalWorks',
  'Epic',
  'Kareo',
  'Meditech',
  'NextGen',
  'OpenEMR',
  'Practice Fusion',
  'WebMD'
];

const posts = [
  {
    title: 'How denial patterns reveal billing leakage',
    tag: 'RCM',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'HIPAA-aware workflows for remote billing teams',
    tag: 'Compliance',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Digital tools that make revenue cycles visible',
    tag: 'Technology',
    image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=80'
  }
];

const faqs = [
  ['What services does this dummy site show?', 'It presents medical billing, coding, claim processing, RCM consulting, web development, UI/UX, SEO, and app development.'],
  ['Is this connected to a real backend?', 'The Node.js server serves the website. Forms are demo interactions and store no production data.'],
  ['Can the design be customized?', 'Yes. Colors, copy, sections, images, service names, and contact details can be changed in the CSS and JavaScript files.'],
  ['Does it work on mobile?', 'Yes. The layout uses responsive grids, mobile navigation, and flexible cards for phone, tablet, and desktop screens.']
];

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

function html(strings, ...values) {
  return strings.reduce((result, chunk, index) => result + chunk + (values[index] ?? ''), '');
}

function serviceCard(service, index) {
  return html`
    <article class="service-card" id="${service.slug || `it-${index}`}">
      <span class="card-index">${String(index + 1).padStart(2, '0')}</span>
      <h3>${service.title}</h3>
      <p>${service.summary}</p>
      ${service.metric ? `<div class="service-metric"><strong>${service.metric}</strong><span>${service.detail}</span></div>` : ''}
      <a class="text-link" href="contact.html">Request details</a>
    </article>
  `;
}

function personCard(person) {
  return html`
    <article class="person-card">
      <img src="${person.image}" alt="${person.name}">
      <div>
        <h3>${person.name}</h3>
        <p>${person.role}</p>
      </div>
    </article>
  `;
}

function postCard(post) {
  return html`
    <article class="post-card">
      <img src="${post.image}" alt="${post.title}">
      <div>
        <span>${post.tag}</span>
        <h3>${post.title}</h3>
        <a class="text-link" href="faq.html">Read insight</a>
      </div>
    </article>
  `;
}

function buildLayout() {
  document.body.insertAdjacentHTML('afterbegin', html`
    <header class="topbar">
      <div class="container topbar-inner">
        <span>${site.phone}</span>
        <span>${site.email}</span>
        <span>HIPAA-aware demo workflow</span>
      </div>
    </header>
    <header class="navbar">
      <div class="container nav-inner">
        <a class="brand" href="index.html" aria-label="${site.name} home">
          <span class="brand-mark">AH</span>
          <span>${site.name}</span>
        </a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="nav-links" id="navLinks">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="products.html">Services</a>
          <a href="faq.html">FAQ</a>
          <a href="contact.html">Contact</a>
        </nav>
        <a class="btn btn-primary nav-cta" href="contact.html">Get Solution</a>
      </div>
    </header>
  `);

  document.body.insertAdjacentHTML('beforeend', html`
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <a class="brand footer-brand" href="index.html"><span class="brand-mark">AH</span><span>${site.name}</span></a>
          <p>Dummy healthcare service website inspired by RCM and digital solution companies.</p>
          <div class="social-row">${site.socials.map((item) => `<a href="#">${item}</a>`).join('')}</div>
        </div>
        <div>
          <h3>Overview</h3>
          <a href="about.html">About Us</a>
          <a href="products.html">Services</a>
          <a href="faq.html">FAQ</a>
          <a href="contact.html">Contact Us</a>
        </div>
        <div>
          <h3>Services</h3>
          ${rcmServices.slice(0, 4).map((service) => `<a href="products.html#${service.slug}">${service.title}</a>`).join('')}
        </div>
        <div>
          <h3>Contact</h3>
          <p>${site.address}</p>
          <p>${site.phone}</p>
          <p>${site.email}</p>
          <form class="newsletter-form" id="newsletterForm">
            <input type="email" placeholder="Email address" aria-label="Email address" required>
            <button class="btn btn-light">Subscribe</button>
          </form>
        </div>
      </div>
      <div class="container copyright">Copyright 2026 AGRG Healthcare Pvt Ltd. Demo website. All Rights Reserved.</div>
    </footer>
    <div class="toast-wrap" id="toastWrap"></div>
  `);

  bindLayoutEvents();
}

function bindLayoutEvents() {
  qs('#navToggle')?.addEventListener('click', () => {
    const links = qs('#navLinks');
    const open = links.classList.toggle('active');
    qs('#navToggle').setAttribute('aria-expanded', String(open));
  });

  qs('#newsletterForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast('Newsletter subscription captured for the demo.');
  });
}

function toast(message) {
  const wrap = qs('#toastWrap');
  const item = document.createElement('div');
  item.className = 'toast';
  item.textContent = message;
  wrap.appendChild(item);
  setTimeout(() => item.remove(), 3200);
}

function renderHome(root) {
  root.innerHTML = html`
    <section class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="container hero-content">
        <div class="hero-copy">
          <span class="eyebrow">We're The Best</span>
          <h1>Comprehensive Medical Billing Solutions for Your Practice</h1>
          <p>Streamline billing, coding, claims, compliance, and digital operations with a focused RCM support team.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="products.html">View Services</a>
            <a class="btn btn-secondary" href="contact.html">Talk to Consultant</a>
          </div>
        </div>
        <div class="hero-panel">
          <strong>0+</strong>
          <span>Years Experience in RCM services</span>
          <p>Built as a dummy layout that can be converted into a real business website.</p>
        </div>
      </div>
    </section>
    ${renderServiceOverview()}
    ${renderAboutBand()}
    ${renderTechnology()}
    ${renderItSolutions()}
    ${renderCompliance()}
    ${renderCareersBand()}
    ${renderBlog()}
  `;
}

function renderServiceOverview() {
  return html`
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow dark">Popular Service</span>
          <h2>We provide the Best RCM solution services</h2>
        </div>
        <div class="service-grid">${rcmServices.map(serviceCard).join('')}</div>
      </div>
    </section>
  `;
}

function renderAboutBand() {
  return html`
    <section class="section about-band">
      <div class="container split">
        <div class="image-stack">
          <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1100&q=80" alt="Healthcare billing team reviewing reports">
          <div class="floating-note">
            <strong>RCM Consultant</strong>
            <span>Technical Specialist</span>
          </div>
        </div>
        <div class="content-block">
          <span class="eyebrow dark">About Company</span>
          <h2>The trustworthy RCM company for your business goals.</h2>
          <p>Welcome to ${site.name}, a dummy healthcare services brand focused on medical billing, claims support, coding quality, and technology solutions. The layout gives practices a clean way to understand services and request help.</p>
          <div class="feature-list">
            <span>Dedicated account support</span>
            <span>Denial and AR follow-up</span>
            <span>Reporting ready workflows</span>
          </div>
          <a class="btn btn-primary" href="about.html">Read More</a>
        </div>
      </div>
    </section>
  `;
}

function renderTechnology() {
  return html`
    <section class="section tech-section">
      <div class="container split">
        <div class="content-block">
          <span class="eyebrow dark">Technology Solution</span>
          <h2>Solutions enabled by digital tools</h2>
          <p>These components connect with existing software and EHR platforms. The result is a revenue cycle workflow that gives teams a clearer view of performance, denials, follow-ups, and tomorrow's priorities.</p>
          <a class="btn btn-secondary" href="contact.html">Get Solution</a>
        </div>
        <div>
          <h3 class="mini-title">EHRs</h3>
          <div class="logo-grid">${ehrPlatforms.map((name) => `<span>${name}</span>`).join('')}</div>
        </div>
      </div>
    </section>
  `;
}

function renderItSolutions() {
  return html`
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow dark">IT solutions</span>
          <h2>Your Vision, Our Code Perfect Digital Experience</h2>
        </div>
        <div class="service-grid compact">${itServices.map(serviceCard).join('')}</div>
      </div>
    </section>
  `;
}

function renderCompliance() {
  return html`
    <section class="section compliance">
      <div class="container split">
        <div class="content-block">
          <span class="eyebrow">Security & Compliance</span>
          <h2>HIPAA-aware operating culture</h2>
          <p>Compliance is based on ethics, values, integrity, and respect for consumer privacy. This dummy section highlights technical, administrative, and physical safeguards for protected health information.</p>
        </div>
        <div class="compliance-card">
          <strong>HIPAA</strong>
          <p>Administrative safeguards, access controls, awareness training, and documented privacy processes.</p>
        </div>
      </div>
    </section>
  `;
}

function renderCareersBand() {
  return html`
    <section class="section careers">
      <div class="container split">
        <div>
          <span class="eyebrow dark">Life at AGRG Healthcare</span>
          <h2>Join Our Team and Shape the Future of Healthcare.</h2>
          <p>Together, we make an impact through service, technology, and careful operational support.</p>
          <a class="btn btn-primary" href="contact.html">New Opportunities</a>
        </div>
        <div class="career-gallery">
          <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80" alt="Office collaboration">
          <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=900&q=80" alt="Team meeting">
        </div>
      </div>
    </section>
  `;
}

function renderBlog() {
  return html`
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow dark">Latest Blog</span>
          <h2>Check We have solution on RCM & IT</h2>
          <p>The latest trends, essential updates, and exclusive stories in one place.</p>
        </div>
        <div class="post-grid">${posts.map(postCard).join('')}</div>
      </div>
    </section>
  `;
}

function renderServices(root) {
  root.innerHTML = html`
    <section class="page-hero services-hero">
      <div class="container">
        <span class="eyebrow">Services</span>
        <h1>RCM and IT services for modern healthcare teams</h1>
        <p>Use this dummy page to present core revenue cycle management services and digital service offerings.</p>
      </div>
    </section>
    ${renderServiceOverview()}
    ${renderItSolutions()}
    <section class="section">
      <div class="container process-grid">
        ${['Assess workflow', 'Clean claims', 'Track denials', 'Report outcomes'].map((item, index) => `
          <div class="process-card">
            <span>${index + 1}</span>
            <h3>${item}</h3>
            <p>${['Review current bottlenecks and payer patterns.', 'Prepare accurate submissions with documentation checks.', 'Follow up rejections, denials, and unpaid balances.', 'Give leadership useful operational visibility.'][index]}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderAbout(root) {
  root.innerHTML = html`
    <section class="page-hero about-hero">
      <div class="container">
        <span class="eyebrow">About</span>
        <h1>We provide the Best RCM & IT solution services</h1>
        <p>AGRG Healthcare is represented here as a dummy service company helping practices simplify billing operations and technology delivery.</p>
      </div>
    </section>
    ${renderAboutBand()}
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow dark">Our Team</span>
          <h2>Specialists behind the operation</h2>
        </div>
        <div class="team-grid">${team.map(personCard).join('')}</div>
      </div>
    </section>
    ${renderCompliance()}
  `;
}

function renderContact(root) {
  root.innerHTML = html`
    <section class="page-hero contact-hero">
      <div class="container">
        <span class="eyebrow">Contact us</span>
        <h1>Solve your RCM or IT needs today</h1>
        <p>Optimize your billing process. Contact us today to learn more about how the demo service flow can help your practice thrive.</p>
      </div>
    </section>
    <section class="section">
      <div class="container contact-grid">
        <form class="contact-form" id="contactForm">
          <div class="field">
            <label for="name">Full name</label>
            <input id="name" name="name" required>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" required>
          </div>
          <div class="field">
            <label for="service">Service interest</label>
            <select id="service" name="service">
              <option>Medical Billing</option>
              <option>Medical Coding</option>
              <option>Claim Processing</option>
              <option>IT Services</option>
            </select>
          </div>
          <div class="field">
            <label for="message">Message</label>
            <textarea id="message" name="message" required></textarea>
          </div>
          <button class="btn btn-primary">Get Solution</button>
        </form>
        <aside class="contact-panel">
          <h2>Follow More Detail</h2>
          <p>${site.address}</p>
          <p>${site.phone}</p>
          <p>${site.email}</p>
          <div class="hours">
            <span>Mon - Fri</span><strong>9:00 AM - 6:00 PM</strong>
            <span>Response target</span><strong>1 business day</strong>
          </div>
        </aside>
      </div>
    </section>
  `;

  qs('#contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast('Your demo message was submitted.');
  });
}

function renderFaq(root) {
  root.innerHTML = html`
    <section class="page-hero faq-hero">
      <div class="container">
        <span class="eyebrow">FAQ</span>
        <h1>Frequently asked questions</h1>
        <p>Quick answers for the dummy healthcare website experience.</p>
      </div>
    </section>
    <section class="section">
      <div class="container faq-list">
        ${faqs.map(([question, answer], index) => `
          <article class="faq-item ${index === 0 ? 'active' : ''}">
            <button type="button">${question}<span>+</span></button>
            <p>${answer}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `;

  qsa('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => button.closest('.faq-item').classList.toggle('active'));
  });
}

function renderPortal(root, title) {
  root.innerHTML = html`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Demo portal</span>
        <h1>${title}</h1>
        <p>This page is kept as a lightweight placeholder from the previous project structure.</p>
      </div>
    </section>
    <section class="section">
      <div class="container dashboard-grid">
        <div class="stat-card"><span>Open claims</span><strong>186</strong></div>
        <div class="stat-card"><span>Clean claim rate</span><strong>98%</strong></div>
        <div class="stat-card"><span>AR follow-ups</span><strong>42</strong></div>
        <div class="stat-card"><span>Denials reviewed</span><strong>17</strong></div>
      </div>
    </section>
  `;
}

function renderPolicy(root, type) {
  const isPrivacy = type === 'privacy';
  root.innerHTML = html`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">${isPrivacy ? 'Privacy' : 'Terms'}</span>
        <h1>${isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h1>
        <p>${isPrivacy ? 'Demo privacy content for healthcare website presentation.' : 'Demo terms content for website presentation.'}</p>
      </div>
    </section>
    <section class="section">
      <div class="container narrow">
        <p>This dummy website does not collect production healthcare data. Replace this content with verified legal copy before real deployment.</p>
        <div class="feature-list">
          <span>HIPAA-aware messaging</span>
          <span>Secure form handling placeholder</span>
          <span>Business policy ready layout</span>
        </div>
      </div>
    </section>
  `;
}

function render404(root) {
  root.innerHTML = html`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The requested demo page is not available.</p>
        <a class="btn btn-primary" href="index.html">Go Home</a>
      </div>
    </section>
  `;
}

function renderPage() {
  const root = qs('#app');
  if (!root) return;
  const page = document.body.dataset.page || 'home';
  const routes = {
    home: renderHome,
    about: renderAbout,
    products: renderServices,
    product: renderServices,
    categories: renderServices,
    cart: (node) => renderPortal(node, 'RCM Work Queue'),
    checkout: renderContact,
    success: (node) => renderPortal(node, 'Request Submitted'),
    login: (node) => renderPortal(node, 'Client Login'),
    register: (node) => renderPortal(node, 'Client Registration'),
    dashboard: (node) => renderPortal(node, 'Client Dashboard'),
    wishlist: (node) => renderPortal(node, 'Saved Services'),
    admin: (node) => renderPortal(node, 'Admin Dashboard'),
    'admin-products': (node) => renderPortal(node, 'Service Management'),
    'admin-orders': (node) => renderPortal(node, 'Claim Management'),
    contact: renderContact,
    faq: renderFaq,
    privacy: (node) => renderPolicy(node, 'privacy'),
    terms: (node) => renderPolicy(node, 'terms'),
    error: render404
  };

  (routes[page] || render404)(root);
}

document.addEventListener('DOMContentLoaded', () => {
  buildLayout();
  renderPage();
});
