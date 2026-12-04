const priceForm = document.getElementById('psf-form');
const result = document.getElementById('psf-result');
const formatPrice = new Intl.NumberFormat('en-SG', {maximumFractionDigits: 2});
priceForm.addEventListener('input', () => { result.textContent = ''; });
priceForm.addEventListener('submit', event => {
  event.preventDefault();
  const { price, area, unit } = priceForm.elements;
  const squareFeet = area.valueAsNumber * (unit.value === 'sqm' ? 1 / 0.09290304 : 1);
  const perFoot = price.valueAsNumber / squareFeet;
  result.textContent = Number.isFinite(perFoot) && perFoot > 0
    ? 'Unit price: S$' + formatPrice.format(perFoot) + ' per sq ft.'
    : 'Enter a positive price and floor area.';
});
