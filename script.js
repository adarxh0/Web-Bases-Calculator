const display = document.querySelector("textarea");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Add click event to all buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            currentInput = "";
            display.value = "0";
        } 
        else if (value === "=") {
            try {
                // Replace ^ with ** for power operation
                let expression = currentInput.replace(/\^/g, "**");

                let result = eval(expression);
                display.value = result;
                currentInput = result.toString();
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        } 
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});