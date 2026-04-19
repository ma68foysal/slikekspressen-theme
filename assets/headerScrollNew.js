const topbar = document.querySelector('[data-topbar]');
const mainEl = document.querySelector('.main-content');
const body = document.getElementsByTagName('body')[0];
const videoSection = document.querySelector('.tcb-slideshow-section');

/**
  * Variables
  */
const topbarClientHeight = topbar ? topbar.clientHeight : 0;

/**
  * Functions
  */
const stickyHeader = () => {
  if (videoSection) {
    // Only make header sticky after the user has scrolled past the video section
    const videoHeight = videoSection.offsetHeight;
    if (window.scrollY >= videoHeight) {
      body.classList.add('sticky--header');
      if (mainEl) mainEl.style.paddingTop = `${topbarClientHeight}px`;
    } else {
      body.classList.remove('sticky--header');
      if (mainEl) mainEl.style.paddingTop = '';
    }
  } else {
    body.classList.add('sticky--header');
    if (mainEl) mainEl.style.paddingTop = `${topbarClientHeight}px`;
  }
};

stickyHeader();

/**
  * Eventlisteners
  */
document.addEventListener('scroll', stickyHeader);
window.addEventListener('resize', stickyHeader);
