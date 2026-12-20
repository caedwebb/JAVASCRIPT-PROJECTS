function getMsg() {
    //Step 1: set up the XML HTTP Request object

    let ajaxRequest = new XMLHttpRequest();

    //Get input value of name to display user
    //after request has been made
    let inputVal = document.getElementById("fullName").value;

    //Function to display user input value once request
    //has been received
    ajaxRequest.onload = function() {
        document.getElementById("tkuMsg").innerHTML = "Thank You " + inputVal + " for signing up!";
    }

    //Step 2: Prepare the type of request and what to
    //request from the server
    ajaxRequest.open('GET', 'response.html', true);

    //Step 3: Defines tha AJAX response callback method 
    //that establishes whether the response was successful and
    //where the data should be displayed.
    ajaxRequest.onreadystatechange = function() {
        if(this.readyState === 4 && this.status === 200) {
            document.getElementById('content').innerHTML = ajaxRequest.responseText;
        }
    }

    //Step 4: Send the request
    ajaxRequest.send(); 
}

function getContent() {
    //Step 1: Set up the XHR Request object

    let ajaxRequest = new XMLHttpRequest();

    //Function to display see more message once the request has been received
    ajaxRequest.onload = function() {
        document.getElementById("contentMsg").innerHTML
    }
    //step 2: Prepare request type and what to request
    ajaxRequest.open('GET', 'content.html', true);

    //Step 3: Define the AJAX response callback method
    //This establishes whether the response succeeded
    //and where the data gets displayed
    ajaxRequest.onreadystatechange = function() {
        if(this.readyState === 4 && this.status === 200) {
            document.getElementById('content').innerHTML = ajaxRequest.responseText;
        }
    }
    //Step 4: Send the request
    ajaxRequest.send();
}