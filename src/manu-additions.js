// Content Manu López Zafra prepared in December 2026 as replacement
// TabResources.jsx / TabWriting.jsx files. His React source is not published,
// so the additions are mounted here on top of the imported v3 bundle. Text and
// links follow his files; markup mirrors the bundle's own components.

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const external = 'target="_blank" rel="noopener noreferrer"';

export const newHandouts = [
  {
    title: "Discussion Section Guide",
    desc: "How to write the Discussion section of a scientific research paper — structure, common mistakes, and examples",
    file: "Discussion-Section-Guide.pdf",
    icon: "💬",
    preview: [
      { label: "Purpose of the Discussion", placeholder: "Interpret your results in the context of your research question and existing literature." },
      { label: "Structure", placeholder: "1. Restate key findings (briefly)\n2. Interpret and explain\n3. Connect to prior literature\n4. Acknowledge limitations\n5. Implications and future directions" },
      { label: "Common Mistakes to Avoid", placeholder: "Repeating Results verbatim; over-claiming your findings; ignoring contradictory evidence; failing to link back to your original hypothesis." },
    ],
  },
  {
    title: "Verb Tense in Scientific Writing",
    desc: "When to use past, present, and future tense in each section of a scientific paper",
    file: "Verb-Tense-Handout.pdf",
    icon: "✏️",
    preview: [
      { label: "Introduction", placeholder: 'Use PRESENT tense for established knowledge ("Fish migrate seasonally"). Use PAST tense for specific prior studies ("Smith (2010) found...").' },
      { label: "Methods", placeholder: 'Use PAST tense throughout — you are describing what you did ("Samples were collected in June 2024...").' },
      { label: "Results", placeholder: 'Use PAST tense for what you found ("Mean weight was 12 g"). Use PRESENT for figures ("Figure 1 shows the distribution...").' },
      { label: "Discussion", placeholder: "Use PRESENT tense for interpretations and principles. Use PAST tense for specific findings from your study." },
    ],
  },
  {
    title: "Research Questions, Hypotheses & Predictions",
    desc: "How to write a research question, biological hypothesis, and testable prediction — with definitions and examples",
    file: "Research-Questions-Hypotheses-Predictions.docx",
    icon: "❔",
    preview: [
      { label: "Research Question", placeholder: 'An open-ended question that frames your study. Example: "How does water temperature affect the feeding rate of juvenile seahorses?"' },
      { label: "Biological Hypothesis", placeholder: 'A specific, testable explanation for a natural phenomenon. NOT an "if, then" statement. Example: "Warmer water increases the metabolic rate of juvenile seahorses, leading to higher feeding rates."' },
      { label: 'Prediction (the "if, then")', placeholder: 'What you would observe IF your hypothesis is correct. Example: "If water temperature increases metabolic rate, then seahorses in warmer tanks will consume more prey items per hour."' },
      { label: "Null Hypothesis (H₀)", placeholder: 'The statement of no effect — what you are testing against. Example: "Water temperature has no effect on the feeding rate of juvenile seahorses."' },
    ],
  },
  {
    title: "Grad School Application Guide",
    desc: "Step-by-step guide to the graduate school application process — timelines, personal statements, and letters of recommendation",
    file: "Grad-School-Application-Guide.pdf",
    icon: "🎓",
    preview: [
      { label: "Key Deadlines", placeholder: "Most PhD applications due December 1st. NSF GRFP due in October. Start reaching out to potential advisors in early September." },
      { label: "Application Components", placeholder: "Personal statement, letters of recommendation (usually 3), GRE scores (some programs), writing sample (humanities), CV/resume, application fee." },
      { label: "Funding Rule", placeholder: "Only accept PhD offers that include full funding (tuition waiver + stipend). If a program will not pay you, it is not committed to you." },
    ],
  },
  {
    title: "Statistical Test Flowchart",
    desc: "Choose the right statistical test from your response and explanatory variable types",
    file: "Statistical-Test-Flowchart.pdf",
    icon: "📊",
    preview: [
      { label: "How to use it", placeholder: "Classify your response and explanatory variables as categorical or quantitative, decide what you are trying to do, then follow the chart to a test. See the Data & Statistics section for the full analysis workflow." },
    ],
  },
];

const statsSteps = [
  { number: "01", title: "Define Your Research Question & Hypotheses", content: 'Identify what you want to test (e.g., whether two groups differ, or whether one variable predicts another). Formulate a null hypothesis (H₀) and an alternative hypothesis (H₁). Note: a statistical null hypothesis is simply "there is no effect" — this is different from a biological hypothesis.' },
  { number: "02", title: "Classify Your Variables", content: "Determine whether each variable is categorical or quantitative (numeric). Then identify which are predictor/explanatory (independent) variables and which are response (dependent) variables. This determines which statistical test is appropriate." },
  { number: "03", title: "Perform Descriptive Statistics & Data Checking", content: "Summarize your data (means, medians, standard deviations, frequencies). Check for outliers, missing data, and assumptions (e.g., normality, equal variances) before running inferential tests." },
  { number: "04", title: "Select the Right Statistical Test", content: "Use the Statistical Test Flowchart (PDF below) or the StatsKingdom decision tree to identify your test based on variable types and study design. First check whether your data meets parametric assumptions by testing normality of residuals." },
  { number: "05", title: "Run the Analysis & Visualize Results", content: "Report key statistics for your test (t value, F statistic, χ², regression coefficients) and the p-value. When reporting variation, consider standard error or confidence intervals rather than standard deviation — they account for sample size. Remember: statistical significance ≠ biological significance." },
  { number: "06", title: "Assess Limitations & Reproducibility", content: "Reflect on sample size, measurement error, bias, and whether assumptions were met. Document your methods clearly — supply R code in your supplement if used. Be transparent about how you handled missing data and outliers." },
];

const statsTools = [
  {
    category: "🌐 Online Calculators (no install needed)",
    tools: [
      { name: "StatsKingdom", desc: "Full-featured online calculator; includes a guided decision tree for test selection", url: "https://www.statskingdom.com/" },
      { name: "StatsKingdom Decision Tree", desc: "Answer a few questions to identify the right statistical test for your data", url: "https://www.statskingdom.com/statistical-decision-tree.html" },
      { name: "ArtofStat Web Apps", desc: "Dr. Klingenberg's interactive tools — covers EDA, confidence intervals, hypothesis tests, regression. Start with the landing page.", url: "https://artofstat.com/web-apps" },
      { name: "VassarStats", desc: "Classic, reliable online calculator for t-tests, ANOVA, chi-square, correlation, and more", url: "http://vassarstats.net/" },
    ],
  },
  {
    category: "📊 Interactive Visualizations (iStatsApps / StatKey)",
    tools: [
      { name: "EDA — Quantitative Data", desc: "Explore and visualize a quantitative variable", url: "https://istats.shinyapps.io/EDA_quantitative/" },
      { name: "Two-Sample Mean Comparison", desc: "Compare means between two groups", url: "https://istats.shinyapps.io/2sample_mean/" },
      { name: "Two-Sample Proportion", desc: "Compare proportions between two groups", url: "https://istats.shinyapps.io/2sample_prop/" },
      { name: "Linear Regression", desc: "Visualize and test linear relationships", url: "https://istats.shinyapps.io/LinearRegression/" },
      { name: "StatKey — Bootstrap & Randomization", desc: "Resampling-based inference tools — no normality assumption required", url: "https://www.lock5stat.com/StatKey/" },
    ],
  },
  {
    category: "💻 R (Statistical Programming)",
    tools: [
      { name: "Download R", desc: "Free, open-source statistical computing environment — the standard for scientific research", url: "https://www.r-project.org/" },
      { name: "R Tutorial (RPubs)", desc: "Beginner-friendly R tutorial for statistics", url: "https://rpubs.com/datttrian/statistics-in-r" },
    ],
  },
];

const gradSchoolConsiderations = [
  { icon: "💰", title: "Money", content: "If a PhD program will not fully fund you (tuition waiver + stipend), do not go. A program that asks you to pay signals they are not committed to you. PhD stipends are modest — usually just enough to break even on rent with the part-time work included. Masters programs rarely offer funding; expect $7–30k/year out of pocket." },
  { icon: "⏰", title: "Time", content: "Expect 5–6 years of full-time work. Coursework typically fills years 1–2; research fills years 3–6. Some European programs offer research-only 3-year PhDs, but you go in with less preparation. Go because you want a career that genuinely requires a PhD." },
  { icon: "⚡", title: "Energy", content: "Your stipend pays for ~20 hours/week. Research and coursework fill the rest unpaid. Summers are usually unfunded. This is the reality to plan for — not a reason not to go, but something to understand before you commit." },
];

const gradSchoolSteps = [
  { number: "01", title: "Early Fall: Start Reaching Out to Advisors", content: "Graduate school applications are typically due December 1st. Reach out to potential advisors in September–October so there is time for a Zoom interview before deadlines. Find labs using Google Scholar (search your topic → find faculty publishing in that area), phdportal.com, or by asking your sponsor for recommendations." },
  { number: "02", title: "Write Your Intro Email", content: "Keep it brief. Include: your name and institution, why their lab interests you (be specific), a brief description of your research experience, and a request to meet over Zoom. See the email template below." },
  { number: "03", title: "Prepare for the Zoom Interview", content: 'Expect questions like "what experience do you have?" and "what drew you to my lab?" — also a detailed description of their research. If they offer to connect you with current grad students, follow up: it signals you are taking the opportunity seriously.' },
  { number: "04", title: "Submit Applications (usually due Dec 1)", content: "Applications require personal statements, letters of recommendation, and sometimes GRE scores. Plan for application fees. After submitting, it is appropriate to send a brief follow-up email to labs you applied to — this keeps your name in their mind." },
];

const advisorEmail = `Dear Dr. [Last Name],

My name is [Your Name] and I am a senior at New College of Florida. I would like to attend graduate school next year, and your lab stood out to me because [specific reason — a paper you read, a topic that aligns with your thesis].

My undergraduate research has focused on [brief description of your thesis/research]. I am particularly interested in [how your interests connect to their work].

If you have availability, I would love to schedule a brief Zoom meeting to discuss potential graduate opportunities in your lab.

Thank you for your time,
[Your Name]
[Your email]`;

const newTiles = [
  { label: "Statistics", icon: "📊", anchor: "section-stats", bg: "#1d4ed8" },
  { label: "Grad School", icon: "🎓", anchor: "section-gradschool", bg: "#065f46" },
];

export const newHelpLinks = [
  { title: "Duke Medical Library: Scientific Writing Sections", desc: "Section-by-section guide for scientific papers (Introduction, Methods, Results, Discussion) — thorough and practical", url: "https://guides.mclibrary.duke.edu/scientificwriting/sections", icon: "🔬" },
  { title: "ESA: How to Write for Ecology", desc: "Writing guide published by the Ecological Society of America — aimed at undergraduate and graduate authors", url: "https://esajournals.onlinelibrary.wiley.com/doi/10.1002/bes2.1258", icon: "🌿" },
];

const numberedSteps = (steps) => `
  <div class="space-y-3 mb-8">
    ${steps
      .map(
        (step) => `
      <div class="thesis-added-step">
        <span class="thesis-added-step-number">${step.number}</span>
        <div>
          <p class="font-semibold text-navy text-sm mb-1">${escapeHtml(step.title)}</p>
          <p class="text-gray-600 text-sm leading-relaxed">${escapeHtml(step.content)}</p>
        </div>
      </div>`,
      )
      .join("")}
  </div>`;

const linkCard = (name, desc, url) => `
  <a href="${url}" ${external} class="thesis-added-link-card">
    <p class="font-semibold text-navy text-sm">${escapeHtml(name)} ↗</p>
    <p class="text-gray-500 text-xs mt-1 leading-relaxed">${escapeHtml(desc)}</p>
  </a>`;

const groupHeading = (text) =>
  `<h4 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">${escapeHtml(text)}</h4>`;

const downloadButton = (file, label) => `
  <a href="./handouts/${file}" ${external} class="thesis-added-download">📥 ${escapeHtml(label)}</a>`;

const statsBody = () => `
  <p class="text-gray-600 mb-6 text-sm leading-relaxed">A step-by-step guide to statistical analysis — from defining hypotheses to selecting the right test. Use the flowchart and tools below alongside your sponsor's guidance.</p>
  ${numberedSteps(statsSteps)}
  <div class="mb-8">${downloadButton("Statistical-Test-Flowchart.pdf", "Download Statistical Test Flowchart (PDF)")}</div>
  <div class="space-y-6">
    ${statsTools
      .map(
        (group) => `
      <div>
        ${groupHeading(group.category)}
        <div class="thesis-added-grid-2">${group.tools.map((tool) => linkCard(tool.name, tool.desc, tool.url)).join("")}</div>
      </div>`,
      )
      .join("")}
  </div>`;

const gradSchoolBody = () => `
  <p class="text-gray-600 mb-6 text-sm leading-relaxed">Thinking about graduate school? Here's what to consider, how to find programs, and how to reach out to potential advisors — with a template email and application timeline.</p>
  ${groupHeading("Before You Apply: Three Questions")}
  <div class="thesis-added-grid-3 mb-8">
    ${gradSchoolConsiderations
      .map(
        (item) => `
      <div class="thesis-added-card">
        <div class="text-2xl mb-2">${item.icon}</div>
        <p class="font-semibold text-navy text-sm mb-1">${escapeHtml(item.title)}</p>
        <p class="text-gray-500 text-xs leading-relaxed">${escapeHtml(item.content)}</p>
      </div>`,
      )
      .join("")}
  </div>
  <div class="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
    <div class="flex items-start gap-3">
      <span class="text-2xl">⭐</span>
      <div>
        <p class="font-semibold text-amber-900 text-sm mb-1">NSF Graduate Research Fellowship Program (GRFP)</p>
        <p class="text-amber-800 text-xs leading-relaxed mb-3">Before even applying to graduate school, look into the GRFP. It provides 3 years of funding ($37k/year stipend + $12k cost of education) and is one of the most prestigious fellowships for early-career researchers. Applications are due in October — you can apply as a senior or in your first year of grad school.</p>
        <div class="thesis-added-callout-links text-amber-900">
          <a href="https://www.nsfgrfp.org/" ${external}>NSF GRFP Website →</a>
          <a href="https://www.alexhunterlang.com/nsf-fellowship" ${external}>Unofficial GRFP Guide (highly recommended) →</a>
        </div>
      </div>
    </div>
  </div>
  ${groupHeading("Finding Programs")}
  <div class="thesis-added-grid-2 mb-8">
    ${linkCard("PhD Portal — Biology (USA)", "Search PhD programs in biology across U.S. universities", "https://www.phdportal.com/search/phd/biology/united-states")}
    ${linkCard("Google Scholar — Find Faculty", "Search your research topic → find faculty actively publishing in that area → check their lab pages", "https://scholar.google.com/")}
  </div>
  ${groupHeading("Application Timeline")}
  ${numberedSteps(gradSchoolSteps)}
  ${groupHeading("Advisor Outreach Email Template")}
  <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 font-mono text-xs text-gray-700 leading-relaxed whitespace-pre-line mb-2">${escapeHtml(advisorEmail)}</div>
  <p class="text-gray-500 text-xs mb-6">Tip: Be specific about why their lab — read at least one of their recent papers before writing. Generic emails rarely receive responses.</p>
  ${downloadButton("Grad-School-Application-Guide.pdf", "Download Grad School Application Guide (PDF)")}`;

const newSections = [
  {
    id: "section-stats",
    icon: "📊",
    title: "Data & Statistics",
    subtitle: "Step-by-step analysis guide, test selection, and online tools",
    body: statsBody,
  },
  {
    id: "section-gradschool",
    icon: "🎓",
    title: "Graduate School",
    subtitle: "Should you go, finding programs, reaching out to advisors, and funding",
    body: gradSchoolBody,
  },
];

const chevron = `<svg class="w-5 h-5 flex-shrink-0 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>`;

function setSectionOpen(section, open) {
  const button = section.querySelector(":scope > button");
  const body = section.querySelector(":scope > div");
  button.setAttribute("aria-expanded", String(open));
  button.classList.toggle("rounded-t-xl", open);
  button.classList.toggle("rounded-xl", !open);
  button.querySelector("svg")?.classList.toggle("rotate-180", open);
  body.hidden = !open;
}

function buildSection(scope, config) {
  const section = scope.createElement("section");
  section.id = config.id;
  section.className = "mb-3 scroll-mt-6";
  section.dataset.thesisAddedSection = "true";
  section.innerHTML = `
    <button type="button" class="w-full flex items-center justify-between gap-3 bg-navy px-5 py-4 text-white transition-colors hover:bg-opacity-90 rounded-xl" aria-expanded="false" aria-controls="${config.id}-body">
      <div class="flex items-center gap-3 min-w-0">
        <span class="text-2xl flex-shrink-0">${config.icon}</span>
        <div class="text-left min-w-0">
          <div class="font-serif text-base md:text-lg font-bold leading-tight">${escapeHtml(config.title)}</div>
          <div class="text-white/60 text-xs mt-0.5">${escapeHtml(config.subtitle)}</div>
        </div>
      </div>
      ${chevron}
    </button>
    <div id="${config.id}-body" class="rounded-b-xl border-2 border-t-0 border-navy/20 bg-white px-5 py-5" hidden>${config.body()}</div>`;
  section.querySelector(":scope > button").addEventListener("click", () => {
    setSectionOpen(section, section.querySelector(":scope > div").hidden);
  });
  return section;
}

function openAddedSection(scope, id) {
  const section = scope.getElementById(id);
  if (!section?.dataset.thesisAddedSection) return;
  setSectionOpen(section, true);
  section.scrollIntoView?.({ behavior: "smooth", block: "start" });
}

function addSections(scope) {
  const integrity = scope.getElementById("section-integrity");
  if (!integrity) return;
  for (const config of newSections) {
    if (scope.getElementById(config.id)) continue;
    integrity.insertAdjacentElement("beforebegin", buildSection(scope, config));
  }
}

function addTiles(scope) {
  const integrityTile = scope.querySelector('main a[href="#section-integrity"]');
  const grid = integrityTile?.parentElement;
  if (!grid || grid.querySelector("[data-thesis-added-tile]")) return;
  grid.classList.add("thesis-added-tiles");
  for (const tile of newTiles) {
    const link = scope.createElement("a");
    link.href = `#${tile.anchor}`;
    link.dataset.thesisAddedTile = "true";
    link.className = integrityTile.className;
    link.style.backgroundColor = tile.bg;
    link.style.color = "#ffffff";
    link.innerHTML = `<span class="text-lg">${tile.icon}</span><span class="text-[9px] font-semibold leading-tight">${escapeHtml(tile.label)}</span>`;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openAddedSection(scope, tile.anchor);
    });
    integrityTile.insertAdjacentElement("beforebegin", link);
  }
}

function setCardOpen(card, open) {
  card.classList.toggle("border-navy", open);
  card.classList.toggle("border-border", !open);
  card.classList.toggle("hover:border-navy/30", !open);
  card.querySelector(":scope > button").setAttribute("aria-expanded", String(open));
  card.querySelector("[data-thesis-card-arrow]").classList.toggle("rotate-180", open);
  card.querySelector(":scope > div").hidden = !open;
}

function buildHandoutCard(scope, handout) {
  const card = scope.createElement("div");
  card.dataset.thesisAddedHandout = handout.file;
  card.className = "bg-white rounded-xl shadow-sm border-2 transition-all border-border hover:border-navy/30";
  const fields = handout.preview
    .map((field) => {
      const style = field.placeholder.includes("\n")
        ? "bg-navy/5 rounded-lg p-4 text-sm text-gray-600 whitespace-pre-line font-mono leading-relaxed border border-border"
        : "bg-navy/5 rounded-lg p-3 text-sm text-gray-500 italic border border-border";
      return `<div><p class="block text-sm font-semibold text-navy mb-1">${escapeHtml(field.label)}</p><div class="${style}">${escapeHtml(field.placeholder)}</div></div>`;
    })
    .join("");
  const kind = handout.file.endsWith(".pdf") ? "PDF" : ".docx";
  card.innerHTML = `
    <button type="button" class="w-full text-left p-4 flex items-center gap-4" aria-expanded="false">
      <span class="text-2xl flex-shrink-0">${handout.icon}</span>
      <div class="flex-1 min-w-0">
        <h5 class="font-semibold text-navy">${escapeHtml(handout.title)}</h5>
        <p class="text-sm text-gray-600">${escapeHtml(handout.desc)}</p>
      </div>
      <span class="text-navy transition-transform" data-thesis-card-arrow="true">▼</span>
    </button>
    <div class="px-4 pb-4 border-t border-border" hidden>
      <div class="mt-3 space-y-3">${fields}</div>
      <div class="mt-4">
        <a href="./handouts/${handout.file}" download class="inline-flex items-center gap-2 bg-navy text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-navy-light transition-colors">📥 Download ${kind}</a>
      </div>
    </div>`;
  card.querySelector(":scope > button").addEventListener("click", () => {
    setCardOpen(card, card.querySelector(":scope > div").hidden);
  });
  return card;
}

function addHandouts(scope) {
  const body = scope.querySelector("section#section-templates > div.rounded-b-xl");
  const lastExisting = [...(body?.querySelectorAll("h5") || [])]
    .find((heading) => heading.textContent.trim() === "Transforming Weak Verbs to Strong")
    ?.closest("div.rounded-xl");
  const list = lastExisting?.parentElement;
  if (!list || list.querySelector("[data-thesis-added-handout]")) return;
  for (const handout of newHandouts) list.append(buildHandoutCard(scope, handout));
}

function addFundingCallout(scope) {
  const body = scope.querySelector("section#section-ncf > div.rounded-b-xl");
  if (!body || body.querySelector("[data-thesis-added-srtg]")) return;
  const callout = scope.createElement("div");
  callout.dataset.thesisAddedSrtg = "true";
  callout.className = "mt-5 bg-blue-50 border border-blue-200 rounded-xl p-5";
  callout.innerHTML = `
    <div class="flex items-start gap-3">
      <span class="text-2xl">✈️</span>
      <div>
        <p class="font-semibold text-blue-900 text-sm mb-1">Student Research Travel Grant (SRTG) & Conferences</p>
        <p class="text-blue-800 text-xs leading-relaxed mb-3">The CEO offers the SRTG to fund thesis project costs and conference travel. Applications are typically due in October for the Fall semester. Conferences are a great way to present your research and build your graduate school network.</p>
        <div class="thesis-added-callout-links text-blue-900">
          <a href="https://www.ncf.edu/ceo/students/fellowships/srtg/" ${external}>SRTG Information →</a>
          <a href="https://sicb.org/events/upcoming-events/" ${external}>SICB Conference (Biology/Marine Bio) →</a>
        </div>
      </div>
    </div>`;
  body.append(callout);
}

function addHelpLinks(scope) {
  const grid = scope.querySelector("section#section-help > div.rounded-b-xl > div.grid");
  if (!grid || grid.querySelector("[data-thesis-added-help]")) return;
  const template = grid.querySelector("a");
  for (const item of newHelpLinks) {
    const link = scope.createElement("a");
    link.dataset.thesisAddedHelp = "true";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = template?.className || "";
    link.innerHTML = `
      <span class="text-4xl mb-3 block">${item.icon}</span>
      <h4 class="font-semibold text-[#202944] group-hover:text-accent transition-colors text-sm mb-1">${escapeHtml(item.title)}</h4>
      <p class="text-xs text-gray-500 leading-snug">${escapeHtml(item.desc)}</p>`;
    grid.append(link);
  }
}

let openSectionListener = false;

export function applyManuAdditions(scope = document) {
  addTiles(scope);
  addFundingCallout(scope);
  addHandouts(scope);
  addSections(scope);
  addHelpLinks(scope);
  if (!openSectionListener && typeof window !== "undefined") {
    openSectionListener = true;
    window.addEventListener("openSection", (event) => {
      if (event.detail?.id) openAddedSection(document, event.detail.id);
    });
  }
}
