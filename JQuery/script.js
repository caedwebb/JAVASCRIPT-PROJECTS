$(document).ready(function(){

    //The shineLoop function uses the "chaining" technique to
    //engage multiple animate event methods in the same function
    function shineLoop(){
        $(".shine").animate({backgroundPositionX: '1600px'}, 3000)
        .animate({backgroundPositionX: '-800px'}, 3000);
    };

    //setInterval will repeat the shineLoop function and 0
    //sets the delayed amount of time between each repeat
    setInterval(shineLoop, 0);

    //Changes h1 class properties when the user scrolls down from
    //the top of the page.
    $(document).on("scroll", function() {
        if ($(document).scrollTop() > 50) {
            $("h1").addClass("header-scrolled");
        } else {
            $("h1").removeClass("header-scrolled");
        }
    });

    $("#classicCars").on({
        //Triggers the images to slide down one after the other
        //when the user's mouse enters the div area with the 
        //#classicCars ID.
        mouseenter: function(){
            $("#titleOne").show(1000);
            $("#titleTwo").show(1500);
            $("#titleThree").show(2000);
        },

        //Triggers the images to slide up and hide the titles
        //one after the other when the user's mouse leaves the
        //div area with the #classicCars ID.
        mouseleave: function() {
            $("#titleOne").hide(2000);
            $("#titleTwo").hide(1500);
            $("#titleThree").hide(2000);
        }
    });

    //Toggles the "answer" content class associated with each "question"
    //class when the "question" element is clicked.
    $('div.question').on('click', function () {
        $(this).next().slideToggle('slow');
    });
})