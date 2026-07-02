/* ============================================================
   INJECTIVE TRIVIA WHEEL — game logic
   ============================================================ */

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DEFAULT_TIMER = 90;
const DEFAULT_TURN_LIMIT = 30;

const TEAM_META = [
  { id: "team1", short: "I", name: "Team I", cls: "t1" },
  { id: "team2", short: "N", name: "Team N", cls: "t2" },
  { id: "team3", short: "J", name: "Team J", cls: "t3" },
];

/* Fallback copy of questions.json, used only if the fetch of the
   local file fails (e.g. opened directly via file:// where some
   browsers block fetch of local JSON due to CORS restrictions). */
const FALLBACK_DATA = {"team1": [{"letter": "A", "question": "A well-known venture capital firm that has invested heavily in crypto startups.", "answer": "Andreessen Horowitz (a16z)"}, {"letter": "B", "question": "The first decentralized cryptocurrency, created in 2009 by Satoshi Nakamoto.", "answer": "Bitcoin"}, {"letter": "C", "question": "Name of the capital of Australia.", "answer": "Canberra"}, {"letter": "D", "question": "A metric unit of volume equal to one-tenth (0.1) of a liter.", "answer": "Deciliter (dL)"}, {"letter": "E", "question": "The second-largest cryptocurrency by market cap, known for smart contracts.", "answer": "Ethereum"}, {"letter": "F", "question": "In finance, this word describes items or assets that are mutually interchangeable and indistinguishable from one another.", "answer": "Fungible"}, {"letter": "G", "question": "Term for a fancy food expert \u2014 someone knowledgeable about fine dining, high-quality ingredients, and expert food preparation.", "answer": "Gourmet"}, {"letter": "H", "question": "A specialized, rigid piece of headgear designed to protect the skull and brain against impacts, falls, and collisions.", "answer": "Helmet"}, {"letter": "I", "question": "A false idea or belief; something that seems to be different from what it is.", "answer": "Illusion"}, {"letter": "J", "question": "Bored or apathetic after experiencing too much of something.", "answer": "Jaded"}, {"letter": "K", "question": "American professional basketball team from the Eastern Conference.", "answer": "Knicks"}, {"letter": "L", "question": "An individual or entity legally responsible for a debt, an obligation, or damages.", "answer": "Liable person (liability)"}, {"letter": "M", "question": "The process by which new Bitcoin is created and transactions are validated.", "answer": "Mining"}, {"letter": "N", "question": "Body's chemical messengers that transmit signals across a synapse.", "answer": "Neurotransmitters"}, {"letter": "O", "question": "Since launching in 1912, what cookies have become the world's best-selling cookie?", "answer": "Oreo cookies"}, {"letter": "P", "question": "Cyberattack where scammers trick individuals into revealing sensitive information by impersonating legitimate entities like banks, government agencies, or trusted companies via email, text, or social media.", "answer": "Phishing"}, {"letter": "Q", "question": "The capital city of Ecuador.", "answer": "Quito"}, {"letter": "R", "question": "Traditional French vegetable dish originating in the Provence region of southern France, particularly associated with Nice and its surrounding region.", "answer": "Ratatouille"}, {"letter": "S", "question": "The country where the Nobel Prize ceremony is held.", "answer": "Sweden"}, {"letter": "T", "question": "The process of representing real-world assets as digital tokens on a blockchain.", "answer": "Tokenization"}, {"letter": "U", "question": "A perfect, imaginary place where everything is ideal.", "answer": "Utopia"}, {"letter": "V", "question": "The capital city of Austria.", "answer": "Vienna"}, {"letter": "W", "question": "A digital tool \u2014 software or hardware \u2014 used to store, send, and receive cryptocurrency.", "answer": "Wallet"}, {"letter": "X", "question": "The president of China.", "answer": "Xi Jinping"}, {"letter": "Y", "question": "A DeFi strategy of maximizing returns by moving crypto between protocols.", "answer": "Yield farming"}, {"letter": "Z", "question": "A famous city in the Hunan Province of China, known for the gravity-defying pillars that inspired the Avatar movies, historically known as Dayong.", "answer": "Zhangjiajie"}], "team2": [{"letter": "A", "question": "The continent that hosts the majority of the world's Bitcoin mining farms.", "answer": "Asia"}, {"letter": "B", "question": "A very young human, typically a newborn or infant, who is entirely dependent on others for care.", "answer": "Baby"}, {"letter": "C", "question": "Country that has become one of the World Cup's surprise teams, thanks to its 40-year-old goalkeeper.", "answer": "Cape Verde"}, {"letter": "D", "question": "A type of application that runs on a blockchain with no single point of control.", "answer": "Dapp (Decentralized Application)"}, {"letter": "E", "question": "Feeling very happy, eager, and full of energy.", "answer": "Excited"}, {"letter": "F", "question": "The time that is yet to come.", "answer": "Future"}, {"letter": "G", "question": "A massive, slow-moving river of ice formed over hundreds of years by compacted snow.", "answer": "Glacier"}, {"letter": "H", "question": "The event that cuts Bitcoin's block reward in half, roughly every 4 years.", "answer": "Halving"}, {"letter": "I", "question": "The fact of being who or what a person or thing is.", "answer": "Identity"}, {"letter": "J", "question": "The territory within which power can be exercised.", "answer": "Jurisdiction"}, {"letter": "K", "question": "The process of verifying your identity on a crypto platform.", "answer": "KYC - Know Your Customer"}, {"letter": "L", "question": "A prominent or well-known object in a particular place.", "answer": "Landmark"}, {"letter": "M", "question": "City called the \"Las Vegas of Asia\".", "answer": "Macao (Macau)"}, {"letter": "N", "question": "Savory dried seaweed sheets used to wrap sushi rolls.", "answer": "Nori"}, {"letter": "O", "question": "A service that connects smart contracts to real-world external data.", "answer": "Oracle"}, {"letter": "P", "question": "Savory rice dish originally from the Valencia region of Spain.", "answer": "Paella"}, {"letter": "Q", "question": "A scannable square barcode often used to share wallet addresses or check menus at bars.", "answer": "QR code"}, {"letter": "R", "question": "This term describes the percentage gain or loss on an investment.", "answer": "Return / Rate of Return"}, {"letter": "S", "question": "The language used to write Ethereum smart contracts.", "answer": "Solidity"}, {"letter": "T", "question": "Italy's prestigious bottle of sparkling wine produced in the Italian Alps. It was the first Italian sparkling wine to receive dedicated DOC status.", "answer": "Trentodoc"}, {"letter": "U", "question": "A mythical horse with a single horn.", "answer": "Unicorn"}, {"letter": "V", "question": "The disease also known as chickenpox.", "answer": "Varicella"}, {"letter": "W", "question": "The capital city of Poland.", "answer": "Warsaw"}, {"letter": "X", "question": "The medical imaging technique that uses radiation to see inside the body.", "answer": "X-Ray"}, {"letter": "Y", "question": "A common fermented milk product.", "answer": "Yogurt"}, {"letter": "Z", "question": "What is the collective term for the twelve astrological signs?", "answer": "Zodiac"}], "team3": [{"letter": "A", "question": "Chemical symbol of Gold.", "answer": "Au"}, {"letter": "B", "question": "The largest city in the Basque Country in northern Spain.", "answer": "Bilbao"}, {"letter": "C", "question": "A country whose capital is Ottawa and whose national animal is the beaver.", "answer": "Canada"}, {"letter": "D", "question": "The stories your mind creates while you are asleep.", "answer": "Dream"}, {"letter": "E", "question": "The act of converting data into a coded form to prevent unauthorized access.", "answer": "Encryption"}, {"letter": "F", "question": "Powder obtained by grinding cereal grains.", "answer": "Flour"}, {"letter": "G", "question": "The term for the fee paid to process a blockchain transaction.", "answer": "Gas"}, {"letter": "H", "question": "Winnie the Pooh's favorite food.", "answer": "Honey (\"hunny\")"}, {"letter": "I", "question": "To create or design something that has never been made before.", "answer": "Invent"}, {"letter": "J", "question": "Programming language named after an Indonesian island, used in web development.", "answer": "Java"}, {"letter": "K", "question": "Eastern European city that is home to one of the largest crypto communities in Eastern Europe.", "answer": "Kyiv"}, {"letter": "L", "question": "Term to talk about freedom of choice.", "answer": "Liberty"}, {"letter": "M", "question": "In Greek mythology, who received the power to turn everything he touched into gold?", "answer": "Midas"}, {"letter": "N", "question": "A historic southern Italian city renowned for its food, especially pizza and sfogliatella, and its football fanaticism centered around the legacy of Diego Maradona.", "answer": "Naples"}, {"letter": "O", "question": "In which England city can you find one of the oldest universities in the world?", "answer": "Oxford"}, {"letter": "P", "question": "What type of financial fraud involves paying existing investors with funds collected from new investors, rather than from any legitimate business profits?", "answer": "Ponzi scheme"}, {"letter": "Q", "question": "A savoury French tart with a filling of cream, eggs, and bacon, in an open pastry case.", "answer": "Quiche Lorraine"}, {"letter": "R", "question": "What is the official currency of India, Nepal, and Sri Lanka?", "answer": "Rupee / Rupees"}, {"letter": "S", "question": "An agreement that automatically executes when conditions are met.", "answer": "Smart contract"}, {"letter": "T", "question": "Actor who played the titular role in Forrest Gump.", "answer": "Tom Hanks"}, {"letter": "U", "question": "A small guitar-like instrument with four strings, commonly played in Hawaii.", "answer": "Ukulele"}, {"letter": "V", "question": "Name of the founder of Ethereum.", "answer": "Vitalik Buterin"}, {"letter": "W", "question": "The compass direction exactly opposite of east.", "answer": "West"}, {"letter": "X", "question": "Capital of China's Shaanxi province, one of the world's oldest cities and one of the Four Great Ancient Capitals of China. Best known as the eastern terminus of the ancient Silk Road and site of the legendary Terracotta Army.", "answer": "Xi'an"}, {"letter": "Y", "question": "A luxurious boat or ship used for pleasure cruising.", "answer": "Yacht"}, {"letter": "Z", "question": "This Greek god is known for wielding a thunderbolt as his weapon.", "answer": "Zeus"}]};

/* ---------------- state ---------------- */
let teams = [];          // runtime state, index-aligned with TEAM_META
let activeTeamIndex = 0;
let passHistory = [];
let hostMode = false;
let defaultTimer = DEFAULT_TIMER;
let turnLimitDefault = DEFAULT_TURN_LIMIT;
let audioCtx = null;
let currentQuestionsData = null;

/* ---------------- audio (bell) ---------------- */
function ensureAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) { /* audio unavailable, fail silently */ }
}

function ringBell() {
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [0, 0.22].forEach((offset, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(i === 0 ? 880 : 660, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.35, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.4);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.45);
    });
  } catch (e) { console.warn("Could not play bell sound:", e); }
}

/* ---------------- boot ---------------- */
async function loadQuestions() {
  try {
    const res = await fetch("questions.json");
    if (!res.ok) throw new Error("bad response");
    return await res.json();
  } catch (e) {
    console.warn("Falling back to embedded question data:", e.message);
    return FALLBACK_DATA;
  }
}

function buildTeamState(letterDefs) {
  const letters = letterDefs.map(def => ({
    letter: def.letter,
    question: def.question || "",
    answer: def.answer || "",
    skip: !!def.skip,
    state: def.skip ? "skip" : "pending",
  }));
  return {
    letters,
    currentIndex: null,
    timeRemaining: defaultTimer,
    extraSeconds: 0,
    timeExpired: false,
    interval: null,
    finished: false,
    turnActive: false,       // has this team pressed "Start Turn" for its current visit?
    questionRevealed: false, // is the current letter's question visible?
    turnSeconds: 0,           // seconds elapsed in the current visit (per-turn clock)
    turnLimit: turnLimitDefault,
  };
}

function initTeams(data) {
  teams = TEAM_META.map(meta => buildTeamState(data[meta.id] || []));
  teams.forEach((t, i) => { t.currentIndex = findNextIndex(i, -1); });
  activeTeamIndex = 0;
  passHistory = [];
}

/* ---------------- letter navigation ---------------- */
function findNextIndex(teamIndex, fromIndex) {
  const letters = teams[teamIndex].letters;
  for (let step = 1; step <= letters.length; step++) {
    const idx = (fromIndex + step + letters.length) % letters.length;
    const s = letters[idx].state;
    if (s === "pending" || s === "passed") return idx;
  }
  return null;
}

/* ---------------- timers ---------------- */
function fmtTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function startTimer(teamIndex) {
  const t = teams[teamIndex];
  if (t.finished || t.interval) return;
  t.interval = setInterval(() => {
    // main cumulative timer
    if (t.timeRemaining > 0) {
      t.timeRemaining -= 1;
      if (t.timeRemaining === 0) t.timeExpired = true;
    } else {
      t.timeExpired = true;
      t.extraSeconds += 1;
    }
    // per-turn timer
    t.turnSeconds += 1;
    if (t.turnSeconds >= t.turnLimit) {
      ringBell();
      passTurn();
      return;
    }
    renderTimerOnly(teamIndex);
  }, 1000);
}

function pauseTimer(teamIndex) {
  const t = teams[teamIndex];
  if (t.interval) { clearInterval(t.interval); t.interval = null; }
}

/* ---------------- turn lifecycle ---------------- */
function startTurn(teamIndex) {
  const t = teams[teamIndex];
  if (t.finished || teamIndex !== activeTeamIndex) return;
  ensureAudio();
  t.turnActive = true;
  t.questionRevealed = true;
  startTimer(teamIndex);
  render();
}

function switchActiveTeam(newIndex, recordHistory) {
  pauseTimer(activeTeamIndex);
  teams[activeTeamIndex].turnSeconds = 0;
  teams[activeTeamIndex].turnActive = false;
  if (recordHistory) passHistory.push(activeTeamIndex);

  activeTeamIndex = newIndex;
  teams[newIndex].turnSeconds = 0;
  teams[newIndex].turnActive = false;
  teams[newIndex].questionRevealed = false;
  render();
}

function passTurn() {
  if (teams.every(t => t.finished)) return;
  const activeCount = TEAM_META.length;
  let next = activeTeamIndex;
  for (let i = 0; i < activeCount; i++) {
    next = (next + 1) % activeCount;
    if (!teams[next].finished) break;
  }
  switchActiveTeam(next, true);
}

function returnTurn() {
  if (passHistory.length === 0) return;
  const prev = passHistory.pop();
  switchActiveTeam(prev, false);
}

/* ---------------- actions ---------------- */
function selectLetter(teamIndex, letterIndex) {
  if (teamIndex !== activeTeamIndex) return;
  const t = teams[teamIndex];
  const letter = t.letters[letterIndex];
  if (letter.skip) return;
  t.currentIndex = letterIndex;
  if (letter.state !== "correct" && letter.state !== "wrong") {
    t.questionRevealed = false;
  }
  render();
}

function markLetter(teamIndex, outcome) {
  const t = teams[teamIndex];
  if (t.currentIndex === null || !t.turnActive) return;
  const letter = t.letters[t.currentIndex];
  if (letter.state === "correct" || letter.state === "wrong") return;

  letter.state = outcome; // 'correct' | 'wrong' | 'passed'

  const next = findNextIndex(teamIndex, t.currentIndex);
  t.currentIndex = next;
  t.questionRevealed = false;

  let justFinished = false;
  if (next === null) {
    t.finished = true;
    pauseTimer(teamIndex);
    justFinished = true;
  }

  const shouldHandOff = outcome === "passed" || justFinished;
  if (shouldHandOff && !teams.every(x => x.finished)) {
    passTurn(); // passTurn() renders internally
  } else {
    render();
  }
}

function resetTeam(teamIndex, questionsData) {
  pauseTimer(teamIndex);
  const meta = TEAM_META[teamIndex];
  teams[teamIndex] = buildTeamState(questionsData[meta.id] || []);
  teams[teamIndex].currentIndex = findNextIndex(teamIndex, -1);
  render();
}

function resetAll(questionsData) {
  teams.forEach((_, i) => pauseTimer(i));
  initTeams(questionsData);
  render();
}

/* ---------------- rendering ---------------- */
const stageEl = document.getElementById("stage");
const scoreboardBodyEl = document.getElementById("scoreboardBody");
const turnTeamsEl = document.getElementById("turnTeams");
const passBtn = document.getElementById("passBtn");
const returnBtn = document.getElementById("returnBtn");

function angleForIndex(i, total) {
  return (360 / total) * i - 90; // start at top, clockwise
}

function buildWheel(teamIndex) {
  const t = teams[teamIndex];
  const total = t.letters.length;
  const radius = 150;
  const center = 170;

  let nodes = "";
  t.letters.forEach((l, i) => {
    const angle = (angleForIndex(i, total) * Math.PI) / 180;
    const x = center + radius * Math.cos(angle) - 19;
    const y = center + radius * Math.sin(angle) - 19;
    let cls = "letter-node";
    if (l.skip) cls += " skip";
    else if (t.currentIndex === i) cls += " current";
    else if (l.state === "correct") cls += " correct";
    else if (l.state === "wrong") cls += " wrong";
    else if (l.state === "passed") cls += " passed";
    nodes += `<div class="${cls}" style="left:${x}px; top:${y}px;" data-team="${teamIndex}" data-idx="${i}">${l.letter}</div>`;
  });

  const centerLetter = t.currentIndex !== null ? t.letters[t.currentIndex].letter : "—";

  return `
    <div class="wheel-wrap">
      <div class="wheel-ring"></div>
      ${nodes}
      <div class="wheel-center">
        <div class="center-letter">${centerLetter}</div>
        <div class="center-label">${t.finished ? "COMPLETE" : "IN PLAY"}</div>
      </div>
    </div>`;
}

function buildQuestionZone(teamIndex) {
  const t = teams[teamIndex];
  const isActive = teamIndex === activeTeamIndex;

  if (t.currentIndex === null) {
    return `<div class="question-zone"><div class="q-empty">${t.finished ? "Wheel complete — no letters left." : "No letter selected."}</div></div>`;
  }

  const l = t.letters[t.currentIndex];
  const isLocked = l.state === "correct" || l.state === "wrong";
  const answerVisible = hostMode || l.state === "correct" || l.state === "wrong"; // hidden on pass
  const questionVisible = hostMode || t.questionRevealed || isLocked;

  let body;
  if (!isActive) {
    body = questionVisible ? `<div class="q-text">${l.question}</div>` : `<div class="q-empty">Question hidden until this team's turn.</div>`;
  } else if (!t.turnActive && !isLocked) {
    body = `
      <div class="q-empty">Ready when you are.</div>
      <button class="btn btn-start-turn" data-startturn="${teamIndex}">▶ START TURN</button>`;
  } else if (!questionVisible) {
    body = `
      <div class="q-empty">Question hidden.</div>
      <button class="btn btn-show-q" data-showq="${teamIndex}">👁 Show Question</button>`;
  } else {
    body = `<div class="q-text">${l.question}</div>`;
  }

  let answerHtml = "";
  if (questionVisible && answerVisible) {
    answerHtml = `<div class="q-answer ${l.state === "wrong" ? "wrong-answer" : ""}">Answer: ${l.answer}</div>`;
  }

  let actionsHtml = "";
  if (isActive && t.turnActive && questionVisible && !isLocked) {
    actionsHtml = `
      <div class="q-actions">
        <button class="btn btn-correct" data-act="correct">✓ Correct</button>
        <button class="btn btn-skip" data-act="passed">Pass →</button>
        <button class="btn btn-wrong" data-act="wrong">✗ Wrong</button>
      </div>`;
  }

  return `
    <div class="question-zone">
      <div class="q-letter-tag">LETTER ${l.letter}</div>
      ${body}
      ${answerHtml}
      ${actionsHtml}
    </div>`;
}

function timerClasses(t) {
  if (t.timeExpired) return "team-timer over";
  if (t.timeRemaining <= 15) return "team-timer warn";
  return "team-timer";
}
function timerText(t) {
  if (t.timeExpired) return "+" + fmtTime(t.extraSeconds);
  return fmtTime(t.timeRemaining);
}

function turnTimerClasses(t) {
  const remaining = Math.max(0, t.turnLimit - t.turnSeconds);
  if (!t.turnActive) return "turn-timer idle";
  if (remaining <= 5) return "turn-timer warn";
  return "turn-timer";
}
function turnTimerText(t) {
  const remaining = Math.max(0, t.turnLimit - t.turnSeconds);
  return `⏱ ${remaining}s`;
}

function render() {
  // top bar pills
  turnTeamsEl.innerHTML = TEAM_META.map((m, i) => {
    const t = teams[i];
    const isActive = i === activeTeamIndex;
    const inProgress = !isActive && t.currentIndex !== null && !t.finished && (t.timeRemaining < defaultTimer || t.extraSeconds > 0);
    let cls = `team-pill ${m.cls}`;
    if (isActive) cls += " active";
    if (inProgress) cls += " paused";
    return `<div class="${cls}"><span class="dot"></span>${m.short} — ${m.name}${t.finished ? " ✓" : ""}</div>`;
  }).join("");

  // stage panels: active team first & large, others smaller
  const order = [activeTeamIndex, ...TEAM_META.map((_, i) => i).filter(i => i !== activeTeamIndex)];
  stageEl.innerHTML = order.map(i => {
    const m = TEAM_META[i];
    const t = teams[i];
    const isActive = i === activeTeamIndex;
    return `
      <div class="team-panel ${m.cls} ${isActive ? "active" : "inactive"}" data-team="${i}">
        <div class="team-panel-head">
          <div class="team-title">
            <div class="letter-badge">${m.short}</div>
            <div>
              <h2>${m.name}</h2>
              <div class="team-sub">${t.finished ? "Finished" : (isActive ? "Playing now" : "Waiting")}</div>
            </div>
          </div>
          <div class="team-status-tag ${isActive ? "live" : (t.currentIndex !== null && !t.finished ? "paused-tag" : "")}">
            ${isActive ? "● LIVE" : (t.finished ? "DONE" : "PAUSED")}
          </div>
          <div class="timer-cluster">
            <div class="${turnTimerClasses(t)}" title="Time left in this turn before auto-pass">${turnTimerText(t)}</div>
            <div class="${timerClasses(t)}" title="Total time used on this wheel">${timerText(t)}</div>
            <div class="timer-controls">
              <button class="timer-btn pause-btn" data-team="${i}" data-timer-act="pause" title="Pause this wheel's timer" ${(!t.interval || t.finished) ? "disabled" : ""}>⏸</button>
              <button class="timer-btn play-btn" data-team="${i}" data-timer-act="play" title="Resume this wheel's timer" ${(!t.turnActive || t.interval || t.finished) ? "disabled" : ""}>▶</button>
            </div>
          </div>
        </div>
        ${buildWheel(i)}
        ${buildQuestionZone(i)}
      </div>`;
  }).join("");

  // wire up letter clicks
  stageEl.querySelectorAll(".letter-node").forEach(node => {
    node.addEventListener("click", () => {
      selectLetter(parseInt(node.dataset.team), parseInt(node.dataset.idx));
    });
  });

  // wire up action buttons
  stageEl.querySelectorAll(".q-actions .btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const panel = e.target.closest(".team-panel");
      const teamIndex = parseInt(panel.dataset.team);
      markLetter(teamIndex, btn.dataset.act);
    });
  });

  // wire up "start turn" buttons
  stageEl.querySelectorAll("[data-startturn]").forEach(btn => {
    btn.addEventListener("click", () => startTurn(parseInt(btn.dataset.startturn)));
  });

  // wire up "show question" buttons
  stageEl.querySelectorAll("[data-showq]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.showq);
      teams[idx].questionRevealed = true;
      render();
    });
  });

  // wire up per-team pause/play timer controls
  stageEl.querySelectorAll(".timer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const teamIndex = parseInt(btn.dataset.team);
      if (btn.dataset.timerAct === "pause") {
        pauseTimer(teamIndex);
      } else if (teams[teamIndex].turnActive && !teams[teamIndex].finished) {
        ensureAudio();
        startTimer(teamIndex);
      }
      render();
    });
  });

  renderScoreboard();

  passBtn.disabled = TEAM_META.every((_, i) => teams[i].finished);
  returnBtn.disabled = passHistory.length === 0;
}

function renderTimerOnly(teamIndex) {
  const panel = stageEl.querySelector(`.team-panel[data-team="${teamIndex}"]`);
  if (!panel) return;
  const t = teams[teamIndex];
  const mainEl = panel.querySelector(".team-timer");
  if (mainEl) { mainEl.className = timerClasses(t); mainEl.textContent = timerText(t); }
  const turnEl = panel.querySelector(".turn-timer");
  if (turnEl) { turnEl.className = turnTimerClasses(t); turnEl.textContent = turnTimerText(t); }
  renderScoreboard();
}

function renderScoreboard() {
  scoreboardBodyEl.innerHTML = TEAM_META.map((m, i) => {
    const t = teams[i];
    const correct = t.letters.filter(l => l.state === "correct").length;
    const passed = t.letters.filter(l => l.state === "passed").length;
    const wrong = t.letters.filter(l => l.state === "wrong").length;
    const remaining = t.letters.filter(l => l.state === "pending").length;
    return `
      <div class="score-card ${m.cls}">
        <div class="score-card-name">
          <span>${m.name}</span>
          <button class="reset-team-btn" data-team="${i}">RESET</button>
        </div>
        <div class="score-rows">
          <div class="score-row ok-row"><span>Correct</span><span class="val">${correct}</span></div>
          <div class="score-row passed-row"><span>Passed</span><span class="val">${passed}</span></div>
          <div class="score-row wrong-row"><span>Wrong</span><span class="val">${wrong}</span></div>
          <div class="score-row"><span>Remaining</span><span class="val">${remaining}</span></div>
          <div class="score-row"><span>Time left</span><span class="val">${t.timeExpired ? "+" + fmtTime(t.extraSeconds) : fmtTime(t.timeRemaining)}</span></div>
        </div>
      </div>`;
  }).join("");

  scoreboardBodyEl.querySelectorAll(".reset-team-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.team);
      confirmAction(`Reset ${TEAM_META[idx].name}? This clears their board and timer.`, () => resetTeam(idx, currentQuestionsData));
    });
  });
}

/* ---------------- confirm modal ---------------- */
const confirmBackdrop = document.getElementById("confirmBackdrop");
const confirmText = document.getElementById("confirmText");
const confirmOk = document.getElementById("confirmOk");
const confirmCancel = document.getElementById("confirmCancel");
let pendingConfirmAction = null;

function confirmAction(text, onConfirm) {
  confirmText.textContent = text;
  pendingConfirmAction = onConfirm;
  confirmBackdrop.classList.add("show");
}
confirmOk.addEventListener("click", () => {
  confirmBackdrop.classList.remove("show");
  if (pendingConfirmAction) pendingConfirmAction();
  pendingConfirmAction = null;
});
confirmCancel.addEventListener("click", () => {
  confirmBackdrop.classList.remove("show");
  pendingConfirmAction = null;
});

/* ---------------- rules modal ---------------- */
const rulesBackdrop = document.getElementById("rulesBackdrop");
const rulesBtn = document.getElementById("rulesBtn");
const rulesCloseBtn = document.getElementById("rulesCloseBtn");
rulesBtn.addEventListener("click", () => rulesBackdrop.classList.add("show"));
rulesCloseBtn.addEventListener("click", () => rulesBackdrop.classList.remove("show"));
rulesBackdrop.addEventListener("click", (e) => { if (e.target === rulesBackdrop) rulesBackdrop.classList.remove("show"); });

/* ---------------- admin controls ---------------- */
const hostModeBtn = document.getElementById("hostModeBtn");
const resetAllBtn = document.getElementById("resetAllBtn");
const timerInput = document.getElementById("timerInput");
const applyTimerBtn = document.getElementById("applyTimerBtn");
const turnLimitInput = document.getElementById("turnLimitInput");
const applyTurnLimitBtn = document.getElementById("applyTurnLimitBtn");

hostModeBtn.addEventListener("click", () => {
  hostMode = !hostMode;
  hostModeBtn.textContent = `Host Mode: ${hostMode ? "ON" : "OFF"}`;
  hostModeBtn.classList.toggle("on", hostMode);
  render();
});

resetAllBtn.addEventListener("click", () => {
  confirmAction("Reset ALL teams? This clears every board, score, and timer.", () => resetAll(currentQuestionsData));
});

applyTimerBtn.addEventListener("click", () => {
  const val = parseInt(timerInput.value, 10);
  if (isNaN(val) || val < 5) return;
  defaultTimer = val;
  teams.forEach((t) => {
    t.timeRemaining = val;
    t.extraSeconds = 0;
    t.timeExpired = false;
  });
  render();
});

applyTurnLimitBtn.addEventListener("click", () => {
  const val = parseInt(turnLimitInput.value, 10);
  if (isNaN(val) || val < 5) return;
  turnLimitDefault = val;
  teams.forEach((t) => { t.turnLimit = val; });
  render();
});

passBtn.addEventListener("click", passTurn);
returnBtn.addEventListener("click", returnTurn);

/* ---------------- boot ---------------- */
(async function boot() {
  const data = await loadQuestions();
  currentQuestionsData = data;
  defaultTimer = parseInt(timerInput.value, 10) || DEFAULT_TIMER;
  turnLimitDefault = parseInt(turnLimitInput.value, 10) || DEFAULT_TURN_LIMIT;
  initTeams(data);
  render();
})();
