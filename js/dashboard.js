// ===============================
// LOAD USER DATA
// ===============================

const user = JSON.parse(localStorage.getItem("user"));
const doubts = JSON.parse(localStorage.getItem("doubts")) || [];
const users = JSON.parse(localStorage.getItem("users")) || [];

if (!user) {
  window.location.href = "index.html";
}


// ===============================
// WELCOME MESSAGE
// ===============================

document.getElementById("welcome").innerText = `Welcome, ${user.name}`;



// ===============================
// USER STATISTICS
// ===============================

// doubts posted by this user
const doubtsPosted = doubts.filter(d => d.askedBy === user.roll).length;


// doubts solved by this user
const doubtsSolved = doubts.filter(d => d.solvedBy === user.roll).length;


// points from user profile
const currentUser = users.find(u => u.roll === user.roll);
const points = currentUser ? (currentUser.points || 0) : 0;



// ===============================
// DISPLAY STATS
// ===============================

document.getElementById("postedCount").innerText = doubtsPosted;
document.getElementById("solvedCount").innerText = doubtsSolved;
document.getElementById("points").innerText = points;



// ===============================
// LOGOUT
// ===============================

function logout() {

localStorage.removeItem("user");

window.location.href = "index.html";

}


// ===============================
// NEW DOUBTS BADGE
// ===============================

const newDoubts = doubts.filter(
d => d.status !== "RESOLVED" && d.askedBy !== user.roll
).length;

const badge = document.getElementById("newDoubtsBadge");

if(badge && newDoubts > 0){
badge.innerText = `(${newDoubts} new)`;
}