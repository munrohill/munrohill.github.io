(function () {
  const rack = document.getElementById('rack');
  const empty = document.getElementById('empty');
  const dlg = document.getElementById('item');
  const IG = 'https://ig.me/m/munrohillstudio';
  const money = n => '$' + Number(n).toLocaleString('en-US', {minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2});
  const priceHtml = p => money(p.price) + (p.was ? ` <s class="was">${money(p.was)}</s>` : '');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function card(p) {
    const sold = p.status === 'sold';
    const img = p.photos && p.photos.length
      ? `<img src="${esc(p.photos[0])}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy">`
      : `<span class="ph">Photo coming</span>`;
    return `<li class="piece${sold ? ' is-sold' : ''}" data-cat="${esc(p.category)}">
      <button type="button" data-id="${esc(p.id)}">
        <div class="piece-img">${img}${sold ? '<span class="sold-tag">Sold</span>' : ''}</div>
        <div class="piece-meta">
          <p class="piece-brand">${esc(p.brand)}</p>
          <p class="piece-name">${esc(p.name)}</p>
          <div class="piece-row"><span>${esc(p.size)}</span><span class="piece-price">${sold ? 'Sold' : priceHtml(p)}</span></div>
        </div>
      </button></li>`;
  }

  function render(cat) {
    const list = PRODUCTS
      .filter(p => cat === 'all' || p.category === cat)
      .sort((a, b) => (a.status === 'sold') - (b.status === 'sold'));
    rack.innerHTML = list.map(card).join('');
    empty.hidden = list.length > 0;
  }

  function open(id) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return;
    const sold = p.status === 'sold';
    document.getElementById('item-brand').textContent = p.brand;
    document.getElementById('item-title').textContent = p.name;
    document.getElementById('item-price').innerHTML = sold ? 'Sold' : priceHtml(p);
    document.getElementById('item-desc').textContent = p.description;
    document.getElementById('item-photos').innerHTML = p.photos && p.photos.length
      ? p.photos.map(s => `<img src="${esc(s)}" alt="">`).join('')
      : '<div class="ph">Photos coming</div>';
    const specs = [['Size', p.size], ['Era', p.era], ['Condition', p.condition], ['Measurements', p.measurements]]
      .filter(([, v]) => v);
    document.getElementById('item-specs').innerHTML = specs.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('');
    const buy = document.getElementById('item-buy');
    buy.classList.toggle('is-disabled', sold);
    if (sold) { buy.textContent = 'Sold'; buy.href = '#'; }
    else if (p.buy) { buy.textContent = /depop\.com/.test(p.buy) ? 'Buy on Depop' : 'Buy now'; buy.href = p.buy; buy.target = '_blank'; }
    else { buy.textContent = 'Message to buy'; buy.href = IG; buy.target = '_blank'; }
    dlg.showModal();
  }

  rack.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) open(b.dataset.id); });
  document.getElementById('item-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('is-on', x === c));
    render(c.dataset.cat);
  }));
  render('all');
})();
