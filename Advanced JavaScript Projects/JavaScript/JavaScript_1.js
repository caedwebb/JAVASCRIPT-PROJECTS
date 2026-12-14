//Function to provide a description of a character based on precise user input
function Character_Compliment() {
    var Character_Output;
    var Characters = document.getElementById("Character_Input").value;
    var Character_String = " is a great character!";
    switch(Characters) {
        case "Keera":
            Character_Output = "Keera" + Character_String;
        break;
        case "R4":
            Character_Output = "R4" + Character_String;
        break;
        case "Geist":
            Character_Output = "Geist" + Character_String;
        break;
        case "Kassius":
            Character_Output = "Kassius" + Character_String;
        break;
        case "Akka":
            Character_Output = "Akka" + Character_String;
        break;
        case "Matani":
            Character_Output = "Matani" + Character_String;
        break;
        default:
            Character_Output = "Please enter a name exactly as written on the above list.";
    }
    document.getElementById("Output").innerHTML = Character_Output;
}

//Function to change text based on class selection
function Hello_World_Function() {
    var A = document.getElementsByClassName("Click");
    A[0].innerHTML = "The text has changed!";
}

//Function to draw a circle in a canvas
function draw_Circle() {
    var c = document.getElementById("Canvas1");
    var ctx = c.getContext("2d");
    ctx.beginPath()
    ctx.arc(95, 50, 40, 0, 2*Math.PI);
    ctx.stroke();
}

//Function to draw fancy text in a canvas
function draw_Text() {
    var c = document.getElementById("Canvas2");
    var ctx = c.getContext("2d");
    ctx.font = "50px Garamond";
    ctx.strokeText("JavaScript!", 15, 45);
}

//Function to draw a gradient in a canvas
function draw_Gradient() {
    var c = document.getElementById("Canvas3");
    var ctx = c.getContext("2d");
    const grd = ctx.createLinearGradient(0, 0, 170, 0);
    grd.addColorStop(0.3, "black");
    grd.addColorStop(1, "red");
    ctx.fillStyle = grd;
    ctx.fillRect(20, 20, 150, 100);
}