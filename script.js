// Loader
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("hide"), 350);
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark / light toggle (saved in the browser)
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Mobile menu
const links = document.getElementById("navLinks");
document.getElementById("menuToggle").addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

// Typing effect in the hero
const roles = ["DevOps Engineer", "Cloud Security Engineer", "Kubernetes Engineer", "Secrets Management"];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function tick() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(tick, 80); }
  else if (!deleting) { deleting = true; setTimeout(tick, 1300); }
  else if (c > 0) { c--; setTimeout(tick, 40); }
  else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
}
tick();

// Tools grid (Devicon icons, with a letter badge if an icon doesn't load)
const tools = [
  ["AWS", "devicon-amazonwebservices-plain-wordmark colored"],
  ["Kubernetes", "devicon-kubernetes-plain colored"],
  ["Vault", "devicon-vault-original colored"],
  ["ArgoCD", "devicon-argocd-plain colored"],
  ["Helm", "devicon-helm-original colored"],
  ["Docker", "devicon-docker-plain colored"],
  ["TeamCity", "devicon-teamcity-plain colored"],
  ["GitHub", "devicon-github-original mono"],
  ["Grafana", "devicon-grafana-plain colored"],
  ["Prometheus", "devicon-prometheus-original colored"],
  ["Python", "devicon-python-plain colored"],
  ["Bash", "devicon-bash-plain mono"],
  ["PowerShell", "devicon-powershell-plain colored"],
  ["MariaDB", "devicon-mariadb-original colored"],
  ["MySQL", "devicon-mysql-original colored"],
  ["Ubuntu", "devicon-ubuntu-plain colored"],
  ["Linux", "devicon-linux-plain mono"],
  ["Windows", "devicon-windows11-original colored"],
];
const grid = document.getElementById("toolsGrid");
tools.forEach(([name, icon]) => {
  const el = document.createElement("div");
  el.className = "tool";
  el.innerHTML = `<i class="${icon}"></i><span>${name}</span>`;
  grid.appendChild(el);
});
// If the icon font didn't render a glyph, show a letter badge instead
document.fonts && document.fonts.ready.then(() => {
  grid.querySelectorAll(".tool i").forEach((i) => {
    const content = getComputedStyle(i, "::before").content;
    if (!content || content === "none" || content === '""') {
      const badge = document.createElement("span");
      badge.className = "letter";
      badge.textContent = i.nextElementSibling.textContent[0];
      i.replaceWith(badge);
    }
  });
});

// Fade sections in as they scroll into view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".fade").forEach((el) => io.observe(el));

// Highlight the current section in the navbar
const sections = [...document.querySelectorAll("header[id], section[id]")];
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});
