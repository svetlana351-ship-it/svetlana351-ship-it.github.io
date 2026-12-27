(() => {
  const top = document.getElementById('top');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!top) return;
  if (burger && nav) {
    const setOpen = (open) => {
      top.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };
    burger.addEventListener('click', () => setOpen(!top.classList.contains('menu-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', (e) => {
      if (!top.classList.contains('menu-open')) return;
      if (!top.contains(e.target)) setOpen(false);
    });
  }
  const onScroll = () => top.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
