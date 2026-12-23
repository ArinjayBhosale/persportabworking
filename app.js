//Project Info
const projects = {
  eeg: { 
    title: 'EEG-Based Motor Imagery Classification', 
    details: ['Preprocesses multichannel EEG signals with MNE, including 8–30 Hz bandpass filtering, epoching, normalization, and artifact handling.',
      'Extracts discriminative spatial features with Common Spatial Patterns (CSP).',
      'Evaluates Logistic Regression, SVM, and Random Forest classifiers using accuracy, precision, recall, F1 score, and confusion matrices.'
    ], 
    tech: 'Python, MNE, signal processing, machine learning, Common Spatial Patterns',
    images: [],
  },

  components: { 
    title: 'Mechanical Engineering Components & Machine Elements Reference Database', 
    details: ['Researches and documents component functions, materials, manufacturing processes, failure modes, applications, and relevant engineering standards.', 
      'Uses Excel Tables, data validation, filtering, conditional formatting, and categorization to create a searchable reference for mechanical-component selection and design.'], 
    tech: 'Microsoft Excel, data validation, technical research, mechanical design',
    images: [],
  },

  cargo: { 
    title: 'Three-Directional Access Cargo Carrier Design - ME009', 
    details: ['Designed components and CAD assembly of cargo carrier of over 12 unique components, including folding panels, hinge mechanisms, and a spring-loaded locking system.', 'Developed the bill of materials and detailed component breakdown to support assembly and manufacturability.', 'Collaborated with a four-person student team to evaluate concepts and develop a three-way flat-fold design that met dimensional, accessibility, and stowage requirements.'], 
    tech: 'SOLIDWORKS, CAD assembly, bill of materials, mechanical design',
    images: [
  {
    src: './images/cargo/CAD-Expanded.jpg',
    description: 'Cargo Assembly: Expanded'
  },
  {
    src: './images/cargo/CAD-Folded.jpg',
    description: 'Cargo Assembly: Folded'
  },
  {
    src: './images/cargo/mainassembly_bom2.jpg',
    description: 'Bill of Materials of Cargo assembly with exploded view'
  }
],
},

  compression: { 
    title: '3-D Compression Mold Design - Laksari Lab @ UCR', 
    details: ['Designed a 3-component SolidWorks compression mold assembly; fabricated the design using additive manufacturing to support the preparation and mechanical testing of agar-based soft-tissue mimics', 'Conducted approximately 40 experimental iterations of agar-based soft tissue mimics, varying material compositions of distilled water, glycerol, agar-agar, and cellulose to tune specimen stiffness for biomechanical testing'], 
    tech: 'SOLIDWORKS, CAD assembly, mechanical design',
    images: [
  {
    src: './images/compression/compressionmold_cad.png',
    description: 'Complete 3-component compression mold assembly'
  },
  {
    src: './images/compression/compressionmold_base.jpg',
    description: 'CAD model of Compression Mold: Base'
  },
  {
    src: './images/compression/compressionmold_wall.jpg',
    description: 'CAD model of Compression Mold: Mold Wall'
  },
  {
    src: './images/compression/compressionmold_top.jpg',
    description: 'CAD model of Compression Mold: Demolding Top'
  }
],
},

v6engine: { 
    title: 'CAD Model Assembly of V6 Engine - Highlander FSAE (Chassis)', 
    details: ['Modeled and assembled an interactive V6 using Solidworks CAD'], 
    tech: 'SOLIDWORKS, CAD Assembly, mechanical design',
    images: [
  {
    src: './images/v6engine/v6isometric.png',
    description: 'Isometric View'
  },
  {
    src: './images/v6engine/v6front.png',
    description: 'Front View'
  },
  {
    src: './images/v6engine/v6side.png',
    description: 'Side View'
  },
  {
    src: './images/v6engine/v6top.png',
    description: 'Top View'
  }
]
},

bmes_air_mechanism: { 
    title: 'Air-Delivery Mechanism of a Cell Stretching Device - BMES @ UCR', 
    details: ['Designed a 3-component SolidWorks compression mold assembly; fabricated the design using additive manufacturing to support the preparation and mechanical testing of agar-based soft-tissue mimics', 'Conducted approximately 40 experimental iterations of agar-based soft tissue mimics, varying material compositions of distilled water, glycerol, agar-agar, and cellulose to tune specimen stiffness for biomechanical testing'], 
    tech: 'SOLIDWORKS, Google Sheets (BOM/Component Tracking), CAD assembly, Mechanical design',
    images: [
  {
    src: './images/compression/compressionmold_cad.png',
    description: 'Complete 3-component compression mold assembly'
  },
  {
    src: './images/compression/compressionmold_base.jpg',
    description: 'CAD model of Compression Mold: Base'
  },
  {
    src: './images/compression/compressionmold_wall.jpg',
    description: 'CAD model of Compression Mold: Mold Wall'
  },
  {
    src: './images/compression/compressionmold_top.jpg',
    description: 'CAD model of Compression Mold: Demolding Top'
  }
],
},
};



//Section for pages
const pages = {
  '/': () => `
    <p class="intro">Mechanical engineering student, chef (and eater!), swimmer, and more</p>
    <h2>Explore</h2>
    <ul class="list"><li><a href="#/projects">View projects</a></li><li><a href="#/experience">Experience</a></li><li><a href="#/contact">Contact</a></li></ul>`,
  '/about': () => `
    <h1>About</h1><p>I am a mechanical engineering student at the University of California, Riverside with focuses in biomechanics, manufacturing, and mechanics in neuroscience.</p>

    <h2>Education</h2><article class="entry"><h3>University of California, Riverside</h3><p>B.S. Mechanical Engineering (Honors)</p><span class="meta">Fall 2025 – Fall 2028 · Junior standing · </span><span class="meta"> Relevant Coursework: Physics, Chemistry, Multivariable Calculus, Differential Equations, MATLAB (Linear Algebra), Solidworks</span></article>

    <h2>Technical skills</h2><ul class="list"><li>GD&amp;T</li><li>SOLIDWORKS (CAD, FEA)</li><li>Autodesk CAD</li><li> Programming: MATLAB, Python, MNE Python, R, C, Java</li><li>Adobe Illustrator/Photoshop</li><li>Microsoft Excel, Powerpoint, Word</li><li>Google Workspace</li></ul>

    <h2>Certifications</h2><ul class="list"><li>Certified SOLIDWORKS Associate (CSWA), issued March 2026</li><
    li>MATLAB Onramp — MathWorks, issued October 2026</li>
    <li> Intro to FEA with MATLAB — MathWorks, issued December 2026</li></ul>`,

  '/projects': () => `<h1>Projects</h1><p>Relevant Projects.</p>${Object.entries(projects).map(([slug,p]) => `<article class="entry"><h3><a href="#/projects/${slug}">${p.title}</a></h3><span class="tags">${p.tech}</span></article>`).join('')}`,
  '/experience': () => `<h1>Experience</h1><article class="entry"><h3>Your Role - Your Company</h3><p>Currently looking for my next role. Think I would be a good fit? Reach out!</p><span class="meta">Soon</span></article>
  <article class="entry"><h3>Undergraduate Researcher — Laksari Lab @ UCR</h3><p>Conducting biomechanical TBI research. Designed and additively manufactured a three-component SOLIDWORKS compression-mold assembly; completed approximately 40 agar-based soft-tissue-mimic iterations; and performed FEA mesh refinement, identifying an approximately 5% discrepancy between predicted and measured stiffness.</p><span class="meta">April 2026 – Present · Riverside, California</span></article>
  <article class="entry"><h3>BMES Project Team Member (Mechanical) — BMES at UC Riverside</h3><p>Currently developing a complete assembly of a cell-stretching device's air delivery mechanism and coordination of 3D model integration to support device functionality and manufacturability</p><span class="meta">October 2026 – Present · Riverside, California</span></article>
  <article class="entry"><h3>Associate Engineer — Highlander Racing</h3><p>Modeled an interactive V6 engine and developed a Formula SAE chassis using PERCY anthropometric data, chromoly specifications, and prescribed tubing dimensions. Performed chassis FEA and compared configurations, finding a 19.4% mass reduction from 41.64 kg to 33.57 kg and a torsional-stiffness change from 7,244 to 1,906 ft-lb/deg.</p><span class="meta">January 2026 – Present · Riverside, California</span></article>
  <article class="entry"><h3>Host - IHOP</h3><span class="meta">Summers of 2025, 2026 · San Diego, California</span></article>
  <article class="entry"><h3>Summer Intern — University of Notre Dame</h3><p>Co-designed a sustainable, cost-effective model bridge and C-programmed robot, earning best design among 60+ students. Toured Zimmer Biomet's manufacturing facility and observed orthopedic-device manufacturing, knee-implant development, and advanced prosthetics research.</p><span class="meta">June 2024 – July 2024 · South Bend, Indiana</span></article>
  <article class="entry"><h3>Co-Founder, Co-President — Reverse Engineering Club</h3><p>Co-founded and led a student engineering club, organizing weekly hands-on activities and mentoring 20+ students in mechanical design and reverse engineering. Supported VEX robotics, RADAR-system, and wind-turbine projects while coordinating resources and hardware procurement.</p><span class="meta">September 2022 – June 2025 · San Diego, California</span></article>
  <article class="entry"><h3>Co-Founder, Volunteer — Ekal Tree San Diego</h3><p>Co-founded a community initiative for fruit collection and sales, built a website to improve marketing and accessibility, and raised and donated over $10,000 for education in underserved areas. Achieved a 75%+ repeat-customer rate and built relationships with local growers and charitable organizations.</p><span class="meta">November 2021 – June 2025 · San Diego, California</span></article>
  <article class="entry"><h3>Instructor — Black Belt USA</h3><p>Led instruction for 30+ students per day, managed belt testing and studio operations, and provided 100+ hours of coaching. Competed in tournaments and mentored athletes to develop performance and competitive mindset.</p><span class="meta">September 2020 – September 2024 · Poway, California</span></article>`,
  '/contact': () => `<h1>Contact</h1><p>I’m always glad to connect!</p><ul class="list"><li><a href="mailto:arinjay.bhosale@outlook.com">arinjay.bhosale@outlook.com</a></li><li><a href="https://www.linkedin.com/in/arinjay-bhosale/" target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href="https://github.com/ArinjayBhosale" target="_blank" rel="noreferrer">GitHub</a></li></ul>`
};

//Reusable Slideshow for Images
function projectGallery(images) {

  // If the project has no images yet
  if (!images || images.length === 0) {
    return `
      <div class="placeholder">
        Project images coming soon.
      </div>
    `;
  }

  // Generate the slideshow images
  return `
    <div class="project-gallery">

      <div class="gallery-slides">

        ${images.map((image, index) => `
          <figure class="gallery-slide" ${index !== 0 ? 'hidden' : ''}>

            <img
              src="${image.src}"
              alt="${image.description}"
            >

            <figcaption>
              ${image.description}
            </figcaption>

          </figure>
        `).join('')}

      </div>

      <div class="gallery-controls">

        <button type="button" data-gallery-prev aria-label="Previous image">
          &#10094;
        </button>

        <span class="gallery-counter">
          1 / ${images.length}
        </span>

        <button type="button" data-gallery-next aria-label="Next image">
          &#10095;
        </button>

      </div>

    </div>
  `;
}

//Arrow Key Function for Slideshow
function initProjectGallery() {

  document.querySelectorAll('.project-gallery').forEach(gallery => {

    const slides = gallery.querySelectorAll('.gallery-slide');
    const counter = gallery.querySelector('.gallery-counter');

    const previousButton = gallery.querySelector('[data-gallery-prev]');
    const nextButton = gallery.querySelector('[data-gallery-next]');

    let currentIndex = 0;

    function showSlide(index) {

      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.hidden = i !== currentIndex;
      });

      counter.textContent = `${currentIndex + 1} / ${slides.length}`;
    }

    previousButton.addEventListener('click', () => {
      showSlide(currentIndex - 1);
    });

    nextButton.addEventListener('click', () => {
      showSlide(currentIndex + 1);
    });

  });
}

//Image Placeholder
function projectPage(slug) {

  const p = projects[slug];

  if (!p) return notFound();

  return `
    <article class="case-study">

      <a class="back" href="#/projects">
        ← All projects
      </a>

      <h1>${p.title}</h1>

      ${projectGallery(p.images)}


      <section>
        <h2>Project details</h2>

        <ul class="list">
          ${p.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
      </section>

      <section>
        <h2>Skills &amp; tools</h2>
        <p>${p.tech}</p>
      </section>

    </article>
  `;
}

function notFound() { return `<h1>Page not found</h1><p><a href="#/">Return home</a></p>`; }
function render() {
  const path = location.hash.slice(1) || '/';
  const page = path.startsWith('/projects/') ? () => projectPage(path.split('/').pop()) : pages[path] || notFound;
  document.querySelector('#app').innerHTML = page();
  initProjectGallery();
  document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${path}`));
  document.querySelector('#site-nav').classList.remove('open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  document.querySelector('#app').focus({preventScroll:true}); window.scrollTo(0, 0);
  const form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', event => { event.preventDefault(); form.querySelector('.form-note').textContent = 'This demo form is ready to connect to your preferred email or form service.'; });
}

const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.dataset.theme = savedTheme;
function updateThemeLabel() { document.querySelector('.theme-toggle').textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; }
document.querySelector('.theme-toggle').addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', root.dataset.theme); updateThemeLabel(); });
document.querySelector('.menu-toggle').addEventListener('click', () => { const nav = document.querySelector('#site-nav'); const open = nav.classList.toggle('open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(open)); });
document.querySelector('#year').textContent = new Date().getFullYear(); updateThemeLabel();
window.addEventListener('hashchange', render); render();
