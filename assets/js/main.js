
const clock = document.getElementById("clock");
const date = document.getElementById("date");
const year = document.getElementById("year");

function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-GB", {
    timeZone: "Europe/Istanbul"
  });

  date.textContent = now.toLocaleDateString("en-GB", {
    timeZone: "Europe/Istanbul",
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

updateClock();
setInterval(updateClock, 1000);

year.textContent = new Date().getFullYear();

const phrases = [
  "monitoring systems...",
  "analyzing infrastructure...",
  "exploring observability...",
  "building automation..."
];

const typing = document.getElementById("typing");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = phrases[phraseIndex];

  typing.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 85);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    deleting = !deleting;

    if (!deleting) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeEffect, deleting ? 1400 : 350);
  }
}

typeEffect();

const projectList = document.getElementById("project-list");
const projectStatus = document.getElementById("project-status");

function addProjectText(parent, tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

function renderProject(repo, target) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-card-top";
  addProjectText(top, "span", "project-card-icon", "⌁");
  addProjectText(top, "span", "project-card-stars", `★ ${repo.stargazers_count} stars`);
  card.appendChild(top);

  addProjectText(card, "h3", "", repo.name.replaceAll("_", " "));
  addProjectText(card, "p", "project-card-description", repo.description || "A selected project from GitHub.");

  const footer = document.createElement("div");
  footer.className = "project-card-footer";
  addProjectText(footer, "span", "project-language", repo.language || "GitHub project");

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View repository ↗";
  footer.appendChild(link);
  card.appendChild(footer);

  target.appendChild(card);
}

async function loadSelectedProjects() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch("https://api.github.com/users/3qu1n0x3/repos?per_page=100&sort=updated", {
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    const repositories = await response.json();
    const selected = repositories
      .filter((repo) => Array.isArray(repo.topics) && repo.topics.includes("portfolio") && !repo.archived)
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

    projectStatus.remove();
    if (selected.length === 0) {
      addProjectText(projectList, "p", "project-status", "No selected repositories yet. Add the GitHub topic ‘portfolio’ to a repository to feature it here.");
      return;
    }

    const grid = document.createElement("div");
    grid.className = "project-grid";
    selected.forEach((repo) => renderProject(repo, grid));
    projectList.appendChild(grid);
  } catch {
    projectStatus.textContent = "Selected repositories could not be loaded right now. Visit the GitHub profile to browse projects.";
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = "https://github.com/3qu1n0x3";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Explore GitHub repositories ↗";
    projectList.appendChild(link);
  } finally {
    clearTimeout(timeout);
  }
}

loadSelectedProjects();
