export function calculateCompoundInterest(principal, annualRate, years) {
  const periodsPerYear = 12;
  const unitWhole = 1;
  return (
    principal
    * (unitWhole + annualRate / periodsPerYear) ** (periodsPerYear * years)
  );
}

export function calculateInvestmentReturn(
  initialAmount,
  monthlyContribution,
  annualRate,
  years,
) {
  const periodsPerYear = 12;
  const unitWhole = 1;
  const startingPeriod = 0;
  let balance = initialAmount;
  const monthlyRate = annualRate / periodsPerYear;

  for (let month = startingPeriod; month < years * periodsPerYear; month += 1) {
    balance = balance * (unitWhole + monthlyRate) + monthlyContribution;
  }

  return balance;
}

export function calculateInflationAdjustedValue(
  currentValue,
  inflationRate,
  years,
) {
  const unitWhole = 1;
  return currentValue / (unitWhole + inflationRate) ** years;
}

export function isHighRiskInvestment(volatility) {
  const highRiskThreshold = 0.25;
  return volatility > highRiskThreshold;
}

export function calculatePortfolioAllocation(totalAmount, riskLevel) {
  const firstRiskLevel = 1;
  const stockAllocationFirstLevel = 0.2;
  const bondAllocationFirstLevel = 0.8;
  const secondRiskLevel = 2;
  const stockAllocationSecondLevel = 0.5;
  const bondAllocationSecondLevel = 0.5;
  const thirdRiskLevel = 3;
  const stockAllocationThirdLevel = 0.8;
  const bondAllocationThirdLevel = 0.2;
  if (riskLevel === firstRiskLevel) {
    return {
      stocks: totalAmount * stockAllocationFirstLevel,
      bonds: totalAmount * bondAllocationFirstLevel,
    };
  }
  if (riskLevel === secondRiskLevel) {
    return {
      stocks: totalAmount * stockAllocationSecondLevel,
      bonds: totalAmount * bondAllocationSecondLevel,
    };
  }
  if (riskLevel === thirdRiskLevel) {
    return {
      stocks: totalAmount * stockAllocationThirdLevel,
      bonds: totalAmount * bondAllocationThirdLevel,
    };
  }
  return {
    stocks: 0,
    bonds: 0,
  };
}
