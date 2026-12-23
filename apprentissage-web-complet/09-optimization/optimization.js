// ========== Debounce ==========
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const searchInput = document.getElementById('search');
const searchOut = document.getElementById('search-out');

searchInput.addEventListener('input', debounce((e) => {
  searchOut.textContent = `Recherche lancée pour : "${e.target.value}"`;
}, 500));

// ========== Lazy + Intersection Observer ==========
const images = document.querySelectorAll('img[loading="lazy"]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('opacity-0');
      entry.target.classList.add('opacity-100');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

images.forEach(img => observer.observe(img));
