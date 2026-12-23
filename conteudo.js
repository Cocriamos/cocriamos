/* ------------------------------------------------------------------
   É AQUI QUE VOCÊ EDITA O SITE.
   - whatsapp: só números, com 55 + DDD. Ex.: '5531999999999'
   - capa: arquivo dentro da repositório, junto com o index.html
   - valor: o número de visualizações sem pontos (define o tamanho da bolha; use null se não houver)
   - foco: parte da capa que aparece na bolha (horizontal vertical)
   - link: endereço do vídeo (Instagram, TikTok, YouTube). Vazio = sem link.
   Para incluir um trabalho novo, copie uma linha { ... } e troque os dados.
------------------------------------------------------------------- */
window.SITE = {
  whatsapp: '5511978229961',

  cases: [
    { nome: 'Dubflow',       capa: 'dubflow.jpg',      numero: '1,6 mi',   medida: 'visualizações', fizemos: 'Roteiro, captação e edição',        valor: 1600000, foco: '50% 88%', link: '' },
    { nome: 'Marcelino',     capa: 'marcelino.jpg',    numero: '1,1 mi',   medida: 'visualizações', fizemos: 'Roteiro',                           valor: 1100000, foco: '50% 12%', link: '' },
    { nome: 'Gustavo Czou',  capa: 'gustavo-czou.jpg', numero: '128,5 mil', medida: 'visualizações', fizemos: 'Roteiro',                          valor: 128500, foco: '50% 38%', link: '' },
    { nome: 'Maria Elisa',   capa: 'maria-elisa.jpg',  numero: '67,5 mil', medida: 'visualizações', fizemos: 'Roteiro, direcionamentos e edição', valor: 67500, foco: '60% 42%', link: '' },
    { nome: 'Didi Vereador', capa: 'didi.jpg',         numero: '51,8 mil', medida: 'visualizações', fizemos: 'Roteiro, captação e edição',        valor: 51800, foco: '80% 42%', link: '' },
    { nome: 'Penoni',        capa: 'penoni.jpg',       numero: '4.374',    medida: 'curtidas',      fizemos: 'Roteiro e direcionamentos',         valor: null, foco: '50% 0%', link: '' },
  ],

  /* texto: frase embaixo do nome (vazio = sem frase)
     desenho: ilustração usada enquanto não houver capa (porca, formatura ou palco)
     previa: vídeo curto e sem som que roda no cartão (opcional)
     stories: arquivos da pasta "stories", na ordem em que passam. Para tirar um, apague o nome dele. */
  coberturas: [
    { nome: 'Funeral da porca',  texto: '', capa: 'stories/funeral-da-porca-capa.webp', previa: 'stories/funeral-da-porca-previa.mp4', desenho: 'porca', link: '',
      stories: [
        'funeral-da-porca-1.mp4', 'funeral-da-porca-2.mp4', 'funeral-da-porca-3.jpg', 'funeral-da-porca-4.mp4', 'funeral-da-porca-5.mp4',
        'funeral-da-porca-6.mp4', 'funeral-da-porca-7.mp4', 'funeral-da-porca-8.mp4', 'funeral-da-porca-9.mp4', 'funeral-da-porca-10.mp4',
        'funeral-da-porca-11.mp4', 'funeral-da-porca-12.mp4', 'funeral-da-porca-13.mp4', 'funeral-da-porca-14.mp4', 'funeral-da-porca-15.mp4',
        'funeral-da-porca-16.mp4', 'funeral-da-porca-17.mp4', 'funeral-da-porca-18.mp4',
      ] },
    { nome: 'Festa de 15 anos',  texto: '', capa: 'stories/festa-de-15-capa.webp', previa: 'stories/festa-de-15-previa.mp4', desenho: '', link: '',
      stories: [
        'festa-de-15-1.mp4', 'festa-de-15-2.mp4', 'festa-de-15-3.mp4', 'festa-de-15-4.mp4', 'festa-de-15-5.mp4',
        'festa-de-15-6.mp4', 'festa-de-15-7.mp4', 'festa-de-15-8.mp4', 'festa-de-15-9.mp4', 'festa-de-15-10.mp4', 'festa-de-15-11.mp4',
        'festa-de-15-12.mp4', 'festa-de-15-13.mp4', 'festa-de-15-14.mp4', 'festa-de-15-15.mp4', 'festa-de-15-16.mp4',
        'festa-de-15-17.mp4',
      ] },
    { nome: 'Formaturas',        texto: '', capa: 'stories/formaturas-capa.webp?v=3', previa: 'stories/formaturas-previa.mp4?v=4', desenho: 'formatura', link: '',
      stories: [
        'formaturas-1.mp4', 'formaturas-2.mp4', 'formaturas-3.mp4', 'formaturas-4.mp4', 'formaturas-5.mp4',
        'formaturas-6.mp4', 'formaturas-7.mp4', 'formaturas-8.mp4', 'formaturas-9.mp4',
      ] },
    { nome: 'Eventos',           texto: '', capa: 'stories/eventos-capa.webp', previa: 'stories/eventos-previa.mp4', desenho: 'palco', link: '',
      stories: [
        'eventos-1.mp4', 'eventos-2.mp4', 'eventos-3.mp4', 'eventos-4.mp4', 'eventos-5.mp4', 'eventos-6.mp4',
        'eventos-7.mp4', 'eventos-8.mp4', 'eventos-9.mp4', 'eventos-10.mp4', 'eventos-11.mp4', 'eventos-12.mp4',
        'eventos-13.mp4', 'eventos-14.mp4', 'eventos-15.mp4', 'eventos-16.mp4', 'eventos-17.mp4', 'eventos-18.mp4',
        'eventos-19.mp4', 'eventos-20.mp4', 'eventos-21.mp4', 'eventos-22.mp4',
      ] },
  ],

  /* anuncios: os formatos da seção Criação de anúncios. Os arquivos ficam na pasta "stories". */
  anuncios: [
    { nome: 'Anúncios em motion',  capa: 'stories/anuncio-motion-capa.webp',   previa: 'stories/anuncio-motion-previa.mp4',   stories: ['anuncio-motion.mp4'] },
    { nome: 'Anúncios UGC',        capa: 'stories/anuncio-ugc-2-capa.webp',    previa: 'stories/anuncio-ugc-2-previa.mp4',    stories: ['anuncio-ugc-2.mp4'] },
    { nome: 'Anúncios estáticos',  capa: 'stories/anuncio-estatico-capa.webp', previa: 'stories/anuncio-estatico-previa.mp4', stories: ['anuncio-estatico.mp4'] },
    { nome: 'Anúncios em vídeo',   capa: 'stories/anuncio-video-capa.webp',    previa: 'stories/anuncio-video-previa.mp4',    stories: ['anuncio-video.mp4'] },
    { nome: 'Anúncios com IA',     capa: 'stories/anuncio-ia-capa.webp',       previa: 'stories/anuncio-ia-previa.mp4',       stories: ['anuncio-ia.mp4'] },
    { nome: 'Anúncios ressignificados', capa: 'stories/anuncio-ressignificado-capa.webp', previa: 'stories/anuncio-ressignificado-previa.mp4', stories: ['anuncio-ressignificado.mp4'] },
  ],
};
