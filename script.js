function calculate(operation) {
  const number1 = Number(document.getElementById("number1").value);
  const number2 = Number(document.getElementById("number2").value);
  const resultElement = document.getElementById("result");

  if (document.getElementById("number1").value === "" ||
      document.getElementById("number2").value === "") {
    resultElement.textContent = "Result: Please enter both numbers";
    return;
  }

  let result;

  switch (operation) {
    case "+":
      result = number1 + number2;
      break;
    case "-":
      result = number1 - number2;
      break;
    case "*":
      result = number1 * number2;
      break;
    case "/":
      if (number2 === 0) {
        resultElement.textContent = "Result: Cannot divide by zero";
        return;
      }
      result = number1 / number2;
      break;
  }

  resultElement.textContent = "Result: " + result;
}
