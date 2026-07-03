const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Demo account
    const correctEmail = "admin@gmail.com";
    const correctPassword = "123456";

    if(email === correctEmail && password === correctPassword){

        message.style.color = "green";
        message.innerHTML = "Login Successful...";

        setTimeout(function(){

            // Redirect to Face Verification Page
            window.location.href = "faceID.html";

        },1000);

    }else{

        message.style.color = "red";
        message.innerHTML = "Invalid Email or Password.";

    }

});