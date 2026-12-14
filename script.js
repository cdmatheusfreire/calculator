// 1. Funções matemáticas básicas
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Dividir por 0? Nem a calculadora aguenta isso!";
  }
  return a / b;
}

// 2. Função operate
function operate(operator, a, b) {
  const numA = Number(a);
  const numB = Number(b);

  switch (operator) {
    case "+":
      return add(numA, numB);
    case "-":
      return subtract(numA, numB);
    case "*":
      return multiply(numA, numB);
    case "/":
      return divide(numA, numB);
    default:
      return null;
  }
}

// 3. Estado da operação
let firstNumber = null;
let operator = null;
let secondNumber = null;
let shouldResetDisplay = false;

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll(".btn-digit");
const operatorButtons = document.querySelectorAll(".btn-operator");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
const decimalButton = document.querySelector("#decimal");

function roundResult(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return value;
  }
  return Math.round(value * 1e8) / 1e8;
}

function updateDisplay(value) {
  display.textContent = String(value);
}

function clearCalculator() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  shouldResetDisplay = false;
  updateDisplay("0");
}

function appendDigit(digit) {
  if (shouldResetDisplay || display.textContent === "0" || display.textContent.includes("Dividir por 0")) {
    updateDisplay(digit);
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.textContent + digit);
  }

  if (operator === null) {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

function appendDecimal() {
  if (shouldResetDisplay || display.textContent.includes("Dividir por 0")) {
    updateDisplay("0.");
    shouldResetDisplay = false;
  } else if (!display.textContent.includes(".")) {
    updateDisplay(display.textContent + ".");
  }

  if (operator === null) {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

function handleOperator(nextOperator) {
  if (display.textContent.includes("Dividir por 0")) {
    clearCalculator();
    return;
  }

  // Se ainda não há primeiro número, usa o valor atual do visor
  if (firstNumber === null) {
    firstNumber = display.textContent;
  }

  // Se já temos firstNumber, operator e secondNumber (ex.: 12 + 7 e agora clicou -):
  // avalia 12 + 7 primeiro, exibe 19 e guarda como novo firstNumber
  if (operator !== null && secondNumber !== null && !shouldResetDisplay) {
    const rawResult = operate(operator, firstNumber, secondNumber);
    if (typeof rawResult === "string") {
      updateDisplay(rawResult);
      firstNumber = null;
      operator = null;
      secondNumber = null;
      shouldResetDisplay = true;
      return;
    }

    const rounded = roundResult(rawResult);
    updateDisplay(rounded);
    firstNumber = String(rounded);
    secondNumber = null;
  }

  // Atualiza para o operador mais recente (se clicar + depois +, só troca o operador)
  operator = nextOperator;
  shouldResetDisplay = true;
}

function handleEquals() {
  if (firstNumber === null || operator === null || secondNumber === null) {
    return;
  }

  const rawResult = operate(operator, firstNumber, secondNumber);
  if (typeof rawResult === "string") {
    updateDisplay(rawResult);
    firstNumber = null;
    operator = null;
    secondNumber = null;
    shouldResetDisplay = true;
    return;
  }

  const rounded = roundResult(rawResult);
  updateDisplay(rounded);
  firstNumber = String(rounded);
  operator = null;
  secondNumber = null;
  shouldResetDisplay = true;
}

digitButtons.forEach((button) => {
  button.addEventListener("click", () => appendDigit(button.dataset.digit));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => handleOperator(button.dataset.operator));
});

decimalButton.addEventListener("click", appendDecimal);
equalsButton.addEventListener("click", handleEquals);
clearButton.addEventListener("click", clearCalculator);