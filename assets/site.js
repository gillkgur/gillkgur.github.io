{
  // Walkthrough filters
  const buttons = [...document.querySelectorAll('.filters button')];
  const filter = type => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === type));
    document.querySelectorAll('#walkthroughs .card').forEach(c => { c.hidden = type !== 'all' && c.dataset.type !== type; });
    document.getElementById('flag').textContent = type === 'all' ? '' : ' --type=' + type;
  };
  buttons.forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));

  // Prompt
  const box = document.getElementById('prompt');
  if (box) {
    box.hidden = false;
    const input = document.getElementById('cmd'), out = document.getElementById('out'), d = box.dataset;
    const reach = d.email || 'Message me on LinkedIn, linked at the bottom of the page.';
    const types = buttons.map(b => b.dataset.f).filter(f => f !== 'all');
    const go = (id, text) => {
      const el = document.getElementById(id);
      if (!el) return 'Nothing here yet.';
      el.scrollIntoView();
      return text;
    };
    const commands = {
      help: () => 'whoami, ls, projects, latest, contact, clear\nor a type: ' + types.join(', '),
      whoami: () => d.name + ', ' + d.role,
      ls: () => { filter('all'); return go('walkthroughs', 'Showing all walkthroughs.'); },
      projects: () => go('projects', 'Showing projects.'),
      playbooks: () => go(document.getElementById('playbooks') ? 'playbooks' : 'projects', 'Showing playbooks.'),
      certs: () => go('certs', 'Showing certs.'),
      latest: () => { document.querySelector('#latest .line a').click(); return 'Opening the latest post.'; },
      contact: () => reach,
      clear: () => { filter('all'); return ''; },
      'sudo hire me': () => 'Permission granted. ' + reach
    };
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const c = input.value.trim().toLowerCase();
      input.value = '';
      if (!c) out.textContent = '';
      else if (types.includes(c)) { filter(c); out.textContent = go('walkthroughs', 'Showing ' + c + ' walkthroughs.'); }
      else out.textContent = Object.hasOwn(commands, c) ? commands[c]() : c + ': command not found. Try help.';
    });
  }

  // Copy buttons on code blocks
  document.querySelectorAll('.prose pre').forEach(pre => {
    const wrap = document.createElement('div'), b = document.createElement('button');
    wrap.className = 'code'; b.type = 'button'; b.textContent = 'copy';
    pre.before(wrap); wrap.append(pre, b);
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.textContent.trimEnd()); b.textContent = 'copied'; }
      catch { b.textContent = 'failed'; }
      setTimeout(() => { b.textContent = 'copy'; }, 1500);
    });
  });
}
