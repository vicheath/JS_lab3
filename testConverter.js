// Test version of Temperature Converter using console.log
// For testing purposes, simulating inputs

function convertTemperature(celsiusInput) {
  if (!celsiusInput || celsiusInput.trim() === "") {
    console.log("Input cannot be empty. Please enter a valid number.");
    return;
  }
  let celsius = Number(celsiusInput);
  if (isNaN(celsius)) {
    console.log("Invalid input. Please enter a valid number.");
    return;
  }
  let fahrenheit = (celsius * 9 / 5) + 32;
  console.log(`${celsius}°C is equivalent to ${fahrenheit}°F`);
}

// Test cases
console.log("Testing valid input: 25");
convertTemperature("25");

console.log("Testing invalid input: abc");
convertTemperature("abc");

console.log("Testing empty input:");
convertTemperature("");