(() => {
  const printBtn = document.getElementById('printBtn');
  const menu = document.getElementById('menu');

  // Keep the footer year current
  document.getElementById('year').textContent = new Date().getFullYear();

  // Print button: shown only when the page is opened directly, not inside a frame
  if (window.self === window.top) {
    printBtn.hidden = false;
    printBtn.addEventListener('click', () => window.print());
  }

  if (!window.bootstrap) return;

  // Highlight the current section in the menu
  new bootstrap.ScrollSpy(document.body, { target: '#topnav', rootMargin: '-20% 0px -65%' });

  // Close the mobile menu after choosing a link
  menu.addEventListener('click', (event) => {
    if (event.target.closest('.nav-link') && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
})();