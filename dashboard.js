let ipport = "";
let intervalId = null;
let playerInterval = null;
let currentPlayer = null;

const form = document.getElementById("server-form");
const playerForm = document.getElementById("player-form");

const kdaBox = document.getElementById("kda");
const lastGameRankBox = document.getElementById("lastgamerank");
const overallRankingBox = document.getElementById("kill");
const playedBox = document.getElementById("played");
const playerStatsBox = document.getElementById("player-stats");

/* SERVER FORM */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  ipport = form.ipport.value.replace(/^https?:\/\//, "");
  if (!ipport.includes(":")) ipport += ":8000";

  if (intervalId) clearInterval(intervalId);
  refreshData();
  intervalId = setInterval(refreshData, 5000);
});

/* PLAYER FORM */
playerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  currentPlayer = document.getElementById("player-name").value.trim();

  if (playerInterval) clearInterval(playerInterval);
  loadPlayerPanel();
  playerInterval = setInterval(loadPlayerPanel, 5000);
});

/* API */
async function loadPlayers() {
  const res = await fetch(`http://${ipport}/api/listPlayers`);
  return res.ok ? res.json() : [];
}

async function loadPlayerStats(name) {
  const res = await fetch(`http://${ipport}/api/stats?name=${encodeURIComponent(name)}`);
  return res.ok ? res.json() : null;
}

/* RENDER */
function renderList(box, list, fn) {
  box.innerHTML = "";
  list.forEach((p, i) => {
    box.innerHTML += `
      <div class="d-flex justify-content-between mb-2">
        <span>${i + 1}. ${p.name}</span>
        <span class="text-secondary">${fn(p)}</span>
      </div>`;
  });
}

/* REFRESH GLOBAL */
async function refreshData() {
  const players = await loadPlayers();

  renderList(kdaBox, [...players].sort((a,b)=>b.kdRatio-a.kdRatio), p=>p.kdRatio.toFixed(2));
  renderList(playedBox, [...players].sort((a,b)=>b.gamesPlayed-a.gamesPlayed), p=>p.gamesPlayed);

  const stats = await Promise.all(players.map(p => loadPlayerStats(p.name)));
  const valid = stats.filter(Boolean);

  renderList(lastGameRankBox, [...valid].sort((a,b)=>a.lastGameRank-b.lastGameRank), p=>p.lastGameRank);
  renderList(overallRankingBox, [...valid].sort((a,b)=>a.overallRanking-b.overallRanking), p=>p.overallRanking);
}

/* PLAYER PANEL */
async function loadPlayerPanel() {
  const stats = await loadPlayerStats(currentPlayer);
  if (!stats) {
    playerStatsBox.innerHTML = "<div class='text-danger'>Joueur introuvable</div>";
    return;
  }

  playerStatsBox.innerHTML = `
    <div><strong>Nom :</strong> ${currentPlayer}</div>
    <div><strong>KDA :</strong> ${stats.kdRatio.toFixed(2)}</div>
    <div><strong>Games :</strong> ${stats.gamesPlayed}</div>
    <div><strong>Last Rank :</strong> ${stats.lastGameRank}</div>
    <div><strong>Overall :</strong> ${stats.overallRanking}</div>
  `;
}
