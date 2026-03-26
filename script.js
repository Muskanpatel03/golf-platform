function login() {
  let user = document.getElementById("username").value.trim();
  if (user === "") return showToast("Please enter your name");

  // Save username
  localStorage.setItem("user", user);

  // Initialize scores for this user if not present
  let allScores = JSON.parse(localStorage.getItem("scores")) || {};
  if (!allScores[user]) {
    allScores[user] = [];
  }
  localStorage.setItem("scores", JSON.stringify(allScores));

  // Initialize all users array
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (!users.includes(user)) {
    users.push(user);
  }
  localStorage.setItem("users", JSON.stringify(users));

  // DEMO: set role
  if (user.toLowerCase() === "admin") {
    localStorage.setItem("role", "admin");
    alert("Logged in as Admin (Demo)");
  } else {
    localStorage.setItem("role", "user");
    alert("Logged in as User (Demo)");
  }

  // Redirect to dashboard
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
  let scoreInput = document.getElementById("score");
  let score = parseInt(scoreInput.value);

  if (!score || score < 1 || score > 45) {
    showToast("Please enter a valid score between 1 and 45");
    return;
  }

  // Get scores from localStorage
  let scores = JSON.parse(localStorage.getItem("scores")) || [];

  // Add new score at the beginning
  scores.unshift(score);

  // Keep only last 5 scores
  if (scores.length > 5) {
    scores = scores.slice(0, 5);
  }

  // Save back to localStorage
  localStorage.setItem("scores", JSON.stringify(scores));

  // Update the score list UI
  renderScores();

  // **Update participation count**
  updateParticipation();

  // Clear input
  scoreInput.value = "";
}

// Your participation function
function updateParticipation() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let el = document.getElementById("participation");
  if (el) {
    el.innerText = "You have entered " + scores.length + " scores";
  }
}

// Call on page load
updateParticipation();

// Optional: render scores list function
function renderScores() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let scoreList = document.getElementById("scoreList");
  if (scoreList) {
    scoreList.innerHTML = "";
    scores.forEach((s) => {
      let li = document.createElement("li");
      li.innerText = s;
      scoreList.appendChild(li);
    });
  }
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

  document.getElementById("result").innerText = randomType + " Winner!";
}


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
// Show Admin card only for admin
window.addEventListener("load", function() {
  const role = localStorage.getItem("role");
  if (role === "admin") {
    document.getElementById("adminCard").style.display = "block";
  }
});

// Function to go to Admin page
function goToAdmin() {
  window.location.href = "admin.html";
}