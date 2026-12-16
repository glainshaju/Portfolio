/* ==========================================================
   Glain Shaju Portfolio: script.js
   EDIT THE "SITE SETTINGS" AND "DATA" SECTIONS to update the site.
   ========================================================== */

/* ---------- 1. SITE SETTINGS ---------- */
const CONFIG = {
  githubUser: "glainshaju",
  resumeReady: false,   // set to true after adding assets/resume.pdf
  // Contact form: create a free form at https://formspree.io (or similar)
  // and paste its URL here, e.g. "https://formspree.io/f/abcdwxyz".
  formEndpoint: "",
  fallbackEmail: "your.email@example.com",
  typingWords: ["Aspiring Software Developer","C++ Programmer","Python Learner","Future Full-Stack Developer"]
};

/* ---------- 2. DATA ---------- */
// Skills: add or remove items. "mono" is the short text shown on the icon tile.
const skills = [
  {group:"Programming Languages", items:[["C++","C++"],["Python","Py"]]},
  {group:"Web Development", items:[["HTML","HTML"],["CSS","CSS"],["JavaScript","JS"]]},
  {group:"Tools and Platforms", items:[["Git","Git"],["GitHub","GH"],["VS Code","VS"]]}
];

// Projects: copy a block to add a new one. "filters" must use: "C++", "Python" or "Web Development".
// Add "demo":"https://..." only when a real live demo exists. Add "image":"assets/images/x.webp" for a screenshot.
const projects = [
  {
    title:"Student Mark Analyzer",
    description:"A beginner-friendly C++ console application that analyzes student marks and generates a performance report: total, average, highest and lowest marks, and pass/fail counts. Includes input validation and lets you repeat the analysis without restarting.",
    tech:["C++","Functions","Arrays","Loops"],
    filters:["C++"],
    source:"https://github.com/glainshaju/Student_Mark_Analyzer"
  }
];

// Certificates: none yet. Add real ones here, for example:
// {title:"Course name", org:"Issuer", date:"Month Year", image:"assets/images/cert1.webp"}
const certificates = [];
const placeholderCerts = 3;

/* ---------- 3. HELPERS ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- 4. RENDER: SKILLS / PROJECTS / CERTIFICATES ---------- */
$("skillsGrid").innerHTML = skills.map(g =>
  `<article class="card"><h3>${esc(g.group)}</h3><div class="chips">${
    g.items.map(([n,m]) => `<div class="chip"><span class="mono" aria-hidden="true">${esc(m)}</span>${esc(n)}</div>`).join("")
  }</div></article>`).join("");

let activeFilter = "All";
function renderProjects(){
  const list = projects.filter(p => activeFilter === "All" || p.filters.includes(activeFilter));
  $("projGrid").innerHTML = list.map(p => `<article class="card">
    ${p.image ? `<img class="shot" src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : `<div class="shot">Screenshot coming soon</div>`}
    <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
    <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="btn-row">
      <a class="btn small" href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">View Source Code</a>
      ${p.demo ? `<a class="btn btn-ghost small" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ""}
    </div></article>`).join("") || `<p class="muted">No projects in this category yet. They're coming as I learn.</p>`;
}
function renderFilters(){
  const cats = ["All","C++","Python","Web Development"];
  $("filters").innerHTML = cats.map(c => `<button type="button" data-f="${esc(c)}" aria-pressed="${c===activeFilter}">${esc(c)}</button>`).join("");
}
$("filters").addEventListener("click", e => {
  if(!e.target.dataset.f) return;
  activeFilter = e.target.dataset.f; renderFilters(); renderProjects();
});
renderFilters(); renderProjects();

$("certGrid").innerHTML = certificates.length
  ? certificates.map(c => `<article class="card"><img class="shot" src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy"><h3>${esc(c.title)}</h3><p>${esc(c.org)} · ${esc(c.date)}</p></article>`).join("")
  : Array.from({length:placeholderCerts}, () => `<article class="card"><div class="shot">Certificate image placeholder</div><h3>Certificate title</h3><p>Issuing organization · Completion date</p></article>`).join("");

/* ---------- 5. GITHUB REPOSITORIES (with error handling) ---------- */
async function loadRepos(){
  const status = $("repoStatus"), list = $("repoList");
  try{
    const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=6`);
    if(!res.ok) throw new Error("GitHub responded with " + res.status);
    const repos = (await res.json()).filter(r => !r.fork);
    if(!repos.length){ status.textContent = "No public repositories to show yet."; return; }
    status.textContent = "Latest public repositories, loaded live from GitHub.";
    list.innerHTML = repos.map(r => `<li><a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(r.name)}</strong><br><small>${esc(r.description || "No description")}${r.language ? " · " + esc(r.language) : ""}</small></a></li>`).join("");
  }catch(err){
    status.innerHTML = `Couldn't load repositories right now. <a class="link" href="https://github.com/${CONFIG.githubUser}?tab=repositories" target="_blank" rel="noopener noreferrer">View them on GitHub</a>`;
  }
}
loadRepos();

/* ---------- 6. NAVIGATION, SCROLL, REVEAL ---------- */
const menu = $("navMenu"), menuBtn = $("menuBtn");
function setMenu(open){
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener("click", e => { if(e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", e => { if(e.key === "Escape") setMenu(false); });

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");
function onScroll(){
  let current = "home";
  sections.forEach(s => { if(window.scrollY >= s.offsetTop - 120) current = s.id; });
  navLinks.forEach(a => {
    const on = a.getAttribute("href") === "#" + current;
    a.classList.toggle("active", on);
    on ? a.setAttribute("aria-current","true") : a.removeAttribute("aria-current");
  });
  $("toTop").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
$("toTop").onclick = () => window.scrollTo({top:0, behavior:"smooth"});

const io = new IntersectionObserver(es => es.forEach(en => {
  if(en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target); }
}), {threshold:.08});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
$("year").textContent = new Date().getFullYear();

/* ---------- 7. TYPING ANIMATION ---------- */
(function typing(){
  const el = $("typing");
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // keep static text
  let w = 0, ch = 0, del = false;
  function tick(){
    const word = CONFIG.typingWords[w];
    ch += del ? -1 : 1;
    el.textContent = word.slice(0, ch);
    let d = del ? 40 : 90;
    if(!del && ch === word.length){ del = true; d = 1500; }
    else if(del && ch === 0){ del = false; w = (w + 1) % CONFIG.typingWords.length; d = 350; }
    setTimeout(tick, d);
  }
  el.textContent = ""; tick();
})();

/* ---------- 8. DARK / LIGHT MODE ---------- */
const root = document.documentElement;
function applyTheme(t){
  root.dataset.theme = t;
  $("themeBtn").innerHTML = `<svg width="20" height="20"><use href="#${t === "dark" ? "i-sun" : "i-moon"}"/></svg>`;
  $("themeBtn").setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
let saved = null;
try{ saved = localStorage.getItem("theme"); }catch(e){}
applyTheme(saved || "dark");
$("themeBtn").onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(t);
  try{ localStorage.setItem("theme", t); }catch(e){}
};

/* ---------- 9. RESUME BUTTON ---------- */
$("resumeBtn").addEventListener("click", e => {
  if(CONFIG.resumeReady) return;            // real file: let the download happen
  e.preventDefault();
  $("toast").textContent = "My resume isn't uploaded yet. Please reach me via the contact section.";
  setTimeout(() => $("toast").textContent = "", 5000);
});

/* ---------- 10. CONTACT FORM ---------- */
const form = $("contactForm"), note = $("formNote");
const rules = {
  fName: v => v.trim().length >= 2 || "Enter your name (at least 2 characters).",
  fEmail: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email, like name@example.com.",
  fSubject: v => v.trim().length >= 3 || "Enter a subject (at least 3 characters).",
  fMsg: v => v.trim().length >= 10 || "Write a message of at least 10 characters."
};
function validate(){
  let ok = true;
  for(const id in rules){
    const input = $(id), r = rules[id](input.value);
    input.classList.toggle("bad", r !== true);
    input.setAttribute("aria-invalid", r !== true);
    input.parentElement.querySelector(".err").textContent = r === true ? "" : r;
    if(r !== true) ok = false;
  }
  return ok;
}
form.addEventListener("submit", async e => {
  e.preventDefault(); note.className = "form-note"; note.textContent = "";
  if(!validate()) return;
  if(!CONFIG.formEndpoint){
    // No form service configured: open the visitor's email app instead. Never fake a send.
    const body = encodeURIComponent(`${$("fMsg").value}\n\nFrom: ${$("fName").value} (${$("fEmail").value})`);
    window.location.href = `mailto:${CONFIG.fallbackEmail}?subject=${encodeURIComponent($("fSubject").value)}&body=${body}`;
    note.textContent = "Your email app should open. Your message is not sent until you press send there.";
    return;
  }
  const btn = $("sendBtn"); btn.disabled = true; btn.textContent = "Sending…";
  try{
    const res = await fetch(CONFIG.formEndpoint, {method:"POST", headers:{"Accept":"application/json"}, body:new FormData(form)});
    if(!res.ok) throw new Error("Status " + res.status);
    note.className = "form-note ok"; note.textContent = "Message sent. Thank you!"; form.reset();
  }catch(err){
    note.className = "form-note fail"; note.textContent = "The message couldn't be sent. Please try again or email me directly.";
  }finally{ btn.disabled = false; btn.textContent = "Send message"; }
});
