const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
});

const burger = document.getElementById('burgerBtn');
const nav = document.getElementById('mainNav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
    burger.classList.toggle('active');
    burger.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  const navLinks = nav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

const dropsTrack = document.querySelector('.drops-track');
if (dropsTrack) {
  const dropCards = dropsTrack.querySelectorAll('.drop-card');
  const prevBtn = document.querySelector('.drops-arrow--prev');
  const nextBtn = document.querySelector('.drops-arrow--next');
  let currentIndex = 0;

  function showDrop(index) {
    dropCards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
  }

  if (prevBtn && nextBtn && dropCards.length > 0) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + dropCards.length) % dropCards.length;
      showDrop(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % dropCards.length;
      showDrop(currentIndex);
    });
  }
}

fetch('data/products.json')
  .then(response => response.json())
  .then(data => {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    data.forEach(item => {
      const card = document.createElement('article');
      card.className = 'product-card';

      card.innerHTML = `
        <img src="${item.image}" alt="${item.artist}">
        <div class="product-card__top">
          <div>
            <h4>${item.artist}</h4>
            <p class="product-card__meta">View Collection</p>
          </div>
          <div class="product-card__icon" aria-label="Book">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
          </div>
        </div>
        <div>
          <p class="product-card__price">${item.price}</p>
        </div>
      `;

      grid.appendChild(card);
    });
  })
  .catch(error => {
    console.error('Error loading products:', error);
  });