const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    
    document.querySelector('.filter-btn.active').classList.remove('active');
    button.classList.add('active');

    const selectedFilter = button.getAttribute('data-filter');

    cards.forEach((card) => {
      const cardCategory = card.getAttribute('data-category');

      if (selectedFilter === 'all' || cardCategory === selectedFilter) {
        card.style.display = 'flex'; 
      } else {
        card.style.display = 'none'; 
      }
    });

  });
});