let number = prompt("Enter a number");
let output = "";
if(number >= 1 && number <= 20){
    for(let i = 1; i <= number; i++){
        output += i + ". Lab 10<br>";
    }
    document.getElementById("output").innerHTML = output;
}
