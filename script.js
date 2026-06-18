let currentInput = '';
let previousInput = '';
let operator = '';
let justCalculated = false;

const exprDisplay = document.querySelector('.calc-expression');
const resultDisplay = document.querySelector('.calc-result');

function updateDisplay() {
    if (operator && previousInput !== '') {
        exprDisplay.textContent = previousInput + ' ' + operator;
    } else {
        exprDisplay.textContent = '';
    }
    resultDisplay.textContent = currentInput || '0';
}

function handleNumber(num) {
    if (justCalculated) {
        currentInput = '';
        justCalculated = false;
        exprDisplay.textContent = '';
    }
    if (currentInput.length >= 12) return;
    if (num === '.' && currentInput.includes('.')) return;
    if (num === '.' && currentInput === '') currentInput = '0';
    currentInput += num;
    updateDisplay();
}

function handleOperator(op) {
    if (currentInput === '' && previousInput === '') return;

    if (currentInput !== '' && previousInput !== '') {
        chainCalculate();
    }

    justCalculated = false;
    previousInput = currentInput !== '' ? currentInput : previousInput;
    operator = op;
    currentInput = '';
    updateDisplay();
}

function chainCalculate() {
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result;
    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '×': result = a * b; break;
        case '÷':
            if (b === 0) {
                exprDisplay.textContent = '';
                resultDisplay.textContent = 'Error';
                currentInput = ''; previousInput = ''; operator = '';
                return;
            }
            result = a / b;
            break;
        default: return;
    }
    currentInput = parseFloat(result.toFixed(10)).toString();
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') return;

    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '×': result = a * b; break;
        case '÷':
            if (b === 0) {
                exprDisplay.textContent = previousInput + ' ' + operator + ' ' + currentInput + ' =';
                resultDisplay.textContent = 'Error';
                currentInput = ''; previousInput = ''; operator = '';
                return;
            }
            result = a / b;
            break;
        default: return;
    }

    result = parseFloat(result.toFixed(10));
    exprDisplay.textContent = previousInput + ' ' + operator + ' ' + currentInput + ' =';
    currentInput = result.toString();
    previousInput = '';
    operator = '';
    justCalculated = true;
    resultDisplay.textContent = currentInput;
}

function handleSquare() {
    if (currentInput === '') return;
    const num = parseFloat(currentInput);
    exprDisplay.textContent = currentInput + '² =';
    currentInput = parseFloat((num * num).toFixed(10)).toString();
    resultDisplay.textContent = currentInput;
    justCalculated = true;
}

function handlePercent() {
    if (currentInput === '') return;
    const num = parseFloat(currentInput);
    currentInput = parseFloat((num / 100).toFixed(10)).toString();
    updateDisplay();
}

function handleClear() {
    currentInput = '';
    previousInput = '';
    operator = '';
    justCalculated = false;
    exprDisplay.textContent = '';
    resultDisplay.textContent = '0';
}

function handleBackspace() {
    if (justCalculated) { handleClear(); return; }
    currentInput = currentInput.slice(0, -1);
    resultDisplay.textContent = currentInput || '0';
}

document.querySelectorAll('.calculation tbody td').forEach(td => {
    td.addEventListener('click', () => {
        const val = td.textContent.trim();
        if (!isNaN(val) || val === '.') handleNumber(val);
        else if (['+', '-', '×', '÷'].includes(val)) handleOperator(val);
        else if (val === '=') calculate();
        else if (val === 'C') handleClear();
        else if (val === '⌫') handleBackspace();
        else if (td.querySelector('sup')) handleSquare();
        else if (val === '%') handlePercent();
    });
});

document.addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
    else if (e.key === '.') handleNumber('.');
    else if (e.key === '+') handleOperator('+');
    else if (e.key === '-') handleOperator('-');
    else if (e.key === '*') handleOperator('×');
    else if (e.key === '/') { e.preventDefault(); handleOperator('÷'); }
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Backspace') handleBackspace();
    else if (e.key === 'Escape') handleClear();
    else if (e.key === '%') handlePercent();
});
