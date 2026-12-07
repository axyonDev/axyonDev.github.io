(() => {
  const input = document.querySelector('#dua-query');
  const result = document.querySelector('#dua-result');
  const continuous = document.querySelector('#kesintisiz-okuma');

  function normalize(text) {
    return text.toLocaleLowerCase('tr').replace(/ı/g, 'i')
      .normalize('NFD').replace(/\p{M}/gu, '');
  }

  const groups = [...document.querySelectorAll('.dua-group')].map(group => ({
    group,
    item: document.querySelector('.dua-index a[href="#' + group.id + '"]').closest('li'),
    cards: [...group.querySelectorAll('article.dua-card')].map(card => ({
      card,
      text: normalize(card.textContent)
    }))
  }));

  function filter() {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { group, item, cards } of groups) {
      let groupCount = 0;
      for (const { card, text } of cards) {
        const show = terms.every(term => text.includes(term));
        card.hidden = !show;
        if (show) groupCount++;
      }
      group.hidden = groupCount === 0;
      item.hidden = group.hidden;
      count += groupCount;
    }
    continuous.hidden = terms.length > 0;
    result.textContent = count ? count + ' kayıt gösteriliyor.' : 'Aramanıza uygun kayıt bulunamadı.';
  }

  document.querySelector('#dua-filter').hidden = false;
  input.addEventListener('input', filter);
  filter();
})();
