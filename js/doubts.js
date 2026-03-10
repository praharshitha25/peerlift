// ===============================
// PEERLIFT DOUBTS SYSTEM
// FINAL CLEAN VERSION
// ===============================


// ===============================
// GET USER NAME FROM ROLL
// ===============================
function getUserName(roll){

let users = JSON.parse(localStorage.getItem("users")) || [];

const user = users.find(u => u.roll === roll);

return user ? user.name : "Student";

}



// ===============================
// POST DOUBT
// ===============================
function postDoubt(){

let doubts = JSON.parse(localStorage.getItem("doubts")) || [];
const user = JSON.parse(localStorage.getItem("user"));

if(!user){
alert("Please login first");
window.location.href="index.html";
return;
}

const subject = document.getElementById("subject").value.trim();
const question = document.getElementById("question").value.trim();
const anonymous = document.getElementById("anon").checked;
const comfort = document.getElementById("comfort").checked;
const pace = document.getElementById("pace").value;

if(subject === "" || question === ""){
alert("Please enter both subject and doubt.");
return;
}

const newDoubt = {

id: Date.now(),

subject: subject,
question: question,

askedBy: user.roll,
anonymous: anonymous,

solvedBy: null,
status: "OPEN",

comfortMode: comfort,
pace: pace,

messages: [],

createdAt: new Date().toISOString()

};

doubts.push(newDoubt);

localStorage.setItem("doubts",JSON.stringify(doubts));

alert("Doubt posted successfully!");

window.location.href="my-doubts.html";

}



// ===============================
// OPEN DISCUSSION (CHAT)
// ===============================
function openDiscussion(doubtId){

localStorage.setItem("activeDoubt",doubtId);

window.location.href="chat.html";

}



// ===============================
// LOAD CHAT MESSAGES
// ===============================
function loadMessages(){

const messagesDiv = document.getElementById("messages");

if(!messagesDiv) return;

let doubts = JSON.parse(localStorage.getItem("doubts")) || [];
const activeId = localStorage.getItem("activeDoubt");

const doubt = doubts.find(d=>d.id==activeId);

if(!doubt) return;

const currentUser = JSON.parse(localStorage.getItem("user"));

messagesDiv.innerHTML="";

doubt.messages.forEach(msg=>{

let type = msg.sender === currentUser.roll ? "my-message" : "other-message";

messagesDiv.innerHTML += `

<div class="message ${type}">

<b>${getUserName(msg.sender)} • ${msg.time}</b><br>
${msg.text}

${
currentUser.roll === doubt.askedBy && doubt.status !== "RESOLVED"
? `<br><button onclick="markSolution(${msg.id})">Mark as Solution</button>`
: ""
}

</div>

`;

});

messagesDiv.scrollTop = messagesDiv.scrollHeight;

}



// ===============================
// SEND MESSAGE
// ===============================
function sendMessage(){

const input = document.getElementById("messageInput");

if(!input) return;

const text = input.value.trim();

if(text === ""){
alert("Type a message");
return;
}

let doubts = JSON.parse(localStorage.getItem("doubts")) || [];
const activeId = localStorage.getItem("activeDoubt");

const doubt = doubts.find(d=>d.id==activeId);

if(!doubt){
alert("Doubt not found");
return;
}

// prevent chatting after resolution
if(doubt.status === "RESOLVED"){
alert("This doubt is already resolved.");
return;
}

const currentUser = JSON.parse(localStorage.getItem("user"));

const newMessage = {

id: Date.now(),
sender: currentUser.roll,
text: text,
time: new Date().toLocaleTimeString()

};

doubt.messages.push(newMessage);


// automatically change status
if(doubt.status === "OPEN"){
doubt.status = "DISCUSSION";
}

localStorage.setItem("doubts",JSON.stringify(doubts));

input.value="";

loadMessages();

}



// ===============================
// MARK SOLUTION
// ===============================
function markSolution(messageId){

let doubts = JSON.parse(localStorage.getItem("doubts")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];

const activeId = localStorage.getItem("activeDoubt");

const doubt = doubts.find(d=>d.id==activeId);

if(!doubt) return;

if(doubt.status === "RESOLVED"){
alert("This doubt is already resolved.");
return;
}

const message = doubt.messages.find(m=>m.id==messageId);

if(!message){
alert("Message not found");
return;
}

doubt.solvedBy = message.sender;
doubt.status = "RESOLVED";


// reward helper
users = users.map(u=>{

if(u.roll === message.sender){

u.points = (u.points || 0) + 10;
u.doubtsSolved = (u.doubtsSolved || 0) + 1;

}

return u;

});

localStorage.setItem("doubts",JSON.stringify(doubts));
localStorage.setItem("users",JSON.stringify(users));

alert("Doubt marked as resolved!");

window.location.href="my-doubts.html";

}
