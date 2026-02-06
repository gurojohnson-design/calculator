//pull largest container and body
const body = document.querySelector('body');
body.classList.add('body')
const calculator = document.getElementById('calculator');
//making display
const display = document.createElement('div');
display.classList.add('display');
calculator.appendChild(display);
//making delete box
const deleteBox = document.createElement('div');
deleteBox.classList.add('numberRows');
calculator.appendChild(deleteBox);
//make delete buttons
const makeDeleteBtns = function () {
    for (let i = 0; i < 2; i++) {
        if (i == 0) {
            const clearBtn = document.createElement('button');
            clearBtn.id = 'clearBtn';
            deleteBox.appendChild(clearBtn);
        } else {
            const backSpaceBtn = document.createElement('button');
            backSpaceBtn.id = 'backspaceBtn';
            deleteBox.appendChild(backSpaceBtn);
        }
};}
makeDeleteBtns();
//make rows with unique id
const makeRows = function () {
    for (let i = 0; i < 4; i++) {
        if (i == 0) {
            const rowOne = document.createElement('div');
            rowOne.classList.add('numberRows');
            rowOne.id = 'row7-/';
            calculator.appendChild(rowOne);
        } else if (i == 1) {
            const rowTwo = document.createElement('div');
            rowTwo.classList.add('numberRows');
            rowTwo.id = 'row4-*';
            calculator.appendChild(rowTwo);
        } else if (i == 2) {
            const rowThree = document.createElement('div');
            rowThree.classList.add('numberRows');
            rowThree.id = 'row1--';
            calculator.appendChild(rowThree);
        } else {
            const rowFour = document.createElement('div');
            rowFour.classList.add('numberRows');
            rowFour.id = 'row.-+';
            calculator.appendChild(rowFour);
        }
                };
            }
makeRows();

//pull in all the number buttons and append them to respective row
const btn1 = document.getElementById('one');
const btn2 = document.getElementById('two');
const btn3 = document.getElementById('three');
const btn4 = document.getElementById('four');
const btn5 = document.getElementById('five');
const btn6 = document.getElementById('six');
const btn7 = document.getElementById('seven');
const btn8 = document.getElementById('eight');
const btn9 = document.getElementById('nine');
const btn0 = document.getElementById('zero');
const btnMultiply = document.getElementById('multiply');
const btnDivide = document.getElementById('divide');
const btnAdd = document.getElementById('add');
const btnSubtract = document.getElementById('subtract');
const btnEqual = document.getElementById('equal');
const btnDecimal = document.getElementById('decimal');
//reintroduce created rows
const rowOne = document.getElementById('row7-/');
const rowTwo = document.getElementById('row4-*');
const rowThree = document.getElementById('row1--');
const rowFour = document.getElementById('row.-+');
//append correct buttons to rows
rowOne.append(btn7, btn8, btn9, btnDivide);
rowTwo.append(btn4, btn5, btn6, btnMultiply);
rowThree.append(btn1, btn2, btn3, btnSubtract);
rowFour.append(btnDecimal, btn0, btnEqual, btnAdd);
//text for delete buttons
clearBtn.textContent = 'C';
backspaceBtn.textContent = '\u2190';
//dummy text for now
display.textContent = '';


//write functions for each math equation to be called by operate()
function add(a, b) {
    return a + b;
};
function substract(a, b) {
    return a - b;
};
function divide(a, b) {
    return a / b;
};
function multiply(a, b) {
    return a * b;
};

//define variables
let a;
let b;
let operator;
//update text field on click
const numberBtns = document.querySelectorAll('.number');
numberBtns.forEach(button => {
    button.addEventListener('click', (event) => {
        display.textContent += `${event.target.textContent}`;
    });
});

//click = transfer string to array, assign numbers and operators to variable 'a, b, operator', call relevent math function, return result
function operate() {
    let arr = display.textContent.split(' ');
    display.textContent = ' ';
    let stringA = arr[0];
    let a = Number(stringA);
    let operator = arr[1];
    let stringB = arr[2];
    let b = Number(stringB);
    if (operator == '+') {
        display.textContent = add(a, b);
    } else if (operator == '-') {
        display.textContent = substract(a, b);
    } else if (operator == '/') {
        if (b == 0) {
            display.textContent = 'Cannot divide by 0 numbnuts'
        } else {
        display.textContent = divide(a, b)};
    } else if (operator == '*') {
        display.textContent = multiply(a, b);
    };
    console.log(arr);
}
clearBtn.addEventListener('click', () => {
    display.textContent= ''});

btnEqual.addEventListener('click', () => operate());