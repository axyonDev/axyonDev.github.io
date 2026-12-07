(() => {
  const input = document.querySelector('#dua-query');
  const result = document.querySelector('#dua-result');
  const continuous = document.querySelector('#kesintisiz-okuma');

  function normalize(text) {
    return text.toLocaleLowerCase('tr').replace(/ı/g, 'i')
      .normalize('NFD').replace(/\p{M}/gu, '');
  }

  const entries = [...document.querySelectorAll('article.dua-card')].map(card => ({
    card,
    item: document.querySelector('.dua-index a[href="#' + card.id + '"]').closest('li'),
    text: normalize(card.textContent)
  }));

  function filter() {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { card, item, text } of entries) {
      const show = terms.every(term => text.includes(term));
      card.hidden = !show;
      item.hidden = !show;
      if (show) count++;
    }
    continuous.hidden = terms.length > 0;
    result.textContent = count ? count + ' kayıt gösteriliyor.' : 'Aramanıza uygun dua bulunamadı.';
  }

  document.querySelector('#dua-filter').hidden = false;
  input.addEventListener('input', filter);
  filter();
})();
