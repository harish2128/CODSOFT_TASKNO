/**
 * Premium Calculator JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const displayHistory = document.getElementById('display-history');
    const displayInput = document.getElementById('display-input');
    const buttonsContainer = document.querySelector('.calculator-buttons');

    // Calculator State
    let expression = '0';
    let isResultDisplayed = false;

    // Operator definitions
    const OPERATORS = ['+', '-', '*', '/', '%'];
    const OPERATOR_LABELS = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷',
        '%': '%'
    };

    // Helper: Get visual label for expression formatting
    function formatExpression(expr) {
        if (expr === '0') return '0';
        return expr
            .replace(/\//g, ' ÷ ')
            .replace(/\*/g, ' × ')
            .replace(/\-/g, ' − ')
            .replace(/\+/g, ' + ')
            .replace(/%/g, ' % ');
    }

    // Helper: Update displays
    function updateDisplay() {
        // Adjust display font size based on input length to prevent overflow
        if (expression.length > 18) {
            displayInput.style.fontSize = '1.4rem';
        } else if (expression.length > 12) {
            displayInput.style.fontSize = '1.8rem';
        } else {
            displayInput.style.fontSize = '2.3rem';
        }

        displayInput.textContent = formatExpression(expression);
    }

    // Helper: Set display to error or message
    function showMessage(msg) {
        displayInput.textContent = msg;
        displayInput.style.fontSize = msg.length > 12 ? '1.4rem' : '2.3rem';
    }

    // Main input handler
    function handleInput(value) {
        // If an error is shown or result is displayed and we type a number or decimal
        if (displayInput.textContent === 'Error' || displayInput.textContent.startsWith('Cannot')) {
            expression = '0';
            isResultDisplayed = false;
        }

        // Check if value is a number
        if (!isNaN(value)) {
            if (isResultDisplayed) {
                expression = value;
                isResultDisplayed = false;
            } else {
                if (expression === '0') {
                    expression = value;
                } else {
                    expression += value;
                }
            }
        } 
        // Check if decimal point
        else if (value === '.') {
            if (isResultDisplayed) {
                expression = '0.';
                isResultDisplayed = false;
            } else {
                if (canAppendDecimal(expression)) {
                    expression += '.';
                }
            }
        }
        // Update view
        updateDisplay();
    }

    // Checks if a decimal point can be appended to the current number token
    function canAppendDecimal(expr) {
        // Split by operators to find the current active token
        const tokens = expr.split(/[\+\-\*\/%]/);
        const currentToken = tokens[tokens.length - 1];
        return !currentToken.includes('.');
    }

    // Operator input handler
    function handleOperator(op) {
        if (displayInput.textContent === 'Error' || displayInput.textContent.startsWith('Cannot')) {
            expression = '0';
            isResultDisplayed = false;
        }

        // If result was just calculated, we can continue using that result
        if (isResultDisplayed) {
            isResultDisplayed = false;
        }

        const lastChar = expression.slice(-1);

        // Check if the expression is currently empty or just "0" and we type minus (for negative start)
        if (expression === '0' && op === '-') {
            expression = '-';
            updateDisplay();
            return;
        }

        // Prevent operators at the very start except minus
        if (expression === '0' || expression === '') {
            if (op !== '-') {
                expression = '0' + op;
                updateDisplay();
                return;
            }
        }

        // If last character is already an operator, replace it
        if (OPERATORS.includes(lastChar)) {
            // Special case: allow minus after multiplication/division if needed,
            // but the requirement says "Do not allow multiple operators together".
            // So we strictly replace the operator.
            expression = expression.slice(0, -1) + op;
        } else {
            expression += op;
        }

        updateDisplay();
    }

    // Clear handler
    function handleClear() {
        expression = '0';
        displayHistory.textContent = '';
        updateDisplay();
        isResultDisplayed = false;
    }

    // Backspace handler
    function handleBackspace() {
        if (displayInput.textContent === 'Error' || displayInput.textContent.startsWith('Cannot') || isResultDisplayed) {
            handleClear();
            return;
        }

        if (expression.length > 1) {
            expression = expression.slice(0, -1);
        } else {
            expression = '0';
        }
        updateDisplay();
    }

    // Evaluation trigger
    function handleCalculate() {
        if (expression === '0' || expression === '') return;

        // Visual feedback: set history
        displayHistory.textContent = formatExpression(expression) + ' =';

        // Evaluate
        const result = evaluateExpression(expression);
        
        expression = result;
        isResultDisplayed = true;

        if (result === 'Error' || result.startsWith('Cannot')) {
            showMessage(result);
        } else {
            updateDisplay();
        }
    }

    // Tokenizer: converts string expression to array of typed tokens
    function tokenize(expr) {
        const tokens = [];
        let numberBuffer = '';

        for (let i = 0; i < expr.length; i++) {
            const char = expr[i];

            // Handle numbers and decimal dots
            if ((char >= '0' && char <= '9') || char === '.') {
                numberBuffer += char;
            } 
            // Handle negative numbers (unary minus) at start or after another operator
            else if (char === '-' && (tokens.length === 0 || tokens[tokens.length - 1].type === 'OPERATOR') && numberBuffer === '') {
                numberBuffer += char;
            } 
            // Handle standard operators
            else if (OPERATORS.includes(char)) {
                if (numberBuffer !== '') {
                    tokens.push({ type: 'NUMBER', value: parseFloat(numberBuffer) });
                    numberBuffer = '';
                }
                tokens.push({ type: 'OPERATOR', value: char });
            }
        }

        if (numberBuffer !== '') {
            tokens.push({ type: 'NUMBER', value: parseFloat(numberBuffer) });
        }

        return tokens;
    }

    // Check if the sequence of tokens is mathematically valid
    function isValidTokenSequence(tokens) {
        if (tokens.length === 0) return false;
        
        // The first token should be a number (can be negative due to tokenizer unary minus logic)
        if (tokens[0].type !== 'NUMBER') return false;

        for (let i = 1; i < tokens.length; i++) {
            const prev = tokens[i - 1];
            const curr = tokens[i];

            // Alternating check: two operators or two numbers consecutively is invalid
            if (prev.type === curr.type) {
                return false;
            }
        }

        // The last token must be a number (unless it is % acting as a trailing percent modifier)
        const lastToken = tokens[tokens.length - 1];
        if (lastToken.type !== 'NUMBER') {
            if (lastToken.type === 'OPERATOR' && lastToken.value === '%') {
                return true;
            }
            return false;
        }

        return true;
    }

    // Parser and Evaluator logic
    function evaluateExpression(expr) {
        try {
            // Trim and standardize string
            let sanitized = expr.trim();
            if (!sanitized) return '0';

            const tokens = tokenize(sanitized);

            if (!isValidTokenSequence(tokens)) {
                throw new Error('Invalid Expression');
            }

            // Phase 1: High precedence operators (*, /, %)
            let i = 0;
            while (i < tokens.length) {
                const token = tokens[i];
                if (token.type === 'OPERATOR' && ['*', '/', '%'].includes(token.value)) {
                    const prev = tokens[i - 1];
                    const next = tokens[i + 1];

                    if (token.value === '%') {
                        // Binary percent calculation: A % B => A * B / 100 (e.g. 200 % 10 = 20)
                        if (next && next.type === 'NUMBER') {
                            const result = (prev.value * next.value) / 100;
                            tokens.splice(i - 1, 3, { type: 'NUMBER', value: result });
                            i--; // Adjust index due to deletion
                        } 
                        // Unary percent calculation: A % => A / 100
                        else {
                            const result = prev.value / 100;
                            tokens.splice(i - 1, 2, { type: 'NUMBER', value: result });
                            i--;
                        }
                    } else {
                        // For multiplication & division, next token must be a number
                        if (!next || next.type !== 'NUMBER') {
                            throw new Error('Invalid Expression');
                        }

                        let result;
                        if (token.value === '*') {
                            result = prev.value * next.value;
                        } else if (token.value === '/') {
                            if (next.value === 0) {
                                throw new Error('Cannot divide by 0');
                            }
                            result = prev.value / next.value;
                        }

                        tokens.splice(i - 1, 3, { type: 'NUMBER', value: result });
                        i--;
                    }
                } else {
                    i++;
                }
            }

            // Phase 2: Low precedence operators (+, -)
            i = 0;
            while (i < tokens.length) {
                const token = tokens[i];
                if (token.type === 'OPERATOR' && ['+', '-'].includes(token.value)) {
                    const prev = tokens[i - 1];
                    const next = tokens[i + 1];

                    if (!prev || prev.type !== 'NUMBER' || !next || next.type !== 'NUMBER') {
                        throw new Error('Invalid Expression');
                    }

                    let result;
                    if (token.value === '+') {
                        result = prev.value + next.value;
                    } else if (token.value === '-') {
                        result = prev.value - next.value;
                    }

                    tokens.splice(i - 1, 3, { type: 'NUMBER', value: result });
                    i--;
                } else {
                    i++;
                }
            }

            if (tokens.length !== 1 || tokens[0].type !== 'NUMBER') {
                throw new Error('Invalid Expression');
            }

            const finalValue = tokens[0].value;
            if (isNaN(finalValue) || !isFinite(finalValue)) {
                throw new Error('Invalid Result');
            }

            // Round float precision errors, e.g. 0.1 + 0.2
            const precisionResult = parseFloat(finalValue.toFixed(10));
            return precisionResult.toString();

        } catch (error) {
            return error.message;
        }
    }

    // Grid Click Handlers (Delegated)
    buttonsContainer.addEventListener('click', (e) => {
        const target = e.target.closest('.btn');
        if (!target) return;

        const val = target.dataset.value;
        const action = target.dataset.action;

        // Trigger brief click animation
        target.classList.add('keyboard-active');
        setTimeout(() => target.classList.remove('keyboard-active'), 100);

        if (val !== undefined) {
            if (OPERATORS.includes(val)) {
                handleOperator(val);
            } else {
                handleInput(val);
            }
        } else if (action !== undefined) {
            if (action === 'clear') {
                handleClear();
            } else if (action === 'calculate') {
                handleCalculate();
            }
        }
    });

    // Keyboard support Mapping
    const KEY_MAP = {
        '0': 'btn-0',
        '1': 'btn-1',
        '2': 'btn-2',
        '3': 'btn-3',
        '4': 'btn-4',
        '5': 'btn-5',
        '6': 'btn-6',
        '7': 'btn-7',
        '8': 'btn-8',
        '9': 'btn-9',
        '.': 'btn-decimal',
        '+': 'btn-add',
        '-': 'btn-subtract',
        '*': 'btn-multiply',
        '/': 'btn-divide',
        '%': 'btn-percent',
        'Enter': 'btn-equals',
        '=': 'btn-equals',
        'Backspace': 'backspace',
        'Delete': 'btn-clear',
        'Escape': 'btn-clear'
    };

    document.addEventListener('keydown', (e) => {
        const key = e.key;
        const targetId = KEY_MAP[key];

        if (!targetId) return;

        // Prevent browser default shortcut conflicts (e.g. slash opening search on page, enter submitting, etc.)
        e.preventDefault();

        // Perform click visual response if key corresponds to visible screen button
        if (targetId !== 'backspace') {
            const buttonElement = document.getElementById(targetId);
            if (buttonElement) {
                buttonElement.classList.add('keyboard-active');
                setTimeout(() => buttonElement.classList.remove('keyboard-active'), 100);
            }
        }

        // Logic routing
        if (key >= '0' && key <= '9') {
            handleInput(key);
        } else if (key === '.') {
            handleInput('.');
        } else if (['+', '-', '*', '/', '%'].includes(key)) {
            handleOperator(key);
        } else if (key === 'Enter' || key === '=') {
            handleCalculate();
        } else if (key === 'Backspace') {
            handleBackspace();
        } else if (key === 'Delete' || key === 'Escape') {
            handleClear();
        }
    });
});
