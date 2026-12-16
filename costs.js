import { calculateAnnualCosts } from './cost-engine.mjs';
const form = document.getElementById('cost-form');
const money = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
function calculate() {
  if (!form.reportValidity()) return;
  const result = calculateAnnualCosts(document.getElementById('cost-capital').valueAsNumber, document.getElementById('cost-funds').valueAsNumber, document.getElementById('cost-external').valueAsNumber);
  document.getElementById('cost-result').textContent = `Per jaar: beheer ${money.format(result.management)} + fondskosten ${money.format(result.funds)} + overige externe kosten ${money.format(result.external)} = ${money.format(result.total)}. Alleen een voorbeeld bij uw invoer.`;
}
form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
form.addEventListener('input', () => { document.getElementById('cost-result').textContent = 'Invoer gewijzigd. Kies ‘Bereken de voorbeeldkosten’ om het bedrag bij te werken.'; });
calculate();
