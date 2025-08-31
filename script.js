document.addEventListener("DOMContentLoaded", () => {
  // Quiz data
  const quizData = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "Hyperlinks and Text Markup Language",
        "Home Tool Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "Which CSS property is used to change the background color?",
      options: ["color", "bgcolor", "background-color", "background"],
      answer: "background-color",
    },
    {
      question: "Which of the following is a JavaScript framework?",
      options: ["React", "Laravel", "Django", "Flask"],
      answer: "React",
    },
    {
      question: "What does the `===` operator do in JavaScript?",
      options: [
        "Assigns a value",
        "Compares values for equality",
        "Compares values and types for equality",
        "Compares types for equality",
      ],
      answer: "Compares values and types for equality",
    },
    {
      question: "What is the purpose of Tailwind CSS?",
      options: [
        "A JavaScript runtime",
        "A utility-first CSS framework",
        "A relational database",
        "A server-side language",
      ],
      answer: "A utility-first CSS framework",
    },
  ];

  // DOM Elements
  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const resultScreen = document.getElementById("result-screen");

  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");

  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const progressText = document.getElementById("progress-text");
  const scoreText = document.getElementById("score-text");
  const finalScore = document.getElementById("final-score");

  // Quiz state
  let currentQuestionIndex = 0;
  let score = 0;

  // Event Listeners
  startBtn.addEventListener("click", startQuiz);
  nextBtn.addEventListener("click", nextQuestion);
  restartBtn.addEventListener("click", restartQuiz);

  // --- FUNCTIONS ---

  // Function to start the quiz
  function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    currentQuestionIndex = 0;
    score = 0;
    updateScoreText();
    showQuestion();
  }

  // Function to display the current question and options
  function showQuestion() {
    resetState();
    const question = quizData[currentQuestionIndex];
    questionText.innerText = question.question;
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${
      quizData.length
    }`;

    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.innerText = option;
      button.classList.add(
        "w-full",
        "p-4",
        "text-left",
        "bg-gray-50",
        "border",
        "border-gray-200",
        "rounded-lg",
        "hover:bg-blue-100",
        "hover:border-blue-300",
        "transition-all"
      );
      button.addEventListener("click", selectAnswer);
      optionsContainer.appendChild(button);
    });
  }

  // Function to reset the state before showing a new question
  function resetState() {
    nextBtn.disabled = true;
    nextBtn.classList.add("bg-gray-200", "text-gray-500");
    nextBtn.classList.remove("bg-blue-600", "text-white", "hover:bg-blue-700");
    while (optionsContainer.firstChild) {
      optionsContainer.removeChild(optionsContainer.firstChild);
    }
  }

  // Function to handle answer selection
  function selectAnswer(e) {
    const selectedButton = e.target;
    const correct =
      selectedButton.innerText === quizData[currentQuestionIndex].answer;

    if (correct) {
      score++;
      selectedButton.classList.add("correct");
    } else {
      selectedButton.classList.add("incorrect");
    }
    updateScoreText();

    // Highlight the correct answer if the wrong one was chosen
    Array.from(optionsContainer.children).forEach((button) => {
      if (button.innerText === quizData[currentQuestionIndex].answer) {
        button.classList.add("correct");
      }
      button.disabled = true; // Disable all options after one is selected
    });

    nextBtn.disabled = false;
    nextBtn.classList.remove("bg-gray-200", "text-gray-500");
    nextBtn.classList.add("bg-blue-600", "text-white", "hover:bg-blue-700");
  }

  // Function to move to the next question
  function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      showQuestion();
    } else {
      showResult();
    }
  }

  // Function to show the final result
  function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    finalScore.innerText = `${score} / ${quizData.length}`;
  }

  // Function to restart the quiz
  function restartQuiz() {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }

  // Function to update the score display
  function updateScoreText() {
    scoreText.innerText = `Score: ${score}`;
  }
});
