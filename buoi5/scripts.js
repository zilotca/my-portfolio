result = document.getElementById("result");
result.style = "color:red";
result.innerHTML = "magic number";

addButton = document.querySelector("#addButton");

addButton.addEventListener("click", () => {
    firstNumber = document.querySelector("#firstNumber").value;
    secondNumber = document.querySelector("#secondNumber").value;

    first = parseInt(firstNumber);
    second = parseInt(secondNumber);
    result.innerHTML = first + second;

});



const calculatorButton = document.querySelector("#calculateButton");

function calculate() {
    const inputSmartCalculator = document.querySelector("#smartCalculator").value;
    const input = inputSmartCalculator.replaceAll(" ", "");

    if (input.includes("+")) {
        const operands = input.split("+");
        const result = parseInt(operands[0]) + parseInt(operands[1]);
        calculatorButton.innerHTML = result;
    }
}
