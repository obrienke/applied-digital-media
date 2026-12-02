let array = [110, 11, 101]

function compareNumbers(a, b) {
  return a - b;
}

document.getElementById("output").textContent = array;
document.getElementById("sorted").textContent = array.sort(compareNumbers);