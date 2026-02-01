// Questions with categories
const questionsAll = [
  {q:"Which language runs in browser?", options:["Java","C","Python","JavaScript"], answer:3, category:"js"},
  {q:"HTML stands for?", options:["Hyper Trainer Marking","Hyper Text Markup","High Text Machine","Hyper Tool Multi"], answer:1, category:"js"},
  {q:"2 + 2 * 2 = ?", options:["6","8","4","10"], answer:0, category:"math"},
  {q:"Square root of 64?", options:["6","8","7","9"], answer:1, category:"math"},
  {q:"Capital of France?", options:["London","Berlin","Paris","Madrid"], answer:2, category:"gk"},
  {q:"Who discovered Gravity?", options:["Einstein","Newton","Tesla","Edison"], answer:1, category:"gk"}
];

let questions = [], index=0, score=0, timeLeft=15, timer;

const questionEl=document.getElementById("question");
const optionBtns=document.querySelectorAll(".options button");
const feedback=document.getElementById("feedback");
const nextBtn=document.getElementById("nextBtn");
const progressBar=document.getElementById("progress-bar");
const timerEl=document.getElementById("timer");
const quizArea=document.getElementById("quizArea");
const resultBox=document.getElementById("result");
const finalScore=document.getElementById("finalScore");
const remark=document.getElementById("remark");
const leaderboardList=document.getElementById("leaderboardList");

const themeToggle=document.getElementById("themeToggle");

// Dark mode toggle
themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark")?"dark":"light");
};
if(localStorage.getItem("theme")==="dark") document.body.classList.add("dark");

// Start Quiz by category
function startQuiz() {
  const cat = document.getElementById("category").value;
  questions = questionsAll.filter(q=>cat==="all"?true:q.category===cat);
  shuffleArray(questions);
  index=0; score=0;
  quizArea.classList.remove("hidden");
  resultBox.classList.add("hidden");
  loadQuestion();
  renderLeaderboard();
}

// Shuffle questions
function shuffleArray(arr){for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}}

// Load question
function loadQuestion(){
  clearInterval(timer); timeLeft=15; timerEl.textContent=`⏱ Time: ${timeLeft}s`;
  const q=questions[index];
  questionEl.textContent=q.q;
  optionBtns.forEach((btn,i)=>{btn.textContent=q.options[i]; btn.className=""; btn.disabled=false;});
  feedback.textContent=""; nextBtn.style.display="none";
  progressBar.style.width=(index/questions.length)*100+"%";

  timer=setInterval(()=>{
    timeLeft--; timerEl.textContent=`⏱ Time: ${timeLeft}s`;
    if(timeLeft===0){clearInterval(timer); feedback.textContent="⏰ Time's up!"; nextBtn.style.display="block";}
  },1000);
}

// Select answer
function selectAnswer(selected){
  clearInterval(timer); optionBtns.forEach(b=>b.disabled=true);
  const q=questions[index];
  if(selected===q.answer){optionBtns[selected].classList.add("correct"); feedback.textContent="✅ Correct!"; score++; playSound("correct");}
  else{optionBtns[selected].classList.add("wrong"); optionBtns[q.answer].classList.add("correct"); feedback.textContent="❌ Wrong!"; playSound("wrong");}
  nextBtn.style.display="block";
}

// Next question
function nextQuestion(){index++; if(index<questions.length) loadQuestion(); else showResult();}

// Show result
function showResult(){
  quizArea.classList.add("hidden");
  resultBox.classList.remove("hidden");
  finalScore.textContent=`Your Score: ${score}/${questions.length}`;
  remark.textContent=score===questions.length?"🔥 Perfect!":score>=Math.ceil(questions.length/2)?"👍 Good!":"💡 Keep Practicing!";
  saveLeaderboard(score);
  playSound("complete");
  renderLeaderboard();
}

// Restart
function restartQuiz(){startQuiz();}

// Leaderboard
function saveLeaderboard(s){
  const lb=JSON.parse(localStorage.getItem("leaderboard"))||[];
  lb.push({score:s,date:new Date().toLocaleString()});
  lb.sort((a,b)=>b.score-a.score);
  if(lb.length>5) lb.pop();
  localStorage.setItem("leaderboard",JSON.stringify(lb));
}

function renderLeaderboard(){
  const lb=JSON.parse(localStorage.getItem("leaderboard"))||[];
  leaderboardList.innerHTML="";
  lb.forEach(e=>{const li=document.createElement("li"); li.textContent=`${e.score}/${questions.length} - ${e.date}`; leaderboardList.appendChild(li);});
}

// Play sound effects (optional)
function playSound(type){
  // Add sound URLs in "sounds/" folder if desired
  // e.g., new Audio('sounds/correct.mp3').play();
}
