// Placeholder for financial calculations

/**
 * Calculates the future value of an investment with compound interest.
 * @param {number} principal - The initial amount of money.
 * @param {number} rate - The annual interest rate (in decimal form).
 * @param {number} years - The number of years the money is invested for.
 * @returns {number} The future value of the investment.
 */
export const calculateCdReturn = (principal, rate, years) => {
  // Assuming interest is compounded annually
  return principal * Math.pow(1 + rate, years);
};

/**
 * Calculates the total cost of a loan.
 * @param {number} principal - The loan amount.
 * @param {number} rate - The annual interest rate (in decimal form).
 * @param {number} years - The loan term in years.
 * @param {number} fees - Any additional fees.
 * @returns {{totalCost: number, totalInterest: number}} An object with the total cost and total interest of the loan.
 */
export const calculateLoanCost = (principal, rate, years, fees) => {
  if (years === 0) {
    return { totalCost: principal + fees, totalInterest: 0 };
  }
  const monthlyRate = rate / 12;
  const numberOfPayments = years * 12;
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  const totalPaid = monthlyPayment * numberOfPayments;
  const totalInterest = totalPaid - principal;
  return { totalCost: totalPaid + fees, totalInterest };
};
