# Expo eVTOL — Home

Home da Expo eVTOL em [Astro](https://astro.build), só com HTML, CSS e JavaScript (sem React, Tailwind ou bibliotecas de componentes).

## Como rodar

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve o conteúdo de dist/
```

## Estrutura

```
public/
  favicon.svg
  images/                 fotos, logos e ícones das redes
src/
  data/
    site.js               textos, menus, notícias, apoiadores, contatos
    ecosystem.js          nomes e ícones do ecossistema
  layouts/
    BaseLayout.astro      <head>, fontes e script
  pages/
    index.astro           monta a home com os componentes
  components/
    TopBar.astro          faixa fixa "Inscreva-se com 50% de desconto"
    Header.astro          barra superior, menu com submenus, acesso rápido
    Hero.astro            banner principal
    InfoStrip.astro       cartão de data, local e eventos simultâneos
    NewsSection.astro     seção de notícias
    NewsCard.astro        card de notícia (destaque ou horizontal)
    PhotoPlaceholder.astro  marcação de foto
    VideoSection.astro    vídeo sobre fundo ilustrativo
    Ecosystem.astro       oito frentes do ecossistema
    CtaBanner.astro       chamada "Reserve seu estande"
    Supporters.astro      apoio institucional
    Footer.astro          rodapé com mapa do site e contato
    Button.astro          botão de canto cortado
    SectionHeading.astro  selo + título de seção
    shapes/               formas decorativas (circuito, vertiporto, rota, asa)
  scripts/
    main.js               menu em telas pequenas e player do vídeo
  styles/
    global.css            cores, fontes e utilitários
```

O CSS de cada componente fica no `<style>` do próprio arquivo; cores e medidas compartilhadas são variáveis em `src/styles/global.css`.

## O que ainda falta preencher

- **Links com `#`** em `src/data/site.js`: submenus, acesso rápido, redes sociais, Área do Cliente e Política de Privacidade ainda não têm endereço.
- **Páginas internas**: os links `/evento/`, `/feira/`, `/programacao/`, `/noticias/`, `/localizacao/` e `/quero-ser-expositor/` apontam para páginas que ainda não existem neste projeto.
- **Fotos das notícias**: `PhotoPlaceholder.astro` é uma marcação; troque por `<img>` quando houver imagens.
- **Logos dos apoiadores**: `Supporters.astro` mostra marcações com o nome em texto.
- **Capa do vídeo**: usa a foto do banner como capa provisória.
- **Logo branco do rodapé**: `logo-expo-evtol-branco.png` foi extraído do banner e tem baixa resolução; troque pelo arquivo oficial.
- **Foto do banner**: `hero-evtol.jpg` é um recorte da arte original com o título apagado; troque pela foto sem texto.

## Créditos

Ícones das redes sociais: [Font Awesome Free](https://fontawesome.com) (CC BY 4.0).
