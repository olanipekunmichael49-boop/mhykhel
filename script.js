const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

const galleryImages = document.querySelectorAll('.gallery-card img');
const imageModal = document.querySelector('.image-modal');
const modalImage = imageModal?.querySelector('img');
const modalCaption = imageModal?.querySelector('.modal-caption');
const modalClose = imageModal?.querySelector('.modal-close');

if (galleryImages.length && imageModal && modalImage && modalCaption && modalClose) {
  galleryImages.forEach((img) => {
    img.closest('.gallery-card')?.addEventListener('click', () => {
      imageModal.classList.add('open');
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalCaption.textContent = img.nextElementSibling?.querySelector('h3')?.textContent || img.alt;
      imageModal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    imageModal.classList.remove('open');
    imageModal.setAttribute('aria-hidden', 'true');
  };

  modalClose.addEventListener('click', closeModal);
  imageModal.addEventListener('click', (event) => {
    if (event.target === imageModal) closeModal();
  });
}
