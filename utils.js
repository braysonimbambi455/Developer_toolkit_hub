const iconMap = {
  "fa-brackets-curly": "fas fa-brackets-curly",
  "fa-terminal": "fas fa-terminal",
  "fa-magic": "fas fa-magic",
  "fa-pen-fancy": "fas fa-pen-fancy",
  "fa-cloud-arrow-up": "fas fa-cloud-arrow-up",
  "fa-database": "fas fa-database",
  "fa-globe": "fas fa-globe",
  "fa-palette": "fas fa-palette",
  "fa-eye-dropper": "fas fa-eye-dropper",
  "fa-fill-drip": "fas fa-fill-drip",
  "fa-code-branch": "fas fa-code-branch",
  "fa-diagram-project": "fas fa-diagram-project",
  "fa-github": "fab fa-github",
  "fa-gauge-high": "fas fa-gauge-high",
  "fa-chart-line": "fas fa-chart-line",
  "fa-browsers": "fas fa-browsers",
  "fa-wrench": "fas fa-wrench",
  "fa-exchange-alt": "fas fa-exchange-alt",
  "fa-code-compare": "fas fa-code-compare",
  "fa-table": "fas fa-table",
  "fa-laptop-code": "fas fa-laptop-code",
  "fa-share": "fas fa-share",
  "fa-file-arrow-up": "fas fa-file-arrow-up",
  "fa-brain": "fas fa-brain",
  "fa-tachometer-alt": "fas fa-tachometer-alt",
  "fa-robot": "fas fa-robot",
  "fa-kitchen-set": "fas fa-kitchen-set",
  "fa-archive": "fas fa-archive",
  "fa-file-signature": "fas fa-file-signature",
  "fa-pen-square": "fas fa-pen-square",
  "fa-file-pdf": "fas fa-file-pdf",
  "fa-file-alt": "fas fa-file-alt",
  "fa-mobile-screen": "fas fa-mobile-screen-button",
  "fa-basketball": "fas fa-basketball",
  "fa-sitemap": "fas fa-sitemap",
  "fa-pen-ruler": "fas fa-pen-ruler",
  "fa-code": "fas fa-code",
  "fa-pencil": "fas fa-pencil",
  "fa-vector-square": "fas fa-vector-square",
  "fa-cubes": "fas fa-cubes",
  "fa-wand-magic-sparkles": "fas fa-wand-magic-sparkles",
  "fa-stitch": "fas fa-stitch",
  "fa-paintbrush": "fas fa-paintbrush",
  "fa-shield-hal": "fas fa-shield-hal",
  "fa-chart-simple": "fas fa-chart-simple",
  "fa-unlock": "fas fa-unlock",
  "fa-book-open": "fas fa-book-open",
  "fa-journal-whills": "fas fa-journal-whills",
  "fa-book": "fas fa-book",
  "fa-graduation-cap": "fas fa-graduation-cap",
  "fa-landmark": "fas fa-landmark",
  "fa-arrows-rotate": "fas fa-arrows-rotate",
  "fa-tv": "fas fa-tv",
  "fa-calculator": "fas fa-calculator",
  "fa-flask": "fas fa-flask",
  "fa-check-double": "fas fa-check-double",
  "fa-project-diagram": "fas fa-project-diagram",
  "fa-search": "fas fa-search",
  "fa-comments": "fas fa-comments",
  "fa-scissors": "fas fa-scissors",
  "fa-image": "fas fa-image",
  "fa-compress": "fas fa-compress",
  "fa-eraser": "fas fa-eraser",
  "fa-wand-magic": "fas fa-wand-magic",
  "fa-film": "fas fa-film",
  "fa-magnifying-glass": "fas fa-magnifying-glass",
  "fa-camera": "fas fa-camera",
  "fa-crop": "fas fa-crop",
  "fa-desktop": "fas fa-desktop",
  "fa-broom": "fas fa-broom",
  "fa-virus": "fas fa-virus",
  "fa-note-sticky": "fas fa-note-sticky",
  "fa-envelope": "fas fa-envelope",
  "fa-clock": "fas fa-clock",
  "fa-paperclip": "fas fa-paperclip",
  "fa-floppy-disk": "fas fa-floppy-disk",
  "fa-music": "fas fa-music",
  "fa-tv-music": "fas fa-tv",
  "fa-headphones": "fas fa-headphones",
  "fa-sliders": "fas fa-sliders",
  "fa-mug-hot": "fas fa-mug-hot",
  "fa-bookmark": "fas fa-bookmark",
  "fa-signal": "fas fa-signal",
  "fa-gauge": "fas fa-gauge",
  "default": "fas fa-tools"
};

function getIconClass(iconName) {
  return iconMap[iconName] || "fas fa-code";
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

function getUniqueCategories(tools) {
  const cats = tools.map(t => t.category);
  return [...new Set(cats)].sort();
}