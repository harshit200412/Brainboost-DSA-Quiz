const questions = [
  {
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: "O(log n)"
  },
  {
    question: "Which data structure uses FIFO principle?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue"
  },
  {
    question: "Which traversal method is used in DFS of a graph?",
    options: ["Breadth-first", "Depth-first", "In-order", "Level-order"],
    answer: "Depth-first"
  },
  {
    question: "Which is the best case time complexity of quicksort?",
    options: ["O(n log n)", "O(n^2)", "O(log n)", "O(n)"],
    answer: "O(n log n)"
  },
  {
    question: "Which data structure is used for recursion?",
    options: ["Queue", "Array", "Stack", "Heap"],
    answer: "Stack"
  }
  
];

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

function startQuiz() {
  shuffledQuestions = questions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("result").classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  const questionObj = shuffledQuestions[currentQuestionIndex];
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");

  questionEl.textContent = questionObj.question;
  optionsEl.innerHTML = "";

  questionObj.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => selectAnswer(option);
    optionsEl.appendChild(button);
  });
}

function selectAnswer(selectedOption) {
  const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
  }
  document.querySelectorAll("#options button").forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.style.backgroundColor = "#a0e7a0"; // Green
    } else if (btn.textContent === selectedOption) {
      btn.style.backgroundColor = "#f7a8a8"; // Red
    }
  });
}

document.getElementById("nextBtn").addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  const resultEl = document.getElementById("result");
  const quizEl = document.getElementById("quiz");

  quizEl.innerHTML = ""; // Clear quiz content
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `🎉 You scored ${score} out of ${shuffledQuestions.length}! <br><br>
    <button onclick="startQuiz()">Play Again</button>`;
}

startQuiz();
