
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

document.querySelectorAll('.product-gallery').forEach(function(gallery) {
  const main = gallery.querySelector('.gallery-main');

  gallery.querySelectorAll('.thumb-frame').forEach(function(thumb) {
    thumb.addEventListener('click', function() {
      let media;

      if (thumb.dataset.galleryVideo) {
        media = document.createElement('video');
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
        media.poster = thumb.dataset.galleryPoster;
        media.setAttribute('aria-label', thumb.dataset.galleryAlt);

        const source = document.createElement('source');
        source.src = thumb.dataset.galleryVideo;
        source.type = 'video/mp4';
        media.append(source);
      } else {
        media = document.createElement('img');
        media.src = thumb.dataset.galleryImage;
        media.alt = thumb.dataset.galleryAlt;
      }

      main.replaceChildren(media);
      gallery.querySelectorAll('.thumb-frame').forEach(function(item) {
        item.setAttribute('aria-pressed', String(item === thumb));
      });
    });
  });
});
