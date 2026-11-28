const user = JSON.parse(sessionStorage.getItem("user"));

if (!user) {
  window.location.href = "authent.html";
}

document.getElementById("logoutLink").addEventListener("click", function () {
  sessionStorage.removeItem("user");
  window.location.href = "authent.html";
});

const todayDate = document.getElementById("todayDate");
const API_BASE = 'https://api.freeprojectapi.com/api/GoalTracker/trend';
const HEADERS = { 'Content-Type': 'application/json'};

/*
// Generic GET helper 
async function apiGet(path) { 
  const res = await fetch(API_BASE + path); 
  return res.json(); 
} 
 
// Generic POST helper 
async function apiPost(path, body) { 
  const res = await fetch(API_BASE + path, { 
    method: 'POST', headers: HEADERS, body: JSON.stringify(body) 
  }); 
  return res.json();
}

*/




const today = new Date();
todayDate.textContent = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day:"numeric",
    month:"long"
})

function renderStats(){
    const totalDone = globalThis.reduce((sum,g) => sum + g.milestonesDone,0);
    const average = Math.round(globalThis.reduce((sum, g) => sum + g.progress,0)/ globalThis.length);

    document.getElementById("statGoal").textContent = goals.length;
    document.getElementById("statMilestones").textContent = totalDone;
    document.getElementById("statProgress").textContent = average + "%";
}

renderStats();

