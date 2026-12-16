// Confirmed progressive bands. Minimum managed portfolio is €75,000;
// the first band applies to all of the first €250,000, not just the excess over €75,000.
export function calculateAnnualCosts(capital, fundPercent = 0.25, external = 0) {
  if (![capital, fundPercent, external].every(Number.isFinite) || capital < 75000 || capital > 1e9 || fundPercent < 0 || fundPercent > 10 || external < 0 || external > 1e9) throw new RangeError('Controleer de bedragen en percentages.');
  const bands = [[250000, 0.01], [250000, 0.0085], [500000, 0.007], [Infinity, 0.0055]];
  let remainder = capital, management = 0;
  for (const [size, rate] of bands) { const amount = Math.min(remainder, size); management += amount * rate; remainder -= amount; if (remainder <= 0) break; }
  const funds = capital * fundPercent / 100;
  return { management, funds, external, total: management + funds + external, percentage: (management + funds + external) / capital * 100 };
}
