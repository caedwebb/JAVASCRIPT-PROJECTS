//Function to pull and display attributes defined in the HTML
function displayType(character) {
    var factionType = character.getAttribute("data-faction-type");
    alert(character.innerHTML + " fights for the " + factionType + "!")
}