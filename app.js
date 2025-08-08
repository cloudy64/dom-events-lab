/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');

/*-------------------------------- Variables --------------------------------*/
let currentInput = '';

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
 button.addEventListener("click " , handleClick);
});
/*-------------------------------- Functions --------------------------------*/
// (Not needed for this basic version — all logic handled inline)
function handleClick(event){
  const value=event.target.innerText;


  if (isNumber(value)){
    currentInput+=value;
    updateDisplay(currentInput)
  }else if(isOperator(value)){
    if(currentInput==="")
      return
    operator=value;
    previousInput=currentInput;
    currentInput="";
  }else if(value==="="){
    if(previousInput&&currentInput&&operator){
      const result=calculate(previousInput,currentInput,operator);
      updateDisplay(result);
      currentInput=result;
      previousInput="";
      operator="";
    }
    else if(value==="C"){
      currentInput="";
      previousInput="";
      operator="";
      updateDisplay("");
    }
  }
function isNumber(char){
  return !isNaN(char);
}
function isOperator(char){
  return["+","-","*","/"].includes(char);

}
function updateDisplay(content){
  display.innerText=content;
}



function calculate(num1,num2,ope){
  const a =parseFloat(num1);
  const b =parseFloat(num2);
  switch(op){
    case "+":return a+b;
    case "-":return a-b;
    case "*":return a*b;
    case "/":return b !==0 ? a/b:"ERROR";

  }
}
}