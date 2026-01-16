let num1, num2, correctAnswer;
let mode = "";
let lives = 3;

function updateHearts() {
  let hearts = "";
  for (let i = 0; i < 3; i++) {
    hearts += i < lives ? "❤️ " : "🖤 ";
  }
  document.getElementById("lives").textContent = hearts.trim();
}

function setMode(selectedMode) {
  mode = selectedMode;

  // Göm knapparna
  document.querySelector(".buttons").style.display = "none";

  // Visa input och svara-knapp
  document.getElementById("answer").style.display = "block";
  document.getElementById("submitBtn").style.display = "inline-block";

  generateQuestion();
  updateHearts();
}

function generateQuestion() {
  if (mode === "*") {
    num1 = Math.floor(Math.random() * 11) + 1;
    num2 = Math.floor(Math.random() * 11) + 1;
  } else if (mode === "/") {
    num2 = Math.floor(Math.random() * 10) + 1;
    let temp = Math.floor(Math.random() * 10) + 1;
    num1 = num2 * temp;
  } else {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
  }

  let displayOperator = mode;
  if (mode === "*") displayOperator = "×";
  if (mode === "/") displayOperator = "÷";

  document.getElementById("question").textContent =
    `${num1} ${displayOperator} ${num2} = ?`;

  switch (mode) {
    case "+": correctAnswer = num1 + num2; break;
    case "-": correctAnswer = num1 - num2; break;
    case "*": correctAnswer = num1 * num2; break;
    case "/": correctAnswer = num1 / num2; break;
  }

  document.getElementById("result").textContent = "";
  document.getElementById("answer").value = "";
  document.getElementById("answer").focus();
}

function checkAnswer() {
  const userAnswer = Number(document.getElementById("answer").value);

  if (userAnswer === correctAnswer) {
    document.getElementById("result").textContent = "✅ Rätt!";
    setTimeout(generateQuestion, 500);
  } else {
    lives--;
    updateHearts();
    if (lives > 0) {
      document.getElementById("result").textContent = `❌ Fel! Liv kvar: ${lives}`;
      document.getElementById("answer").value = "";
      document.getElementById("answer").focus();
    } else {
      alert("💀 Du har slut på liv! Spelet börjar om.");
      resetGame();
    }
  }
}

function resetGame() {
  lives = 3;
  mode = "";

  // Visa knapparna igen
  document.querySelector(".buttons").style.display = "block";

  // Dölj input och svara-knapp
  document.getElementById("answer").style.display = "none";
  document.getElementById("submitBtn").style.display = "none";

  document.getElementById("question").textContent = "Välj ett räknesätt";
  document.getElementById("result").textContent = "";

  updateHearts();
}
