const billInput = document.querySelector("#bill-input");
const tipFive = document.querySelector("#tip-five");
const tipTen = document.querySelector("#tip-ten");
const tipFifteen = document.querySelector("#tip-fifteen");
const tipTwenty = document.querySelector("#tip-twenty");
const peopleInput = document.querySelector("#people-input");
const calculateBtn = document.querySelector("#calculate-btn");
const tipAmount = document.querySelector("#tip-amount");
const totalBill = document.querySelector("#total-bill");
const perPerson = document.querySelector("#per-person");
const resetBtn = document.querySelector("#reset-btn");
const billError = document.querySelector("#bill-error");
const tipError = document.querySelector("#tip-error");
const peopleError = document.querySelector("#people-error");

let selectedTip = 0;

function selectTip(tipSelect, number) {
  tipFive.classList.remove("active");
  tipTen.classList.remove("active");
  tipFifteen.classList.remove("active");
  tipTwenty.classList.remove("active");
  tipError.textContent = "";

  tipSelect.classList.add("active");
  selectedTip = number;
}

tipFive.addEventListener("click", function () {
  selectTip(tipFive, 5);
});

tipTen.addEventListener("click", function () {
  selectTip(tipTen, 10);
});

tipFifteen.addEventListener("click", function () {
  selectTip(tipFifteen, 15);
});
tipTwenty.addEventListener("click", function () {
  selectTip(tipTwenty, 20);
});

function calculateTip(bill, percentage) {
  return (bill * percentage) / 100;
}

function calculateTotalBill(bill, tips) {
  return bill + tips;
}

function calculatePerPerson(bill, people) {
  return bill / people;
}

function resetCalculator() {
  billInput.value = "";
  peopleInput.value = "";
  tipFive.classList.remove("active");
  tipTen.classList.remove("active");
  tipFifteen.classList.remove("active");
  tipTwenty.classList.remove("active");
  selectedTip = 0;
  tipAmount.textContent = "£0.00";
  totalBill.textContent = "£0.00";
  perPerson.textContent = "£0.00";
  billError.textContent = "";
  tipError.textContent = "";
  peopleError.textContent = "";
  billInput.classList.remove("error");
  peopleInput.classList.remove("error");
}

calculateBtn.addEventListener("click", function () {
  const billAmount = Number(billInput.value);
  const numberOfPeople = Number(peopleInput.value);
  billError.textContent = "";
  tipError.textContent = "";
  peopleError.textContent = "";
  billInput.classList.remove("error");
  peopleInput.classList.remove("error");

  let isValid = true;
  if (billInput.value === "" || billAmount <= 0) {
    billError.textContent = "Please enter a valid bill amount.";
    billInput.classList.add("error");
    isValid = false;
  }
  if (selectedTip === 0) {
    tipError.textContent = "Please select a tip percentage.";
    isValid = false;
  }
  if (
    peopleInput.value === "" ||
    numberOfPeople < 1 ||
    !Number.isInteger(numberOfPeople)
  ) {
    peopleError.textContent = "Please enter a valid number of people.";
    peopleInput.classList.add("error");
    isValid = false;
  }
  if (isValid === false) {
    return;
  }

  const tip = calculateTip(billAmount, selectedTip);
  const total = calculateTotalBill(billAmount, tip);
  const person = calculatePerPerson(total, numberOfPeople);
  tipAmount.textContent = `£${tip.toFixed(2)}`;
  totalBill.textContent = `£${total.toFixed(2)}`;
  perPerson.textContent = `£${person.toFixed(2)}`;
});

resetBtn.addEventListener("click", function () {
  resetCalculator();
});

billInput.addEventListener("input", function() {
    billInput.classList.remove("error");
    billError.textContent = "";
});

peopleInput.addEventListener("input", function() {
    peopleInput.classList.remove("error");
    peopleError.textContent = "";
})