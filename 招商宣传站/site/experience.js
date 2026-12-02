/* 体验指南页 · 仅移动端导航（严格 CSP：无内联样式） */
(function () {
  const nav = document.getElementById('main-nav');
  const menuButton = document.querySelector('.menu-toggle');
  if (!nav || !menuButton) return;
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(el => el.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
})();
