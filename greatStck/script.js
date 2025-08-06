// const questions = [
//     {
//         question: "Which  is largest animal in the world",
//         answers:[
//             {text: "shark",correct:"false"},
//             {text: "Blue whale",correct:"true"},
//             {text: "Elephant",correct:"false"},
//             {text: "Giraffe",correct:"false"},

//         ]
//     },
//     {
//         question: "Which  is largest desert in the world",
//         answers:[
//             {text: "Kalahari",correct:"false"},
//             {text: "Gobi",correct:"true"},
//             {text: "Sahara",correct:"false"},
//             {text: "Antractica",correct:"true"},

//         ]
//     },
//    {
//     question: "Which  is smallgest continent in the world",
//     answers:[
//         {text: "Asia",correct:"false"},
//         {text: "Australia",correct:"true"},
//         {text: "Arctic",correct:"false"},
//         {text: "Africa",correct:"false"},

//     ]
//    },
//    {
//     question: "Which  is smallest country in the world",
//     answers:[
//         {text: "Vatican City",correct:"true"},
//         {text: "Bhutan",correct:"false"},
//         {text: "Nepal",correct:"false"},
//         {text: "shri lanka",correct:"false"},

//     ]
//    }
// ];

// const questionElement = document.getElementById("question");
// const answerButtons = document.getElementById("answer-buttons");

// const nextButton = document.getElementById("next-btn");

// let curentQuestionIndex = 0;
// let score = 0;

// function startQuiz() {
//      curentQuestionIndex = 0;
//      score = 0;
//      nextButton.innerHTML = "next";

//      showQuestion();
// }

// function showQuestion(){
//     resetStart();
//     let currentQuestion = question[curentQuestionIndex];
//     let questionNo = curentQuestionIndex + 1;
//     questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

//     currentQuestion.answer.forEach(answer =>{
//        const button = document.createElement("button");
//        button.innerHTML = answer.text;
//        button.classList.add("btn");
//        answerButtons.appendChild(button);
//         if(answer.correct){
//             button.dataset.correct = answer.correct;
//         }
//        button.addEventListener("click",selectAnswer)
//     });


//     function resetStart() {
//         nextBtn.style.display = "none";
//         while(answerButtons.firstChild){
//             answerButtons.removeChild(answerButtons.firstChild);
//         }
//     }
 
//     function selectAnswer(){
//         const selectedBtn = e.target;
//         const isCorrect = selectedBtn.dataset.correct === "true";
//         if(isCorrect){
//             selectedBtn.classList.add("correct");
//             score++;
//         }else{
//             selectedBtn.classList.add("incorrect");
//         }
//          Array.from(answerButtons.children).forEach(button =>{
//             if(button.dataset.correct === "true"){
//                 button.classList.add("correct");
//             } 
//               button.disabled = true;
//          });
//              nextBtn.style.display = "block";
//     }
    
// }

//      function showScore(){
//         resetStart();
//         questionElement.innerHTML = `you scored ${score} out of ${question.length}!`;
//         nextBtn.innerHTML = "Play Again";
//         nextBtn.style.display = "block";
//      }

//       function handleNextButton(){
//          curentQuestionIndex++;
//          if(curentQuestionIndex < question.length){
//             showQuestion();
//          }else{
//             showScore();
//          }
//       }
//         nextBtn.addEventListener("click",()=>{
//             if(curentQuestionIndex < question.length){
//                 handleNextButton();
//             }else{
//                 startQuiz();
//             }
//         })
//         //startQuiz();

