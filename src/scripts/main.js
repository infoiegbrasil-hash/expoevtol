// JS da home: menu em telas pequenas e carregamento do vídeo ao clicar.

// Menu: o botão "Menu" abre e fecha a navegação em telas pequenas.
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Vídeo: troca a capa pelo player do YouTube só quando a pessoa clica no play.
document.querySelectorAll('[data-video]').forEach((screen) => {
  const play = screen.querySelector('[data-video-play]');
  if (!play) return;

  play.addEventListener('click', (event) => {
    event.preventDefault();

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${screen.dataset.video}?autoplay=1&rel=0`;
    iframe.title = 'Vídeo da Expo eVTOL';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;

    screen.replaceChildren(iframe);
  });
});
