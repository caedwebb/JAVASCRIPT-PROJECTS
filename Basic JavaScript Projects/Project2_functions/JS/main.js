//Define Variables in a single line

var String1 = "This is a string.", String2 = " This is also a string.";

//button function to change text on click

function buttonFunction() {
    var Button_Text = String1 + String2;
    document.getElementById("Button_Text").innerHTML = Button_Text;
}

//function to concatenate strings and display them in an HTML element
function concatFunction() {
    var sentence = "I am learning";
    sentence += " a lot from my coursework!";
    document.getElementById("Concatenate").innerHTML = sentence;
}