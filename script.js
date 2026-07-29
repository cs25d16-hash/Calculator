"use strict";
function Calculator(operator) {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let result;
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                document.getElementById("result").innerHTML = "Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;
        default:
            document.getElementById("result").innerHTML = "Invalid operation";
            return;
    }
    document.getElementById("result").innerHTML = "Result: " + result;
}
