// All portfolio content lives here. main.js only renders it.
// Each section is shown on one planet (in this order) and as one block in the "Read as page" view.
// Entries marked `draft: true` still need a content review.

export const profile = {
  name: 'Thomas Delaeter',
  role: 'Data engineer at Sirus',
  location: 'Ghent, Belgium',
  photo: './old_pf.jpg',
  email: 'thomas.delaeter@hotmail.com',
  phoneDisplay: '+32 468 18 62 20',
  phoneHref: 'tel:+32468186220',
  linkedin: 'https://www.linkedin.com/in/thomasdelaeter/',
  github: 'https://github.com/Thomas-Delaeter',
};

const experience = [
  { title: 'Data engineer', org: 'Sirus', period: 'Nov 2025 – present', current: true, linkTo: 'projects',
    text: 'Building data platforms for smart cities and public organisations.' },
  { title: 'EUVIP 2025 conference (Best Paper Award)', org: 'Ghent University', period: 'Jun 2025',
    text: '“Semi-Supervised Deep Subspace Clustering for Hyperspectral Images”' },
  { title: 'Master’s thesis', org: 'Ghent University', period: 'Sep 2024 – Jun 2025',
    text: '“Semi-Supervised Deep Subspace Clustering for Hyperspectral Images”' },
  { title: 'Student job', org: 'SpineWise', period: 'Summer 2022, 2023, 2024',
    text: 'Data engineering and data science' },
  { title: 'School project', org: 'Ghent University', period: 'Feb 2024 – Jun 2024',
    text: 'Computer vision: automated tree mapping and measurement' },
  { title: 'ExplainMed', org: 'Comon Gent proeftuinen', period: '2023',
    text: 'Product development specialist (technical focus)' },
  { title: 'Internship', org: 'Forcit', period: 'Feb 2022 – Jun 2022',
    text: 'Data engineering and data science' },
  { title: 'Bachelor’s thesis', org: 'HoGent', period: 'Sep 2021 – Jun 2022',
    text: '“Neutraalpositie bepaling van de rug op basis van dagdagelijkse activiteiten”' },
];

const education = [
  { title: 'Transition programme & Master', org: 'Ghent University', period: 'Sep 2022 – Jun 2025',
    text: 'MSc Information Engineering Technology' },
  { title: 'Bachelor', org: 'HoGent', period: 'Sep 2019 – Jun 2022',
    text: 'Applied Computer Sciences' },
  { title: 'Secondary education', org: 'Sint-Godelieve-Instituut Lennik', period: 'Sep 2013 – Jun 2019',
    text: 'Sciences – Mathematics' },
];

// Most recent first. Based on my CV.
// `tag`: short name on the Sirus card in the timeline. `role`: a paragraph, or a list of { label, text } steps.
// `hidden: true` keeps a project out of the site until it is ready to be shown.
const urbanSenseCities = 'Leuven · Bruges · Ghent · Knokke · Roeselare';
const urbanSenseCase = { label: 'Sirus case', url: 'https://sirus.be/cases/smart-city-project-brugge-roeselare-leuven/' };
const allProjects = [
  {
    name: 'CMDB analysis', tag: 'CMDB analysis', icon: 'bi-clipboard-data', draft: true, hidden: true,
    position: 'CMDB analyst', client: 'RVA / ONEM / NEO', period: '2026 – present',
    summary: 'Making a federal public service’s configuration management database (CMDB) complete and trustworthy against a new set of requirements.',
    role: [
      { label: 'Analyse', text: 'map the current CMDB setup and how it is used.' },
      { label: 'Report', text: 'show where it falls short of the new requirements.' },
      { label: 'Route', text: 'signal each gap to the owner who can fix it.' },
      { label: 'Enforce', text: 'put tests in place that fail loudly when a requirement is not met.' },
    ],
    tech: ['Data quality', 'Gap analysis', 'Automated tests', 'Reporting'],
    links: [],
  },
  {
    name: 'Urban Sense: platform migration', tag: 'Urban Sense', icon: 'bi-cloud-arrow-up-fill', position: 'Data engineer (technical lead)',
    client: urbanSenseCities, period: 'Sep 2026 – Oct 2026',
    summary: 'Migration of the Urban Sense platform from Azure to AWS on KPN’s Data Services Hub (DSH) container platform, without downtime.',
    role: 'I led the technical migration. I redesigned the CI/CD pipelines of every service (API gateway, Kafka ingest, NGSI-LD broker, LDES, NiFi …) for a phased dual run on both clouds with shadow destinations, built a reverse proxy and a mirroring service for a zero-downtime cutover, and wrote Python tools that migrate NiFi flows automatically. I also rebuilt observability in Grafana and Loki (dashboards, alert rules, export/import scripts) and validated every deploy with automated smoke tests and verification plans.',
    tech: ['Azure', 'AWS', 'KPN DSH', 'Azure DevOps', 'Docker', '.NET', 'Python', 'Apache NiFi', 'Scorpio Context Broker', 'Kafka', 'Grafana / Loki'],
    links: [urbanSenseCase],
  },
  {
    name: 'DiSHACLed', tag: 'DiSHACLed', icon: 'bi-diagram-3', position: 'Data engineer & researcher',
    client: 'imec · Inuits · redpencil · Sirus', period: 'Jul 2026 – Sep 2026',
    summary: 'Research project that puts SHACL to work beyond dataset validation: content-based search, UI generation and the validation of data pipelines.',
    role: [
      { label: 'Developer', text: 'extended the pipeline generator with the NiFi framework.' },
      { label: 'Researcher', text: 'extended the dataspace architecture based on existing projects, supported the collection of results and helped define the evaluation criteria.' },
    ],
    tech: ['Linked Data', 'RDF', 'SPARQL', 'SHACL', 'LDIO', 'RDF Connect', 'semantic.works', 'Docker', 'Python', 'GitHub'],
    links: [{ label: 'imec project page', url: 'https://www.imec-int.com/en/research-portfolio/dishacled' }],
  },
  {
    name: 'Urban Sense: Blue4Green', tag: 'Blue4Green', icon: 'bi-droplet-half', position: 'Data engineer',
    client: 'City of Bruges', period: 'May 2026 – present',
    summary: 'City project in Bruges for integrated, data-driven water and green management. Sensors, data models, smart control and dashboards support a climate-resilient city with more efficient water use, better water quality and a lower flood risk.',
    role: 'I manage and integrate the data flows, design and implement architectural changes, and build user-friendly dashboards for technical and non-technical users.',
    tech: ['Microsoft Fabric', 'dbt', 'SQL', 'PySpark', 'Spark', 'Python', 'Azure DevOps'],
    links: [
      { label: 'Sirus case', url: 'https://sirus.be/cases/bruges/' },
      { label: 'EU Urban Initiative', url: 'https://www.urban-initiative.eu/ia-cities/brugge/partnership' },
    ],
  },
  {
    name: 'Urban Sense: data platform', tag: 'Urban Sense', icon: 'bi-broadcast-pin', position: 'Data engineer',
    client: urbanSenseCities, period: 'Dec 2025 – present',
    summary: 'Open urban data platform that brings together, publishes and analyses data from many sources, so cities and municipalities can make data-driven policy and build smart-city applications.',
    role: 'I work on the further development, management and operational support of the platform: lifecycle management and maintenance, onboarding new data flows and technical support for clients.',
    tech: ['Azure', 'KPN DSH', 'Azure DevOps', 'Docker', '.NET', 'Python', 'Apache NiFi', 'Scorpio Context Broker', 'Grafana'],
    links: [urbanSenseCase],
  },
];
const projects = allProjects.filter(p => !p.hidden);

const skills = [
  { group: 'Data engineering', icon: 'bi-database-fill-gear', items: ['dbt', 'Microsoft Fabric', 'PySpark / Spark', 'Power BI', 'SQL', 'Kafka', 'Apache NiFi'] },
  { group: 'Platform & DevOps', icon: 'bi-cloud-fill', items: ['Microsoft Azure', 'AWS', 'KPN DSH', 'Docker', 'Azure DevOps CI/CD', 'Grafana / Loki'] },
  { group: 'Linked data & smart cities', icon: 'bi-diagram-3-fill', items: ['NGSI-LD', 'Scorpio Context Broker', 'LDES / LDIO', 'RDF', 'SPARQL', 'SHACL'] },
  { group: 'Machine learning', icon: 'bi-cpu-fill', items: ['Deep learning', 'Computer vision', 'Hyperspectral imaging', 'Clustering'] },
  { group: 'Programming', icon: 'bi-code-slash', items: ['Python', 'SQL', 'C# / .NET', 'Java', 'C & C++'] },
];

const languages = [
  { name: 'Dutch', level: 5, label: 'Native (C2)' },
  { name: 'English', level: 4, label: 'Fluent (C1)' },
  { name: 'French', level: 3, label: 'Intermediate (B1)' },
  { name: 'German', level: 1, label: 'Notions' },
];

// ---------- rendering helpers ----------
const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const card = (title, icon, body) =>
  `<section class="about-card">${title ? `<h3 class="section-title">${icon ? `<i class="bi ${icon}" aria-hidden="true"></i> ` : ''}${title}</h3><div class="custom-divider"></div>` : ''}${body}</section>`;

const timeline = entries => `<ol class="timeline-list">${entries.map(e => `
  <li${e.current ? ' class="current"' : ''}>
    <span class="timeline-dot" aria-hidden="true"></span>
    ${e.linkTo ? `<a class="timeline-content timeline-link" href="#${e.linkTo}">` : '<div class="timeline-content">'}
      <strong>${e.title}</strong>${e.current ? ' <span class="badge-now">now</span>' : ''}<br>
      ${e.text}
      <div class="timeline-details">${e.period} | ${e.orgUrl ? ext(e.orgUrl, e.org) : e.org}</div>
      ${e.linkTo ? `
      <ul class="chip-list mini">${[...new Set(projects.map(p => p.tag))].map(t => `<li class="chip">${t}</li>`).join('')}</ul>
      <span class="timeline-cta">See my projects at ${e.org} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
    </a>` : '</div>'}
  </li>`).join('')}</ol>`;

const chips = items => `<ul class="chip-list">${items.map(i => `<li class="chip">${i}</li>`).join('')}</ul>`;

const projectRole = role => Array.isArray(role)
  ? `<ul class="role-steps">${role.map(s => `<li><strong>${s.label}</strong> ${s.text}</li>`).join('')}</ul>`
  : `<p>${role}</p>`;

// One full-width row per project: facts on the left, the story on the right.
const projectRow = p => `
  <article class="project-row">
    <aside class="project-side">
      <div class="project-period">${p.period}</div>
      <div class="project-position">${p.position}</div>
      <div class="project-client">${p.client}</div>
      ${p.links.length ? `<div class="project-links">${p.links.map(l => ext(l.url, `<i class="bi bi-box-arrow-up-right" aria-hidden="true"></i> ${l.label}`)).join('')}</div>` : ''}
    </aside>
    <div class="project-main">
      <h4><i class="bi ${p.icon}" aria-hidden="true"></i> ${p.name}${p.draft ? ' <span class="badge-draft" title="Content still to be reviewed">draft</span>' : ''}</h4>
      <p class="project-summary">${p.summary}</p>
      <div class="project-role"><span class="project-label">What I did</span>${projectRole(p.role)}</div>
      ${chips(p.tech)}
    </div>
  </article>`;

// ---------- sections ----------
// Shown in this order: the n-th section sits on the n-th planet from the sun.
const sectionList = [
  {
    id: 'about', title: 'Who am I?',
    html: card('', '', `
      <h3>${profile.name}</h3>
      <div class="img-wrapper"><span class="avatar"><img src="${profile.photo}" alt="Portrait of ${profile.name}" width="1254" height="1254"></span></div>
      <p class="tagline">${profile.role}</p>
      <div class="custom-divider"></div>
      <p class="description">
        <strong>Dynamic, driven and hard-working</strong> engineer with a strong focus on <span class="accent">effective teamwork</span>.
        After a master’s thesis in machine learning, I now build <span class="accent">data platforms</span> for smart cities and public organisations at Sirus.
      </p>
      <ul class="contact-card">
        <li>${ext(profile.linkedin, '<i class="bi bi-linkedin" aria-hidden="true"></i> LinkedIn')}</li>
        <li>${ext(profile.github, '<i class="bi bi-github" aria-hidden="true"></i> GitHub')}</li>
        <li><a href="mailto:${profile.email}"><i class="bi bi-envelope-fill" aria-hidden="true"></i> ${profile.email}</a></li>
        <li><a href="${profile.phoneHref}"><i class="bi bi-telephone-fill" aria-hidden="true"></i> ${profile.phoneDisplay}</a></li>
        <li class="contact-color"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i> ${profile.location}</li>
      </ul>`),
  },
  {
    id: 'experience', title: 'Professional history', wide: true,
    html: card('Experience', 'bi-briefcase-fill', timeline(experience)),
  },
  {
    id: 'projects', title: 'Projects at Sirus', wide: true,
    html: card('Projects', 'bi-kanban-fill', `<div class="project-list">${projects.map(projectRow).join('')}</div>`),
  },
  {
    id: 'education', title: 'Background',
    html: card('Studies', 'bi-mortarboard-fill', timeline(education)),
  },
  {
    id: 'skills', title: 'Technical expertise',
    html: skills.map(s => card(s.group, s.icon, chips(s.items))).join(''),
  },
  {
    id: 'languages', title: 'Personal skills & languages',
    html: card('Personal skills', 'bi-stars', `
        <ul class="trait-list">
          <li><i class="bi bi-brush-fill" style="color:#6ea8fe" aria-hidden="true"></i> Creative</li>
          <li><i class="bi bi-lightbulb-fill" style="color:#ffd580" aria-hidden="true"></i> Problem solver</li>
          <li><i class="bi bi-arrow-up-right-circle-fill" style="color:#5cd08a" aria-hidden="true"></i> Tenacious</li>
          <li><i class="bi bi-people-fill" style="color:#6ac7f5" aria-hidden="true"></i> Mediator</li>
        </ul>`) +
      card('Languages', 'bi-translate', `
        <dl class="languages-grid">${languages.map(l => `
          <dt>${l.name}</dt>
          <dd class="lang-bar" role="img" aria-label="${l.level} out of 5">${'<span class="on"></span>'.repeat(l.level)}${'<span></span>'.repeat(5 - l.level)}</dd>
          <dd class="lang-label">${l.label}</dd>`).join('')}
        </dl>`),
  },
  {
    id: 'more', title: 'More about me',
    html: card('Interests', 'bi-heart-fill', chips(['Volleyball 🏐', 'Guitar 🎸', 'Photography 📸'])) +
      card('Extra', 'bi-car-front-fill', chips(['Driver’s licence B 🚗'])) +
      card('Favourite quote', 'bi-quote', `<blockquote class="quote">“If art is how we decorate space, then music is how we decorate time.”<footer>Jean-Michel Basquiat</footer></blockquote>`) +
      card('References', 'bi-person-check-fill', '<p>Available upon request.</p>'),
  },
  {
    id: 'archives', title: 'Coming soon!',
    html: card('Photo archives', 'bi-camera-fill', `
        <p>I’m working on a new project to share my photography and personal archives.</p>
        <p><strong>Coming soon at:</strong><br><span class="contact-color">archives.thomas.delaeter.com</span></p>
        <span class="archive-btn disabled" aria-disabled="true"><i class="bi bi-clock-history" aria-hidden="true"></i> Coming soon</span>`),
  },
];

// Planets in orbit order, independent of which section they carry.
const planetBodies = [
  { name: 'Mercury', radius: 0.2, orbit: 6, colors: ['#9a9a9a', '#6f6f6f'], speed: 0.00048 },
  { name: 'Venus', radius: 0.25, orbit: 7.5, colors: ['#e8b25a', '#c98a35'], speed: -0.00035 },
  { name: 'Earth', radius: 0.3, orbit: 9, colors: ['#2f6fd6', '#3a9b5c'], speed: 0.0003 },
  { name: 'Mars', radius: 0.28, orbit: 11, colors: ['#c1440e', '#8a2f0a'], speed: 0.00024 },
  { name: 'Jupiter', radius: 0.6, orbit: 14, colors: ['#d9b38c', '#b07f53', '#efd9bd'], speed: 0.00013, banded: true },
  { name: 'Saturn', radius: 0.5, orbit: 17, colors: ['#e6d3a8', '#c9b07a', '#f1e4c6'], speed: 0.0001, banded: true, rings: true },
  { name: 'Uranus', radius: 0.4, orbit: 20, colors: ['#7fe0e6', '#5cc2cc'], speed: -0.00007 },
  { name: 'Neptune', radius: 0.4, orbit: 23, colors: ['#3456d8', '#253e9e'], speed: 0.00005 },
];
if (sectionList.length !== planetBodies.length) {
  throw new Error(`content.js: ${sectionList.length} sections but ${planetBodies.length} planets; add or remove a planet.`);
}

export const sections = sectionList.map((s, i) => ({ ...s, planet: planetBodies[i] }));
