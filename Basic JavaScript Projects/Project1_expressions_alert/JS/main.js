// Defining variables for strings using a single line with comma separation of variables
var Sent1="This is the beginning of the string", Sent2=" and this is the end of the string";

//alerts and write 
alert(Sent1);
window.alert(Sent2);
document.write(Sent1 + Sent2);

//button function to change text on click
function My_First_Function() {
    var ButtonText = Sent1 + Sent2;
    document.getElementById("Button_Text").innerHTML = ButtonText;
}