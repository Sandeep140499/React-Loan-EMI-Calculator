export function validate({amount, rate, tenure}) {
  const errors = {};
  const valid = v => String(v).trim() !== '' && Number.isFinite(Number(v));
  if (!valid(amount) || Number(amount) <= 0 || Number(amount) > 1e9) errors.amount = 'Enter an amount between ₹0.01 and ₹100 crore.';
  if (!valid(rate) || Number(rate) < 0 || Number(rate) > 100) errors.rate = 'Enter an annual rate from 0 to 100%.';
  if (!valid(tenure) || !Number.isInteger(Number(tenure)) || Number(tenure) < 1 || Number(tenure) > 50) errors.tenure = 'Enter a whole number from 1 to 50 years.';
  if (valid(amount) && Number(amount) > 0 && Number(amount) < 0.01) errors.amount = 'Minimum amount is ₹0.01.';
  return errors;
}
export function calculateEMI(values) {
  if (Object.keys(validate(values)).length) throw new RangeError('Invalid loan inputs');
  const p = Number(values.amount), r = Number(values.rate)/1200, n = Number(values.tenure)*12;
  const denominator = -Math.expm1(-n * Math.log1p(r));
  const emi = r === 0 || denominator === 0 ? p/n : p*r/denominator;
  const total = r === 0 ? p : emi*n;
  return {emi, total, interest: Math.max(0,total-p)};
}
