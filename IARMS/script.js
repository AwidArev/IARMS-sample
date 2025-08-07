window.addEventListener('load', () => {
    document.getElementById('page-loader').classList.add('hidden');
  });
  
  // Navigate function with loader
  function navigate(url) {
    const loader = document.getElementById('page-loader');
    loader.classList.remove('hidden');
    setTimeout(() => {
      window.location.href = url;
    }, 1000);
  }
  
  // Background slider logic
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;
  
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      slide.style.animation = 'none';
      slide.offsetHeight;
      if (i === index) {
        slide.classList.add('active');
      }
    });
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }
  
  showSlide(currentSlide);
  setInterval(nextSlide, 5000); // Change every 5 seconds
  