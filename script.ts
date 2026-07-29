function Calculator(operator: string): void 
{
    let num1 = Number(
    (document.getElementById("num1") as HTMLInputElement));
    let num2 = Number(
    (document.getElementById("num2") as HTMLInputElement));

    let result: number;

    switch (operator) 
    {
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
                document.getElementById("result")!.innerHTML = "Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;

        default:
            document.getElementById("result")!.innerHTML = "Invalid operation";
            return;
    }

    document.getElementById("result")!.innerHTML = "Result: " + result;
}
