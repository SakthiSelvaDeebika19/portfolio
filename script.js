// ====== Editable Profile Data ======
const profile = {
  name: "Sakthi Selva Deebika M.B",
  title: "Software Testing | Manual Testing | Web Development | SQL & Python",
  email: "sakthiselvadeebika2004@gmail.com",
  phone: "6374690750",
  location: "Chennai, India",
  resume: "assets/Sakthi_Selva_Deebika_Resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/sakthiselvadeebika19",
    github: "https://github.com/your-username" // add GitHub link if available
  },
  stats: { projects: 6, skills: 15, awards: 2 },

  // ===== Skills =====
  skills: [
    "Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing", "Sanity Testing",
    "Test Case Design", "Bug Reporting", "Jira", "Requirement Analysis",
    "Accessibility Testing (GIGW 2.0, WCAG)", "SQL", "Python", "Power BI", "Excel",
    "HTML", "CSS", "JavaScript", "Bootstrap", "Material UI"
  ],

  // ===== Projects =====
  projects: [
    {
      title: "Sales Trend Analysis",
      tags: ["Excel", "Power BI"],
      desc: "Analyzed historical sales data, created dashboards, and provided insights for inventory and pricing decisions.",
      link: "#"
    },
    {
      title: "IoT Based Smart Wireless Charging Lanes for EVs",
      tags: ["IoT", "Arduino", "NodeMCU", "Sensors"],
      desc: "Designed smart wireless EV charging with IoT monitoring and solar power integration.",
      link: "#"
    },
    {
      title: "Sentiment Analysis",
      tags: ["Python", "SQL", "ML"],
      desc: "Developed ML model to classify restaurant reviews using Logistic Regression & Naive Bayes.",
      link: "#"
    },
    {
      title: "Zepto-Inspired Grocery Delivery Web App",
      tags: ["HTML", "CSS", "JavaScript"],
      desc: "Built a responsive e-commerce app with dynamic cart and checkout flow.",
      link: "#"
    }
  ],

  // ===== Experience =====
  experience: [
    {
      role: "Software Testing Consultant | Manual Testing Engineer",
      where: "Straive",
      when: "Apr 2025 – Present",
      bullets: [
        "Performed manual testing by creating and executing test cases.",
        "Reported and tracked defects using Jira, collaborated with QA & dev teams.",
        "Supported UI/UX testing and ensured compliance with QA/QC standards.",
        "Validated database records, access control, cross-browser compatibility, and WCAG accessibility compliance."
      ]
    },
    {
      role: "Quality Assurance Tester",
      where: "STQC Directorate – Ministry of Electronics & IT, Govt. of India (Chennai)",
      when: "Oct 2024 – Apr 2025",
      bullets: [
        "Performed security testing of web apps using Burp Suite, AppScan & WebInspect (OWASP Top 10).",
        "Configured tools to simulate attacks and ensured sensitive data protection.",
        "Collaborated with developers to resolve vulnerabilities & re-tested fixes.",
        "Executed functional/regression test cases for e-Governance apps.",
        "Conducted WCAG/GIGW 2.0 accessibility audits & website evaluations.",
        "Performed API security testing & VAPT of web/network infrastructure."
      ]
    },
    {
      role: "Web Developer Intern",
      where: "Techi3 – Tirunelveli",
      when: "Jul 2024 – Aug 2024",
      bullets: [
        "Built responsive grocery delivery app using HTML, CSS, JS.",
        "Implemented product categories, cart & checkout flow.",
        "Enhanced user experience with dynamic UI features."
      ]
    },
    {
      role: "Research Assistant",
      where: "Indian Knowledge System (IKS) – AICTE",
      when: "Jul 2022 – Sep 2022",
      bullets: [
        "Researched temple architecture in South Tamil Nadu.",
        "Developed e-learning modules and reports on traditional knowledge."
      ]
    }
  ],

  // ===== Education =====
  education: [
    {
      degree: "B.E. Electronics & Communication Engineering",
      school: "St. Mother Theresa Engineering College | Anna University",
      when: "2021 – 2025 (Expected)",
      details: [
        "CGPA: 8.5",
        "Coursework: Python, Web Development, IoT",
        "Project: IoT Based Smart Wireless Charging for EVs",
        "Event Coordinator – College Symposium"
      ]
    }
  ],

// ===== Certifications =====
certifications: [
  {
    title: "Web Development Fundamentals — Infosys Springboard",
    img: "assets/cert.png/cert1.png",
    link : "https://www.linkedin.com/posts/sakthiselvadeebika19_certificate-activity-7319330543442030592-r1XL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEEMXsQB-O7c5KhNr-0mNBs6kmbL8CWmHy"
  },
  {
    title: "SQL Intermediate — HackerRank",
    img: "assets/certs/sql-hackerrank.png",
    link: "#"
  },
  {
    title: "IBM Enterprise Design Thinking Practitioner — IBM",
    img: "assets/certs/ibm-design.png",
    link: "https://www.credly.com/badges/b2eec74e-e44f-4fff-aaf0-c48d9f66d4e8/linked_in?t=s21tj5"
  },
  {
    title: "Java Certificate — HackerRank",
    img: "assets/Java.png",
    link: "#"
  },
  {
    title: "Innovation in IOT -Conference",
    img: "assets/Project cert.jpg",
    link: "#"
  }
],


  // ===== Quick Links =====
  quickLinks: [
    { label: "Resume (PDF)", href: "assets/Sakthi_Selva_Deebika_Resume.pdf" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sakthiselvadeebika19" },
    { label: "GitHub", href: "https://github.com/your-username" }
  ]
};

// ===== DOM Helpers =====
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };

// ===== Hero =====
function hydrateHero() {
  $("#heroTitle").innerHTML = `Hi, I’m <span class="grad">${profile.name}</span>`;
  $("#heroSubtitle").textContent = profile.title;
  $("#mailLink").href = `mailto:${profile.email}`;
  $("#linkedinLink").href = profile.socials.linkedin;
  $("#githubLink").href = profile.socials.github;
  $("#downloadCV").href = profile.resume;
  $("#statProjects").textContent = profile.stats.projects + "+";
  $("#statSkills").textContent = profile.stats.skills + "+";
  $("#statAwards").textContent = profile.stats.awards;
}

// ===== Projects =====
function renderProjects() {
  const grid = $("#projectsGrid");
  grid.innerHTML = "";
  profile.projects.forEach(p => {
    const card = el("div", "card col-4");
    card.innerHTML = `<h3>${p.title}</h3>`;
    const tags = el("div", "stack");
    p.tags.forEach(t => { const c = el("span", "chip"); c.textContent = t; tags.appendChild(c); });
    const d = el("p"); d.textContent = p.desc;
    const a = el("a", "btn"); a.href = p.link; a.textContent = "View"; a.target="_blank";
    card.appendChild(tags); card.appendChild(d); card.appendChild(a);
    grid.appendChild(card);
  });
}

// ===== Experience =====
function renderExperience() {
  const tl = $("#experienceTL");
  tl.innerHTML = "";
  profile.experience.forEach(x => {
    const item = el("div", "tl-item card");
    item.innerHTML = `<div><span class="role">${x.role}</span> · <span class="where">${x.where}</span> · <span class="when">${x.when}</span></div>`;
    const ul = el("ul", "tight");
    x.bullets.forEach(b => { const li = el("li"); li.textContent = b; ul.appendChild(li); });
    item.appendChild(ul); tl.appendChild(item);
  });
}

// ===== Skills =====
function renderSkills() {
  const st = $("#skillsStack"); st.innerHTML = "";
  profile.skills.forEach(s => { const c = el("span", "chip"); c.textContent = s; st.appendChild(c); });
}

// ===== Education =====
function renderEducation() {
  const grid = $("#eduGrid"); grid.innerHTML = "";
  profile.education.forEach(e => {
    const c = el("div", "card col-4");
    c.innerHTML = `<h3>${e.degree}</h3><p><b>${e.school}</b><br/><span class="when">${e.when}</span></p>`;
    const ul = el("ul", "tight");
    e.details.forEach(d => { const li = el("li"); li.textContent = d; ul.appendChild(li); });
    c.appendChild(ul); grid.appendChild(c);
  });
}


// ===== Certifications =====
function renderCertifications() {
  const grid = $("#certGrid");
  grid.innerHTML = "";
  profile.certifications.forEach(c => {
    const card = el("div", "card col-4");

    // Certificate image
    if (c.img) {
      const img = el("img");
      img.src = c.img;
      img.alt = c.title;
      img.style.width = "100%";
      img.style.borderRadius = "12px";
      img.style.marginBottom = "10px";
      card.appendChild(img);
    }

    // Title
    const h3 = el("h3");
    h3.textContent = c.title;
    card.appendChild(h3);

    // View button
    if (c.link) {
      const a = el("a", "btn");
      a.href = c.link;
      a.target = "_blank";
      a.textContent = "View Certificate";
      card.appendChild(a);
    }

    grid.appendChild(card);
  });
}

// ===== Certifications =====
function renderCertifications() {
  const grid = $("#certGrid");
  grid.innerHTML = "";
  profile.certifications.forEach(c => {
    const card = el("div", "card col-4");

    // Certificate image
    if (c.img) {
      const img = el("img");
      img.src = c.img;
      img.alt = c.title;
      img.style.width = "40%";
      img.style.borderRadius = "12px";
      img.style.marginBottom = "10px";
      card.appendChild(img);
    }

    // Title
    const h3 = el("h3");
    h3.textContent = c.title;
    card.appendChild(h3);

    // View button
    if (c.link) {
      const a = el("a", "btn");
      a.href = c.link;
      a.target = "_blank";
      a.textContent = "View Certificate";
      card.appendChild(a);
    }

    grid.appendChild(card);
  });
}


// ===== Quick Links & Footer Year =====
function hydrateMisc() {
  const ul = $("#quickLinks");
  profile.quickLinks.forEach(q => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = q.href; a.textContent = q.label; a.target="_blank"; li.appendChild(a);
    ul.appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();
}

// ===== Contact Form =====
function wireForm() {
  $("#sendBtn").addEventListener("click", () => {
    const n = $("#name").value.trim();
    const e = $("#email").value.trim();
    const m = $("#message").value.trim();
    if(!n || !e || !m) { $("#formNote").textContent = "Please fill all fields."; return; }
    const mailto = `mailto:${profile.email}?subject=Portfolio%20Enquiry%20from%20${encodeURIComponent(n)}&body=${encodeURIComponent(m)}%0A%0AReply%20to:%20${encodeURIComponent(e)}`;
    window.location.href = mailto;
  });
}

// ===== Theme Toggle & Menu =====
function wireChrome() {
  const key="sakthi-theme"; const root=document.documentElement;
  if(localStorage.getItem(key)==="light") root.classList.add("light");
  $("#themeToggle").addEventListener("click",()=>{ root.classList.toggle("light"); localStorage.setItem(key,root.classList.contains("light")?"light":"dark"); });
  $("#menuBtn").addEventListener("click",()=>{ const links=document.querySelector(".nav__links"); links.style.display=links.style.display==="flex"?"none":"flex"; });
}

// ===== Lightbox for Images =====
function wireLightbox() {
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const caption = $("#caption");
  const closeBtn = document.querySelector(".lightbox .close");

  // Open lightbox on image click
  document.querySelectorAll("#projectsGrid img, #certGrid img").forEach(img => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      lightbox.style.display = "block";
      lightboxImg.src = img.src;
      caption.textContent = img.alt;
    });
  });

  // Close button
  closeBtn.onclick = () => { lightbox.style.display = "none"; };

  // Close on outside click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });
}


// ===== Init =====
window.addEventListener("DOMContentLoaded", () => {
  hydrateHero();
  renderProjects();
  renderExperience();
  renderSkills();
  renderEducation();
  renderCertifications(); 
  wireForm();
  wireChrome();
  hydrateMisc();
  wireLightbox();
});
