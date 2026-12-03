const questions = [
    {
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: [
            "var",
            "let",
            "const",
            "static"
        ],
        answer: 2,
        explanation:
            "The const keyword creates a variable whose value cannot be reassigned."
    },

    {
        question: "What is the output of: console.log(typeof null)?",
        options: [
            "null",
            "object",
            "undefined",
            "string"
        ],
        answer: 1,
        explanation:
            "In JavaScript, typeof null returns 'object'. This is a historical behavior of JavaScript."
    },

    {
        question: "Which method adds an element to the end of an array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        answer: 0,
        explanation:
            "push() adds one or more elements to the end of an array."
    },

    {
        question: "Which symbol is used for strict equality?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        answer: 2,
        explanation:
            "The === operator checks both value and data type without type coercion."
    },

    {
        question: "Which function converts a JSON string into a JavaScript object?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 0,
        explanation:
            "JSON.parse() converts a valid JSON string into a JavaScript object."
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 30;

let wrongAnswers = [];


/* GET ELEMENTS */

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const questionNumber = document.getElementById("questionNumber");
const progress = document.getElementById("progress");

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");

const explanation = document.getElementById("explanation");
const explanationText = document.getElementById("explanationText");

const nextBtn = document.getElementById("nextBtn");

const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const reviewScreen = document.getElementById("reviewScreen");

const finalScore = document.getElementById("finalScore");
const totalQuestions = document.getElementById("totalQuestions");

const resultMessage = document.getElementById("resultMessage");

const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");

const wrongAnswersElement = document.getElementById("wrongAnswers");
const backBtn = document.getElementById("backBtn");


/* LOAD QUESTION */

function loadQuestion() {

    clearInterval(timer);

    selectedAnswer = null;

    nextBtn.disabled = true;

    explanation.classList.add("hidden");

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionNumber.textContent =
        `Q ${currentQuestion + 1}/${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("option");

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    startTimer();
}


/* SELECT ANSWER */

function selectAnswer(selectedIndex) {

    if (selectedAnswer !== null) {
        return;
    }

    selectedAnswer = selectedIndex;

    clearInterval(timer);

    const q = questions[currentQuestion];

    const optionButtons =
        document.querySelectorAll(".option");

    optionButtons.forEach(button => {
        button.disabled = true;
    });


    /* CORRECT ANSWER */

    if (selectedIndex === q.answer) {

        optionButtons[selectedIndex]
            .classList.add("correct");

        score++;

        scoreElement.textContent = score;

    }

    /* WRONG ANSWER */

    else {

        optionButtons[selectedIndex]
            .classList.add("wrong");

        optionButtons[q.answer]
            .classList.add("correct");

        wrongAnswers.push({
            question: q.question,
            yourAnswer: q.options[selectedIndex],
            correctAnswer: q.options[q.answer],
            explanation: q.explanation
        });
    }


    /* SHOW EXPLANATION */

    explanationText.textContent =
        q.explanation;

    explanation.classList.remove("hidden");

    nextBtn.disabled = false;
}


/* TIMER */

function startTimer() {

    timeLeft = 30;

    timerElement.textContent =
        `${timeLeft}s`;

    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent =
            `${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(timer);

            timeUp();
        }

    }, 1000);
}


/* TIME UP */

function timeUp() {

    if (selectedAnswer !== null) {
        return;
    }

    const q = questions[currentQuestion];

    const optionButtons =
        document.querySelectorAll(".option");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    optionButtons[q.answer]
        .classList.add("correct");

    wrongAnswers.push({
        question: q.question,
        yourAnswer: "No answer (Time expired)",
        correctAnswer: q.options[q.answer],
        explanation: q.explanation
    });

    explanationText.textContent =
        `Time's up! ${q.explanation}`;

    explanation.classList.remove("hidden");

    nextBtn.disabled = false;

    selectedAnswer = -1;
}


/* NEXT QUESTION */

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();
    }
});


/* SHOW RESULT */

function showResult() {

    clearInterval(timer);

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent = score;

    totalQuestions.textContent =
        questions.length;


    const percentage =
        (score / questions.length) * 100;


    if (percentage === 100) {

        resultMessage.textContent =
            "Perfect score! Excellent JavaScript knowledge.";

    } else if (percentage >= 70) {

        resultMessage.textContent =
            "Great job! You have a strong understanding of JavaScript.";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Good attempt. Review the wrong answers and try again.";

    } else {

        resultMessage.textContent =
            "Keep practicing. Review the explanations and try again.";
    }
}


/* RESTART */

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    wrongAnswers = [];

    scoreElement.textContent = "0";

    resultScreen.classList.add("hidden");

    reviewScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    loadQuestion();
});


/* REVIEW WRONG ANSWERS */

reviewBtn.addEventListener("click", () => {

    resultScreen.classList.add("hidden");

    reviewScreen.classList.remove("hidden");

    wrongAnswersElement.innerHTML = "";

    if (wrongAnswers.length === 0) {

        wrongAnswersElement.innerHTML = `
            <div class="review-item">
                <h3>🎉 No wrong answers!</h3>
                <p>You answered every question correctly.</p>
            </div>
        `;

        return;
    }


    wrongAnswers.forEach((item, index) => {

        const div = document.createElement("div");

        div.classList.add("review-item");

        div.innerHTML = `
            <h3>Q${index + 1}. ${item.question}</h3>

            <p class="your-answer">
                Your answer: ${item.yourAnswer}
            </p>

            <p class="correct-answer">
                Correct answer: ${item.correctAnswer}
            </p>

            <p>
                Explanation: ${item.explanation}
            </p>
        `;

        wrongAnswersElement.appendChild(div);
    });
});


/* BACK FROM REVIEW */

backBtn.addEventListener("click", () => {

    reviewScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");
});


/* START */

totalQuestions.textContent =
    questions.length;

loadQuestion();