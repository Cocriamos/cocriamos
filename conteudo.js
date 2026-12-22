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

  /* desenho: ilustração usada enquanto não houver capa (porca, formatura ou palco)
     previa: vídeo curto e sem som que roda no cartão (opcional)
     stories: arquivos da pasta "stories", na ordem em que passam. Para tirar um, apague o nome dele. */
  coberturas: [
    { nome: 'Festa de 15 anos',  texto: 'Festa de 15 country, com 1,6 milhão de visualizações.', capa: 'dubflow.jpg', desenho: '', link: '',
      stories: ['festa-de-15-15.mp4', 'festa-de-15-16.mp4', 'festa-de-15-17.mp4'] },
    { nome: 'Funeral da porca',  texto: '', capa: 'stories/funeral-da-porca-capa.webp', desenho: 'porca', link: '',
      stories: ['funeral-da-porca-1.jpg'] },
    { nome: 'Formaturas',        texto: '', capa: '', desenho: 'formatura', link: '', stories: [] },
    { nome: 'Eventos',           texto: 'Party Hard, da abertura às 8h da manhã.', capa: 'stories/eventos-capa.webp', previa: 'stories/eventos-previa.mp4', desenho: 'palco', link: '',
      stories: [
        'eventos-1.mp4', 'eventos-2.mp4', 'eventos-3.mp4', 'eventos-4.mp4', 'eventos-5.mp4', 'eventos-6.mp4',
        'eventos-7.mp4', 'eventos-8.mp4', 'eventos-9.mp4', 'eventos-10.mp4', 'eventos-11.mp4', 'eventos-12.mp4',
        'eventos-13.mp4', 'eventos-14.mp4', 'eventos-15.mp4', 'eventos-16.mp4', 'eventos-17.mp4', 'eventos-18.mp4',
        'eventos-19.mp4', 'eventos-20.mp4', 'eventos-21.mp4', 'eventos-22.mp4',
      ] },
  ],
};
