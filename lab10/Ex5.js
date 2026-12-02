function addOne(x){
    return x + 1;
}

let number = Number(prompt("Enter a number"));

document.getElementById("output").textContent = addOne(number);
