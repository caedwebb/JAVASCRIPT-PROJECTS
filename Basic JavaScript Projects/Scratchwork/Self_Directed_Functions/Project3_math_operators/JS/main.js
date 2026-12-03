//Mathmematical Operators

//Subtraction Function
function subtraction_function() {
    var Math = 5 - 2;
    document.getElementById("Math_Sub").innerHTML = "5 - 2 = " + Math;
}

//Multiplication Function
function multiply() {
    var Math = 5 * 7;
    document.getElementById("Math_Mult").innerHTML = "5 * 7 = " + Math;
}

//Division Function
function divide() {
    var Math = 18 / 3;
    document.getElementById("Math_Div").innerHTML = "18 / 3 = " + Math;
}

//Addition Function
function add() {
    var Math = 2 + 3;
    document.getElementById("Math_Add").innerHTML = "2 + 3 = " + Math;
}

//Complex Equation Function
function more_Math() {
    var simple_Math = (1 + 2) * 10 / 2 - 5;
    document.getElementById("Math").innerHTML = "1 plus 2, multiplied by 10, divided in half and then subtracted by 5 equals " + simple_Math;
}

//Remainder Function
function modulus_Operator() {
    var remainder_math = 22 % 5;
    document.getElementById("Math_Mod").innerHTML = "When you divide 22 by 5 you have a remainder of: " + remainder_math;
}

//Negation Function
function negation_Operator() {
    var x = 12;
    document.getElementById("Math_Neg").innerHTML = -x;
}

//Increment Function
function increment_Operator() {
    var X = 5;
    X++;
    document.getElementById("Math_Inc").innerHTML = "5 plus 1 equals " + X;
}

//Decrement Function
function decrement_Operator() {
    var Y = 5.25;
    Y--;
    document.getElementById("Math_Dec").innerHTML = "5.25 minus 1 equals " + Y;
}

//Random Number Function with round(x) function
function roll_100() {
window.alert(Math.round(Math.random() * 100));
}