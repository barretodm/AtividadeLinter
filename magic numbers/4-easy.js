export function calculateNetSalary(grossSalary) {
  const incomeTaxRate = 0.15;
  const socialSecurityRate = 0.08;
  const healthInsuranceRate = 0.05;
  const incomeTax = grossSalary * incomeTaxRate;
  const socialSecurity = grossSalary * socialSecurityRate;
  const healthInsurance = grossSalary * healthInsuranceRate;

  return grossSalary - incomeTax - socialSecurity - healthInsurance;
}

export function calculateBonus(salary, yearsOfService) {
  const bonusRate5Years = 0.2;
  const bonusRate2Years = 0.1;
  if (yearsOfService >= 5) {
    return salary * bonusRate5Years;
  }
  if (yearsOfService >= 2) {
    return salary * bonusRate2Years;
  }
  return 0;
}

export function calculateHourlyRate(monthlySalary) {
  const hoursPerMonth = 160;
  return monthlySalary / hoursPerMonth;
}

export function calculateOvertimePay(hourlyRate, overtimeHours) {
  const overtimeMultiplier = 1.5;
  return hourlyRate * overtimeHours * overtimeMultiplier;
}
