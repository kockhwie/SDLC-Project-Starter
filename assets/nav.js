(() => {
  const links = [
    ['index.html', 'Overview'],
    ['approach.html', 'Choose an approach'],
    ['ai-playbook.html', 'AI playbook'],
    ['phases.html', 'Five phases'],
    ['documents.html', 'Documents'],
    ['discussions.html', 'Decisions &amp; discussions'],
    ['roles-and-templates.html', 'Roles &amp; templates'],
    ['releases.html', 'Release notes']
  ];

  let page = location.pathname.split('/').pop() || 'index.html';
  if (!page.endsWith('.html')) page += '.html';

  const items = links.map(([href, label]) => {
    const active = href === page;
    return `<li class="nav-item"><a class="nav-link${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''} href="${href}">${label}</a></li>`;
  }).join('');

  document.currentScript.outerHTML = `<nav class="navbar navbar-expand-xl site-nav" aria-label="Main navigation"><div class="container-xl">
    <a class="navbar-brand" href="index.html"><span class="brand-mark">P</span> Project Delivery Guide</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto">${items}</ul></div>
  </div></nav>`;
})();
