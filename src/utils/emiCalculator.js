export function validateLoan({ amount, rate, tenure }) {
  const errors = {}
  const principal = Number(amount)
  const annualRate = Number(rate)
  const months = Number(tenure)

  if (
    String(amount).trim() === '' ||
    !Number.isFinite(principal) ||
    principal <= 0
  ) {
    errors.amount = 'Enter a loan amount greater than zero.'
  }
  if (
    String(rate).trim() === '' ||
    !Number.isFinite(annualRate) ||
    annualRate < 0
  ) {
    errors.rate = 'Enter an interest rate of zero or greater.'
  }
  if (
    String(tenure).trim() === '' ||
    !Number.isFinite(months) ||
    !Number.isSafeInteger(months) ||
    months <= 0
  ) {
    errors.tenure = 'Enter a whole number of months greater than zero.'
  }
  return errors
}

export function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200
  const monthlyEMI = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months)
  const totalPayment = monthlyEMI * months
  const totalInterest = totalPayment - principal

  if (![monthlyEMI, totalPayment, totalInterest].every(Number.isFinite)) {
    throw new RangeError(
      'These values are too large to calculate. Try smaller values.',
    )
  }

  return {
    monthlyEMI,
    totalPayment,
    totalInterest,
    principal,
    annualRate,
    months,
  }
}
