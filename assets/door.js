const entrance = document.querySelector('#entrance');
const gallery = document.querySelector('#episodes');
const doorLink = document.querySelector('#open-door');
const galleryTitle = document.querySelector('#gallery-title');
const returnLink = document.querySelector('#return-to-door');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let openingTimer = null;

function showCurrentView() {
  const showGallery = window.location.hash === '#episodes';
  entrance.hidden = showGallery;
  gallery.hidden = !showGallery;
  entrance.classList.remove('opening');
  doorLink.setAttribute('aria-expanded', String(showGallery));
}

function resetView() {
  window.clearTimeout(openingTimer);
  openingTimer = null;
  showCurrentView();
  if (gallery.hidden) {
    doorLink.focus({ preventScroll: true });
  } else {
    galleryTitle.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

function hasModifier(event) {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

doorLink.setAttribute('aria-controls', gallery.id);
showCurrentView();

doorLink.addEventListener('click', event => {
  if (hasModifier(event)) return;
  event.preventDefault();
  if (openingTimer !== null) return;

  const enterGallery = () => {
    window.history.pushState(null, '', '#episodes');
    resetView();
  };

  if (reducedMotion.matches) {
    enterGallery();
  } else {
    entrance.classList.add('opening');
    openingTimer = window.setTimeout(enterGallery, 900);
  }
});

returnLink.addEventListener('click', event => {
  if (hasModifier(event)) return;
  event.preventDefault();
  window.history.pushState(null, '', returnLink.href);
  resetView();
});

window.addEventListener('popstate', resetView);
