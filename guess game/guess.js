let random;
let max;

document.getElementById("start").addEventListener("click", () => {
  max = parseInt(document.getElementById("max").value);
  if (!max || max <= 0) {
    alert("Please enter a valid max number.");
    return;
  }
  random = Math.floor(Math.random() * max) + 1;

  document.querySelector(".setup").style.display = "none";
  document.querySelector(".game").style.display = "block";
  document.getElementById("message").textContent = "Guess the number!";
});

document.getElementById("guessBtn").addEventListener("click", () => {
  const guess = parseInt(document.getElementById("guessInput").value);
  const message = document.getElementById("message");

  if (!guess) {
    message.textContent = "Please enter a number.";
    return;
  }

  if (guess === random) {
    message.textContent = `🎉 You guessed it right! The number was ${random}.`;
  } else if (guess < random) {
    message.textContent = "📉 Too low! Try again.";
  } else {
    message.textContent = "📈 Too high! Try again.";
  }
});

document.getElementById("quitBtn").addEventListener("click", () => {
  document.getElementById("message").textContent = "🚪 You quit the game.";
  document.querySelector(".game").style.display = "none";
});
