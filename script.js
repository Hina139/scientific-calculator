let display = document.getElementById("display");

// Add number/operator to display
function append(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Add scientific functions
function appendFunction(func) {
  if (func === "sqrt") {
    display.value += "√(";
  } else if (func === "^2") {
    display.value += "^2";
  } else {
    display.value += func + "(";
  }
}

// Calculate result
function calculate() {
  try {
    let expr = display.value;

    // Convert scientific functions to JS Math functions
    expr = expr.replace(/sin\(/g, "Math.sin(");
    expr = expr.replace(/cos\(/g, "Math.cos(");
    expr = expr.replace(/tan\(/g, "Math.tan(");
    expr = expr.replace(/log\(/g, "Math.log(");
    expr = expr.replace(/√\(/g, "Math.sqrt(");
    expr = expr.replace(/\^2/g, "**2"); // x² to exponent

    display.value = eval(expr); // evaluate expression
  } catch {
    display.value = "Error"; // show error if invalid
  }
}
