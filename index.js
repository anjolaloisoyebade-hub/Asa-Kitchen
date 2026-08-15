const hour = new Date().getHours();

let search;

if (hour >= 6 && hour < 12) {
    search = "Nigerian breakfast food";
} 
else if (hour >= 12 && hour < 18) {
    search = "Nigerian lunch food";
} 
else {
    search = "Nigerian dinner food";
}

fetch(`https://api.unsplash.com/photos/random?query=${search}&client_id=rdbLsm-fPsLJwVV0qnDK-G9NVVhuDLBqIJOIekY2bzQ`)
    .then(response => response.json())
    .then(data => {

        heroImage.src = data.urls.regular;

    })
    .catch(error => {
        console.log("Image could not be loaded", error);
    });



const menu = document.getElementById("mobile-menu");
const links = document.querySelector(".links-page");



menu.addEventListener("click", function (event) {
    event.stopPropagation();
    links.classList.toggle("active");
});

window.addEventListener("click", function () {
    links.classList.remove("active");
});

const filterButtons = document.querySelectorAll(".filter-btn");
const dishCards = document.querySelectorAll(".dish-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.category;


        // Remove active from all buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });


        // Add active to the button we clicked

        button.classList.add("active");


        // Check every food card

       dishCards.forEach(function (card) {

    if (
        category === "all" ||
        card.dataset.category === category
    ) {

        card.style.display = "block";

    } else {

        card.style.display = "none";

    }

});

    });

});


const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const nextStep1 = document.getElementById("nextStep1");
const nextStep2 = document.getElementById("nextStep2");

const backStep2 = document.getElementById("backStep2");
const backStep3 = document.getElementById("backStep3");


// GET THE STEP INDICATORS

const steps = document.querySelectorAll(".steps .step");


// ================================
// STEP 1 → STEP 2
// ================================

nextStep1.addEventListener("click", function () {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    if (date === "" || time === "" || guests === "") {

        alert("Please complete your reservation details.");

        return;
    }


    // Hide Step 1
    step1.classList.remove("active");

    // Show Step 2
    step2.classList.add("active");


    // Move indicator to Step 2

    steps[0].classList.remove("active");
    steps[1].classList.add("active");

});


// ================================
// STEP 2 → STEP 1
// ================================

backStep2.addEventListener("click", function () {

    step2.classList.remove("active");

    step1.classList.add("active");


    // Move indicator back to Step 1

    steps[1].classList.remove("active");
    steps[0].classList.add("active");

});


// ================================
// STEP 2 → STEP 3
// ================================

nextStep2.addEventListener("click", function () {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;


    if (name === "" || email === "" || phone === "") {

        alert("Please fill in your name, email and phone number.");

        return;
    }


    // Hide Step 2

    step2.classList.remove("active");


    // Show Step 3

    step3.classList.add("active");


    // Move indicator to Step 3

    steps[1].classList.remove("active");
    steps[2].classList.add("active");


    // PUT INFORMATION INTO CONFIRMATION

    document.getElementById("confirmDate").textContent =
        document.getElementById("date").value;

    document.getElementById("confirmTime").textContent =
        document.getElementById("time").value;

    document.getElementById("confirmGuests").textContent =
        document.getElementById("guests").value;

    document.getElementById("confirmName").textContent =
        name;

    document.getElementById("confirmEmail").textContent =
        email;

    document.getElementById("confirmPhone").textContent =
        phone;


    const request =
        document.getElementById("request").value;

    if (request === "") {

        document.getElementById("confirmRequest").textContent =
            "None";

    } else {

        document.getElementById("confirmRequest").textContent =
            request;

    }

});


// ================================
// STEP 3 → STEP 2
// ================================

backStep3.addEventListener("click", function () {

    step3.classList.remove("active");

    step2.classList.add("active");


    // Move indicator back to Step 2

    steps[2].classList.remove("active");
    steps[1].classList.add("active");

});


const confirmReservation =
    document.getElementById("confirmReservation");

const confirmation =
    document.getElementById("confirmation");


confirmReservation.addEventListener("click", function () {

    // Hide Step 3
    step3.classList.remove("active");

    // Show Confirmation
    confirmation.classList.add("active");


    // Put reservation information on success screen

    document.getElementById("successDate").textContent =
        document.getElementById("date").value;

    document.getElementById("successTime").textContent =
        document.getElementById("time").value;

    document.getElementById("successGuests").textContent =
        document.getElementById("guests").value + " Guests";

});