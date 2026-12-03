// Campus Compass JavaScript
console.log("Campus Compass is ready.");

// Variables store the form and result elements.
const plannerForm = document.getElementById("planner-form");
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

// Function to show a simple welcome message in the browser console.
function showWelcome() {
  let message;
  const hour = new Date().getHours();

  if (hour < 12) {
    message = "Good morning";
  } else {
    message = "Hello";
  }

  console.log(message + "! Welcome to Campus Compass.");
}
showWelcome();

// Event listener: open and close the navigation on small screens.
if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

// Event listener: read the form and display a result on the page.
if (plannerForm) {
  plannerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const goal = document.getElementById("student-goal").value;
    const selectedFocus = document.querySelector('input[name="focus"]:checked');
    const breakPlanned = document.getElementById("break-check").checked;
    let result = "Your goal: " + goal + ". Focus: " + selectedFocus.value + ".";

    if (breakPlanned) {
      result += " Remember to take breaks.";
    } else {
      result += " Try to include short breaks.";
    }

    document.getElementById("plan-result").textContent = result;
  });
}
