/* ============ DATA: edit projects here ============ */
const projects = [
  {
    featured: true,
    title: "E-Commerce Funnel, Retention & A/B Experiment Analysis",
    date: "Dec 2026",
    category: ["sql", "python", "powerbi", "experiments"],
    tags: ["SQL", "Python", "Power BI", "DAX", "A/B Testing", "SciPy"],
    summary: "Product analytics on a 42.4M-row Kaggle clickstream, plus an independent review of a public A/B test.",
    metrics: [["6.20%", "view → cart"], ["50.45%", "cart → purchase"], ["p = 0.19", "A/B p-value"]],
    highlights: [
      "Built an ordered session funnel (view → cart → purchase) in SQL (CTEs, window functions) and Python on a 5% user-hash sample: 2.13M events, 151.7K users.",
      "Isolated a 6.20% view-to-cart rate as the main drop-off, while 50.45% of carts convert to purchase.",
      "Modeled exact-day retention cohorts (D7: 6.38%), leaving right-censored D7/D30 horizons blank rather than guessing.",
      "Segmented cart-to-purchase conversion by category (55.24% in smartphones) and first-view price tier in Power BI.",
      "On a public A/B dataset (294.5K records), removed 3,893 group/page mismatches and flagged 1,895 users with conflicting group labels. Verified no SRM (p = 0.99).",
      "Ran a two-proportion Z-test: −0.16 pp lift, 95% CI [−0.39, +0.08], p = 0.19 in SciPy/Statsmodels. Power analysis: ~17.2K users per group to detect +1 pp. Recommended holding rollout."
    ],
    github: "https://github.com/Hemanthrouth26/ecommerce-funnel-ab-test"
  },
  {
    title: "Retail Sales Analysis Dashboard",
    date: "Jun 2026",
    category: ["powerbi", "sql"],
    tags: ["Power BI", "DAX", "MySQL", "Dashboarding"],
    summary: "Executive sales dashboard on the public Superstore dataset (~5K orders) with DAX measures for the core KPIs.",
    metrics: [["$2.3M", "sales"], ["12.47%", "profit margin"], ["~2.5%", "Furniture margin"]],
    highlights: [
      "Analyzed the public Superstore dataset ($2.3M sales, ~5K orders) with MySQL.",
      "Built a Power BI dashboard with DAX measures for Total Sales, Profit, Orders and Profit Margin (12.47%).",
      "Found West as the top region and California as the top profit state.",
      "Identified Furniture as the weak spot (~2.5% margin), linked to heavier discounting, and recommended a discount-policy review."
    ],
    github: "https://github.com/Hemanthrouth26/Retail-Sales-Analysis-Dashboard"
  },
  {
    title: "Time-Frequency Based Suspicious Activity Detection (AML)",
    date: "Mar 2026",
    category: ["python", "ml"],
    tags: ["Python", "FFT", "Random Forest", "Tkinter"],
    summary: "Re-tested a published FFT-feature approach for suspicious-activity detection against properly matched baselines.",
    metrics: [["94.9%", "FFT macro F1"], ["99.3%", "raw macro F1"], ["20", "train/test splits"]],
    highlights: [
      "B.Tech major project: implemented a published FFT-feature approach (Random Forest, Tkinter GUI) on 2,001 transactions.",
      "Re-tested over 20 train/test splits with matched baselines: FFT features gave no lift (94.9% vs 99.3% macro F1 on raw features).",
      "The re-test exposed a mis-tuned baseline in the original comparison."
    ],
    github: "https://github.com/Hemanthrouth26/A-Time-Frequency-Based-Suspicious-Activity-Detection-for-Anti-Money-Laundering"
  },
  {
    title: "Restaurant Ratings Analysis",
    date: "Aug 2025",
    category: ["python", "ml"],
    tags: ["Python", "Pandas", "Regression", "Random Forest"],
    summary: "Rating analysis and model comparison on a restaurant dataset, built during my Cognifyz internship.",
    metrics: [["9,551", "records"], ["0.88 → 0.17", "rating gap"], ["R² 0.54", "Random Forest"]],
    highlights: [
      "Analyzed 9,551 restaurant records in Python.",
      "The table-booking rating gap shrank from 0.88 to 0.17 points after excluding unrated restaurants.",
      "Compared three regression models for rating prediction; Random Forest performed best (R² 0.54, MAE 0.28 on a 20% test set)."
    ],
    github: "https://github.com/Hemanthrouth26/cognifyz-data-science-internship"
  },
  {
    title: "Shipment Delivery-Time Prediction",
    date: "Jul 2026",
    category: ["python", "ml"],
    tags: ["Pandas", "NumPy", "Scikit-learn", "Random Forest", "RMSE"],
    summary: "Cleaned shipment data, surfaced delays and route bottlenecks, and predicted delivery times during my YuvaIntern internship.",
    metrics: [["2,400+", "records"], ["0.48 d", "MAE"], ["RMSE + R²", "evaluation"]],
    highlights: [
      "Cleaned and explored 2,400+ simulated shipment records in Python (Pandas, NumPy) to isolate delivery delays and route bottlenecks.",
      "Built visual performance reports on transit efficiency.",
      "Trained a Random Forest Regressor (Scikit-learn) to predict delivery times with a 0.48-day MAE, evaluated via RMSE and R²."
    ],
    github: "https://github.com/Hemanthrouth26/Logistics-Data-Analysis"
  },
  {
    title: "AI Climate Risk Assistant",
    date: "Dec 2025",
    category: ["ml"],
    tags: ["RAG", "AI", "UN SDGs", "Environmental Data"],
    summary: "A retrieval-augmented assistant that answers questions over environmental datasets.",
    metrics: [["RAG", "architecture"], ["UN SDGs", "aligned"], ["AI", "climate Q&A"]],
    highlights: [
      "Built a RAG-based AI Climate Risk Assistant to query environmental datasets.",
      "Surfaced sustainability metrics aligned with the UN Sustainable Development Goals.",
      "Built during the AI for Sustainability virtual internship (1M1B, AICTE, IBM SkillsBuild)."
    ],
    github: "https://github.com/Hemanthrouth26/AI-Climate-Risk-Assistant"
  }
];

/* ============ ELEMENTS ============ */
const root = document.documentElement;
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");
const themeBtn = document.getElementById("themeToggle");
const progress = document.getElementById("scrollProgress");
const grid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const form = document.getElementById("contactForm");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============ THEME ============ */
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
const syncThemeIcon = () => (themeBtn.textContent = root.dataset.theme === "dark" ? "☀️" : "🌙");
syncThemeIcon();

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  syncThemeIcon();
});

/* ============ MOBILE MENU ============ */
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ============ TYPING EFFECT ============ */
const typedEl = document.getElementById("typed");
const phrases = [
  "decisions that drive growth.",
  "dashboards people actually use.",
  "A/B tests I can trust.",
  "stories hidden in the numbers."
];

if (reducedMotion) {
  typedEl.textContent = phrases[0];
} else {
  let p = 0, i = 0, deleting = false;
  const type = () => {
    const word = phrases[p];
    typedEl.textContent = deleting ? word.slice(0, --i) : word.slice(0, ++i);
    let delay = deleting ? 35 : 70;
    if (!deleting && i === word.length) { delay = 1600; deleting = true; }
    else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 300; }
    setTimeout(type, delay);
  };
  type();
}

/* ============ REVEAL ON SCROLL ============ */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in-view");
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealIO.observe(el));

/* ============ COUNT-UP STATS ============ */
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const start = performance.now();
    const duration = reducedMotion ? 0 : 1400;

    const tick = (now) => {
      const t = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));

/* ============ PROJECTS: RENDER + FILTER ============ */
function renderProjects(filter = "all") {
  const list = projects
    .map((p, idx) => ({ ...p, idx }))
    .filter(p => filter === "all" || p.category.includes(filter));

  grid.innerHTML = list.map(p => `
    <article class="glass project-card reveal">
      <div class="project-top">
        <span class="project-date">${p.date}</span>
        ${p.featured ? '<span class="badge">Featured</span>' : ""}
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="metrics">
        ${p.metrics.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}
      </div>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="project-actions">
        <button class="link-btn" data-open="${p.idx}">Case study →</button>
        <a href="${p.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".reveal").forEach(el => revealIO.observe(el));
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});
renderProjects("all");

/* ============ PROJECT MODAL ============ */
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (btn) openProject(parseInt(btn.dataset.open, 10));
});

function openProject(i) {
  const p = projects[i];
  modalContent.innerHTML = `
    <span class="project-date">${p.date}</span>
    <h3>${p.title}</h3>
    <p class="modal-summary">${p.summary}</p>
    <h4>What I did</h4>
    <ul>${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <a class="btn btn-primary" href="${p.github}" target="_blank" rel="noopener">View on GitHub →</a>
  `;
  modal.showModal();
}

modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest(".modal-close")) modal.close();
});

/* ============ NAV: SCROLL STATE + ACTIVE LINK ============ */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / scrollable) * 100}%`;
  nav.classList.toggle("scrolled", window.scrollY > 20);

  let current = "";
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
}, { passive: true });

/* ============ CONTACT FORM (mailto) ============ */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${data.get("message")}\n\n— ${name} (${email})`);
  window.location.href = `mailto:hemanthrouth26@gmail.com?subject=${subject}&body=${body}`;
});

/* ============ CHARTS ============ */
window.addEventListener("load", () => {
  if (!window.Chart) return;

  Chart.defaults.color = "#9aa3b8";
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.borderColor = "rgba(154, 163, 184, 0.15)";

  const baseOptions = (yMax) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, max: yMax, ticks: { callback: v => v + "%" } },
      x: { grid: { display: false } }
    }
  });

  new Chart(document.getElementById("marginChart"), {
    type: "bar",
    data: {
      labels: ["Overall", "Furniture (approx.)"],
      datasets: [{
        data: [12.47, 2.5],
        backgroundColor: ["#7c5cff", "#ff6b8b"],
        borderRadius: 10,
        barThickness: 56
      }]
    },
    options: baseOptions(15)
  });

  new Chart(document.getElementById("f1Chart"), {
    type: "bar",
    data: {
      labels: ["Raw features", "FFT features"],
      datasets: [{
        data: [99.3, 94.9],
        backgroundColor: ["#22d3ee", "#7c5cff"],
        borderRadius: 10,
        barThickness: 56
      }]
    },
    options: baseOptions(100)
  });
});