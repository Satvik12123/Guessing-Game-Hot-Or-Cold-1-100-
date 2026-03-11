let secret = Math.floor(Math.random() * 100) + 1;

const submitBtn = document.getElementById("submitBtn");
const guessInput = document.getElementById("guess");
const result = document.getElementById("result");

submitBtn.addEventListener("click", checkGuess);

function checkGuess() {
  const guess = Number(guessInput.value);

  if (!guess) {
    result.textContent = "Type a number first!";
    return;
  }

  if (guess < 1 || guess > 100) {
    result.textContent = "Pick a number between 1 and 100!";
    return;
  }

  const diff = Math.abs(secret - guess);

  if (guess === secret) {
    result.textContent = "🎉 Correct! New number generated.";
    secret = Math.floor(Math.random() * 100) + 1;
    guessInput.value = "";
  } else if (diff <= 5) {
    result.textContent = "🔥 You're HOT!";
  } else if (diff <= 15) {
    result.textContent = "🌡️ You're WARM!";
  } else {
    result.textContent = "❄️ You're COLD!";
  }
}