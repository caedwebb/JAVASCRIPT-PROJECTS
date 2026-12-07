//Local vs Global variables

//Use X as a global variable
var X = 10
function Add_numbers_1() {
    document.write(20 + X + "<br>");
}
function Add_numbers_2() {
    document.write(X + 100);
}
Add_numbers_1
Add_numbers_2

//Use Y as a local variable
function Add_numbers_3() {
    var Y = 11
    document.write(20 + Y);
}
Add_numbers_3

//The following function is deliberately broken to demonstrate the difference between local and global variables

Function Add_numbers_4(){
    console.log(X + Y);
}
Add_numbers_4

//If/Else Statements

//Basic If
if (1 < 2) {
    document.write("The first nubmer is smaller than the second")
}

//Greetings Function
function get_Date() {
    if (new Date().getHours() < 18) {
        document.getElementById("Greeting").innerHTML = "How are you today?";
    }
}

//Else Functions

//Check voting age
function Age_Function() {
    Age = document.getElementById("Age").value;
    if (Age >= 18) {
        Vote = "You are old enough to vote!";
    }
    else {
        Vote = "You are not old enough to vote!";
    }
    document.getElementById("How_old_are_you?").innerHTML = Vote;
}

//Get current time, check if it's past user's bedtime
function Bedtime_Function() {
    Bedtime = document.getElementById("Bedtime").value;
    if (new Date().getHours() > Bedtime) {
        Sleepy = "It is past your bedtime."
    }
    else {
        Sleepy = "You can stay up a little longer!"
    }
    document.getElementById("Is_it_past_Bedtime?").innerHTML = Sleepy;
}

//Time of day display
function Time_function() {
    var Time = new Date().getHours();
    var Reply;
    if (Time < 12 == Time > 0) {
        Reply = "It is morning time!";
    }
    else if (Time >= 12 == Time < 18) {
        Reply = "It is afternoon.";
    }
    else {
        Reply = "It is evening time.";
    }
    document.getElementById("Time_of_day").innerHTML = Reply;
}