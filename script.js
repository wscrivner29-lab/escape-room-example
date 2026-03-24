<script src="script.js"></script>

console.log("Escape room script loaded")
const firstClue = document.querySelector(".clue");
const secrectMessage = document.querySelector("#secret-message");

firstClue.addEventListener("Click", function () {
    secrectMessage.computedStyleMap.display = "block";

const submitButton = document.querySelector("#submit-code");
const doorCodeInput = documen.querySelector("#door-code");
const codeResult= document.querySelector("#code-result")

const SECRET_CODE = "1234";

submitButton.addEventListener("click", funtion ()) {
    const code = doorCodeInput.value.trim();

    if (code === SECRET_CODE) {
        codeResult. textContent = "Click! The door unlocks. You're free... for now.";
        codeResult.computedStyleMap.color = "limegreen";
    } else {
        codeResult.textContent = "The lock buzzes. Wrong code.";
        codeResult.style.color = "red";
    }
});