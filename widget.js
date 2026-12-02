(() => {
  'use strict';
  const prices = { classic: 10000, premium: 20000, rare: 35000 };
  function calculate(raw, type, inspection, delivery) {
    const count = Number(raw);
    if (String(raw).trim() === '' || !Number.isFinite(count) || !Number.isInteger(count) || count < 1 || count > 10) return {error:'Введіть цілу кількість автомобілів від 1 до 10.', field:'count'};
    if (!Object.hasOwn(prices, type)) return {error:'Оберіть категорію автомобіля.', field:'type'};
    return {total: count * (prices[type] + (inspection ? 150 : 0) + (delivery ? 500 : 0))};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = calculate;
  if (typeof document === 'undefined') return;
  function init() {
    const root = document.getElementById('retro-calculator');
    if (!root) return;
    const get = id => root.querySelector('#retro-' + id);
    const count = get('count'), type = get('type'), inspection = get('inspection'), delivery = get('delivery'), total = get('total'), error = get('error'), typeError = get('type-error');
    if ([count,type,inspection,delivery,total,error,typeError].some(el => !el)) { console.warn('RetroAuto: відсутній елемент віджета'); return; }
    function update() {
      const result = calculate(count.value, type.value, inspection.checked, delivery.checked);
      error.textContent = result.field === 'count' ? result.error : '';
      typeError.textContent = result.field === 'type' ? result.error : '';
      count.setAttribute('aria-invalid', String(result.field === 'count'));
      type.setAttribute('aria-invalid', String(result.field === 'type'));
      total.textContent = result.error ? '—' : new Intl.NumberFormat('uk-UA', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(result.total);
    }
    root.addEventListener('input', update);
    root.addEventListener('change', update);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
