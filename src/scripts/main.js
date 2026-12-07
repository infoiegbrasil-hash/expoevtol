// JS do site: gaveta do menu em telas pequenas e carregamento do vídeo ao clicar.

// Menu: até 1400px o menu vira uma gaveta que entra pela direita.
const header = document.querySelector('[data-header]');

if (header) {
  const toggle = header.querySelector('[data-menu-toggle]');
  const fechamentos = header.querySelectorAll('[data-menu-close]');
  const expansores = header.querySelectorAll('[data-menu-expandir]');
  const largura = window.matchMedia('(min-width: 1401px)');

  // Com a gaveta aberta, o resto da página sai do alcance do teclado e dos
  // leitores de tela — só o menu responde.
  const resto = () =>
    Array.from(document.body.children).filter(
      (el) => el !== header && !el.tagName.startsWith('ASTRO-') && el.tagName !== 'SCRIPT'
    );

  const abrirGaveta = (estado) => {
    header.classList.toggle('aberto', estado);
    // Trava a rolagem da página enquanto a gaveta estiver aberta.
    document.body.classList.toggle('menu-aberto', estado);
    toggle.setAttribute('aria-expanded', String(estado));
    resto().forEach((el) => {
      el.inert = estado;
    });
  };

  toggle.addEventListener('click', () => {
    const abrindo = !header.classList.contains('aberto');
    abrirGaveta(abrindo);
    // Espera o quadro seguinte: a gaveta só aceita foco depois de ficar visível.
    if (abrindo) requestAnimationFrame(() => header.querySelector('[data-menu-close]')?.focus());
  });

  fechamentos.forEach((alvo) =>
    alvo.addEventListener('click', () => {
      abrirGaveta(false);
      toggle.focus();
    })
  );

  // Submenus: um aberto por vez, como num acordeão.
  expansores.forEach((botao) => {
    botao.addEventListener('click', () => {
      const aberto = botao.getAttribute('aria-expanded') === 'true';
      expansores.forEach((outro) => outro.setAttribute('aria-expanded', 'false'));
      botao.setAttribute('aria-expanded', String(!aberto));
    });
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && header.classList.contains('aberto')) {
      abrirGaveta(false);
      toggle.focus();
    }
  });

  // Ao voltar para a largura do menu horizontal, a gaveta sai de cena.
  largura.addEventListener('change', (evento) => {
    if (evento.matches) abrirGaveta(false);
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
