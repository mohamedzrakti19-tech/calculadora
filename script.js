const display = document.getElementById("display");
const history = document.getElementById("history");

function append(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function calculate() {
    try {
        const expr = display.innerText;
        const result = eval(expr);
        addHistory(expr, result);
        display.innerText = result;
    } catch {
        display.innerText = "Error";
    }
}

function addHistory(op, result) {
    history.innerHTML += `<div>${op} = <b>${result}</b></div>`;
}

function clearHistory() {
    history.innerHTML = "";
}

function getValue() {
    return eval(display.innerText);
}

function operate(result, symbol) {
    try {
        const value = getValue();
        addHistory(`${symbol}(${value})`, result);
        display.innerText = result;
    } catch {
        display.innerText = "Error";
    }
}

function power() { operate(Math.pow(getValue(), 2), "²"); }
function sqrt() { operate(Math.sqrt(getValue()), "√"); }
function percent() { operate(getValue() / 100, "%"); }
function log() { operate(Math.log10(getValue()), "log"); }
function ln() { operate(Math.log(getValue()), "ln"); }
function sin() { operate(Math.sin(toRad(getValue())), "sin"); }
function cos() { operate(Math.cos(toRad(getValue())), "cos"); }
function tan() { operate(Math.tan(toRad(getValue())), "tan"); }

function toRad(deg) {
    return deg * Math.PI / 180;
}

/* ⌨️ CONTROL CON TECLADO */
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key) || "+-*/().".includes(key)) {
        append(key);
    } 
    else if (key === "Enter") {
        e.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        display.innerText = display.innerText.length > 1
            ? display.innerText.slice(0, -1)
            : "0";
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});
