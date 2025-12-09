// Ask user for start and end numbers
const start = parseInt(prompt("Enter start number: ") || "0");
let end = parseInt(prompt("Enter end number: ") || "0");

// Make sure end number is bigger than start
while (end <= start) {
  end = parseInt(prompt("End must be bigger than start. Enter again: ") || "0");
}

// Print all numbers from start to end
for (let i = start; i <= end; i++) {
  console.log(i);
}