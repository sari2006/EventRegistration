document.getElementById("registrationForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let eventName = document.getElementById("event").value;
    let college = document.getElementById("college").value;

    document.getElementById("result").innerHTML =
    "<h3>Registration Successful!</h3>" +
    "<p><b>Name:</b> " + name + "</p>" +
    "<p><b>Email:</b> " + email + "</p>" +
    "<p><b>Phone:</b> " + phone + "</p>" +
    "<p><b>Gender:</b> " + gender + "</p>" +
    "<p><b>Event:</b> " + eventName + "</p>" +
    "<p><b>College:</b> " + college + "</p>";

    document.getElementById("registrationForm").reset();
});