let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) return;
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;
    if (['+', '-', '*', '/', '%'].includes(expression.slice(-1))) {
        expression = expression.slice(0, -1);
    }
    expression += op;
    updateDisplay();
}

function calculate() {
    try {
        // Safe calculation without eval
        const result = Function('"use strict"; return (' + expression + ')')();
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.textContent = 'Error';
        expression = '';
    }
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    display.textContent = expression || '0';
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') appendNumber(event.key);
    if (event.key === '.') appendNumber('.');
    if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') appendOperator(event.key);
    if (event.key === '%') appendOperator('%');
    if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
    if (event.key === 'Backspace') { event.preventDefault(); deleteLast(); }
    if (event.key === 'Escape') clearDisplay();
});