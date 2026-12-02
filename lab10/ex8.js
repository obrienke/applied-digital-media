let array = ["Red", "Green", "Blue"];

document.getElementById("output1").textContent = "Contents of array: " + array;

let removedVal = array.splice(1, 1);

document.getElementById("output2").textContent = "Contents of updated array: " + array;

document.getElementById("output3").textContent = "Removed value from array is: " + removedVal;
