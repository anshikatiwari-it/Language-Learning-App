const quizData = [
    {
        question: "What is Apple in Hindi?",
        options: ["पानी", "सेब", "किताब", "विद्यालय"],
        answer: "सेब"
    },
    {
        question: "What is Water in Hindi?",
        options: ["पानी", "मित्र", "फल", "घर"],
        answer: "पानी"
    },
    {
        question: "What is Book in Hindi?",
        options: ["स्कूल", "किताब", "सेब", "पानी"],
        answer: "किताब"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const q = quizData[currentQuestion];

    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.onclick = () => checkAnswer(option);

        optionsEl.appendChild(button);
    });
}

function checkAnswer(selectedOption) {

    const correctAnswer = quizData[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
        score++;
        alert("✅ Correct!");
    } else {
        alert("❌ Wrong!\nCorrect Answer: " + correctAnswer);
    }

    nextBtn.style.display = "block";

    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();
        nextBtn.style.display = "none";

    } else {

        document.getElementById("quiz-container").innerHTML = `
            <h2>Quiz Completed 🎉</h2>
            <p>Your Score: ${score} / ${quizData.length}</p>
        `;
    }
});

loadQuestion();