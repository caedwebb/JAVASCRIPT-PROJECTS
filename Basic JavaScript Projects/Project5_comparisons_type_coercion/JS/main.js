//Uses document.write method to display a string.
function typeof_hello() {
    document.write(typeof "Hello World!")
}

//Uses document.write method to display a number (I don't like it.)
function typeof_numbers() {
    document.write(typeof 12345)
}

//Combines a string and a number
function coercion() {
document.getElementById("coercion_output").innerHTML = "100" + 5 + "<br>";
}

//A series of mathematical operator and "is not a number" functions

//Divide by 0
function div0() {
    document.getElementById("Div0").innerHTML = 0/0;
}

//Checks if argument is not an number, returns true
function isNaN_test1() {
    document.getElementById("isNaN_test1").innerHTML = isNaN("This Text");
}

//Checks if argument is not a number, returns true
function isNaN_test2() {
    document.getElementById("isNaN_test2").innerHTML = isNaN("123");
}

//Demonstrates infinity limit of JS numerals
function to_infinity() {
    document.getElementById("to_infinity").innerHTML = 5E311;
}

//Demonstrates negative boundary of the infinity limit
function neg_infinity() {
    document.getElementById("neg_infinity").innerHTML = -5E311;
}
//Logical operator practice with numerals & equations

//Demonstrates "true"
function bool_true() {
    document.getElementById("bool_true").innerHTML = (10 > 5);
}

//Demonstrates "false"
function bool_false() {
    document.getElementById("bool_false").innerHTML = (10 < 5);
}

//Demonstrates console logging of numbers
function console_log() {
    console.log(5 + 5);
}

//Demonstrates console logging of logic operators
function console_false() {
    console.log(10 < 5);
}

//Equivalence tests
//These are a series of operator tests designed to check operator functions and return true/false values

//Demonstrates equivalence check, returns true
function is_true() {
    document.getElementById("is_true").innerHTML = (10 == 10);
}

//Demonstrates equivalence check, returns false
function is_false() {
    document.getElementById("is_false").innerHTML = (10 == 5);
}

//Defines X and Y values
const X = 10;
const Y = 10;

//Checks if X equals Y as variable types and as values
function type_is_true() {
    document.getElementById("type_is_true").innerHTML = (X === Y);
}

//Defines A and B values & variable types
const A = 10;
const B = "10";

//Checks if A equals B as variable types and values, returns false because A is a number and B is a string
function type_is_false() {
    document.getElementById("type_is_false").innerHTML = (A === B);
}

//Checks if both values are identical strings, returns true.
function string_is_true() {
    document.getElementById("string_is_true").innerHTML = ("Hello" === "Hello");
}

//Checks if both values are identical strings, returns false
function mismatched_string() {
    document.getElementById("mismatched_string").innerHTML = ("Cats" === "Dogs");
}

//Checks if both statements are true, returns true
function oper_and_true() {
    document.getElementById("oper_and_true").innerHTML = (5 > 2 && 3 < 7);
}

//Checks if boths statements are true, returns false
function oper_and_false() {
    document.getElementById("oper_and_false").innerHTML = (5 > 2 && 3 > 7);
}

//Checks if either statement is true, returns true
function oper_or_true() {
    document.getElementById("oper_or_true").innerHTML = (5 > 2 || 3 > 7);
}

//Checks if either statement is true, returns false
function oper_or_false() {
    document.getElementById("oper_or_false").innerHTML = (5 < 2 || 3 > 7);
}

//Checks if the statement is false, returns true.
function not() {
    document.getElementById("not").innerHTML = !(5 < 2);
}

//Checks if the statement is false, returns false.
function notnot() {
    document.getElementById("notnot").innerHTML =!(5 > 2);
}