// ---------- Content (edit these to update the site) ----------
const ROLES = ["Web Developer", "UI Designer", "Creative Coder", "Problem Solver"];

const SKILLS = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 75 },
  { name: "Responsive design", level: 85 },
  { name: "UI design", level: 70 },
  { name: "Git and GitHub", level: 65 }
];

const PROJECTS = [
  { title: "Personal Portfolio", text: "A fast, responsive website that showcases my work.", stack: "HTML, CSS, JavaScript" },
  { title: "Task Tracker", text: "A simple app for adding, finishing and deleting daily tasks.", stack: "JavaScript" },
  { title: "Weather Dashboard", text: "Shows the current weather for any city you search.", stack: "JavaScript, API" }
];

const STATS = [
  { value: 10, suffix: "+", label: "Projects built" },
  { value: 3, suffix: "", label: "Years learning" },
  { value: 100, suffix: "%", label: "Effort every time" }
];

const SOCIALS = [
  { label: "GitHub", url: "https://github.com/" },
  { label: "LinkedIn", url: "https://www.linkedin.com/" },
  { label: "Facebook", url: "https://www.facebook.com/" }
];

const PHRASES = ["Hi! Click me!", "Let’s build something!", "Nice to meet you!", "Need a website?", "I love clean code!"];
const CONTACT_EMAIL = "your-email@example.com";

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function make(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

// ---------- Moving star background ----------
const cv = $("stars"), ctx = cv.getContext("2d");
let W, H, stars = [];
function sizeStars() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  stars = Array.from({ length: Math.min(90, Math.floor(W / 14)) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.8 + .4, v: Math.random() * .25 + .05,
    c: Math.random() < .35 ? "#5b9bff" : "#ffffff", t: Math.random() * 6
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, W, H);
  stars.forEach(s => {
    s.y -= s.v; s.t += .03;
    if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }
    ctx.globalAlpha = .35 + .35 * Math.sin(s.t);
    ctx.fillStyle = s.c;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
  });
  if (!reduce) requestAnimationFrame(drawStars);
}
sizeStars(); drawStars();
addEventListener("resize", () => { sizeStars(); if (reduce) drawStars(); });

// ---------- Typing effect ----------
const typed = $("typed");
if (reduce) {
  typed.textContent = ROLES[0];
} else {
  let ri = 0, ci = 0, deleting = false;
  (function type() {
    const word = ROLES[ri];
    ci += deleting ? -1 : 1;
    typed.textContent = word.slice(0, ci);
    let delay = deleting ? 45 : 90;
    if (!deleting && ci === word.length) { deleting = true; delay = 1400; }
    else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; delay = 350; }
    setTimeout(type, delay);
  })();
}

// ---------- Character: eyes follow the cursor, click to chat ----------
const pupils = document.querySelectorAll(".pupil");
const charEl = $("char");
addEventListener("pointermove", e => {
  const r = charEl.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 2);
  const d = Math.hypot(dx, dy) || 1;
  const k = Math.min(1, d / 300) * 6;
  pupils.forEach(p => p.setAttribute("transform", `translate(${(dx / d * k).toFixed(1)} ${(dy / d * k).toFixed(1)})`));
});

const bubble = $("bubble"), charBtn = $("charBtn");
let phraseIdx = 0;
charBtn.addEventListener("click", () => {
  phraseIdx = (phraseIdx + 1) % PHRASES.length;
  bubble.textContent = PHRASES[phraseIdx];
  bubble.style.animation = "none"; void bubble.offsetWidth; bubble.style.animation = "";
  charBtn.classList.remove("jump"); void charBtn.offsetWidth; charBtn.classList.add("jump");
});

// ---------- Skills ticker ----------
const track = $("track");
for (let i = 0; i < 2; i++) SKILLS.forEach(s => track.append(make("span", "", s.name)));

// ---------- Stats, skill bars, projects, socials ----------
STATS.forEach(s => {
  const li = make("li"), b = make("b", "", "0" + s.suffix);
  b.dataset.target = s.value; b.dataset.suffix = s.suffix;
  li.append(b, make("span", "", s.label));
  $("stats").append(li);
});

SKILLS.forEach(s => {
  const li = make("li");
  const head = make("div", "bar-head");
  head.append(make("span", "", s.name), make("span", "", s.level + "%"));
  const bar = make("div", "bar"), fill = make("i");
  fill.style.setProperty("--w", s.level + "%");
  bar.append(fill);
  li.append(head, bar);
  $("skillList").append(li);
});

PROJECTS.forEach(p => {
  const card = make("a", "project");
  card.href = "#contact";
  card.append(make("h3", "", p.title), make("p", "", p.text), make("span", "stack", p.stack));
  if (!reduce) {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `rotateX(${(-y * 10).toFixed(1)}deg) rotateY(${(x * 10).toFixed(1)}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  }
  $("projectList").append(card);
});

SOCIALS.forEach(s => {
  const a = make("a", "", s.label);
  a.href = s.url; a.target = "_blank"; a.rel = "noopener";
  const li = make("li"); li.append(a);
  $("socials").append(li);
});

// ---------- Reveal on scroll + number counters ----------
function countUp(el) {
  const target = +el.dataset.target, suffix = el.dataset.suffix;
  if (reduce) { el.textContent = target + suffix; return; }
  const start = performance.now();
  (function tick(now) {
    const t = Math.min(1, (now - start) / 1200);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-target]").forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: .15 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// ---------- Scroll progress bar ----------
const progress = $("progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// ---------- Mobile menu ----------
const menuBtn = $("menuBtn"), menu = $("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

// ---------- Contact form (opens the visitor's email app) ----------
const form = $("contactForm"), errorBox = $("formError");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("fname").value.trim(), email = $("femail").value.trim(), message = $("fmsg").value.trim();
  if (!name || !email || !message) { errorBox.textContent = "Please fill in your name, email and message."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errorBox.textContent = "Please enter a valid email address."; return; }
  errorBox.textContent = "";
  const subject = encodeURIComponent("Message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
});

$("year").textContent = new Date().getFullYear();
