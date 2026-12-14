//Turn tracker variable
let activePlayer = 'X';
//Array to store an array of moves. Determines win conditions.
let selectedSquares = [];

//Function to place an X or O in a square.
function placeXOrO(squareNumber) {
    //This condition ensures a square hasn't been selected already
    //The .some() method is used to check eac helement of the selectSquare array to see if it 
    // contains the square number clicked on.
    if (!selectedSquares.some(element => element.includes(squareNumber))) {
        //This variable retrieves the HTML element id that was clicked
        let select = document.getElementById(squareNumber);
        //This condition checks whose turn it is.
        if (activePlayer === 'X') {
            //Selects X image while player is X.
            select.style.backgroundImage = 'url("images/X.webp")';
        }
        else {
            //Selects O image while player is O.
            select.style.backgroundImage = 'url("images/O.webp")';
        }
        //squareNumbert and activePlayer are concatenated together and added to array.
        selectedSquares.push(squareNumber + activePlayer);
        //This calls a function to check for any win conditions
        checkWinConditions();
        //This condition changes the active player.
        if (activePlayer === 'X') {
            //If active player is X, change to O
            activePlayer = 'O';
        }
        else {
            //If active player is anything else, change to X
            activePlayer = 'X';
        }
        //This function plays placement sound
        audio('./media/place.mp3')
        //This condition checks to see if it is the computer's turn.
        if (activePlayer === 'O') {
            //Disables clicking for computer's turn
            disableClick();
            //Waits 1 second before the computer places an image and enables click.
            setTimeout(function () { computersTurn(); }, 1000);
        }
        //Returning true is needed for computersTurn() function to work
        return true;
    }
    //This function results in a random square being selected by the computer
    function computersTurn() {
        //Boolean is needed for the while loop
        let success = false;
        //Stores a random number between 0-8, for square picking
        let pickASquare;
        //Allows while loop to keep trying if a square is selected already.
        while (!success) {
            //Select a random number between 0 and 8
            pickASquare = String(Math.floor(Math.random() * 9));
            //If the random number evaluated returns true, the square hasn't been selected yet.
            if (placeXOrO(pickASquare)) {
                //Call the function
                placeXOrO(pickASquare);
                //Changes boolean and ends the loop
                success = true;
            }
        }
    }
}

//This function parses the selectedSquares array to search for win conditions.
//drawLine() function is callsed to draw a line on the screen if the condition is met.
function checkWinConditions() {
    //X 012 condition.
    if (arrayIncludes('0X', '1X', '2X')) { drawWinLine(50, 100, 558, 100) }
    //X 345 condition.
    else if (arrayIncludes('3X', '4X', '5X')) { drawWinLine(50, 304, 558, 304) }
    //X 678 condition.
    else if (arrayIncludes('6X', '7X', '8X')) { drawWinLine(50, 508, 558, 508) }
    //X 036 condition
    else if (arrayIncludes('0X', '3X', '6X')) { drawWinLine(100, 50, 100, 558) }
    //X 147 condition
    else if (arrayIncludes('1X', '4X', '7X')) { drawWinLine(304, 50, 304, 558) }
    //X 258 condition
    else if (arrayIncludes('2X', '5X', '8X')) { drawWinLine(508, 50, 508, 558) }
    //X 642 condition
    else if (arrayIncludes('6X', '4X', '2X')) { drawWinLine(100, 508, 510, 90) }
    //X 048 condition
    else if (arrayIncludes('0X', '4X', '8X')) { drawWinLine(100, 100, 520, 520) }
    //O 012 condition.
    else if (arrayIncludes('0O', '1O', '2O')) { drawWinLine(50, 100, 558, 100) }
    //O 345 condition.
    else if (arrayIncludes('3O', '4O', '5O')) { drawWinLine(50, 304, 558, 304) }
    //O 678 condition.
    else if (arrayIncludes('6O', '7O', '8O')) { drawWinLine(50, 508, 558, 508) }
    //O 036 condition
    else if (arrayIncludes('0O', '3O', '6O')) { drawWinLine(100, 50, 100, 558) }
    //O 147 condition
    else if (arrayIncludes('1O', '4O', '7O')) { drawWinLine(304, 50, 304, 558) }
    //O 258 condition
    else if (arrayIncludes('2O', '5O', '8O')) { drawWinLine(508, 50, 508, 558) }
    //O 642 condition
    else if (arrayIncludes('6O', '4O', '2O')) { drawWinLine(100, 508, 510, 90) }
    //O 048 condition
    else if (arrayIncludes('0O', '4O', '8O')) { drawWinLine(100, 100, 520, 520) }
    //This checks for a tie. If none of the above conditions are met and
    //9 squares are selected, the code executes.
    else if (selectedSquares.length >= 9) {
        //This function plays the tie game sound
        audio('./media/tie.mp3');
        //This function sets a .3 second timer before the resetGame function is called.
        setTimeout(function () { resetGame(); }, 500);
    }
    //This function checks if an array includes 3 strings. It is used to check for
    //each win condition.
    function arrayIncludes(squareA, squareB, squareC) {
        //These 3 variables will be used to check for 3 in a row.
        const a = selectedSquares.includes(squareA);
        const b = selectedSquares.includes(squareB);
        const c = selectedSquares.includes(squareC);
        //If the 3 variables we pass are all included in our array then
        //true is returned and our else if condition executes the drawLine() function.
        if (a === true && b === true && c === true) { return true; }
    }
}

//This function makes our body element temporarily unclickable.
function disableClick() {
    //This makes our body unclickable.
    document.body.style.pointerEvents = 'none';
    //This makes our body clickable again after 1 second.
    setTimeout(function () {document.body.style.pointerEvents = 'auto'; }, 1000);
}

//Function to play audio files when called.
function audio(audioURL) {
    let audio = new Audio(audioURL);
    audio.play();
}

//This function uses HTML canvas to draw win lines
function drawWinLine(coordX1, coordY1, coordX2, coordY2) {
    //this line accesses our HTML canvas element.
    const canvas = document.getElementById('win-lines');
    //This gives us access to methods and properties to use on canvas
    const c = canvas.getContext('2d');
    //This indicates where a line's x axis starts
    let x1 = coordX1,
        //This indicates where a line's y axis starts
        y1 = coordY1,
        //This indicates the end of a line's x axis
        x2 = coordX2,
        //This indicates the end of a line's y axis
        y2 = coordY2,
        //This variable stores temporary x axis data that updates in the animation loop.
        x = x1,
        //This variable stores temporary y axis data that updates in the animation loop.
        y = y1;
    //This function interacts with the canvas
    function animateLineDrawing() {
        //This variable creates a loop.
        const animationLoop = requestAnimationFrame(animateLineDrawing);
        //This method clears content from the last loop iteration.
        c.clearRect(0, 0, 608, 608);
        //This method starts a new path
        c.beginPath();
        //This method moves us to a starting point in the line.
        c.moveTo(x1, y1);
        //This method indicates the end point in the line.
        c.lineTo(x, y);
        //This method sets the line width
        c.lineWidth = 10;
        //This method sets the line color
        c.strokeStyle = 'rgba(70, 255, 33, 0.8)';
        //This method draws everything laid out above
        c.stroke();
        //This condition checks if we've reached the endpoints
        if (x1 <= x2 && y1 <= y2) {
            //this condition adds 10 to the previous end x endpoint.
            if (x < x2) { x += 10; }
            //this condition adds 10 to the previous end y endpoint.
            if (y < y2) { y += 10; }
            //This condition is similar to the one above.
            //It is necessary for the 6, 4, 2 win conditions.
            if (x >= x2 && y >= y2) { cancelAnimationFrame(animationLoop); }
        }
        //This condition is similar to the one above.
        //This is necessary for the 6, 4, 2 win condition
        if (x1 <= x2 && y1 >= y2) {
            if (x < x2) { x += 10; }
            if (y > y2) { y -= 10; }
            if (x >= x2 && y <= y2) { cancelAnimationFrame(animationLoop); }
        }
    }
    //This function clears our canvas after our win line is drawn.
    function clear() {
        //This line starts our animation loop
        const animationLoop = requestAnimationFrame(clear);
        //This line clears our canvas.
        c.clearRect(0, 0, 608, 608);
        //This line stops our animation loop.
        cancelAnimationFrame(animationLoop);
    }
    //This line disallowes clicking while the win sound is playing
    disableClick();
    //this line plays the win sounds.
    audio('./media/winGame.mp3')
    //This line calls our main animation loop.
    animateLineDrawing();
    //This line waits 1 second, then clears canvas, resets game, and allows clicking again.
    setTimeout(function () { clear(); resetGame(); }, 1000);
}

//This function resets the game in the event of a tie or win.
function resetGame() {
    //This for loop iterates through each HTML square element.
    for (let i = 0; i < 9; i++) {
        //This variable gets the HTML element i.
        let square = document.getElementById(String(i));
        //This removes our elements backgroundImage
        square.style.backgroundImage = '';
    }
    //This resets our array so it is empty and we can start over.
    selectedSquares = [];
}