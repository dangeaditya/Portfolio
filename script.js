/* =========================================================
   1. YOUR CONTENT  (edit only this part to change the site)
   title, desc, icon (Font Awesome), color, tags, links, pct
   ========================================================= */
const GH = "https://github.com/dangeaditya";
const DATA = {
  projects: [
    { title: "CivicSnap", icon: "fa-camera", color: "#E50914",
      desc: "A complaint app where citizens report local problems (like a damaged road or garbage) with a photo, and the complaint is sent to the concerned authority along with its geolocation.",
      tags: ["Geolocation", "Complaint Routing", "Civic Tech"],
      links: [{ label: "GitHub", url: GH, icon: "fab fa-github" }] }, // put the CivicSnap repo link here
    { title: "PG Searching App (Roomly)", icon: "fa-bed", color: "#2d7dd2",
      desc: "A mobile application that uploads and searches nearby PGs.",
      tags: ["Mobile App", "Search", "PG Listing"],
      links: [{ label: "GitHub", url: "https://github.com/dangeaditya/Roomly", icon: "fab fa-github" }] },
    { title: "Portfolio Website", icon: "fa-globe", color: "#8e44ad",
      desc: "A personal portfolio website showcasing skills, projects, and certifications.",
      tags: ["HTML", "CSS", "JavaScript"],
      links: [{ label: "Live Demo", url: "https://dangeaditya.github.io/Portfolio/", icon: "fas fa-play" }] },
    { title: "AI Assistant", icon: "fa-microphone", color: "#e67e22",
      desc: "A voice responsive AI using Python and OpenAI Libraries.",
      tags: ["Python", "OpenAI"],
      links: [{ label: "GitHub", url: "https://github.com/dangeaditya/AI_Assistant", icon: "fab fa-github" }] }
  ],
  skills: [
    { title: "Java", icon: "fa-coffee", color: "#c0392b", desc: "Core Java, OOP and DSA." },
    { title: "Python", icon: "fa-python", brand: 1, color: "#2d7dd2", desc: "Scripting, automation, web scraping." },
    { title: "MySQL", icon: "fa-database", color: "#16808d", desc: "Database design and queries." },
    { title: "JavaScript", icon: "fa-js", brand: 1, color: "#d4ac0d", desc: "ES6, DOM, closures, promises/async." },
    { title: "Node.js", icon: "fa-node-js", brand: 1, color: "#2a9d4a", desc: "Backend development with Node.js." },
    { title: "C# / .NET", icon: "fa-hashtag", color: "#7d3c98", desc: "C#, ASP.NET Core and MVC." },
    { title: "HTML & CSS", icon: "fa-html5", brand: 1, color: "#e67e22", desc: "Responsive web pages." }
  ],
  strengths: [
    { title: "Full-Stack Development", pct: 95, icon: "fa-layer-group", color: "#E50914" },
    { title: "Programming Expertise", pct: 80, icon: "fa-laptop-code", color: "#2d7dd2" },
    { title: "Database Management", pct: 65, icon: "fa-database", color: "#16808d" },
    { title: "API Development & Integration", pct: 90, icon: "fa-plug", color: "#8e44ad" },
    { title: "Web Scraping & Automation", pct: 95, icon: "fa-robot", color: "#e67e22" },
    { title: "Problem-Solving", pct: 95, icon: "fa-puzzle-piece", color: "#2a9d4a" }
  ],
  experience: [
    { title: "Internship - Dezignolics", icon: "fa-briefcase", color: "#E50914",
      desc: "2-month internship working with Python and MySQL.", tags: ["Python", "MySQL", "2 Months"] }
  ],
  education: [
    { title: "B.Tech Computer Science", icon: "fa-graduation-cap", color: "#2d7dd2",
      desc: "2026 - D Y Patil Agriculture & Technical University, Talsande, Kolhapur.", tags: ["2026", "Computer Science"] },
    { title: "Diploma in Computer Science", icon: "fa-school", color: "#8e44ad",
      desc: "Government Polytechnic Malvan.", tags: ["Diploma", "Computer Science"] }
  ],
  certificates: [
    { title: "Web Scraping Internship", icon: "fa-certificate", color: "#e67e22", desc: "Issued by DeCode Tech, Thane",
      links: [{ label: "View", url: "https://drive.google.com/file/d/132VinCr0gbVsNSLcWA3MbqyMw3OgRSHq/view?usp=sharing", icon: "fas fa-eye" }] },
    { title: "Full-Stack Development Internship", icon: "fa-certificate", color: "#16808d", desc: "Issued by Asian Info Tech",
      links: [{ label: "View", url: "https://drive.google.com/file/d/1xLwu7K-JsBwIkdGh-FkV50kPRKXZ_IaN/view?usp=sharing", icon: "fas fa-eye" }] }
  ]
};

/* =========================================================
   2. CODE (you don't need to change anything below)
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* --- Build the cards of every row --- */
const icon = c => `<i class="${c.brand ? "fab" : "fas"} ${c.icon}"></i>`;
const linkBtns = (c, cls) => (c.links || []).map(l =>
  `<a class="btn ${cls}" href="${l.url}" target="_blank" rel="noopener"><i class="${l.icon}"></i> ${l.label}</a>`).join("");

$$(".track").forEach(track => {
  DATA[track.dataset.row].forEach((c, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.style.setProperty("--c", c.color);
    card.innerHTML = `
      <div class="poster">${icon(c)}<h3>${c.title}</h3></div>
      <div class="hover-info">
        <h4>${c.title}</h4>
        ${c.pct ? `<div class="bar"><i style="width:${c.pct}%"></i></div><small>${c.pct}%</small>` : `<p>${c.desc}</p>`}
        <div class="btn-row">${linkBtns(c, "mini")}</div>
      </div>`;
    const open = () => openModal(c);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
    $$(".hover-info a", card).forEach(a => a.addEventListener("click", e => e.stopPropagation()));
    track.appendChild(card);
  });
});

/* --- Arrow buttons: scroll the row smoothly --- */
$$(".row-wrap").forEach(w => {
  const track = $(".track", w);
  $(".left", w).onclick = () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
  $(".right", w).onclick = () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
});

/* --- Modal popup --- */
const modal = $("#modal");
function openModal(c) {
  $("#m-img").style.setProperty("--c", c.color);
  $("#m-img").innerHTML = icon(c);
  $("#m-title").textContent = c.title;
  $("#m-desc").textContent = c.desc || "";
  $("#m-bar").innerHTML = c.pct ? `<div class="bar"><i style="width:${c.pct}%"></i></div><small>${c.pct}%</small>` : "";
  $("#m-tags").innerHTML = (c.tags || []).map(t => `<span>${t}</span>`).join("");
  $("#m-btns").innerHTML = linkBtns(c, "white");
  modal.classList.add("open");
  document.body.classList.add("locked");
}
function closeModal() {
  modal.classList.remove("open");
  document.body.classList.remove("locked");
}
$("#modal-close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* --- "Who's watching?" screen --- */
function enterSite() {
  const gate = $("#gate");
  gate.classList.add("hide");                       // smooth fade out
  document.body.classList.remove("locked");
  setTimeout(() => gate.remove(), 700);
}
$$(".profile").forEach(p => p.addEventListener("click", enterSite));
$("#skip").addEventListener("click", enterSite);

/* --- Navbar: transparent -> solid black on scroll --- */
const navbar = $("#navbar");
const onScroll = () => navbar.classList.toggle("solid", window.scrollY > 40);
window.addEventListener("scroll", onScroll); onScroll();

/* --- Mobile menu --- */
$("#menu-btn").onclick = () => $("#nav-links").classList.toggle("show");
$$("#nav-links a").forEach(a => a.addEventListener("click", () => $("#nav-links").classList.remove("show")));

/* --- Fade-in on scroll --- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
}), { threshold: 0.1 });
$$(".reveal").forEach(el => io.observe(el));
