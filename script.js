function login() {
  let user = document.getElementById("username").value;
  if (user === "") return showToast("Please enter your name");

  localStorage.setItem("user", user);
  localStorage.setItem("scores", JSON.stringify([]));
  localStorage.setItem("users", JSON.stringify([user]));

  window.location.href = "dashboard.html";
}

function logout() {
  window.location.href = "login.html";
}

// Show user name
if (document.getElementById("user")) {
  document.getElementById("user").innerText =
    "Welcome, " + localStorage.getItem("user");
}

// Add Score (MAX 5 LOGIC)
function addScore() {
  let score = document.getElementById("score").value;
  let scores = JSON.parse(localStorage.getItem("scores")) || [];

 if (score < 1 || score > 45) {
  showToast("Score must be between 1 and 45");
  return;
}

  scores.push({
    value: score,
    date: new Date().toLocaleDateString(),
  });

  localStorage.setItem("scores", JSON.stringify(scores));
  displayScores();
}

// Display Scores
function displayScores() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let list = document.getElementById("scoreList");

  if (!list) return;

  list.innerHTML = "";
  if (scores.length === 0) {
  list.innerHTML = "<p>No scores yet. Start adding!</p>";
  return;
}
  scores.reverse().forEach((s) => {
    let li = document.createElement("li");
    li.innerText = `Score: ${s.value} | Date: ${s.date}`;
    list.appendChild(li);
  });
}
displayScores();

// Save Charity
function saveCharity() {
  let c = document.getElementById("charity").value;
  let percent = document.getElementById("charityPercent").value;

  if (percent < 10) {
    showToast("Minimum 10% required");
    return;
  }

  localStorage.setItem("charity", c);
  localStorage.setItem("charityPercent", percent);

  document.getElementById("selectedCharity").innerText =
    `Selected: ${c} (${percent}%)`;

  showToast("Charity saved!");
}

// Run Draw
function runDraw() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];

  if (scores.length === 0) {
    showToast("Add scores first!");
    return;
  }

  let types = ["3 Match", "4 Match", "5 Match"];
  let randomType = types[Math.floor(Math.random() * 3)];

  document.getElementById("result").innerText =
    randomType + " Winner!";
}
function updateParticipation() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let el = document.getElementById("participation");
  if (el) {
    el.innerText = "You have entered " + scores.length + " scores";
  }
}

updateParticipation();

// Admin View Users
function viewUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let ul = document.getElementById("users");

  ul.innerHTML = "";
  users.forEach((u) => {
    let li = document.createElement("li");
    li.innerText = u;
    ul.appendChild(li);
  });
  window.onload = function () {
    document.getElementById("loader").style.display = "none";
  };
  function showToast(message) {
    let toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  }
  
  function animateCounter() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let count = scores.length;
  let i = 0;

  let interval = setInterval(() => {
    if (i <= count) {
      document.getElementById("counter").innerText = i;
      i++;
    } else {
      clearInterval(interval);
    }
  }, 100);
}

animateCounter();


}
