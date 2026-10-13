/* Apply theme and enhanced navigation layout before paint. Storage is optional. */
(() => {
  document.documentElement.classList.add('js');
  let preference = 'dark';
  try { preference = localStorage.getItem('portfolio-theme') || 'dark'; } catch {}
  if (!['system', 'light', 'dark'].includes(preference)) preference = 'dark';
  const dark = preference === 'dark' || (preference === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themePreference = preference;
})();
