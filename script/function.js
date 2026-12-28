// Grab all needed HTML elements
export const elements = {
  carousel: document.querySelector('#projects-carousel'),
  prevBtn: document.querySelector('#prev-btn'),
  nextBtn: document.querySelector('#next-btn'),
  counter: document.querySelector('#project-counter'),
  cards: document.querySelectorAll('.card_project'),
  themeBtn: document.querySelector('#theme-toggle'),
  langBtn: document.querySelector('#lang-toggle')
};

const translations = {
  en: {
    about: "Computational Linguist (B.A.) with a strong Computer Science background, specializing in Python, Machine Learning, and automated data processing. Experienced in building scalable text-analysis pipelines (Hugging Face, scikit-learn) and ensuring quality assurance for complex datasets.",
    projectsTitle: "Projects",
    searchPlaceholder: "Search projects or tags...",
    proj1Desc: "A computational linguistics tool developed for my Bachelor's thesis at Heinrich-Heine-Universität Düsseldorf. It evaluates syntactic treebank structures, generates synthetic errors for benchmarking, and ranks constituent labels to automatically detect and filter annotation inconsistencies.",
    proj2Desc: "A foundational NLP tool that identifies and clusters core topics across multiple unstructured text paragraphs. Designed as a transparent, interpretable baseline approach to text grouping prior to using advanced models like LDA, LSA, or BERT.",
    proj3Desc: "A collaborative NLP research pipeline that extracts direct object target nouns from the BookCorpus dataset, deduplicates sentences, and classifies syntactic (verb, noun) and (adjective, noun) pairs using a transformer model to prepare structured copredication data.",
    expTitle: "Experience & Education",
    exp1Title: "Production & Facility Service Associate",
    exp1Desc: "Performed packaging and quantity control for automotive parts, alongside facility hygiene, food service, and supply management.",
    exp2Title: "Student Research & Teaching Assistant",
    exp2Desc: "Developed Python scripts to automate exam grading, performed quality assurance on teaching materials, and led student tutorials.",
    exp3Title: "Event Team Lead",
    exp3Desc: "Led and onboarded event teams (8 to 100+ staff) while overseeing operational workflows and acting as the main link between clients and staff.",
    edu1Title: "Bachelor in Computational Linguistics (B.A.)",
    edu1Desc: "Focused on Deep Learning in NLP, Machine Learning, and Data Structures; wrote a thesis on Python-based automated error detection in syntactic treebanks.",
    footer: "© 2026 Dinh Viet Dung • Hosted on GitHub Pages",
    more: "More ↓",
    less: "Less ↑"
  },
  de: {
    about: "Informatikaffiner Computerlinguist (B.A.) mit starkem Fokus auf Python, Machine Learning und automatisierte Datenverarbeitung. Erfahren im Aufbau skalierbarer Textanalyse-Pipelines (Hugging Face, scikit-learn) sowie in der Qualitätssicherung komplexer Datensätze.",
    projectsTitle: "Projekte",
    searchPlaceholder: "Projekte oder Tags suchen...",
    proj1Desc: "Ein computerlinguistisches Tool aus meiner Bachelorarbeit an der Heinrich-Heine-Universität Düsseldorf. Es bewertet syntaktische Baumbank-Strukturen, erzeugt synthetische Fehler für Benchmarks und rankt Konstituenten-Labels, um Annotationsfehler automatisch zu erkennen.",
    proj2Desc: "Ein grundlegendes NLP-Tool zur Identifikation und Gruppierung von Kernthemen über unstrukturierte Textabsätze hinweg. Entwickelt als transparente, interpretierbare Baseline vor dem Einsatz fortgeschrittener Modelle wie LDA, LSA oder BERT.",
    proj3Desc: "Eine kollaborative NLP-Forschungspipeline zur Extraktion von Ziel-Nomen aus dem BookCorpus-Datensatz, Deduplizierung von Sätzen und Klassifikation syntaktischer (Verb, Nomen)- und (Adjektiv, Nomen)-Paare mittels Transformer-Modellen.",
    expTitle: "Berufserfahrung & Ausbildung",
    exp1Title: "Mitarbeiter Produktion & Service",
    exp1Desc: "Verpackung von Automobilteilen sowie Mengen- und Sichtprüfung nach Vorgabe; Sicherstellung von Hygienestandards, Essensausgabe und Materialverwaltung.",
    exp2Title: "Wissenschaftliche Hilfskraft",
    exp2Desc: "Entwicklung von Python-Skripten zur automatisierten Klausurauswertung, Qualitätssicherung von Lehrmaterialien sowie Leitung von Tutorien.",
    exp3Title: "Teamleiter",
    exp3Desc: "Operative Leitung und Einarbeitung von Event-Teams (8 bis 100+ Mitarbeitende) sowie Prozesssteuerung als Schnittstelle zwischen Kunden und Team.",
    edu1Title: "Bachelor in Computational Linguistics (B.A.)",
    edu1Desc: "Schwerpunkte in Deep Learning (NLP), Machine Learning und Algorithmen; Bachelorarbeit über Python-gestützte Fehlererkennung in syntaktischen Baumbanken.",
    footer: "© 2026 Dinh Viet Dung • Gehostet auf GitHub Pages",
    more: "Mehr ↓",
    less: "Weniger ↑"
  }
};

export let currentLang = 'en';

export function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'de' : 'en';
  const dict = translations[currentLang];

  // Translate all text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  // Translate search input placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.placeholder = dict[key];
  });

  // Re-check button visibility and labels for the new language
  updateReadMoreButtons();

  // Update toggle button label
  if (elements.langBtn) {
    elements.langBtn.textContent = currentLang === 'en' ? '🇩🇪 DE' : '🇬🇧 EN';
  }

  
}

// Show or hide "More ↓" button depending on whether text overflows 3 lines
export function updateReadMoreButtons() {
  const dict = translations[currentLang];

  elements.cards.forEach(card => {
    const desc = card.querySelector('.sumProject');
    const btn = card.querySelector('.read-more-btn');
    if (!desc || !btn) return;

    const isExpanded = desc.classList.contains('expanded');
    btn.textContent = isExpanded ? dict.less : dict.more;

    // Show button if text is currently expanded OR overflows 3 lines
    if (isExpanded || desc.scrollHeight > desc.clientHeight + 1) {
      btn.style.display = 'inline-block';
    } else {
      btn.style.display = 'none';
    }
  });
}

export function getStepSize() {
  const firstCard = elements.cards[0];
  return firstCard ? firstCard.offsetWidth + 24 : 320;
}

export function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  if (elements.themeBtn) {
    elements.themeBtn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
  }
}

export function searchProjects(query) {
  const term = query.trim().toLowerCase();
  let visibleCount = 0;

  elements.cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const isMatch = text.includes(term);
    card.classList.toggle('hidden', !isMatch);
    if (isMatch) visibleCount++;
  });

  if (elements.carousel) elements.carousel.scrollTo({ left: 0 });
  if (elements.counter) {
    elements.counter.textContent = visibleCount > 0 ? `1 / ${visibleCount}` : '0 / 0';
  }
}

