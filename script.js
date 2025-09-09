let startX = 0;
let selectedDinners = [];
const cards = document.querySelectorAll('.menu-card');
const pickedList = document.getElementById('picked-list');
const results = document.getElementById('results');
cards.forEach(card => {
  card.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });
  card.addEventListener('touchmove', e => {
    let moveX = e.touches[0].clientX;
    let diff = moveX - startX;
    card.style.transform = `translateX(${diff}px) rotate(${diff / 10}deg)`;
  });
  card.addEventListener('touchend', e => {
    let endX = e.changedTouches[0].clientX;
    let diff = endX - startX;
    if (Math.abs(diff) > 100) {
      if (diff > 0) {
        selectedDinners.push(card.querySelector('h2').textContent);
      }
      card.style.transform = `translateX(${diff > 0 ? 1000 : -1000}px)`;
      setTimeout(() => {
        card.remove();
        if (document.querySelectorAll('.menu-card').length === 0) {
          showResults();
        }
      }, 300);
    } else {
      card.style.transform = 'translateX(0)';
    }
  });
});
function showResults() {
  results.style.display = 'block';
  selectedDinners.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    pickedList.appendChild(li);
  });
}