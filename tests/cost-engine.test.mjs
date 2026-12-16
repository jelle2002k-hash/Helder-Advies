import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAnnualCosts } from '../cost-engine.mjs';
import { compareScenarios } from '../box3-engine.mjs';
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-7, `${a} != ${b}`);
test('progressive bands charge the entire first band and only the excess in later bands', () => {
  for (const [capital,management] of [[75000,750],[250000,2500],[250001,2500.0085],[500000,4625],[500001,4625.007],[1000000,8125],[1000001,8125.0055],[1100000,8675]]) near(calculateAnnualCosts(capital).management, management);
});
test('confirmed €250,000 example includes €625 assumed fund costs, not the superseded whole-portfolio 0.85% fee', () => {
  const r=calculateAnnualCosts(250000,0.25);assert.equal(r.management,2500);assert.equal(r.funds,625);assert.equal(r.total,3125);
});
test('external costs are included once and decimal amounts remain supported', () => {
  const r=calculateAnnualCosts(350000.50,0.25,99.95);near(r.management,3350.00425);near(r.funds,875.00125);near(r.total,4324.9555);near(r.percentage,r.total/350000.50*100);
});
test('invalid amounts and percentages are rejected rather than silently producing a quote', () => {
  for (const amount of [0,74999,NaN,Infinity,'250000',1e9+1]) assert.throws(()=>calculateAnnualCosts(amount));
  for (const rate of [-1,11,NaN,Infinity,'0.25']) assert.throws(()=>calculateAnnualCosts(250000,rate));
  for (const external of [-1,NaN,Infinity,'10']) assert.throws(()=>calculateAnnualCosts(250000,.25,external));
});
test('updated inheritance case uses progressive costs without changing the 2026 tax method', () => {
  const costs=calculateAnnualCosts(350000,.25);
  const r=compareScenarios({capital:350000,reservedSavings:100000,otherSavings:0,partner:true,savingsRate:2.29,investmentReturn:5.1,investmentCosts:costs.percentage,fundCosts:.25});
  assert.equal(costs.management,3350);assert.equal(costs.total,4225);near(r.saving.tax,1526.565888);near(r.investing.tax,5904.841664);near(r.investing.netAfterCosts,10010.158336);near(r.differenceAfterCosts,1231.724224);near(r.breakEvenInvestmentReturn,4.748078793142858);
});
