// Interactive Temperature Converter
// This script prompts the user for a Celsius temperature,
// validates the input, converts it to Fahrenheit, and displays the result.
// It includes a loop to allow multiple conversions.

do {
  // Prompt user for Celsius input
  let celsiusInput = prompt("Enter temperature in Celsius:");

  // Check for empty or whitespace input
  if (!celsiusInput || celsiusInput.trim() === "") {
    alert("Input cannot be empty. Please enter a valid number.");
    continue;
  }

  // Convert input to number
  let celsius = Number(celsiusInput);

  // Validate input
  if (isNaN(celsius)) {
    // Display error for invalid input
    alert("Invalid input. Please enter a valid number.");
  } else {
    // Perform calculation using arithmetic operators
    let fahrenheit = (celsius * 9 / 5) + 32;

    // Display result using template literal for formatting
    alert(`${celsius}°C is equivalent to ${fahrenheit}°F`);
  }

  // Ask if user wants to perform another conversion
  var again = confirm("Do you want to perform another conversion?");
} while (again);