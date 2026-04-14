const days = document.querySelectorAll(".day");
const clearButton = document.querySelector("#clear-button");
const halfButton = document.querySelector("#half");
const fullButton = document.querySelector("#full");
const totalDisplay = document.querySelector("#calculated-cost");

let rate = 35;
let dayCounter = 0;

days.forEach(day => {
    day.addEventListener("click", () => {
        if (!day.classList.contains("clicked")) {
            day.classList.add("clicked");
            dayCounter++;
        } else {
            day.classList.remove("clicked");
            dayCounter--;
        }
        calculateTotal();
    });
});

clearButton.addEventListener("click", () => {
    days.forEach(day => day.classList.remove("clicked"));
    dayCounter = 0;
    calculateTotal();
});

halfButton.addEventListener("click", () => {
    rate = 20;
    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    calculateTotal();
});

fullButton.addEventListener("click", () => {
    rate = 35;
    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    calculateTotal();
});

function calculateTotal() {
    totalDisplay.innerHTML = rate * dayCounter;
}