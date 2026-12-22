
document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }

  // Automatic copyright year
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Opportunity directory search
  const search = document.getElementById('opSearch');

  if (search) {
    const cards = [
      ...document.querySelectorAll('.directory-card')
    ];

    const empty = document.getElementById('emptyState');

    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach(card => {
        const match = (
          card.dataset.search + ' ' + card.innerText
        ).toLowerCase().includes(query);

        card.hidden = !match;

        if (match) visible++;
      });

      if (empty) {
        empty.hidden = visible !== 0;
      }
    });
  }
});
