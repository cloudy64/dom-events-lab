/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');

/*-------------------------------- Variables --------------------------------*/
let currentInput = '';

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const value = event.target.innerText;

    if (value === 'C') {
      currentInput = '';
      display.innerText = '';
      return;
    }

    if (value === '=') {
      try {
        currentInput = eval(currentInput).toString();
        display.innerText = currentInput;
      } catch {
        display.innerText = 'Error';
        currentInput = '';
      }
      return;
    }

    currentInput += value;
    display.innerText = currentInput;
  });
});

/*-------------------------------- Functions --------------------------------*/
// (Not needed for this basic version — all logic handled inline)