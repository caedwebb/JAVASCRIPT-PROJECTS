//Concatenate Function
function full_Sentence() {
    var part_1 = "I have ";
    var part_2 = "made this ";
    var part_3 = "into a complete ";
    var part_4 = "sentence.";
    var whole_sentence = part_1.concat(part_2, part_3, part_4);
    document.getElementById("Concatenate").innerHTML = whole_sentence;
}

//Slice Function
function slice_Method() {
    var Sentence = "All work and no play makes Johnny! a dull boy.";
    var Section = Sentence.slice(27, 34);
    document.getElementById("Slice").innerHTML = Section;
}

//toUpperCase function that takes a user's input and returns it in allcaps
function yelling() {
    var Shoutback = document.getElementById("Shoutback").value;
    document.getElementById("Shoutback_Output").innerHTML = Shoutback.toUpperCase();
}

//Function to convert numbers to a string
function string_Method() {
    var X = 182;
    document.getElementById("Numbers_to_string").innerHTML = X.toString();
}

//Use precision method to format a number to a specified length.
function precision_Method() {
    var X = 12345.987654321012345;
    document.getElementById("Precision").innerHTML = X.toPrecision(10);
}

//Find the position of the first instance of a defined term in a string
function search_String() {
    var Sentence = "Wanna search a string?";
    var Position = Sentence.search("search");
    document.getElementById("Position").innerHTML = Position;
}

//Convert a number to a string, round a set number of decimal places
function number_toFixed() {
    var num = 1.23456;
    var string = num.toFixed(2);
    document.getElementById("rounded").innerHTML = string;
}

//ValueOf returns a the primitive value of an object
const Character = {
    firstname: "Keera",
    lastname: "Dustmouth",
    age: "4",
    eyeColor: "gold"
}
function value_Of() {
    document.getElementById("outcome").innerHTML = Character.valueOf();
}

