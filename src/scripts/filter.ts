// Progressive enhancement for the course catalog and resource directory.
// Without JavaScript every item is simply listed.
const form = document.querySelector<HTMLFormElement>('[data-filter-form]');

if (form) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-filter-item]')];
  const groups = [...document.querySelectorAll<HTMLElement>('[data-filter-group]')];
  const controls = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input[name], select[name]')];
  const count = document.querySelector<HTMLElement>('[data-filter-count]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');

  const apply = (writeUrl = true) => {
    const params = new URLSearchParams();
    let visible = 0;
    for (const control of controls) if (control.value) params.set(control.name, control.value);

    for (const item of items) {
      const match = controls.every((control) => {
        const value = control.value.trim().toLowerCase();
        if (!value) return true;
        if (control.name === 'q') {
          const text = item.dataset.search ?? '';
          return value.split(/\s+/).every((word) => text.includes(word));
        }
        return (item.dataset[control.name] ?? '').split(' ').includes(value);
      });
      item.hidden = !match;
      if (match) visible++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-filter-item]:not([hidden])');
    if (count) count.textContent = (count.dataset.template ?? '').replace('{count}', String(visible));
    if (empty) empty.hidden = visible > 0;
    if (writeUrl) {
      const query = params.toString();
      history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
    }
  };

  const initial = new URLSearchParams(location.search);
  for (const control of controls) {
    const value = initial.get(control.name);
    if (value === null) continue;
    control.value = value;
    if (control.value !== value) control.value = '';
  }

  form.addEventListener('input', () => apply());
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', () => setTimeout(() => apply()));
  apply(false);
}
