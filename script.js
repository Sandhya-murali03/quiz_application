let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreSection = document.getElementById("score-section");

function showQuestion() {
  feedbackEl.innerHTML = "";
  let q = questions[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}: ${q.question}`;
  optionsEl.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, option);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(button, selectedOption) {
  const correctAnswer = questions[currentQuestion].answer;
  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    } else if (btn.textContent === selectedOption) {
      btn.classList.add("wrong");
    }
  });

  if (selectedOption === correctAnswer) {
    score++;
    feedbackEl.innerHTML = "✅ Correct!";
    feedbackEl.style.color = "lightgreen";
  } else {
    feedbackEl.innerHTML = `❌ Incorrect! The correct answer is: ${correctAnswer}`;
    feedbackEl.style.color = "red";
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  questionEl.textContent = "";
  optionsEl.innerHTML = "";
  feedbackEl.innerHTML = "";
  nextBtn.style.display = "none";

  scoreSection.innerHTML = `
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
    <p>Well done on completing the quiz. Your certificate will be issued on the internship end date!</p>
  `;
}

showQuestion();
