(() => {
  const menu = document.getElementById('menu');
  const nav = document.getElementById('navigation');
  const more = nav.querySelector('details');
  const compact = matchMedia('(max-width: 62rem)');
  function collapse() {
    more.open = false;
    menu.hidden = !compact.matches;
    menu.setAttribute('aria-expanded', 'false');
    nav.hidden = compact.matches;
  }
  collapse();
  compact.addEventListener('change', collapse);
  menu.addEventListener('click', () => {
    nav.hidden = !nav.hidden;
    menu.setAttribute('aria-expanded', String(!nav.hidden));
    if (nav.hidden) more.open = false;
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && (!nav.contains(e.target) || e.target.closest('a'))) collapse();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (more.open) {
      more.open = false;
      more.querySelector('summary').focus();
    } else if (compact.matches && !nav.hidden) {
      collapse();
      menu.focus();
    }
  });
  nav.addEventListener('focusout', e => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== menu) collapse();
  });

  const root = document.getElementById('projets');
  const controls = root.querySelector('.filters');
  const buttons = controls.querySelectorAll('[data-filter]');
  const groups = root.querySelectorAll('[data-group]');
  function select(value) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
    groups.forEach(group => {
      group.hidden = value !== 'all' && group.dataset.group !== value;
    });
    const total = [...root.querySelectorAll('article')].filter(item => !item.closest('[hidden]')).length;
    controls.querySelector('[role=status]').textContent = total + (total === 1 ? ' projet' : ' projets');
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  select('all');
  root.querySelector('.project-jumps').hidden = true;
  controls.hidden = false;

  // Les liens directs et le parcours de Mini-Wassim restent utilisables après filtrage.
  function reveal(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target || !root.contains(target)) return;
    if (target.closest('[data-group][hidden]')) select('all');
    const proof = target.closest('.project-proof');
    if (proof) proof.open = true;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.hash);
    if (event.target.closest('.mini-guide-toggle[aria-expanded="false"]')) select('all');
  }, true);
  window.addEventListener('hashchange', () => {
    reveal(location.hash);
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.contains(target)) target.scrollIntoView();
  });
  reveal(location.hash);
})();
