const bill = document.querySelector(".bill");
const tipPercent = document.querySelectorAll(".tip-percent");
const peopleNumber = document.querySelector("#people-number");
const tipInside = document.querySelector(".tip-inside");
const tipSum = document.querySelector(".tip-sum");
const billTotal = document.querySelector(".bill-total");
const sumPerPerson = document.querySelector(".per-person");
const resetBtn = document.querySelector('.reset-btn');
const btnTwo = document.querySelector("#btn-two");

let newBill = 0;
let newPeopleNumber = 1;
let btnValue = Number(document.querySelector(".selected").value);

function calcTip() {
  const tipAmount = newBill * (btnValue / 100);
  const totalSum = newBill + tipAmount;
  const personBill = totalSum / newPeopleNumber;

  tipSum.textContent = `${tipAmount.toFixed(2)} eur`;
  billTotal.textContent = `${totalSum.toFixed(2)} eur`;
  tipInside.textContent = `${tipAmount.toFixed(2)} eur`;
  sumPerPerson.textContent = `${personBill.toFixed(2)} eur`;
  
}

tipInside.textContent = `${Number(bill.value).toFixed(2)} eur`;

bill.addEventListener("input", function () {
  if (Number(bill.value) < 0) {
    bill.value = "";
  }
  newBill = Math.max(0, Number(bill.value))
 
  calcTip();
});

peopleNumber.addEventListener("input", function () {
  if (Number(peopleNumber.value) < 1 && peopleNumber.value !== "") {
    peopleNumber.value = 1;
  }
  newPeopleNumber =  Math.max(1, Number(peopleNumber.value));
  calcTip();
});

tipPercent.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tipPercent.forEach(function (removeSelected) {
      removeSelected.classList.remove("selected");
    });

    btn.classList.add("selected");

    btnValue = Number(btn.value);

    calcTip();

  });
});

resetBtn.addEventListener('click', function() {
  bill.value = "";
  peopleNumber.value = ""
  newBill = 0;
  newPeopleNumber = 1;
  
  tipPercent.forEach(function (removeSelected) {
      removeSelected.classList.remove("selected");
    });

    btnValue = Number(btnTwo.value);
    btnTwo.classList.add("selected");
  
    calcTip();
})