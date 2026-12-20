document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Category filters used on Loans and Cards pages
  document.querySelectorAll("[data-filter-group]").forEach(group => {
    const page = group.dataset.filterGroup;
    const buttons = group.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(page === "loan-category" ? ".product-row[data-category]" : ".card-product[data-category]");
    const emptyState = document.querySelector(".empty-state");

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;
        buttons.forEach(item => item.classList.toggle("selected", item === button));
        let visible = 0;

        cards.forEach(card => {
          const categories = (card.dataset.category || "").split(/\s+/);
          const show = selected === "all" || categories.includes(selected);
          card.hidden = !show;
          if (show) visible++;
        });

        if (emptyState) emptyState.hidden = visible !== 0;
      });
    });
  });

  // Mobile filter panel
  const filterToggle = document.querySelector("[data-filter-toggle]");
  const filterTabs = document.querySelector(".filter-tabs");
  if (filterToggle && filterTabs) {
    filterToggle.addEventListener("click", () => filterTabs.classList.toggle("show"));
  }

  // Currency selector visual state
  document.querySelectorAll(".currency-row").forEach(row => {
    row.querySelectorAll(".currency").forEach(button => {
      button.addEventListener("click", () => {
        row.querySelectorAll(".currency").forEach(item => item.classList.toggle("active", item === button));
      });
    });
  });
});