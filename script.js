function doMath(operation) {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const display = document.getElementById("display");

    if (isNaN(n1) || isNaN(n2)) {
        alert("Please enter valid numbers in both boxes.");
        return;
    }

    let result;

    switch (operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'sub':
            result = n1 - n2;
            break;
        case 'mul':
            result = n1 * n2;
            break;
        case 'div':
            if (n2 === 0) {
                result = "Cannot divide by zero!";
            } else {
                result = n1 / n2;
            }
            break;
    }

    display.innerText = "Result: " + result;
}