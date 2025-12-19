const input = document.getElementById("user-input");
const hint = document.getElementById("hint");
const mainBtn = document.getElementById("check-btn");
const chancesDisplay = document.getElementById("chances");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let chances = 10;
let isGameOver = false;

function compare() {
    if (isGameOver) {
        randomNumber = Math.floor(Math.random() * 100) + 1;
        chances = 10;
        isGameOver = false;
        
        input.value = "";
        input.disabled = false;
        mainBtn.innerText = "Check";
        hint.innerText = "Start the Game!";
        hint.className = "text-gray-600 mb-6 h-6"; // Reset classes
        chancesDisplay.innerText = chances;
        return; 
    }

    const userGuess = parseInt(input.value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        hint.innerText = "Enter a number between 1-100";
        hint.classList.add("text-red-500");
        return;
    }

    chances--;
    chancesDisplay.innerText = chances;
    
    if (userGuess === randomNumber) {
        hint.innerText = "Correct! You won!";
        isGameOver = true;
    } else if (chances === 0) {
        hint.innerText = "Game Over! It was " + randomNumber;
        isGameOver = true;
    } else if (userGuess > randomNumber){
        hint.innerText = "Too high!";
    } else {
        hint.innerText = "Too low!";
    }

    if (isGameOver) {
        mainBtn.innerText = "Play Again";
        input.disabled = true;
    }

    input.value = "";
    input.focus();
}

mainBtn.addEventListener("click", compare);