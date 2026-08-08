let form = document.getElementById("freedform");
let nameInput = document.getElementById("name");

form.addEventListener("submit", function (event) {

    let age = Number(document.getElementById("age").value);
    let name = nameInput.value;

    if (age < 18) {
        event.preventDefault();
        alert(name + ", you are not eligible to access this website.");
    } else {
        alert("Welcome " + name + "! Form submitted successfully.");
    }

});