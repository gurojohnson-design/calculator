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



//write functions for each math equation to be called by operate()
//also round them reasonably
function add(a, b) {
    return (Math.floor((a + b) * 10000000) / 10000000);
};
function substract(a, b) {
    return (Math.floor((a - b) * 10000000) / 10000000);
};
function divide(a, b) {
    return (Math.floor((a / b) * 10000000) / 10000000);
};
function multiply(a, b) {
    return (Math.floor((a * b) * 10000000) / 10000000);
};

//define variables
let a;
let b;
let operator;
//make two boxes for waterfalling equations in display
const topBox = document.createElement('div');
topBox.id = 'topBox';
const bottomBox = document.createElement('div');
bottomBox.id = 'bottomBox';
display.appendChild(topBox);
display.appendChild(bottomBox);
//display text for now
topBox.textContent = '';
bottomBox.textContent = '';

//update text field on click
const numberBtns = document.querySelectorAll('.number');
numberBtns.forEach(button => {
    button.addEventListener('click', (event) => {
        bottomBox.textContent += `${event.target.textContent}`;
    });
});
//clicking operator moves values and checks to run function. clears for next number to be typed
const operatorBtns = document.querySelectorAll('.operator');
operatorBtns.forEach(button => {
    button.addEventListener('click', (event) => {
        topBox.textContent += `${bottomBox.textContent}`;
        let topArr = topBox.textContent.split(' ');
            if(topArr.length === 3) {
                topBox.textContent = operate() + `${event.target.textContent}`;
            } else {topBox.textContent = bottomBox.textContent + `${event.target.textContent}`};
        bottomBox.textContent = '';
    });
});
//click = transfer string to array, assign numbers and operators to variable 'a, b, operator', call relevent math function, return result
function operate() {
    let arr = topBox.textContent.split(' ');
    console.log(arr);
    let stringA = arr[0];
    let a = Number(stringA);
    let operator = arr[1];
    let stringB = arr[2];
    let b = Number(stringB);
    if (operator == '+') {
        return add(a, b);
    } else if (operator == '-') {
        return substract(a, b);
    } else if (operator == '/') {
        if (b == 0) {
            return ('Can\'t divide by 0 numbnuts');
        } else {
        return divide(a, b)};
    } else if (operator == 'x') {
        return multiply(a, b);
    };
}
//get clear button to work and backspace
clearBtn.addEventListener('click', () => {
    bottomBox.textContent = '';
    topBox.textContent = ''});
backspaceBtn.addEventListener('click', () => {
    bottomBox.textContent = bottomBox.textContent.slice(0, -1);
})
//get equal button working
btnEqual.addEventListener('click', () => {
    if (!bottomBox.textContent) {
        return 0;
    } else {topBox.textContent += `${bottomBox.textContent}`;
    } topBox.textContent = operate();
    bottomBox.textContent = '';
});
//don't let user punch in multiple decimals
btnDecimal.addEventListener('click', (event) => {
    if (!bottomBox.textContent.includes('.')) {
        bottomBox.textContent += `${event.target.textContent}`;
    }
});

/*
first number goes in bottom box

operator moves the number up - checks if can calculate (string === 3) - if yes - does and says total with next operator - if not adds self to number and clears bottom box

if bottom box empty - no operator or equals

equals moves number up and checks if can calculate or calculates

clear clears both boxes

backspace delets one in bottom box


if top box text content sliced === array length of 3 calculate
else nothing
next number goes in bottom box 
hit equals bumps second number up and calculates
also an if statement on operator buttons to run the calculation if able based on text content of upper box


if string includes . and no operator no . if string includes
*/