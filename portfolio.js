/* Homepage enhancements. The full timeline markup remains the no-script fallback. */
(() => {
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const button = (text, cls, action) => {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', action);
    return b;
  };
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const pressed = (node, value) => node.setAttribute('aria-pressed', value);
  const txt = (node, sel) => $(sel, node)?.textContent.trim() || '';

  // Bearings and range marks share the Tokyo-centered projection in japan.svg.
  const scope = $('.scope');
  $('#markings').innerHTML = [63,126,189,252,271].map(r =>
    `<circle cx="300" cy="300" r="${r}" opacity="${r === 252 ? .72 : .34}"/>`
  ).join('') + repeat(12, i => `<path d="M300 48V290" transform="rotate(${i * 30} 300 300)" opacity=".26" ${i%3 ? 'stroke-dasharray="3 5"' : ''}/>`) +
    repeat(180, i => `<path transform="rotate(${i * 2} 300 300)" d="M300 32v${i%5 ? 5 : 12}" opacity="${i%5 ? .47 : .95}"/>`) +
    repeat(12, i => {
      const theta = i * Math.PI / 6;
      const bearing = i%3 ? String(i*30).padStart(3,'0') : 'NESW'[i/3];
      return `<text x="${300 + 286*Math.sin(theta)}" y="${304 - 286*Math.cos(theta)}" text-anchor="middle">${bearing}</text>`;
    }) + repeat(4, i => `<path d="M273 21a280 280 0 0 1 54 0" stroke-width="2" opacity=".8" transform="rotate(${i*90+45} 300 300)"/>`);
  const sweep = $('#sweepToggle');
  let playing = !reduceMotion;
  function updateSweep() {
    scope.classList.toggle('running', playing);
    sweep.title = playing ? 'Pause radar' : 'Play radar';
    sweep.setAttribute('aria-label', sweep.title);
    $('path', sweep).setAttribute('d', playing ? 'M8 5v14m8-14v14' : 'M6 4v16l13-8z');
  }
  sweep.onclick = () => { playing = !playing; updateSweep(); };
  updateSweep();
  new IntersectionObserver(([entry]) => {
    scope.classList.toggle('offscreen', !entry.isIntersecting);
  }).observe(scope);

  // Editorial summaries and artwork are keyed to the permanent project anchors.
  const previews = {
    aegis: ['Security', 'Five threat intelligence feeds mapped onto a live 3D globe.', '#5ef0b2', 'globe'],
    komainu: ['Security AI', 'Six layers of protection around an AI coding agent, even when the model is fooled.', '#88b9ff', 'shield'],
    focushear: ['AI', 'Choose a speaker and follow their voice with real-time captions.', '#ffc77f', 'wave'],
    patchswarm: ['Security AI', 'A team of agents that tests vulnerabilities and verifies fixes in a sandbox.', '#baabff', 'mesh'],
    'ai-wargame': ['Security AI', 'Watch two AI agents compete over a simulated corporate network.', '#ff997e', 'mesh'],
    meritpass: ['AI Web', 'Practical hiring assessments for international students in Japan.', '#b5cbed', 'document'],
    'echo-chamber': ['Web', 'Reverse gravity and face your past self in a platform game.', '#c599ff', 'game'],
    humagination: ['Web', 'Learn, write and prove authorship without AI.', '#efb1d8', 'document'],
    roomledger: ['AI', 'Turn room photos into a private inventory for insurance claims.', '#ffbc86', 'cube'],
    pickyourlinux: ['Web', 'A quiz and interactive family tree for exploring 56 Linux distributions.', '#86dda4', 'tree'],
    'g2-translator': ['AI', 'Vietnamese-to-English captions on a pair of smart glasses.', '#8ce1ee', 'glasses'],
    noiflow: ['AI Web', 'A teacher-controlled workspace for English classes in Vietnam.', '#7cd8ff', 'document'],
    tabetalk: ['AI', 'Split restaurant bills by recognizing who ordered each item.', '#f5ad83', 'wave'],
    kadysenglish: ['Web', 'My first client website, built for a freelance English teacher.', '#bbe3ff', 'browser'],
    portfolio: ['Web', 'The design and development behind this portfolio.', '#70f0ba', 'browser']
  };
  function illustration(kind) {
    const art = el('span', 'art');
    art.setAttribute('aria-hidden', 'true');
    const dot = (x,y,r=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
    let drawing = '';
    if (kind === 'globe') {
      drawing = `<g transform="rotate(-20 200 106)" stroke-width=".85">
        <circle cx="200" cy="106" r="78" fill="#08241f"/>
        ${repeat(6,i=>`<ellipse cx="200" cy="106" rx="${(i+1)*12.5}" ry="78" opacity=".42"/>`)}
        ${repeat(9,i=>`<ellipse cx="200" cy="${42+i*16}" rx="${Math.sqrt(78**2-(64-i*16)**2)}" ry="9" opacity=".37"/>`)}
        <ellipse cx="200" cy="106" rx="131" ry="33" stroke-dasharray="2 4"/>
        <path d="M83 121Q177 15 275 116M132 71Q234 1 267 144M148 156Q196 58 249 78" stroke-width="1.6"/>
        ${dot(132,71)}${dot(267,144)}${dot(148,156)}${dot(249,78)}${dot(83,121)}</g>`;
    } else if (kind === 'shield') {
      drawing = repeat(6,i=>`<path transform="translate(${-21+i*8} ${10-i*4})" d="M200 38l60 21v35q0 40-60 72-60-32-60-72V59Z" fill="#0c1b2b" fill-opacity=".68" stroke-opacity="${.25+i*.14}"/>`) +
        '<path d="M219 43l45 16v26q0 31-45 56-45-25-45-56V59Z" stroke-dasharray="2 3"/><path d="M204 85l11 11 20-23" stroke-width="4"/>';
    } else if (kind === 'wave') {
      drawing = repeat(3, k=>`<path stroke-width="2.3" opacity="${1-k*.28}" d="${repeat(94,i=>{
        const x = i/93, y = 100+(k-1)*17*Math.sin(7*x);
        const h = 2 + Math.pow(Math.sin(x*Math.PI),1.5)*(6+50*Math.sin(11*x+k)**4)*(.4+.6*Math.sin(i*18)**2);
        return `M${34+i*3.55} ${(y-h).toFixed(1)}v${(2*h).toFixed(1)}`;
      })}"/>`);
    } else if (kind === 'mesh' || kind === 'tree') {
      drawing = repeat(8,i=>{
        const x=200+110*Math.cos(Math.PI*i/4), y=100+70*Math.sin(Math.PI*i/4);
        return `<path d="M200 100L${x} ${y}H${400-x}" opacity=".7"/>${dot(x,y,5)}`;
      }) + dot(200,100,10);
    } else {
      const paths = {
        cube:'M200 24l75 38v76l-75 38-75-38V62zM125 62l75 38 75-38m-75 38v76M125 138l75-38 75 38M200 24v76',
        document:'M146 24h79l30 30v122H146zM225 24v30h30M165 84h71m-71 17h71m-71 17h40m-40 30h21',
        browser:'M94 39h212v122H94zM94 64h212M106 52h6m6 0h6m6 0h6m40 42-17 17 17 17m48-34 17 17-17 17m-16-42-16 51',
        glasses:'M80 70h105v25q-2 44-54 41T80 70zm135 0h105q1 63-51 66t-54-41zM185 82q15-14 30 0M81 71l35-30h32m170 30-35-30h-32',
        game:'M55 147h92v-18h45m34-45h50v-18h65M120 96h21v21h-21zm146-1h21v21h-21zM194 54v66m-12-12 12 12 12-12'
      };
      drawing = `<path d="${paths[kind]}" stroke-width="2"/>`;
    }
    art.innerHTML = `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-linejoin="round">
      <path opacity=".09" d="${repeat(20,i=>`M${10+i*20} 0v200M0 ${10+i*20}h400`)}"/>
      <path d="M21 31V21h10m338 0h10v10M21 169v10h10m338 0h10v-10" opacity=".55"/>
      ${drawing}</svg>`;
    return art;
  }

  const readItems = timeline => $$('.timeline-item', timeline).map(node => {
    const title = txt(node,'h3'), award = txt(node,'.win-badge');
    return { id:node.id, title, date:txt(node,'.timeline-date'), award,
      medal: award.startsWith('1st') ? 'gold' : award ? 'silver' : '',
      content:$('.timeline-content',node) };
  });
  const [projectLog, careerLog, eventLog] = $$('#projects .timeline, #education .timeline');
  const builds = readItems(projectLog);
  const milestones = readItems(careerLog);
  const events = readItems(eventLog);
  const findProject = id => builds.find(item => item.id === id);

  // The featured illustrations explain the products without sending data to them.
  function addDemo(root, id, graphic) {
    const controls = el('div','demo-controls');
    const caption = el('p','demo-caption');
    caption.setAttribute('aria-live','polite');
    const choices = {
      focushear: [
        ['All voices', 'Three overlapping voices. Choose a speaker to isolate their waveform.'],
        ['A', 'Following speaker A. Voices B and C fade into the background.'],
        ['B', 'Following speaker B. Voices A and C fade into the background.'],
        ['C', 'Following speaker C. Voices A and B fade into the background.']
      ],
      komainu: [
        ['1','Sandboxing limits what the agent can access.'],
        ['2','A policy check reviews each command and URL before it runs.'],
        ['3','Taint tracking records when untrusted content enters the session.'],
        ['4','Redaction keeps secrets out of the model’s output.'],
        ['5','A scanner checks each file the agent writes.'],
        ['6','A tamper-evident log preserves a record of actions.']
      ],
      aegis: [
        ['Radar','Cloudflare Radar provides a global view of Internet activity.'],
        ['Ransomware','Ransomware.live tracks reported ransomware incidents.'],
        ['KEV','CISA lists vulnerabilities known to have been exploited.'],
        ['DShield','SANS ISC DShield collects reports of suspicious network traffic.'],
        ['abuse.ch','abuse.ch shares indicators of malware activity.']
      ]
    }[id];
    if (!choices) return;
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label', {focushear:'Illustrative voice isolation',komainu:'Protection layers',aegis:'Data sources'}[id]);
    const select = i => {
      $$('button',controls).forEach((b,k)=>pressed(b,i===k));
      caption.textContent = choices[i][1];
      if (id==='focushear') {
        $$('svg > path',graphic).slice(2).forEach((path,k)=>{
          path.style.opacity = !i ? 1-k*.28 : i===k+1 ? 1 : .055;
        });
      } else if (id==='komainu') {
        $$('svg > path',graphic).slice(2,8).forEach((path,k)=>{
          path.style.transform = 'translate(' + ((k-2.5)*32) + 'px,' + ((2.5-k)*6) + 'px)';
          path.style.opacity = i===k ? 1 : .22;
          path.setAttribute('stroke-opacity',1);
        });
        $$('svg > path',graphic).slice(-2).forEach(path=>path.style.opacity=0);
      } else {
        $$('circle',graphic).slice(1).forEach((circle,k)=>{
          circle.setAttribute('r',i===k ? 7 : 2.5);
          circle.style.opacity = i===k ? 1 : .38;
        });
      }
    };
    choices.forEach(([name],i)=>controls.append(button(name,'',()=>select(i))));
    root.append(controls,caption);
    select(0);
  }
  function openStory(item) {
    const preview = previews[item.id];
    Modal.open({
      title: preview ? item.title : events.includes(item) ? 'Event' : 'Background',
      size:'modal-lg',
      render(root) {
        if (preview) {
          const graphic = illustration(preview[3]);
          graphic.style.setProperty('--ink',preview[2]);
          root.append(graphic);
          addDemo(root,item.id,graphic);
        }
        const story = item.content.cloneNode(true);
        if (preview) $('h3',story).remove();
        if (item.medal) story.classList.add(item.medal);
        root.append(story);
        $('#modalCard').scrollTop = 0;
      }
    });
  }
  // Keep both old project URLs and links from inside event descriptions working.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const item = findProject(a.hash.slice(1));
    if (!item) return;
    e.preventDefault();
    if (Modal.isOpen()) Modal.close();
    openStory(item);
  });
  const deepLink = () => {
    const item = findProject(location.hash.slice(1));
    if (item) openStory(item);
    else if (Modal.isOpen()) Modal.close();
  };
  window.addEventListener('hashchange', deepLink);
  document.addEventListener('open-project', e => {
    const project = findProject(e.detail);
    if (project) openStory(project);
  });

  const work = $('#work');
  const featured = ['aegis', 'komainu', 'focushear'];
  function renderProjects(filter) {
    const items = filter === 'Featured' ? featured.map(findProject) : builds.filter(item =>
      filter === 'All' || (filter === 'Awarded' ? item.award : previews[item.id][0].split(' ').includes(filter)));
    work.replaceChildren(...items.map(item => {
      const [categories, summary, color, kind] = previews[item.id];
      const tile = button('', 'project', () => openStory(item));
      tile.style.setProperty('--ink',color);
      const copy = el('span','project-copy');
      copy.append(el('strong','',item.title),el('span','description',summary),
        el('small','',item.award || categories.split(' ').join(' / ')));
      tile.append(illustration(kind),copy);
      return tile;
    }));
  }
  for (const name of ['Featured','Security','AI','Web','Awarded','All']) {
    const filter = button(name === 'All' ? `All ${builds.length}` : name,'',()=>{
      $$('.filters button').forEach(b=>pressed(b,b===filter));
      renderProjects(name);
    });
    pressed(filter,name==='Featured');
    $('.filters').append(filter);
  }
  const modes = $$('.layouts button');
  modes.forEach((mode,i)=>mode.onclick=()=>{
    modes.forEach(b=>pressed(b,b===mode));
    work.classList.toggle('list',i===1);
  });
  renderProjects('Featured');
  projectLog.hidden = true;
  $('#workbench').hidden = false;

  function entry(item) {
    const b = button('', 'entry '+item.medal, ()=>openStory(item));
    b.append(el('small','',[item.date,item.award].filter(Boolean).join(' · ')),el('strong','',item.title));
    return b;
  }
  const career = el('div','career');
  career.append(...milestones.map(entry));
  careerLog.before(career);
  careerLog.hidden = true;

  const archive = el('div','archive');
  const chart = el('div','months');
  const headline = el('div','archive-head');
  const highlights = el('div','highlights');
  const wins = events.filter(e=>e.medal);
  const reset = button('Placements','',()=>showEvents(wins));
  const count = el('span','count');
  count.setAttribute('aria-live','polite');
  headline.append(count, reset);
  const all = button(`Browse all ${events.length} events`, 'archive-more', () => {
    Modal.open({title:'Events & competitions',render(root) {
      const scroll = $('#modalCard');
      const showList = () => {
        root.replaceChildren(...events.map(event=>listButton({
          label:event.title, tags:[event.date,event.award].filter(Boolean), medal:event.medal,
          onClick() {
            const top = scroll.scrollTop;
            const back = button('← All events','archive-more',()=>{
              showList();
              scroll.scrollTop = top;
              $$('.list-btn',root)[events.indexOf(event)].focus({preventScroll:true});
            });
            const story = event.content.cloneNode(true);
            if (event.medal) story.classList.add(event.medal);
            root.replaceChildren(back, story);
            scroll.scrollTop = 0;
            back.focus();
          }
        })));
      };
      showList();
    }});
  });
  function showEvents(items,month) {
    count.textContent = month ? `${month} 2026 · ${items.length} event${items.length===1?'':'s'}` : `2026 · ${events.length} events · ${wins.length} placements`;
    pressed(reset,!month);
    $$('button',chart).forEach(b=>pressed(b,b.textContent===month));
    highlights.replaceChildren(...items.map(entry));
  }
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const groups = months.map(m=>events.filter(item=>item.date.startsWith(m)));
  const peak = Math.max(...groups.map(g=>g.length));
  months.forEach((m,i)=>{
    const group = groups[i];
    const b = button(m,'',()=>showEvents(group,m));
    b.disabled = !group.length;
    b.title = `${m} · ${group.length} events`;
    b.setAttribute('aria-label',b.title);
    b.style.setProperty('--level', (group.length/peak*100)+'%');
    b.prepend(el('i'));
    chart.append(b);
  });
  showEvents(wins);
  archive.append(headline,chart,highlights,all);
  eventLog.before(archive);
  eventLog.hidden = true;
  deepLink();

  const jump = $('#quickFind');
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd',jump).textContent='Ctrl K';
  function search() {
    const results = [];
    for (const [label,items] of [['Project',builds], ['Event',events], ['Background',milestones]]) {
      items.forEach(item=>results.push({
        title:item.title, label, keywords:txt(item.content,'.timeline-tags')+' '+item.date+' '+item.award,
        action:()=>openStory(item)
      }));
    }
    $$('.blog-card').forEach(article=>results.push({
      title:txt(article,'h3'),label:'Article',action:()=>$('a',article).click()
    }));
    $$('.skill-category').forEach(skill=>results.push({
      title:skill.dataset.category,label:'Skills',keywords:txt(skill,'.skill-tags'),action:()=>skill.click()
    }));
    const sections = $$('main section[id]:not(#home)').map(section=>({
      title:txt(section,'h2'),label:'Section',action:()=>{ location.hash=section.id; }
    }));
    sections.push({title:'Open terminal',label:'Action',action:()=>$('#openTerminalBtn').click()});
    Modal.open({title:'Search portfolio',render(root) {
      const input = el('input','find');
      input.type = 'search';
      input.autofocus = true;
      input.placeholder = 'Projects, events, articles, skills…';
      input.setAttribute('aria-label','Search portfolio');
      const matches = el('div','matches');
      root.append(input,matches);
      let index = 0;
      const select = (n) => {
        const buttons = $$('button',matches);
        if (!buttons.length) return;
        index = (n+buttons.length)%buttons.length;
        buttons.forEach((b,i)=>b.classList.toggle('selected',i===index));
        buttons[index].scrollIntoView({block:'nearest',behavior:'instant'});
      };
      const update = () => {
        const q=input.value.trim().toLowerCase();
        const catalog = q ? [...sections,...results] : sections;
        const filtered = catalog.filter(r=>[r.title,r.label,r.keywords].join(' ').toLowerCase().includes(q));
        matches.replaceChildren(...filtered.map(r=>{
          const b=button(r.title,'',()=>{Modal.close(); r.action();});
          b.append(el('small','',r.label));
          return b;
        }));
        if (!filtered.length) matches.append(el('p','count','No matches. Try another term.'));
        select(0);
      };
      input.oninput=update;
      input.onkeydown=e=>{
        if (e.key==='ArrowDown'||e.key==='ArrowUp') {
          e.preventDefault();
          select(index+(e.key==='ArrowDown'?1:-1));
        } else if (e.key==='Enter') { e.preventDefault(); $('.selected',matches)?.click(); }
      };
      update();

    }});
  }
  jump.onclick=search;
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape' && navLinksEl.classList.contains('mobile-open')) hamburger.click();
    if (!(e.metaKey||e.ctrlKey) || e.key.toLowerCase()!=='k' || $('.term-overlay')) return;
    e.preventDefault();
    if (Modal.isOpen()) Modal.close();
    else search();
  });
})();
