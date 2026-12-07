(() => {
  const frame = window.frameElement;
  if (!frame) return;
  const parentRoot = frame.ownerDocument.documentElement;
  const theme = () => document.documentElement.classList.toggle('dark', parentRoot.classList.contains('dark'));
  new MutationObserver(theme).observe(parentRoot, { attributes: true, attributeFilter: ['class'] });
  theme();
  const body = document.querySelector('article');
  const resize = () => { frame.style.height = Math.ceil(body.getBoundingClientRect().height + 2) + 'px'; };
  new ResizeObserver(resize).observe(body);
  resize();
})();
