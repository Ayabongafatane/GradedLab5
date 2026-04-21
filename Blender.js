// Runs when page loads
window.onload = function () {

  // When "Blend Now" button is clicked → run blend function
  document.getElementById("blend-btn").onclick = blend;

  // When "Apply Style" button is clicked → run applyStyle function
  document.getElementById("apply-style").onclick = applyStyle;
};

// Function to split surname and display letters
function blend() {

  // Get surname input
  const surname = document.getElementById("surname").value;

  // Get output div
  const output = document.getElementById("output");

  // Get selected font
  const font = document.getElementById("font").value;

  // Clear previous output (important for multiple clicks)
  output.innerHTML = "";

  // Convert surname into array of letters
  let letters = surname.split("");

  // If reverse is selected → reverse letters
  if (document.getElementById("reverse").checked) {
    letters.reverse();
  }

  // Loop through each letter
  letters.forEach((letter, i) => {

    // Create a span for each letter
    const span = document.createElement("span");
    span.textContent = letter;

    // Style each letter
    span.style.position = "absolute";
    span.style.fontFamily = font;

    // If random positioning is selected
    if (document.getElementById("random").checked) {

      // Random X and Y positions
      span.style.left = Math.random() * 300 + "px";
      span.style.top = Math.random() * 100 + "px";

    } else {
      // Sequential OR Reverse positioning
      let pos = (i + 1) * 15;

      // Place letters diagonally (15px apart)
      span.style.left = pos + "px";
      span.style.top = pos + "px";
    }

    // Add letter to output area
    output.appendChild(span);
  });
}

// Function to apply color and font size
function applyStyle() {

  // Get selected color
  const color = document.getElementById("color").value;

  // Get font size
  const size = document.getElementById("font-size").value;

  // Select all letters inside output
  const letters = document.querySelectorAll("#output span");

  // Loop through letters and apply styles
  letters.forEach(l => {
    l.style.color = color;
    l.style.fontSize = size + "px";
  });
}