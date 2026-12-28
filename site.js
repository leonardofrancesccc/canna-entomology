(() => {
  'use strict';
  const d = window.CANNA_DADOS || { contatos: {}, publicacoes: [], posteres: [], materiais: [] };
  const navBtn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#nav-mobile');
  if (navBtn && nav) {
    navBtn.addEventListener('click', () => {
      const open = navBtn.getAttribute('aria-expanded') === 'true';
      navBtn.setAttribute('aria-expanded', String(!open));
      nav.hidden = open;
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.hidden = true; navBtn.setAttribute('aria-expanded', 'false'); }
    });
  }
  document.querySelectorAll('[data-year]').forEach(n => n.textContent = String(new Date().getFullYear()));
  document.querySelectorAll('[data-link]').forEach(el => {
    const k = el.dataset.link;
    const value = (d.contatos || {})[k];
    if (!value) { el.hidden = true; return; }
    el.href = k === 'email' ? 'mailto:' + value : value;
    if (k !== 'email') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
  });
  const text = (el, type, value, css) => {
    const child = document.createElement(type);
    if (css) child.className = css;
    child.textContent = value;
    el.appendChild(child);
    return child;
  };
  const safeLink = (url) => typeof url === 'string' && (/^https:\/\//i.test(url) || /^pdfs\/[a-z0-9_./-]+\.pdf$/i.test(url));
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const makeLink = (url, label, cls) => {
    const a = document.createElement('a');
    a.className = cls; a.textContent = label;
    if (safeLink(url)) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  };
  const home = document.querySelector('#home-publications');
  if (home) {
    home.replaceChildren();
    (d.publicacoes || []).slice(0,2).forEach(item => {
      const a=makeLink(item.url, '', 'feature-publication');
      text(a,'small',String(item.ano)+' / '+item.tipo.toUpperCase());
      text(a,'strong',item.titulo);
      text(a,'span',item.periodico+' ↗');
      home.appendChild(a);
    });
  }
  const pubRoot = document.querySelector('#publication-list');
  if (pubRoot) {
    const field = document.querySelector('#pub-search');
    const count = document.querySelector('#pub-count');
    const empty = document.querySelector('#pub-empty');
    const render = () => {
      const q=norm(field?.value);
      const matches=(d.publicacoes||[]).filter(x => norm([x.titulo,x.autores,x.resumo,x.periodico,x.palavras].join(' ')).includes(q));
      pubRoot.replaceChildren();
      matches.forEach(item => {
        const card=document.createElement('article');card.className='pub-card';
        const year=text(card,'span',String(item.ano),'pub-year');
        const content=document.createElement('div');card.appendChild(content);
        text(content,'span',item.tipo+' / '+item.periodico,'pub-tag');
        text(content,'h3',item.titulo);
        text(content,'p',item.autores,'pub-authors');
        text(content,'p',item.resumo,'pub-summary');
        card.appendChild(makeLink(item.url,'Ler artigo ↗','pub-link'));
        pubRoot.appendChild(card);
      });
      count.textContent=`${matches.length} ${matches.length===1?'publicação encontrada':'publicações encontradas'}`;
      empty.hidden=matches.length!==0;
    };
    field?.addEventListener('input',render);render();
    const poster=document.querySelector('#poster-list');
    if(poster&&(d.posteres||[]).length){
      poster.replaceChildren();
      [...(d.posteres||[])].sort((a,b)=>Number(b.ano||0)-Number(a.ano||0)).forEach(item => {
        const card=document.createElement('article');card.className='poster-card';
        if(item.preview && /^assets\/[a-z0-9_./-]+\.webp$/i.test(item.preview)) {
          const img=document.createElement('img');
          img.className='poster-preview';img.src=item.preview;
          img.alt='Página do resumo científico publicado nos anais do evento';
          img.loading='lazy';card.appendChild(img);
        } else {
          const symbol=text(card,'div','▤','poster-placeholder');
          symbol.setAttribute('aria-hidden','true');
        }
        const body=document.createElement('div');body.className='poster-body';
        text(body,'span',`${item.categoria||'Trabalho em evento'} · ${item.ano}`,'poster-badge');
        text(body,'h3',item.titulo);
        text(body,'p',item.evento||'Evento científico','poster-event');
        if(item.autores)text(body,'p',item.autores,'poster-authors');
        if(item.descricao)text(body,'p',item.descricao,'poster-description');
        body.appendChild(makeLink(item.url,(item.acao||'Consultar trabalho')+' ↗','poster-action'));
        card.appendChild(body);poster.appendChild(card);
      });
    }
  }
  const mats=document.querySelector('#material-list');
  if(mats){
    const input=document.querySelector('#material-search');
    const empty=document.querySelector('#material-empty');
    const count=document.querySelector('#material-count');
    let current='todos';
    const render=()=>{
      const q=norm(input?.value);
      const matches=(d.materiais||[]).filter(x=>(current==='todos'||x.categoria===current)&&norm([x.titulo,x.descricao,x.palavras,x.tipo].join(' ')).includes(q));
      mats.replaceChildren();
      matches.forEach(item=>{
        const article=document.createElement('article');article.className='material-card';
        const top=document.createElement('div');top.className='material-top';
        const icon=text(top,'div',item.categoria==='fichas'?'▤':item.categoria==='artigos'?'⌕':'◈','material-icon');
        text(top,'span',item.tipo+' / '+item.ano);article.appendChild(top);
        const content=document.createElement('div');content.className='material-content';
        text(content,'h3',item.titulo);text(content,'p',item.descricao);
        content.appendChild(makeLink(item.url,item.acao+' ↗','material-action'));
        article.appendChild(content);mats.appendChild(article);
      });
      count.textContent=`${matches.length} ${matches.length===1?'material disponível':'materiais disponíveis'}`;
      empty.hidden=matches.length!==0;
    };
    input?.addEventListener('input',render);
    document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
      current=btn.dataset.category;
      document.querySelectorAll('.filter').forEach(b=>{let active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
      render();
    }));render();
  }
})();
