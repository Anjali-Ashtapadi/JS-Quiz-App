const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language", "Hyperlinks Markup Language"],
    answer: "HyperText Markup Language"
  }
];

let index = 0;
let score = 0;

function loadQuestion() {
  let q = quizData[index];

  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";
  q.options.forEach((opt) => {
    optionsHTML += `
      <label>
        <input type="radio" name="option" value="${opt}">
        ${opt}
      </label><br>
    `;
  });

  document.getElementById("options").innerHTML = optionsHTML;
}

document.getElementById("next-btn").addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');

  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  if (selected.value === quizData[index].answer) {
    score++;
  }

  index++;

  if (index < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-container").innerHTML = `
    <h1>Quiz Completed!</h1>
    <h2>Your Score: ${score} / ${quizData.length}</h2>
  `;
}

loadQuestion();
