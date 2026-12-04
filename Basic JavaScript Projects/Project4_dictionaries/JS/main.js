//Defines the character Keera from Omenrite
function Omenrite_Dictionary() {
    var Characters = {
        Name: "Keera",
        Faction: "Axion",
        Archetype: "Shooter",
        Primary_Attribute: "Damage",
        Secondary_Attribute: "Control",
        Tertiary_Attribute: "Synergy",
        Size: "Small",
        Health: 1250,
        Power: 100,
        Armor: 10,
        Health_Level: 45,
        Power_Level: 25,
        Armor_Level: 2,
        Difficulty: "Medium",
    };

    //Deletes the Difficulty property from the Characters object
    delete Characters.Difficulty;
    
    //Prints the character info to the page
    document.getElementById("Dictionary").innerHTML = Characters.Name + " is a " + Characters.Archetype + " from the " + Characters.Faction + " faction. She is a " + Characters.Difficulty + " difficulty character to play due to her low health and precision aiming.";
}