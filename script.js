let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

function appendToDisplay(value) {
    if (['+', '-', '*', '/'].includes(value)) {
        if (currentInput === '') return;
        if (operator !== '') {
            calculate();
        }
        operator = value;
        previousInput = currentInput;
        currentInput = '';
        updateDisplay(previousInput + ' ' + getOperatorSymbol(value) + ' ');
    } else {
        currentInput += value;
        updateDisplay(previousInput + (operator ? ' ' + getOperatorSymbol(operator) + ' ' : '') + currentInput);
    }
}

function getOperatorSymbol(op) {
    switch(op) {
        case '*': return '×';
        case '/': return '÷';
        case '-': return '−';
        default: return op;
    }
}

function updateDisplay(value) {
    display.value = value || '0';
}

function clearDisplay() {
    currentInput = '';
    operator = '';
    previousInput = '';
    updateDisplay('');
}

function deleteLast() {
    if (currentInput !== '') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(previousInput + (operator ? ' ' + getOperatorSymbol(operator) + ' ' : '') + currentInput);
    } else if (operator !== '') {
        operator = '';
        updateDisplay(previousInput);
    } else if (previousInput !== '') {
        previousInput = previousInput.slice(0, -1);
        updateDisplay(previousInput);
    }
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch(operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Cannot divide by zero!');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Handle decimal places
    if (result % 1 !== 0) {
        result = parseFloat(result.toFixed(8));
    }
    
    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateDisplay(currentInput);
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});

// Initialize display
updateDisplay('');
