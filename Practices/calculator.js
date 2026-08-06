let calculation;
const calcScreen = document.getElementsById("screen");
const text = calcScreen.value;
calcScreen.value = calculation;
calculation = "";
calculation += "1";
console.log(calculation);
calculation += "2";
console.log(calculation);
calculation += "3";
console.log(calculation);
calculation += " + ";
console.log(calculation);
calculation = eval(calculation);
console.log(calculation);

