const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const normalBtn = document.getElementById('normal-btn');
const scientificBtn = document.getElementById('scientific-btn');
const normalMode = document.querySelector('.normal-mode');
const scientificMode = document.querySelector('.scientific-mode');

// Toggle modes
normalBtn.addEventListener('click', () => {
    normalBtn.classList.add('active');
    scientificBtn.classList.remove('active');
    normalMode.style.display = 'grid';
    scientificMode.style.display = 'none';
});

scientificBtn.addEventListener('click', () => {
    scientificBtn.classList.add('active');
    normalBtn.classList.remove('active');
    scientificMode.style.display = 'grid';
    normalMode.style.display = 'grid';
});

// Factorial function
function factorial(n){
    n = parseInt(n);
    if(n === 0 || n === 1) return 1;
    let result = 1;
    for(let i=2; i<=n; i++){
        result *= i;
    }
    return result;
}

// Convert user-friendly scientific input to JS-eval-ready
function prepareExpression(expr) {
    // Replace ^ with **
    expr = expr.replace(/\^/g, '**');

    // Replace sin, cos, tan with Math functions in radians
    expr = expr.replace(/sin\(([^)]+)\)/g, (_, val) => `Math.sin(${val}*Math.PI/180)`);
    expr = expr.replace(/cos\(([^)]+)\)/g, (_, val) => `Math.cos(${val}*Math.PI/180)`);
    expr = expr.replace(/tan\(([^)]+)\)/g, (_, val) => `Math.tan(${val}*Math.PI/180)`);

    // Replace log with Math.log
    expr = expr.replace(/log\(([^)]+)\)/g, (_, val) => `Math.log(${val})`);

    // Replace sqrt with Math.sqrt
    expr = expr.replace(/√\(([^)]+)\)/g, (_, val) => `Math.sqrt(${val})`);

    // Replace π and e
    expr = expr.replace(/π/g, 'Math.PI');
    expr = expr.replace(/e/g, 'Math.E');

    // Replace factorials n! with factorial(n)
    expr = expr.replace(/(\d+)!/g, (_, n) => factorial(n));

    return expr;
}

// Button click handling
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        const action = button.getAttribute('data-action');

        if(action === 'clear') {
            display.value = '';
        } else if(action === 'backspace') {
            display.value = display.value.slice(0, -1);
        } else if(action === 'calculate') {
            try {
                let expression = prepareExpression(display.value);
                display.value = eval(expression);
            } catch(e) {
                display.value = "Error";
            }
        } else {
            display.value += value;
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)){
        display.value += e.key;
    } else if(e.key === 'Enter') {
        document.querySelector('[data-action="calculate"]').click();
    } else if(e.key === 'Backspace') {
        document.querySelector('[data-action="backspace"]').click();
    } else if(e.key.toLowerCase() === 'c') {
        document.querySelector('[data-action="clear"]').click();
    }
});
