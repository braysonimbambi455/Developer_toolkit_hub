let toolsDatabase = [];
let activeCategory = "All";
let searchQuery = "";
let debounceTimeout;

const toolsContainer = document.getElementById("toolsGridContainer");
const categoryContainer = document.getElementById("categoryFiltersContainer");
const searchInput = document.getElementById("searchInput");
const darkToggle = document.getElementById("darkModeToggle");
const backToTop = document.getElementById("backToTop");

async function loadTools() {
  try {
    const response = await fetch('tools.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    toolsDatabase = await response.json();
    initializeApp();
  } catch (error) {
    console.error('Failed to load tools:', error);
    toolsContainer.innerHTML = `<div class="no-results"><i class="fas fa-exclamation-triangle"></i> Failed to load tools. Please try again later.</div>`;
  }
}

function initializeApp() {
  renderCategoryFilters();
  renderTools();
  initDarkMode();
  logToolkitStats();
  darkToggle.addEventListener('click', toggleDarkMode);
  searchInput.addEventListener('input', handleSearchInput);
  initBackToTop();
}

function initBackToTop() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function getFilteredTools() {
  return toolsDatabase.filter(tool => {
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    const matchesSearch = searchQuery === "" ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderCategoryFilters() {
  const categories = getUniqueCategories(toolsDatabase);
  const buttonsHtml = `
    <button class="filter-btn ${activeCategory === "All" ? "active" : ""}" data-category="All">✨ All Tools</button>
    ${categories.map(cat => `
      <button class="filter-btn ${activeCategory === cat ? "active" : ""}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
    `).join('')}
  `;
  categoryContainer.innerHTML = buttonsHtml;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");
      if (category) {
        activeCategory = category;
        searchQuery = searchInput.value;
        renderCategoryFilters();
        renderTools();
      }
    });
  });
}

function renderTools() {
  const filtered = getFilteredTools();
  if (filtered.length === 0) {
    toolsContainer.innerHTML = `<div class="no-results"><i class="fas fa-binoculars"></i> No matching tools found.<br> Try different keywords or clear filters ✨</div>`;
    return;
  }
  const cardsHtml = filtered.map(tool => {
    const iconClass = getIconClass(tool.icon);
    const toolName = escapeHtml(tool.name);
    const toolDesc = escapeHtml(tool.description);
    const toolCategory = escapeHtml(tool.category);
    return `
      <div class="tool-card" data-id="${tool.id}">
        <div class="tool-icon"><i class="${iconClass}"></i></div>
        <div class="tool-title">${toolName}<span class="tool-badge">${toolCategory}</span></div>
        <div class="tool-desc">${toolDesc}</div>
        <div class="tool-footer">
          <span class="tool-category"><i class="fas fa-tag"></i> ${toolCategory}</span>
          <a href="${tool.url}" class="tool-link" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-external-link-alt"></i> Open
          </a>
        </div>
      </div>
    `;
  }).join('');
  toolsContainer.innerHTML = cardsHtml;
}

function handleSearchInput() {
  clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(() => {
    searchQuery = searchInput.value;
    renderTools();
  }, 250);
}

function initDarkMode() {
  const stored = localStorage.getItem('devtoolkit_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored === 'dark' || (stored === null && prefersDark);
  if (isDark) {
    document.body.classList.add('dark');
    updateToggleIcon(true);
  } else {
    document.body.classList.remove('dark');
    updateToggleIcon(false);
  }
}

function updateToggleIcon(isDark) {
  const icon = darkToggle.querySelector('i');
  const span = darkToggle.querySelector('span');
  if (isDark) {
    icon.className = 'fas fa-sun';
    span.innerText = 'Light mode';
  } else {
    icon.className = 'fas fa-moon';
    span.innerText = 'Dark mode';
  }
}

function toggleDarkMode() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('devtoolkit_theme', isDark ? 'dark' : 'light');
  updateToggleIcon(isDark);
}

function logToolkitStats() {
  const categories = getUniqueCategories(toolsDatabase);
  console.log(`🚀 DevToolkit Hub loaded: ${toolsDatabase.length} tools across ${categories.length} categories.`);
}

loadTools();