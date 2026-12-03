const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiryForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('parentName').trim();
  const studentClass = form.get('studentClass');
  const subject = form.get('subject');
  const message = form.get('message').trim();
  const text = `Hello Shilpi Tutorials, I would like to enquire about tuition.\n\nParent/Guardian name: ${name}\nStudent's class: ${studentClass}\nSubject(s): ${subject}\nAdditional details: ${message || 'Not specified'}\n\nPlease share further details about availability and fees.`;
  window.open(`https://wa.me/919041555587?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
