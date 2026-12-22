// Small client-side enhancements: mobile menu, theme toggle, smooth scroll
document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  const themeToggle = document.getElementById('theme-toggle');

  // Mobile menu toggle
  menuBtn && menuBtn.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '10px';
      nav.style.padding = '12px';
      nav.style.background = 'var(--card)';
      nav.style.position = 'absolute';
      nav.style.right = '18px';
      nav.style.top = '72px';
      nav.style.borderRadius = '12px';
      nav.style.boxShadow = '0 6px 22px rgba(0,0,0,0.08)';
    }
  });

  // Theme toggle (light/dark)
  const stored = localStorage.getItem('theme');
  if (stored === 'dark') document.body.classList.add('dark');

  themeToggle && themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  });
});
// Fill in the footer's "Last Updated" date from the latest commit on GitHub
(function () {
  var el = document.getElementById("last-updated");
  var yr = document.getElementById("copy-year");
  if (yr) yr.textContent = new Date().getFullYear();
  if (!el) return;

  function show(d) {
    if (isNaN(d)) return;
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    el.textContent = dd + "." + mm + "." + d.getFullYear();
    el.setAttribute("datetime", d.toISOString().slice(0, 10));
  }

  fetch("https://api.github.com/repos/ahirra/ahirra.github.io/commits?per_page=1")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (commits) { show(new Date(commits[0].commit.committer.date)); })
    .catch(function () { show(new Date(document.lastModified)); });
})();