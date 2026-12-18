/* Use the article headings as the single source for navigation and search. */
(() => {
  const contents = $('.contents');
  const toggle = $('#contents-toggle');
  const list = $('#chapters');
  const compact = matchMedia('(max-width:980px)');
  const targets = $$('#introduction, .article-body h2, #comments');
  const links = targets.map(target => {
    const link = document.createElement('a');
    link.href = '#' + target.id;
    link.textContent = target.id === 'introduction' ? 'Introduction' :
      target.id === 'comments' ? 'Comments' : target.textContent;
    list.append(link);
    return link;
  });
  contents.hidden = false;

  let active = -1;
  function revealCurrent() {
    const item = links[active];
    if (!item || !list.clientHeight) return;
    const y = item.offsetTop;
    if (y < list.scrollTop) list.scrollTop = y;
    else if (y + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = y + item.offsetHeight - list.clientHeight;
    }
  }

  function trackSection() {
    const offset = parseFloat(getComputedStyle(targets[0]).scrollMarginTop) + 8;
    let next = 0;
    while (next + 1 < targets.length && targets[next + 1].getBoundingClientRect().top <= offset) next++;
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) next = targets.length - 1;
    if (active === next) return;
    links[active]?.removeAttribute('aria-current');
    active = next;
    links[active].setAttribute('aria-current','location');
    $('span',toggle).textContent = next ? links[next].textContent : 'On this page';
    toggle.setAttribute('aria-label', 'On this page, current section ' + links[next].textContent);
    revealCurrent();
  }
  function setExpanded(open) {
    toggle.setAttribute('aria-expanded', open);
    if (open) {
      // On a long title the menu may start near the bottom of the screen.
      if (contents.getBoundingClientRect().bottom > innerHeight * .45) {
        contents.scrollIntoView({block:'start', behavior:'instant'});
      }
      revealCurrent();
    }
  }
  toggle.onclick = () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
  list.addEventListener('click', e => {
    if (e.target.closest('a') && compact.matches) setExpanded(false);
  });
  const closeOutside = e => {
    if (!contents.contains(e.target)) setExpanded(false);
  };
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      toggle.focus();
    }
  });
  compact.addEventListener('change', () => { setExpanded(false); revealCurrent(); });
  window.addEventListener('scroll', trackSection, {passive:true});
  window.addEventListener('resize', trackSection);
  window.addEventListener('load', trackSection);
  trackSection();

  setupQuickFind('Search this article', 'Find a topic or section…', () => {
    const sections = links.map((link, i) => {
      const paragraphs = [];
      let child = i ? targets[i].nextElementSibling : targets[i].firstElementChild;
      while (child && child.tagName !== 'H2' && i < targets.length - 1) {
        paragraphs.push(child.textContent);
        child = child.nextElementSibling;
      }
      return {
        title:link.textContent, label:'Article', keywords:paragraphs.join(' '),
        action:() => link.click()
      };
    });
    const results = $$('.nav-links a').map(link => ({
      title:link.textContent.trim(), label:'Portfolio', action:() => link.click()
    }));
    return {sections,results};
  });
})();
