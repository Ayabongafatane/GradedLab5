//Array of car makes that i used to populate dropdown. 
const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Array of car objects (each car has name, type, make, and image)
const cars = [
  { name: "Golf GTI", type: "Hatchback", make: "VW", img: "golf.jpg" },
  { name: "M3", type: "Sedan", make: "BMW", img: "m3.jpg" },
  { name: "C-Class", type: "Sedan", make: "Benz", img: "cclass.jpg" },
  { name: "A4", type: "Sedan", make: "Audi", img: "a4.jpg" },
  { name: "Mustang", type: "Sports", make: "Ford", img: "mustang.jpg" },
  { name: "Corolla", type: "Sedan", make: "Toyota", img: "corolla.jpg" },

  //Added cars (My own)
  { name: "Hilux", type: "Bakkie", make: "Toyota", img: "hilux.jpg" },
  { name: "Ranger", type: "Bakkie", make: "Ford", img: "ranger.jpg" }
];

// Variables that are  tracking  current car and scores.
let currentCar;
let correct = 0;
let total = 0;

//run when page is loading.
window.onload = function () {

    // Getting dropdown element
  const dropdown = document.getElementById("make-list");

   // Looping through makes and add them as options in dropdown
  makes.forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    dropdown.appendChild(option);
  });
  
  // Loading the first random car
  loadCar();

  document.getElementById("guess-btn").addEventListener("click", guess);
};

//loading a random car
function loadCar() {
  const index = Math.floor(Math.random() * cars.length);

  // Selecting a random car
  currentCar = cars[index];

  // Displaying the car name and type
  document.getElementById("car-name").textContent = currentCar.name;
  document.getElementById("car-type").textContent = currentCar.type;

  const img = document.getElementById("car-img");
  img.src = currentCar.img;
  img.classList.remove("hidden");

  document.getElementById("guess-btn").classList.remove("disabled");
}

function guess() {
  const selected = document.getElementById("make-list").value;

  document.getElementById("guess-btn").classList.add("disabled");

  if (selected === currentCar.make) {
    correct++;
    document.getElementById("correct").textContent = correct;
  }

  total++;
  document.getElementById("total").textContent = total;

  loadCar();
}