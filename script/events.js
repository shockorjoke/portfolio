import { elements, getStepSize, toggleTheme, searchProjects, toggleLanguage, currentLang, updateReadMoreButtons } from './function.js';


export function setupEventListeners() {
  const { carousel, prevBtn, nextBtn, counter, cards, themeBtn, langBtn} = elements;

  // Helper: get only cards not hidden by search
  const getVisibleCards = () => [...cards].filter(card => !card.classList.contains('hidden'));

  if (carousel && cards.length > 0) {
    // Scroll left when clicking "<"
    prevBtn?.addEventListener('click', () => {
      carousel.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
    });

    // Scroll right when clicking ">"
    nextBtn?.addEventListener('click', () => {
      carousel.scrollBy({ left: getStepSize(), behavior: 'smooth' });
    });

    // Update counter whenever the carousel scrolls
    carousel.addEventListener('scroll', () => {
      const visibleCards = getVisibleCards();
      if (!counter || visibleCards.length === 0) return;

      const isAtEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 5;
      const newIndex = isAtEnd
        ? visibleCards.length - 1
        : Math.round(carousel.scrollLeft / getStepSize());

      if (newIndex >= 0 && newIndex < visibleCards.length) {
        counter.textContent = `${newIndex + 1} / ${visibleCards.length}`;
      }
    });

    // Set starting counter automatically
    if (counter) {
      counter.textContent = `1 / ${cards.length}`;
    }
  }

  // Toggle dark/light theme and language
  themeBtn?.addEventListener('click', toggleTheme);
  langBtn?.addEventListener('click', toggleLanguage);

  // Live search input
  const searchInput = document.querySelector('#project-search');
  searchInput?.addEventListener('input', (event) => {
    searchProjects(event.target.value);
  });

  // Auto-fill search bar when clicking any tag badge inside a card
  carousel?.addEventListener('click', (event) => {
    const clickedTag = event.target.closest('.tag');
    if (!clickedTag || !searchInput) return;

    const tagText = clickedTag.textContent.trim();
    searchInput.value = tagText;
    searchProjects(tagText);
    searchInput.focus();
  });


  // Check button visibility cleanly on initial load
  updateReadMoreButtons();

  // Toggle "More ↓" / "Less ↑" on click
  carousel?.addEventListener('click', (event) => {
    const moreBtn = event.target.closest('.read-more-btn');
    if (!moreBtn) return;

    const desc = moreBtn.previousElementSibling;
    const isExpanded = desc.classList.toggle('expanded');
    if (currentLang === 'de') {
      moreBtn.textContent = isExpanded ? 'Weniger ↑' : 'Mehr ↓';
    } else {
      moreBtn.textContent = isExpanded ? 'Less ↑' : 'More ↓';
    }
  });

  
}
