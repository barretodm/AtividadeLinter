export function celsiusToFahrenheit(celsius) {
  const fahrenheitPerCelsius = 9 / 5;
  const fahrenheitOffset = 32;
  return celsius * fahrenheitPerCelsius + fahrenheitOffset;
}

export function fahrenheitToCelsius(fahrenheit) {
  const celsiusPerFahrenheit = 5 / 9;
  const celsiusOffset = -32;
  return (fahrenheit + celsiusOffset) * celsiusPerFahrenheit;
}

export function celsiusToKelvin(celsius) {
  const kelvinOffset = 273.15;
  return celsius + kelvinOffset;
}

export function kelvinToCelsius(kelvin) {
  const celsiusOffset = -273.15;
  return kelvin + celsiusOffset;
}

export function isBoilingPoint(celsius) {
  const boilingPoint = 100;
  return celsius >= boilingPoint;
}

export function isFreezingPoint(celsius) {
  const freezingPoint = 0;
  return celsius <= freezingPoint;
}
