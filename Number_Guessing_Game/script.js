  let number;
let attempts;

function newGame() {
    number = Math.floor(Math.random() * 100) + 1;
    attempts = 7;

    document.getElementById("secretBox").innerText = "?";
    document.getElementById("message").innerText = "";
    document.getElementById("attempts").innerText = "Attempts Left: 7";
    document.getElementById("guessInput").value = "";
}

function checkGuess() {

    let guess = Number(document.getElementById("guessInput").value);

    if (document.getElementById("guessInput").value === "") {
        document.getElementById("message").innerText =
            "Please enter a number!";
        return;
    }

    if (attempts <= 0) {
        return;
    }

    if (guess > number) {
        document.getElementById("message").innerText = "Lower ⬇️";
    }
    else if (guess < number) {
        document.getElementById("message").innerText = "Higher ⬆️";
    }
    else {
        document.getElementById("message").innerText = "Correct! 🎉";
        document.getElementById("secretBox").innerText = number;
        attempts = 0;
        return;
    }

    attempts--;

    document.getElementById("attempts").innerText =
        "Attempts Left: " + attempts;

    if (attempts === 0) {
        document.getElementById("message").innerText = "Game Over! 😢";
        document.getElementById("secretBox").innerText = number;
    }
}

newGame();