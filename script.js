const quizQuestions = [
  {
    question: "1. What is malware?",
    options: [
      "A computer accessory",
      "Malicious software designed to harm or misuse systems",
      "A secure website",
      "An operating system"
    ],
    answer: 1
  },
  {
    question: "2. What should you do with a suspicious email link?",
    options: [
      "Click it immediately",
      "Forward it to everyone",
      "Avoid clicking and verify the sender",
      "Enter your password"
    ],
    answer: 2
  },
  {
    question: "3. Which password practice is safer?",
    options: [
      "Use your birthdate",
      "Use the same password everywhere",
      "Use a strong, unique password",
      "Use 123456"
    ],
    answer: 2
  },
  {
    question: "4. What is phishing?",
    options: [
      "A computer game",
      "A trick to steal sensitive information",
      "A software update",
      "A type of keyboard"
    ],
    answer: 1
  },
  {
    question: "5. What should you do when an app requests unnecessary permissions?",
    options: [
      "Allow everything",
      "Ignore the request",
      "Review and deny unnecessary permissions",
      "Share your account"
    ],
    answer: 2
  },
  {
    question: "6. Why are software updates important?",
    options: [
      "They only change wallpapers",
      "They can fix bugs and security weaknesses",
      "They make passwords public",
      "They remove internet access"
    ],
    answer: 1
  },
  {
    question: "7. Should you share an OTP with someone who calls you?",
    options: [
      "Yes, always",
      "Only with strangers",
      "Never share OTPs",
      "Share it on social media"
    ],
    answer: 2
  },
  {
    question: "8. What is two-factor authentication?",
    options: [
      "Using two usernames",
      "An additional verification step for login",
      "Sharing your password twice",
      "Logging out two times"
    ],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("quiz-result");
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  resultElement.textContent = "";
  startButton.hidden = true;
  nextButton.hidden = true;

  showQuestion();
}

function showQuestion() {
  selectedAnswer = null;

  const q = quizQuestions[currentQuestion];
  questionElement.textContent = q.question;
  optionsElement.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectedAnswer = index;

      document.querySelectorAll(".option").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });

    optionsElement.appendChild(button);
  });

  resultElement.textContent =
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

  nextButton.hidden = false;
  nextButton.textContent =
    currentQuestion === quizQuestions.length - 1
      ? "Show My Result"
      : "Next Question";
}

function nextQuestion() {
  if (selectedAnswer === null) {
    resultElement.textContent = "Please select an answer first.";
    return;
  }

  if (selectedAnswer === quizQuestions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionElement.textContent = "Quiz Completed! 🎉";
  optionsElement.innerHTML = "";
  nextButton.hidden = true;

  let message;

  if (score === quizQuestions.length) {
    message = "Excellent! You are a Cyber Safety Champion!";
  } else if (score >= 6) {
    message = "Great job! You have good cybersecurity awareness.";
  } else if (score >= 4) {
    message = "Good effort! Keep learning about cyber safety.";
  } else {
    message = "Keep practising! Explore the awareness sections.";
  }

  resultElement.textContent =
    `Your Score: ${score}/${quizQuestions.length} — ${message}`;

  startButton.hidden = false;
  startButton.textContent = "Restart Quiz";
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
