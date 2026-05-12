// Section navigation
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('nav-' + name).classList.add('active');
  window.scrollTo({ top: document.querySelector('nav').offsetTop, behavior: 'smooth' });
}

// Day tabs
function showDay(num, btn) {
  document.querySelectorAll('.day-content').forEach(d => d.classList.remove('active'));
  document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('day-' + num).classList.add('active');
  btn.classList.add('active');
}

// Shopping list toggle
function toggleCheck(e) {
  const li = e.target.closest('li');
  if (li) li.classList.toggle('checked');
}

// Auto-activate first nav on scroll past hero
window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight * 0.8) {
    if (!document.querySelector('.nav-links a.active')) {
      document.getElementById('nav-dias').classList.add('active');
    }
  }
});

// Smooth reveal on nav click from hero
document.querySelector('nav').addEventListener('click', (e) => {
  if (e.target.tagName === 'A') e.preventDefault();
});

// Initialize default
document.getElementById('nav-dias').classList.add('active');
