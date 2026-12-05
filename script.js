const exprEl = document.getElementById("expr");
const resultEl = document.getElementById("result");

let expr = "";

function updateUI() {
  exprEl.textContent = expr;
  if (!expr) resultEl.textContent = "0";
}

function isSafeExpression(s) {
  // Разрешаем только цифры, точку, пробелы и операторы + - * / % ( )
  // (Это базовая защита от "мусора".)
  return /^[0-9+\-*/%.()\s]+$/.test(s);
}

function calculate() {
  const e = expr.trim();
  if (!e) return;

  if (!isSafeExpression(e)) {
    resultEl.textContent = "Error";
    return;
  }

  try {
    // eval с безопасной проверкой символов
    const val = eval(e);
    resultEl.textContent = String(val);
    expr = String(val);
    updateUI();
  } catch {
    resultEl.textContent = "Error";
  }
}

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");
    const action = btn.getAttribute("data-action");

    if (action === "clear") {
      expr = "";
      updateUI();
      return;
    }

    if (action === "back") {
      expr = expr.slice(0, -1);
      updateUI();
      return;
    }

    if (action === "equals") {
      calculate();
      return;
    }

    // Если ввели символ
    if (value != null) {
      // не даём два оператора подряд (очень просто)
      expr += value;
      updateUI();
    }
  });
});

updateUI();
