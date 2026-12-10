const form = document.querySelector("#calc");
const output = document.querySelector("#out");

form.addEventListener("submit", process);

function process(event) {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  const num1 = Number(document.querySelector("#num1").value);
  const num2 = Number(document.querySelector("#num2").value);
  const num3 = Number(document.querySelector("#num3").value);
  const op = document.querySelector("#op").value;
  const op2 = document.querySelector("#op2").value;

  // Finish the first operation before using its result in the second one.
  const result = calculate(calculate(num1, op, num2), op2, num3);

  output.textContent = `(${num1} ${op} ${num2}) ${op2} ${num3} = ${result}`;
}

// Reuse the same operation choices for both steps.
function calculate(n1, operation, n2) {
  switch (operation) {
    case "+":
      return add(n1, n2);
    case "-":
      return sub(n1, n2);
    case "*":
      return mult(n1, n2);
    case "/":
      return div(n1, n2);
    default:
      return "Choose a valid operation.";
  }
}

function add(n1, n2) {
  return n1 + n2;
}

function sub(n1, n2) {
  return n1 - n2;
}

function mult(n1, n2) {
  return n1 * n2;
}

function div(n1, n2) {
  if (n2 === 0) {
    return "Cannot divide by zero";
  }

  return n1 / n2;
}
