console.log("Javascript is connected!");
//SECTION 1: VARIABLE FOR DECLARATIONS

//Getting elements from html

const sampleText = document.getElementById("sampleText").innerText.trim();

const inputArea = document.getElementById("inputArea");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

let timeLeft = 60;
let timer = null;
let started = false;

function startTest() {
    if (started) return;

    started = true;
    inputArea.disabled = false;
    inputArea.focus();

    startBtn.disabled = true;

    timer = setInterval(function () {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

function calculateResults() {
    const typedText = inputArea.value;
    const words = typedText.trim() === "" ? 0 : typedText.trim().split(/\s+/).length;

    const elapsedTime = 60 - timeLeft;
    const minutes = Math.max(elapsedTime / 60, 1 / 60);

    const wpm = Math.round(words / minutes);

    let errors = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== sampleText[i]) {
            errors++;
        }
    }

    const correct = typedText.length - errors;

    const accuracy = typedText.length === 0
        ? 100
        : Math.round((correct / typedText.length) * 100);

    wpmDisplay.textContent = wpm;
    errorsDisplay.textContent = errors;
    accuracyDisplay.textContent = accuracy + "%";
}

function endTest() {
    clearInterval(timer);

    started = false;
    inputArea.disabled = true;
    startBtn.disabled = true;

    calculateResults();

    result.textContent = "Test completed! Great work!";
}

function resetTest() {
    clearInterval(timer);
    

    timeLeft = 60;
    started = false;

    timerDisplay.textContent = 60;
    wpmDisplay.textContent = 0;
    accuracyDisplay.textContent = "100%";
    errorsDisplay.textContent = 0;

    inputArea.value = "";
    //Restore original character colours
    updatedHightlight();

    inputArea.disabled = true;

    startBtn.disabled = false;
    result.textContent = "";
}

startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);

    // Update highlighting and results while typing
inputArea.addEventListener("input", function() {

    updateHighlight();

    calculateResults();

    // End test when the complete passage is typed
    if (inputArea.value.trimEnd() === 
    sampleText.trimEnd()) {
        endTest();
    }

});;   


// ==================================
// 2. CHARACTER HIGHLIGHTING
// ==================================

function updateHighlight() {

    // Get the text typed by the user
    const typedText = inputArea.value;

    // Find the sample text display
    const display = document.getElementById("sampleText");

    // Clear previous highlighting
    display.replaceChildren();

    // Check every character separately
    for (let i = 0; i < sampleText.length; i++) {

        // Create a span for each character
        const span = document.createElement("span");

        // Display the sample character
        span.textContent = sampleText[i];

        // Compare the typed character with the sample
        if (i < typedText.length) {

            if (typedText[i] === sampleText[i]) {

                // Correct character
                span.className = "correct";

            } else {

                // Incorrect character
                span.className = "incorrect";
            }

        } else {

            // Character not typed yet
            span.className = "pending";
        }

        // Add the character to the webpage
        display.appendChild(span);
    }
}
  