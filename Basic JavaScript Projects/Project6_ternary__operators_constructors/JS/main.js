function Ride_Function() {
    var Height, Can_ride;
    Height = document.getElementById("Height").value;
    Can_ride = (Height < 52) ? "You are too short":"You are tall enough";
    document.getElementById("Ride").innerHTML = Can_ride + " to ride.";
}

//Function to check wither or not a user is old enough to vote, using an input field
function Vote_Function() {
    var Age, Can_ride;
    Age = document.getElementById("Age").value;
    Can_vote = (Age < 18) ? "You are too young":"You are old enough";
    document.getElementById("Vote").innerHTML = Can_vote + " to vote.";
}

//Object Constructor Function
function Vehicle(Make, Model, Year, Color) {
    this.Vehicle_Make = Make;
    this.Vehicle_Model = Model;
    this.Vehicle_Year = Year;
    this.Vehicle_Color = Color;
}

//Objecct instantion and sample display function
var Jack = new Vehicle("Dodge", "Viper", 2020, "Red");
var Emily = new Vehicle("Jeep", "Trail Hawk", 2019, "Mustard Yellow");
var Erik = new Vehicle("Ford", "Pinto", 1971, "Mustard");
function myFunction() {
    document.getElementById("Keywords_and_Constructors").innerHTML = "Erik drives a " + Erik.Vehicle_Color + "-colored " + Erik.Vehicle_Model + " manufactured in " + Erik.Vehicle_Year;
}

//Omenrite Character Object Constructor
function Character(Faction, Role, Complexity) {
    this.Character_Faction = Faction;
    this.Character_Role = Role;
    this.Character_Complexity = Complexity;
}

//New Object instantiation & keywords for Omenrite Character list
var Keera = new Character("Axion", "Shooter", "Medium");
var Geist = new Character("Melinarch", "Tank", "High");
var Matani = new Character("Olm", "Support", "Low");
function New_and_This(){
    document.getElementById("New_and_This").innerHTML = "Keera is a " + Keera.Character_Role + " for the " + Keera.Character_Faction + ". " + "She is a " + Keera.Character_Complexity + " complexity character.";
}
 
//Counting Function
function count_Function() {
    document.getElementById("Counting").innerHTML = Count();
    function Count() {
        var Starting_point = 9;
        function Plus_one() {Starting_point += 1;}
        Plus_one();
        return Starting_point;
    }
}

//Nested Function that continually adds 2 to the Start variable
var Start = 0
function recount_Function() {
    document.getElementById("Recount").innerHTML = Recount();
    function Recount() {
        function Add_two() {Start += 2;}
        Add_two();
        return Start;
    }
}
