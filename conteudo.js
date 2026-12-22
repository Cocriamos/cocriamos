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

  /* desenho: ilustração usada enquanto não houver capa (porca, formatura ou palco) */
  coberturas: [
    { nome: 'Festa de 15 anos',  texto: 'Festa de 15 country, com 1,6 milhão de visualizações.', capa: 'dubflow.jpg', desenho: '',          link: '' },
    { nome: 'Funeral da porca',  texto: '', capa: '', desenho: 'porca',     link: '' },
    { nome: 'Formaturas',        texto: '', capa: '', desenho: 'formatura', link: '' },
    { nome: 'Eventos',           texto: '', capa: '', desenho: 'palco',     link: '' },
  ],
};
