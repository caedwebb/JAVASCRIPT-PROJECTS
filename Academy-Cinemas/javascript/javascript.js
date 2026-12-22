//Initialize Popovers

const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')

//Gets the image source and displays it when the popover is triggered by a cursor hover
popoverTriggerList.forEach(function (element) {
    var imgSrc = element.getAttribute('data-bs-img');
    var content = "<img class=star-rating src='" + imgSrc + "'>";
    new bootstrap.Popover(element, {
        content: content,
        html: true,
        trigger: 'hover'
    });
});

//Initialize Toast

const toastElList = document.querySelectorAll('.toast')
const toastList = [...toastElList].map(toastEl => new bootstrap.Toast(toastEl))

//Function to display toast with selected options
function displaySelectedMovieOptions() {
    var movie = document.getElementById('movieSelect').options[document.getElementById('movieSelect').selectedIndex].text
    var time = document.getElementById('timeSelect').options[document.getElementById('timeSelect').selectedIndex].text
    var quantity = document.getElementById('quantity').value;

    var message = "Purchase confirmed for: " + movie + "\nTime: " + time + "\nTickets: " + quantity;

    //display toast
    var toastBody = document.getElementById('toastBody');
    toastBody.textContent = message;
    var toast = new bootstrap.Toast(document.getElementById('toastDisplay'));
    toast.show();
}

function buyTickets() {
    displaySelectedMovieOptions();
}

//Function to display a thank you message toast popup
function thankYou() {
    var message = "Thank you for your message!"
    var toastBody = document.getElementById('toastBody');
    toastBody.textContent = message;
    var toast = new bootstrap.Toast(document.getElementById('toastDisplay'));
    toast.show(); 
}

//sets the movieSelect and timeSelect variables
//for use in population function below
const movieSelect = document.getElementById('movieSelect');
const timeSelect = document.getElementById('timeSelect');

//Function to populate movie and time input fields when a user
//clicks on a showtime in the movie cards
document.querySelectorAll('.card[data-movie] a[href="#tickets"]').forEach(function (link) {
    link.addEventListener('click', function() {
        
        //Associates each movie info card with a data value
        //listens for a click on a button in each card
        //associates the movie number value with the container
        //card class that the clicked button is in
        const card = link.closest('.card[data-movie]');

        //Creates matchingTime variable and pulls string data from
        //timeSelect field to match button time to input field time. 
        const matchingTime = Array.from(timeSelect.options).find(function (option) {
            
            //Reads the time value in a button trims it to match the
            //specific string data in the time input field.
            return option.textContent.trim() === link.textContent.trim();
        });
        
        //matches the movieSelect input to the movie data value
        //inherited by the button from its container card
        movieSelect.value = card.dataset.movie;
    
        if (matchingTime) {
            //matches the timeSelect input value to 
            //the matchingTime function output
            timeSelect.value = matchingTime.value;
        }
    });
});