//Function that displays a countdown from 10
function countdown() {
    var Digit = "";
    var X = 10;
    while (X > 0) {
        Digit += "<br>" + X;
        X--;
    }
    document.getElementById("Counting_Down").innerHTML = Digit;
}

//Function that displays a count to 10
function count_To_Ten() {
    var Digit = "";
    var Y = 1;
    while ( Y < 11) {
        Digit += "<br>" + Y;
        Y++;
    }
    document.getElementById("Counting_to_Ten").innerHTML = Digit;
}

//Function that counts the characters in the string "How long is this string?"
function string_Length() {
    let text = "How long is this string?"
    let length = text.length
    document.getElementById("Show_Length").innerHTML = length + " characters long.";
}

//For loop to display all the elements in an array
var Characters = ["Keera", "R4", "Geist", "Kassius", "Akka", "Matani"];
var Content = "";
var Y;
function for_Loop() {
    for (Y = 0; Y < Characters.length; Y++) {
        Content += Characters[Y] + "<br>";
    }
    document.getElementById("List_of_Characters").innerHTML = Content;
}

//Functions to display the contents of a specific index in an array.
function cat_pics() {
    var Cat_Picture = [];
    Cat_Picture[0] = "sleeping";
    Cat_Picture[1] = "playing";
    Cat_Picture[2] = "eating";
    Cat_Picture[3] = "purring";
    document.getElementById("Cat").innerHTML = "In this picture, the cat is " + Cat_Picture[2] + ".";
}

function array_Function() {
    var Dog_Picture = [];
    Dog_Picture[0] = "corgi";
    Dog_Picture[1] = "shiba inu";
    Dog_Picture[2] = "chihuahua";
    Dog_Picture[3] = "yorkie";
    document.getElementById("Array").innerHTML = "This dog picture is of a " + Dog_Picture[0] + "."
}

//A function demonstrating the behavior of "const"
function constant_function() {
    const Musical_Instrument = {type:"guitar", brand:"fender", color:"black"};
    Musical_Instrument.color = "blue";
    Musical_Instrument.price = "$900";
    document.getElementById("Constant").innerHTML = "The cost of the " + Musical_Instrument.type + " was " + Musical_Instrument.price;
}

//A function demonstrating the behavior of the "let" keyword
function let_function() {
    var name = "Keera";
    document.getElementById("Let_Var1").innerHTML = name;
    {
        let name = "R4";
        document.getElementById("Let_Var2").innerHTML = name;
    }
    document.getElementById("Let_Var3").innerHTML = name;
}

//Functions demonstrating the behavior of the "return" keyword

function return_function() {
    var output = "This is a variable defined in this function";
    document.getElementById("Return_Value").textContent = output;
    return output;
}

let character = {
    name: "R4",
    faction: "Axion",
    attack_type: "Melee",
    role: "Brawler",
    attribute1: "Damage",
    attribute2: "Resilience",
    attribute3: "Control",
    pronoun: "It",
    description: function write_string() {
        return this.name + " is a " + this.attack_type + " " + this.role + " who fights for the " + this.faction + ". " + this.pronoun + " specializes in " + this.attribute1 + ", and backs it up with " + this.attribute2 + "and " + this.attribute3 + ".";
    }
};
document.getElementById("character_Description").innerHTML = character.description();

//Function demonstrating the behavior of the "break" keyword
function break_Stuff() {
    let x = 0;

    while (x < 10) {
        x += 1;
        if (x = 7) {
            break;
        }
    }
    console.log(x)
}

