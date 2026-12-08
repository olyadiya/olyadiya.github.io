const themeButton = document.querySelector("#theme");

themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.textContent = dark ? "Включить светлую тему" : "Включить тёмную тему";
});

themeButton.hidden = false;

const filter = document.querySelector(".project-filter");
const search = document.querySelector("#project-search");
const status = document.querySelector("#project-search-status");
const cards = [...document.querySelectorAll(".cards article")];

function filterProjects() {
  const query = search.value.trim().toLocaleLowerCase("ru");
  let visibleCount = 0;

  for (const card of cards) {
    const matches = card.textContent.toLocaleLowerCase("ru").includes(query);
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
