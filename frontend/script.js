// ===============================
// API CONFIG
// ===============================
const API_BASE = "http://localhost:5000/api";

let currentUser = null;
let token = localStorage.getItem("token");

// ===============================
// API HELPER
// ===============================
async function apiRequest(endpoint, options = {}) {
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "API request failed");
  }

  return response.json();
}
async function loadProblems(){

const res = await fetch("http://localhost:5000/api/problems")

const problems = await res.json()

console.log(problems)

}
loadProblems()
// ===============================
// AUTH FUNCTIONS
// ===============================
async function register(username, email, password) {
  try {
    const data = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password })
    });

    token = data.token;
    currentUser = data.user;
    localStorage.setItem("token", token);

    updateUI();
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

async function login(email, password) {
  try {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    token = data.token;
    currentUser = data.user;
    localStorage.setItem("token", token);

    updateUI();
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

function logout() {
  token = null;
  currentUser = null;
  localStorage.removeItem("token");
  updateUI();
}
async function login(){

 const email = document.getElementById("email").value
 const password = document.getElementById("password").value

 const res = await fetch("http://localhost:5000/api/auth/login",{

   method:"POST",

   headers:{
     "Content-Type":"application/json"
   },

   body:JSON.stringify({email,password})

 })

 const data = await res.json()

 localStorage.setItem("token",data.token)

 alert("Login Successful!")

}
// ===============================
// LOAD USER PROFILE
// ===============================
async function loadUserProfile() {
  if (!token) return;

  try {
    currentUser = await apiRequest("/users/profile");
    updateUI();
  } catch (error) {
    console.error(error);
    logout();
  }
}

// ===============================
// XP SYSTEM
// ===============================
async function addXP(amount){

const res = await fetch("http://localhost:5000/api/users/xp",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
amount:amount
})

})

const data = await res.json()

console.log(data)

}

// ===============================
// QUIZ SYSTEM
// ===============================
function startQuiz() {
  const section = document.getElementById("quiz-section");
  if (section) section.style.display = "block";
}

async function submitQuiz(language) {

  const answers = {

  java: {
    q1: "a",   // JVM
    q2: "b",   // new keyword
    q3: "b"    // main()
  },

  python: {
    q1: "a",
    q2: "b",
    q3: "b"
  },

  dsa: {
    q1: "b",
    q2: "b",
    q3: "c"
}

};

  let score = 0;
  let answered = 0;

  for (let i = 1; i <= 3; i++) {

    const selected = document.querySelector(`input[name="q${i}"]:checked`);

    if (selected) {
      answered++;

      if (selected.value === answers[language][`q${i}`]) {
        score++;
      }
    }
  }

  if (answered === 0) {
    alert("Please answer questions first");
    return;
  }

  const percent = (score / 3) * 100;
  const xpReward = Math.floor(percent / 10) * 10;

  try {

    const result = await apiRequest("/users/quiz", {
      method: "POST",
      body: JSON.stringify({
        language,
        score: percent
      })
    });

    currentUser.xp = result.xp;
    currentUser.level = result.level;

    updateUI();

  } catch (error) {

    addXP(xpReward);

  }

  alert(`Score ${score}/3\nXP +${xpReward}`);
}


// ===============================
// PROBLEMS
// ===============================
async function loadProblems(difficulty = "all") {

  try {

    const endpoint =
      difficulty === "all"
        ? "/problems"
        : `/problems/difficulty/${difficulty}`;

    const problems = await apiRequest(endpoint);

    displayProblems(problems);

  } catch (error) {
    console.error(error);
  }
}

function displayProblems(problems) {

  const grid = document.getElementById("problems-grid");
  if (!grid) return;

  grid.innerHTML = "";

  problems.forEach(problem => {

    const card = document.createElement("div");

    card.className = `problem-card ${problem.difficulty}`;

    card.innerHTML = `
      <h3>${problem.title}</h3>
      <p>${problem.description}</p>
      <span>XP ${problem.xp}</span>
    `;

    card.onclick = () => openProblem(problem._id);

    grid.appendChild(card);
  });
}

async function openProblem(id) {

  try {

    const problem = await apiRequest(`/problems/${id}`);

    showProblemModal(problem);

  } catch (error) {
    console.error(error);
  }
}

function showProblemModal(problem) {

  let modal = document.getElementById("problemModal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "problemModal";
    modal.className = "modal";
    modal.innerHTML = `<div class="modal-content"></div>`;
    document.body.appendChild(modal);
  }

  const content = modal.querySelector(".modal-content");

  content.innerHTML = `
  <span onclick="closeModal()">X</span>

  <h2>${problem.title}</h2>

  <p>${problem.description}</p>

  <textarea id="codeInput"></textarea>

  <button onclick="submitSolution('${problem._id}')">Submit</button>
  `;

  modal.style.display = "block";
}

function closeModal() {
  const modal = document.getElementById("problemModal");
  if (modal) modal.style.display = "none";
}

async function submitSolution(problemId) {

  const code = document.getElementById("codeInput").value;

  if (!code.trim()) {
    alert("Write code first");
    return;
  }

  try {

    const result = await apiRequest(`/problems/${problemId}/submit`, {
      method: "POST",
      body: JSON.stringify({
        code,
        language: "javascript"
      })
    });

    if (result.success) {

      currentUser.xp = result.xp;
      currentUser.level = result.level;

      updateUI();

      alert(result.message);

      closeModal();

    } else {

      alert(result.message);

    }

  } catch (error) {

    alert("Submission failed");

  }
}

// ===============================
// FILTER PROBLEMS
// ===============================
function filterProblems(difficulty, button) {

const cards = document.querySelectorAll(".problem-card");
const buttons = document.querySelectorAll(".difficulty-btn");

/* remove active from all buttons */
buttons.forEach(btn => btn.classList.remove("active"));

/* activate clicked button */
button.classList.add("active");

/* filter cards */

cards.forEach(card => {

if (difficulty === "all") {
card.style.display = "block";
}

else if (card.classList.contains(difficulty)) {
card.style.display = "block";
}

else {
card.style.display = "none";
}

});

}

// ===============================
// UI UPDATE
// ===============================
function updateUI() {

  const auth = document.getElementById("auth-section");
  const user = document.getElementById("user-section");

  const xpEl = document.getElementById("xp");
  const levelEl = document.getElementById("level");

  const usernameEl = document.getElementById("username");

  if (currentUser) {

    if (auth) auth.style.display = "none";
    if (user) user.style.display = "flex";

    if (usernameEl) usernameEl.innerText = currentUser.username;
    if (xpEl) xpEl.innerText = currentUser.xp;
    if (levelEl) levelEl.innerText = currentUser.level;

  } else {

    if (auth) auth.style.display = "flex";
    if (user) user.style.display = "none";

  }
}

// ===============================
// PAGE LOAD
// ===============================
document.addEventListener("DOMContentLoaded", () => {

  updateUI();

  if (token) {
    loadUserProfile();
  }

});
