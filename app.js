const form = document.querySelector("form");
const resetBtn = document.querySelector(".reset__btn");
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const peopleInput = document.querySelector("#people");
const tipBtns = document.querySelectorAll(".tip__btn");
const tipAmountDisplay = document.querySelector(".tip__amount > h3");
const totalAmountDisplay = document.querySelector(".total__amount > h3");

// Error message
const billError = document.querySelector(".error__bill");
const peopleError = document.querySelector(".error__people");

form.addEventListener("submit", (e) => {
  e.preventDefault();
});

// Add active class to tip buttons
tipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipBtns.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
  });
});

let tip = 0;

// Return a valid people count, or null when the value is not a positive integer.
const getValidPeopleCount = () => {
  const people = Number(peopleInput.value);
  return Number.isInteger(people) && people > 0 ? people : null;
};

// Get tip value from tip buttons
tipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Reset tip value from custom tip input field
    tipInput.value = "";
    tip = parseFloat(btn.textContent.split("%")[0]);

    // Calculate only when the people count is valid
    if (billInput.value > 0 && getValidPeopleCount() !== null) {
      calculateTip();
    }
  });
});

// Get tip value from custom tip input field
tipInput.addEventListener("input", () => {
  // Remove active class from tip buttons
  tipBtns.forEach((btn) => btn.classList.remove("active"));

  // Update tip value from the custom tip input field
  if (tipInput.value < 0) {
    tipInput.style.outline = "2px solid var(--soft-red)";
    tip = 0;
  } else if (!tipInput.value) {
    tip = 0;
    tipInput.style.outline = "none";
  } else {
    tip = parseFloat(tipInput.value);
    tipInput.style.outline = "none";
  }
});

// Calculate tip amount
const calculateTip = () => {
  const bill = parseFloat(billInput.value).toFixed(2);
  const people = getValidPeopleCount();

  // Do not calculate with an invalid people count.
  if (people === null) {
    tipAmountDisplay.textContent = "$0.00";
    totalAmountDisplay.textContent = "$0.00";
    return;
  }

  const tipAmount = (bill * (tip / 100)) / people;
  const totalAmount = bill / people + tipAmount;

  // Display tip amount
  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;

  // Display total amount
  totalAmountDisplay.textContent = `$${totalAmount.toFixed(2)}`;
};

// Validate inputs and recalculate whenever a field changes.
form.addEventListener("input", () => {
  const peopleValue = peopleInput.value;
  const people = Number(peopleValue);
  const validPeopleCount = getValidPeopleCount() !== null;

  if (!peopleValue || people === 0) {
    peopleInput.style.outline = "2px solid var(--soft-red)";
    peopleError.textContent = "Can't be zero";
  } else if (people < 0) {
    peopleInput.style.outline = "2px solid var(--soft-red)";
    peopleError.textContent = "Can't be negative";
  } else if (!Number.isInteger(people)) {
    peopleInput.style.outline = "2px solid var(--soft-red)";
    peopleError.textContent = "Must be a whole number";
  } else {
    peopleInput.style.outline = "none";
    peopleError.textContent = "";
  }

  if (!billInput.value || Number(billInput.value) === 0) {
    billInput.style.outline = "2px solid var(--soft-red)";
    billError.textContent = "Can't be zero";
  } else if (billInput.value < 0) {
    billInput.style.outline = "2px solid var(--soft-red)";
    billError.textContent = "Can't be negative";
  } else {
    billInput.style.outline = "none";
    billError.textContent = "";
  }

  // Clear stale results whenever an input is invalid.
  if (
    !billInput.value ||
    billInput.value <= 0 ||
    !validPeopleCount ||
    tipInput.value < 0
  ) {
    tipAmountDisplay.textContent = "$0.00";
    totalAmountDisplay.textContent = "$0.00";
  }

  // Calculate only with a positive bill and a positive integer people count.
  if (billInput.value > 0 && validPeopleCount && tipInput.value >= 0) {
    calculateTip();
  }
});

// Reset form when reset button is clicked
resetBtn.addEventListener("click", () => {
  window.location.reload();
});
