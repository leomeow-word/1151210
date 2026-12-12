/* 畫面呈現層：負責把資料服務提供的資料放入 HTML。 */
document.addEventListener("DOMContentLoaded", async () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  const service = window.PortfolioDataService;
  if (!service) return;
  const page = document.body.dataset.page;

  const projectCard = (item) => `
    <article class="project-card" data-category="${item.category}">
      <span class="project-number">${item.number}</span>
      <span class="project-category">${item.categoryLabel} · ${item.status}</span>
      <h3>${item.title}</h3><p>${item.description}</p>
      <div class="project-tags">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    </article>`;

  if (page === "home" || page === "projects") {
    const projects = await service.getProjects();
    const target = document.getElementById(page === "home" ? "featured-projects" : "all-projects");
    if (target) {
      const visible = page === "home" ? projects.slice(0, 3) : projects;
      target.innerHTML = visible.map(projectCard).join("");
    }
    if (page === "projects") {
      document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        const filter = button.dataset.filter;
        document.querySelectorAll("#all-projects .project-card").forEach(card => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
      }));
    }
  }

  if (page === "resume") {
    const experiences = await service.getExperiences();
    const target = document.getElementById("experience-list");
    if (target) target.innerHTML = experiences.map(item => `
      <article class="timeline-item"><span class="timeline-dot"></span><div>
        <p class="timeline-meta">${item.category} · ${item.period}</p><h3>${item.title}</h3><p>${item.summary}</p>
        <ul>${item.highlights.map(point => `<li>${point}</li>`).join("")}</ul>
      </div></article>`).join("");
  }

  if (page === "skills") {
    const skills = await service.getSkills();
    const target = document.getElementById("skills-list");
    if (target) target.innerHTML = skills.map(group => `
      <article class="skill-group"><h2>${group.title}</h2><div class="skill-list">${group.items.map(item => `<span>${item}</span>`).join("")}</div></article>`).join("");
  }
});