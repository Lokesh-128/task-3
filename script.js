const username = localStorage.getItem("quizUser");

if (!username) {
    window.location.href = "login.html";
}

document.getElementById("player-name").textContent = username;

const quizData = [

{
type:"single",
question:"Which language is used for web page structure?",
options:["HTML","CSS","Python","Java"],
answer:"HTML"
},

{
type:"single",
question:"What does CSS stand for?",
options:[
"Computer Style Sheets",
"Cascading Style Sheets",
"Creative Style Sheets",
"Color Style Sheets"
],
answer:"Cascading Style Sheets"
},

{
type:"single",
question:"Which company developed Java?",
options:["Google","Sun Microsystems","Apple","Meta"],
answer:"Sun Microsystems"
},

{
type:"single",
question:"Which HTML tag creates a hyperlink?",
options:["<link>","<a>","<href>","<url>"],
answer:"<a>"
},

{
type:"single",
question:"Which symbol is used for JavaScript comments?",
options:["##","//","<!--","**"],
answer:"//"
},

{
type:"multi",
question:"Select JavaScript frameworks:",
options:["React","Angular","Vue","Python"],
answer:["React","Angular","Vue"]
},

{
type:"multi",
question:"Which are programming languages?",
options:["Java","Python","HTML","C++"],
answer:["Java","Python","C++"]
},

{
type:"multi",
question:"Select frontend technologies:",
options:["HTML","CSS","JavaScript","MySQL"],
answer:["HTML","CSS","JavaScript"]
},

{
type:"single",
question:"Which database is relational?",
options:["MongoDB","MySQL","Firebase","Redis"],
answer:"MySQL"
},

{
type:"single",
question:"What is the brain of the computer?",
options:["RAM","CPU","Monitor","Hard Disk"],
answer:"CPU"
},

{
type:"fill",
question:"HTML stands for ______ Markup Language.",
answer:"HyperText"
},

{
type:"fill",
question:"CSS controls website ______.",
answer:"appearance"
},

{
type:"fill",
question:"JavaScript adds ______ to webpages.",
answer:"interactivity"
},

{
type:"fill",
question:"URL stands for Uniform Resource ______.",
answer:"Locator"
},

{
type:"fill",
question:"The full form of CPU is Central Processing ______.",
answer:"Unit"
}

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let selectedAnswers = [];

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

const scoreEl = document.getElementById("score");
const percentageEl = document.getElementById("percentage");
const highScoreEl = document.getElementById("high-score");
const playerResult = document.getElementById("player-result");

const timerEl = document.getElementById("timer");
const counterEl = document.getElementById("question-counter");
const progressBar = document.getElementById("progress-bar");

let timer;
let timeLeft = 15;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz(){
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion(){

    clearInterval(timer);

    timeLeft = 15;
    timerEl.textContent = timeLeft;

    timer = setInterval(()=>{
        timeLeft--;
        timerEl.textContent = timeLeft;

        if(timeLeft <= 0){
            clearInterval(timer);
            nextQuestion();
        }
    },1000);

    const current = quizData[currentQuestion];

    counterEl.textContent =
    `Question ${currentQuestion+1}/${quizData.length}`;

    progressBar.style.width =
    `${(currentQuestion/quizData.length)*100}%`;

    questionEl.textContent = current.question;

    optionsEl.innerHTML = "";

    selectedAnswer = null;
    selectedAnswers = [];

    if(current.type === "single"){

        current.options.forEach(option=>{

            const div = document.createElement("div");

            div.classList.add("option");
            div.textContent = option;

            div.onclick = ()=>{

                document
                .querySelectorAll(".option")
                .forEach(opt=>opt.classList.remove("selected"));

                div.classList.add("selected");

                selectedAnswer = option;
            };

            optionsEl.appendChild(div);
        });
    }

    else if(current.type === "multi"){

        current.options.forEach(option=>{

            const div = document.createElement("div");

            div.classList.add("option");
            div.textContent = option;

            div.onclick = ()=>{

                div.classList.toggle("selected");

                if(selectedAnswers.includes(option)){
                    selectedAnswers =
                    selectedAnswers.filter(a=>a!==option);
                }else{
                    selectedAnswers.push(option);
                }
            };

            optionsEl.appendChild(div);
        });
    }

    else{

        const input = document.createElement("input");

        input.type = "text";
        input.placeholder = "Enter Answer";

        input.addEventListener("input",()=>{
            selectedAnswer = input.value.trim();
        });

        optionsEl.appendChild(input);
    }
}

function checkAnswer(){

    const current = quizData[currentQuestion];

    if(current.type === "single"){

        if(selectedAnswer === current.answer){
            score++;
        }
    }

    else if(current.type === "multi"){

        const correct =
        selectedAnswers.length === current.answer.length &&
        selectedAnswers.every(ans =>
        current.answer.includes(ans));

        if(correct){
            score++;
        }
    }

    else{

        if(
        selectedAnswer &&
        selectedAnswer.toLowerCase() ===
        current.answer.toLowerCase()
        ){
            score++;
        }
    }
}

function nextQuestion(){

    checkAnswer();

    currentQuestion++;

    if(currentQuestion < quizData.length){
        loadQuestion();
    }
    else{
        showResult();
    }
}

function showResult(){

    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage =
    ((score/quizData.length)*100).toFixed(1);

    scoreEl.textContent =
    `Score: ${score}/${quizData.length}`;

    percentageEl.textContent =
    `Percentage: ${percentage}%`;

    playerResult.textContent =
    `${username}, you completed the quiz successfully!`;

    let highScore =
    localStorage.getItem("quizHighScore") || 0;

    if(score > highScore){
        localStorage.setItem("quizHighScore",score);
        highScore = score;
    }

    highScoreEl.textContent =
    `Highest Score: ${highScore}`;
}

function restartQuiz(){

    currentQuestion = 0;
    score = 0;

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    progressBar.style.width = "0%";
}