const form = document.getElementById("contactForm");
const response = document.getElementById("response");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;

    response.style.color = "green";
    response.innerHTML = "Thank you " + name + ", your message has been sent!";

    form.reset();

});