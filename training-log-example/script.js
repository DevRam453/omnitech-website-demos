const defaultSessions = [
  {
    type: "Strength",
    duration: 55,
    intensity: "Hard",
    calories: 480,
    notes: "Lower body session. Squats felt strong and controlled.",
    dayOffset: 0,
  },
  {
    type: "Run",
    duration: 38,
    intensity: "Moderate",
    calories: 410,
    notes: "Steady tempo run with a faster final kilometer.",
    dayOffset: 1,
  },
  {
    type: "Mobility",
    duration: 25,
    intensity: "Easy",
    calories: 110,
    notes: "Hips, hamstrings, shoulders, and breathing work.",
    dayOffset: 2,
  },
  {
    type: "HIIT",
    duration: 28,
    intensity: "Max effort",
    calories: 360,
    notes: "Intervals were spicy. Needed extra recovery between rounds.",
    dayOffset: 4,
  },
  {
    type: "Yoga",
    duration: 42,
    intensity: "Easy",
    calories: 160,
    notes: "Evening flow. Felt calmer after the session.",
    dayOffset: 5,
  },
];

const storageKey = "pulseLogSessions";
const form = document.querySelector("#workoutForm");
const sessionList = document.querySelector("#sessionList");
const filters = [...document.querySelectorAll("[data-filter]")];
const weeklyGoal = document.querySelector("#weeklyGoal");
const weeklyGoalText = document.querySelector("#weeklyGoalText");
const weekChart = document.querySelector("#weekChart");
const formMessage = document.querySelector("#formMessage");
const totalSessions = document.querySelector("#totalSessions");
const totalMinutes = document.querySelector("#totalMinutes");
const totalCalories = document.querySelector("#totalCalories");
const streakDays = document.querySelector("#streakDays");
const heroConsistency = document.querySelector("#heroConsistency");
const heroMeter = document.querySelector("#heroMeter");

let activeFilter = "all";
let sessions = loadSessions();

function loadSessions() {
  const saved = localStorage.getItem(storageKey);
  if (saved) return JSON.parse(saved);

  const today = new Date();
  return defaultSessions.map((session, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - session.dayOffset);
    return {
      ...session,
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${index}`,
      date: date.toISOString(),
    };
  });
}

function saveSessions() {
  localStorage.setItem(storageKey, JSON.stringify(sessions));
}

function startOfDay(date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function isThisWeek(dateString) {
  const date = startOfDay(new Date(dateString));
  const today = startOfDay(new Date());
  const sixDaysAgo = new Date(today);
  sixDaysAgo.setDate(today.getDate() - 6);
  return date >= sixDaysAgo && date <= today;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

function getWeeklyMinutes() {
  return sessions.filter((session) => isThisWeek(session.date)).reduce((sum, session) => sum + session.duration, 0);
}

function calculateStreak() {
  const trainedDays = new Set(sessions.map((session) => startOfDay(new Date(session.date)).toISOString()));
  let streak = 0;
  const cursor = startOfDay(new Date());

  while (trainedDays.has(cursor.toISOString())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function renderStats() {
  const minutes = sessions.reduce((sum, session) => sum + session.duration, 0);
  const calories = sessions.reduce((sum, session) => sum + session.calories, 0);
  const goal = Number(weeklyGoal.value);
  const weekMinutes = getWeeklyMinutes();
  const consistency = Math.min(100, Math.round((weekMinutes / goal) * 100));

  totalSessions.textContent = sessions.length;
  totalMinutes.textContent = minutes;
  totalCalories.textContent = calories.toLocaleString();
  const streak = calculateStreak();
  streakDays.textContent = `${streak} ${streak === 1 ? "day" : "days"}`;
  weeklyGoalText.textContent = `${goal} min`;
  heroConsistency.textContent = `${consistency}%`;
  heroMeter.style.width = `${consistency}%`;
}

function renderChart() {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const totals = labels.map((_, index) =>
    sessions
      .filter((session) => {
        const date = new Date(session.date);
        const day = (date.getDay() + 6) % 7;
        return isThisWeek(session.date) && day === index;
      })
      .reduce((sum, session) => sum + session.duration, 0),
  );
  const max = Math.max(60, ...totals);

  weekChart.innerHTML = totals
    .map((minutes, index) => {
      const height = Math.max(6, Math.round((minutes / max) * 100));
      return `
        <div class="bar-wrap">
          <div class="bar" style="height: ${height}%"></div>
          <span class="bar-label">${labels[index]}</span>
          <span class="bar-label">${minutes}m</span>
        </div>
      `;
    })
    .join("");
}

function renderSessions() {
  const visible = sessions
    .filter((session) => activeFilter === "all" || session.type === activeFilter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  sessionList.innerHTML = visible
    .map(
      (session) => `
        <article class="session">
          <div>
            <h3>${session.type} - ${formatDate(session.date)}</h3>
            <p>${session.notes || "No notes added."}</p>
          </div>
          <div class="session-metrics">
            <span class="pill">${session.duration} min</span>
            <span class="pill">${session.intensity}</span>
            <span class="pill">${session.calories} cal</span>
          </div>
        </article>
      `,
    )
    .join("");

  if (!visible.length) {
    sessionList.innerHTML = `<p class="form-message">No workouts match this filter yet.</p>`;
  }
}

function renderAll() {
  renderStats();
  renderChart();
  renderSessions();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const session = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
    date: new Date().toISOString(),
    type: document.querySelector("#workoutType").value,
    duration: Number(document.querySelector("#duration").value),
    intensity: document.querySelector("#intensity").value,
    calories: Number(document.querySelector("#calories").value),
    notes: document.querySelector("#notes").value.trim(),
  };

  sessions.unshift(session);
  saveSessions();
  renderAll();
  formMessage.textContent = `${session.type} workout added to this demo dashboard.`;
  form.reset();
  document.querySelector("#duration").value = 45;
  document.querySelector("#calories").value = 360;
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("active", item === button));
    renderSessions();
  });
});

weeklyGoal.addEventListener("input", renderAll);

saveSessions();
renderAll();
