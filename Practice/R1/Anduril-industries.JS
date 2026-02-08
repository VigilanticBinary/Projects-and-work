document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".Header-icons");
  const landingPage = document.querySelector(".Landing-page");
  let lastScrollY = window.scrollY;
  let ticking = false;

  // Function to update header visibility based on scroll direction
  function updateHeader() {
    if (window.scrollY > landingPage.offsetHeight) {
      header.style.transitionDelay = '0s'; // Reset transition delay
    } else {
      header.style.transitionDelay = '0.3s'; // Add delay when near the landing page
    }

    if (window.scrollY > lastScrollY) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScrollY = window.scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  });
});
pfc.startScreenCapture(2);
pfc