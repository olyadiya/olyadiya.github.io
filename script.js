const filter = document.querySelector(".project-filter");
const search = document.querySelector("#project-search");
const status = document.querySelector("#project-search-status");
const cards = [...document.querySelectorAll(".project-grid .project")];

function filterProjects() {
  const query = search.value.trim().toLocaleLowerCase("ru");
  let visibleCount = 0;

  for (const card of cards) {
    const text = card.textContent.toLocaleLowerCase("ru");
    const matches = text.includes(query);

    card.hidden = !matches;

    if (matches) {
      visibleCount += 1;
    }
  }

  status.textContent = visibleCount === 0
    ? "Проекты не найдены. Попробуй другой запрос или очисти поле."
    : `Показано проектов: ${visibleCount} из ${cards.length}.`;
}

search.addEventListener("input", filterProjects);
filterProjects();
filter.hidden = false;