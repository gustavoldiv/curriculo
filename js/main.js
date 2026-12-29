(() => {
  const data = window.PORTFOLIO_CONFIG;
  const person = data.person;
  const byId = id => document.getElementById(id);
  function add(parent, tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    parent.append(element);
    return element;
  }
  byId('headline').textContent = person.headline;
  byId('intro').textContent = person.introduction;
  byId('paper').textContent = [person.location, person.email, person.linkedin].join(' · ');
  person.facts.forEach(fact => add(byId('facts'), 'div', fact));
  for (const item of data.cases) {
    const panel = add(byId('projects'), 'details');
    const title = add(panel, 'summary', item.title);
    add(title, 'span', item.status);
    const grid = add(panel, 'div');
    grid.className = 'columns';
    for (const [name, value] of [['Contexto', item.context], ['Minha contribuição', item.contribution], ['Resultado e estágio', item.result], ['Temas', item.tags.join(' · ')]]) {
      const cell = add(grid, 'div');
      add(cell, 'strong', name);
      add(cell, 'p', value);
    }
  }
  for (const job of data.experience) {
    const row = add(byId('jobs'), 'article');
    add(row, 'small', job.period);
    add(row, 'h3', job.role);
    add(row, 'b', job.organization).className = job.brand;
    add(row, 'p', job.description);
    if (job.activities.length) {
      const panel = add(row, 'details');
      add(panel, 'summary', 'Veja mais');
      const list = add(panel, 'ul');
      job.activities.forEach(activity => add(list, 'li', activity));
    }
  }
  const skills = [
    ['Melhoria contínua','M20 7a9 9 0 1 0 1 8M20 2v6h-6M8 12l3 3 5-6'],
    ['Transformação digital','M3 3h18v13H3zM12 16v5M7 21h10M6 12l4-4 3 3 5-5'],
    ['Resolução de problemas','M21 11a9 9 0 1 1-8-8M16 12a4 4 0 1 1-4-4M12 12l9-9M17 3v4h4'],
    ['IA / Automação','M4 5h16v14H4zM8 9h8v6H8zM9 2v3m6-3v3M9 19v3m6-3v3M1 9h3m-3 6h3M20 9h3m-3 6h3'],
    ['Pensamento criativo','M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4M12 17v-6l3-3m-3 3L9 8'],
    ['Liderança','M5 22V3q4-2 8 0t8 0v10q-4 2-8 0t-8 0'],
    ['Colaboração','M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a6 5 0 0 1 12 0v2M16 4a4 4 0 0 1 0 8m1 3q5 0 5 6'],
    ['Qualidade','M12 2l9 3v6q0 6-9 11-9-5-9-11V5zM8 11l3 3 5-6'],
    ['Melhoria de processos','M2 4h7v6H2zM15 14h7v6h-7zM12 7h7v4M5 13v4h7M9 14l3 3-3 3'],
    ['Experiência do cliente','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 14q4 5 8 0M9 9v1m6-1v1'],
    ['Organização e planejamento','M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15l3 3 5-5']
  ];
  for (const [title, path] of skills) {
    const row = add(byId('skills'), 'li');
    row.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
    row.append(title);
  }
  function qualification(id, title, description) {
    const row = add(byId(id), 'article');
    add(row, 'strong', title);
    add(row, 'p', description);
  }
  data.education.forEach(x => qualification('education',x.title,[x.kind,x.institution,x.period].join(' · ')));
  data.courses.forEach(x => qualification('courses',x.title,x.provider+' · '+x.year));
  if (data.languages.length) qualification('languages','Idiomas',data.languages.join(' · '));
  for (const [label,url] of [[person.email,'mailto:'+person.email],['LinkedIn ↗',person.linkedin],['GitHub ↗',person.github]]) {
    const link = add(byId('links'),'a',label);
    link.href = url;
    if (url.startsWith('https:')) { link.target='_blank'; link.rel='noopener'; }
  }
  const menu = byId('menu');
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open));
    byId('nav').classList.toggle('open',open);
  }
  menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', event => { if (!menu.contains(event.target)) toggle(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && byId('nav').classList.contains('open')) { toggle(false); menu.focus(); }
  });
  byId('print').onclick = () => window.print();
  let closed;
  window.addEventListener('beforeprint', () => {
    closed ??= [...document.querySelectorAll('details:not([open])')];
    closed.forEach(panel => panel.open = true);
  });
  window.addEventListener('afterprint', () => {
    closed?.forEach(panel => panel.open = false);
    closed = null;
  });
})();
