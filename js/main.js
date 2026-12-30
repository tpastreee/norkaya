
function toggleMenu() {
  const menu = document.getElementById('navMenu');
  const button = document.querySelector('.menu-toggle');
  const isOpen = menu.classList.toggle('open');

  button.setAttribute('aria-expanded', isOpen);
  button.textContent = isOpen ? '✕' : '☰';
}

document.querySelectorAll('#navMenu a').forEach(function(link) {
  link.addEventListener('click', function() {
    const menu = document.getElementById('navMenu');
    const button = document.querySelector('.menu-toggle');

    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.textContent = '☰';
  });
});

document.addEventListener('click', function(e){
  const btn = e.target.closest('.acc-btn');
  if(!btn) return;
  const item = btn.closest('.acc-item');
  item.classList.toggle('open');
});
