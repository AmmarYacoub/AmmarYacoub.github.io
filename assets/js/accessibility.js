// Keep accessible menu states in sync with the theme's existing controls.
(() => {
  const navButton = document.querySelector('#site-nav > button');
  const overflow = document.getElementById('navigation-overflow');
  if (navButton && overflow) {
    const syncNavigation = () => navButton.setAttribute('aria-expanded', String(!overflow.classList.contains('hidden')));
    new MutationObserver(syncNavigation).observe(overflow, { attributes: true, attributeFilter: ['class'] });
    syncNavigation();
  }

  const profileButton = document.querySelector('.author__urls-wrapper button');
  if (profileButton) {
    const syncProfile = () => profileButton.setAttribute('aria-expanded', String(profileButton.classList.contains('open')));
    new MutationObserver(syncProfile).observe(profileButton, { attributes: true, attributeFilter: ['class'] });
    syncProfile();
  }

  const themeToggle = document.querySelector('#theme-toggle [role="button"]');
  if (themeToggle) {
    themeToggle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        themeToggle.click();
      }
    });
  }

  document.querySelectorAll('.lab-gallery').forEach(gallery => {
    const photos = gallery.querySelectorAll('.lab-photo');
    const label = gallery.querySelector('.lab-index');
    let current = 0;
    const advance = step => {
      photos[current].hidden = true;
      current = (current + step + photos.length) % photos.length;
      photos[current].hidden = false;
      label.textContent = (current + 1) + ' of ' + photos.length;
    };
    gallery.querySelector('.lab-prev').addEventListener('click', () => advance(-1));
    gallery.querySelector('.lab-next').addEventListener('click', () => advance(1));
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        advance(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
  });
})();
