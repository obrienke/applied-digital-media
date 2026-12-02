let studentName = "Terry Gene Bollea";

let exam1 = 76;
let exam2 = 81;
let exam3 = 71;

let total = exam1 + exam2 + exam3;

let avg = total / 3;

let grade = "Fail";
let message = `Unfortunately you did not pass. Eat more vitamins brother.`;

if(avg >= 70){
    grade = "Distinction";
    message = `Excellent work ${studentName}. You achieved a ${grade} brother.`;
}else if(avg >= 60){
    grade = "Merit";
    message = `Very good work ${studentName}. You achieved a ${grade} brother`;
}else if(avg >= 40){
    grade = "Pass";
    message = `Congrats ${studentName}. You achieved a ${grade} brother.`;
}

let report = `
<h1>Student Report</h1>
<table border="1">
    <tr>
        <th>Exam</th><th>Mark</th>
    </tr>
    <tr>
        <td>Exam 1</td><td>${exam1}</td>
    </tr>
    <tr>
        <td>Exam 2</td><td>${exam2}</td>
    </tr>
    <tr>
        <td>Exam 3</td><td>${exam3}</td>
    </tr>        
</table>
<p><b>Average:</b> ${avg.toFixed(2)}</p>
<p><b>Grade:</b> ${grade}</p>
<p><b>Feedback:</b> ${message}</p>
`
document.getElementById("report").innerHTML = report;


