let number = prompt("Enter a number");
let output = "";
if(number <= 10){
    for(let i = 1; i <= 11; i++){
        output += i + ". Lab 10<br>";
    }
    document.getElementById("output").innerHTML = output;
}
