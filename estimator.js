const packages = {
  birthday: {
    basic:    { price: 10000, guests: 30, extra: 350 },
    standard: { price: 20000, guests: 40, extra: 500 },
    premium:  { price: 40000, guests: 50, extra: 800 }
  },
  wedding: {
    basic:    { price: 50000,  guests: 50,  extra: 1000 },
    standard: { price: 75000,  guests: 100, extra: 750 },
    premium:  { price: 100000, guests: 150, extra: 700 }
  },
  corporate: {
    basic:    { price: 35000, guests: 50,  extra: 700 },
    standard: { price: 50000, guests: 75,  extra: 670 },
    premium:  { price: 70000, guests: 100, extra: 700 }
  }
};



const button = document.getElementById("calcBtn");

button.addEventListener("click", function () {
  const eventType = document.getElementById("event").value;
  const packageType = document.getElementById("packages").value;
  const guests = Number(document.getElementById("guests").value);

  const chosen = packages[eventType][packageType];

  let total = chosen.price;

  if (guests > chosen.guests) {
    const extraGuests = guests - chosen.guests;
    total = total + extraGuests * chosen.extra;
  }

  if (document.getElementById("host").checked) {
    total = total + Number(document.getElementById("host").value);
  }
  if (document.getElementById("tableschairs").checked) {
    total = total + Number(document.getElementById("tableschairs").value);
  }
  if (document.getElementById("Balloons").checked) {
    total = total + Number(document.getElementById("Balloons").value);
  }
  if (document.getElementById("Photobooth").checked) {
    total = total + Number(document.getElementById("Photobooth").value);
  }

  document.getElementById("total").textContent = "Estimated total: ₱" + total.toLocaleString();
});