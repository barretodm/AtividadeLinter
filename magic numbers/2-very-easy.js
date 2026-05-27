export function isAdult(age) {
  const adultAge = 18;
  return age >= adultAge;
}

export function canVote(age) {
  const votingAge = 16;
  return age >= votingAge;
}

export function calculateBirthYear(currentAge) {
  const currentYear = 2025;
  return currentYear - currentAge;
}

export function isRetirementAge(age) {
  const retirementAge = 65;
  return age >= retirementAge;
}
