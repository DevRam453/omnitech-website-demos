const presets = {
  "432": {
    name: "432 Hz Grounding",
    summary:
      "Often studied as an alternate music tuning; early pilot studies suggest possible relaxation and sleep-support effects.",
    mode: "tone",
    frequency: 432,
    visual: "#e6bd68",
  },
  "174": {
    name: "174 Hz Comfort",
    summary:
      "A Solfeggio frequency commonly claimed to support safety, ease, and physical comfort. Treat this as a traditional listening claim.",
    mode: "tone",
    frequency: 174,
    visual: "#f0a77d",
  },
  "285": {
    name: "285 Hz Repair",
    summary:
      "Claimed in sound-healing circles for restoration, recovery rituals, and body awareness. Scientific support for those claims is limited.",
    mode: "tone",
    frequency: 285,
    visual: "#d2a36d",
  },
  "396": {
    name: "396 Hz Release",
    summary:
      "A Solfeggio tone commonly described as releasing fear or guilt and supporting grounding meditation.",
    mode: "tone",
    frequency: 396,
    visual: "#a9d27f",
  },
  "417": {
    name: "417 Hz Change",
    summary:
      "Traditionally claimed to support transition, emotional clearing, and fresh-start practices.",
    mode: "tone",
    frequency: 417,
    visual: "#77d9ca",
  },
  "528": {
    name: "528 Hz Ease",
    summary:
      "A small pilot study explored 528 Hz music and found short-term changes in stress-related markers after brief listening.",
    mode: "tone",
    frequency: 528,
    visual: "#a9d27f",
  },
  "639": {
    name: "639 Hz Connection",
    summary:
      "A Solfeggio frequency commonly claimed for relationship harmony, compassion, and heart-centered listening.",
    mode: "tone",
    frequency: 639,
    visual: "#e58b72",
  },
  "741": {
    name: "741 Hz Clarity",
    summary:
      "Claimed for clear expression, problem solving, and cleansing rituals. Avoid treating detox claims as medical fact.",
    mode: "tone",
    frequency: 741,
    visual: "#77d9ca",
  },
  "852": {
    name: "852 Hz Intuition",
    summary:
      "A Solfeggio tone commonly claimed to support intuition, inner listening, and spiritual balance.",
    mode: "tone",
    frequency: 852,
    visual: "#8bb8ff",
  },
  "963": {
    name: "963 Hz Stillness",
    summary:
      "Often described as a crown-chakra or unity meditation tone. Best used as a contemplative sound, not a treatment.",
    mode: "tone",
    frequency: 963,
    visual: "#b9a1ff",
  },
  "111": {
    name: "111 Hz Reset",
    summary:
      "Used by some sound-healing practitioners for calm, focus, and body resonance. Evidence is mostly anecdotal.",
    mode: "tone",
    frequency: 111,
    visual: "#f0a77d",
  },
  "136": {
    name: "136.1 Hz Om Tone",
    summary:
      "Associated with the Om or Earth-year tone in some meditative tuning systems and often used for grounding rituals.",
    mode: "tone",
    frequency: 136.1,
    visual: "#e6bd68",
  },
  schumann: {
    name: "7.83 Hz Schumann Beat",
    summary:
      "The Schumann resonance is below ordinary hearing, so this uses a 7.83 Hz binaural beat approximation. Headphones required.",
    mode: "binaural",
    carrier: 220,
    beat: 7.83,
    visual: "#77d9ca",
  },
  alpha: {
    name: "Alpha Calm",
    summary:
      "A 10 Hz binaural beat aims at relaxed alertness. Use headphones so each ear receives its own tone.",
    mode: "binaural",
    carrier: 220,
    beat: 10,
    visual: "#77d9ca",
  },
  theta: {
    name: "Theta Drift",
    summary:
      "A 6 Hz binaural beat is commonly used for meditation and wind-down listening. Headphones recommended.",
    mode: "binaural",
    carrier: 220,
    beat: 6,
    visual: "#b9a1ff",
  },
  delta: {
    name: "Delta Rest",
    summary:
      "A 3 Hz binaural beat is often used in sleep-preparation tracks. Keep the volume low and comfortable.",
    mode: "binaural",
    carrier: 180,
    beat: 3,
    visual: "#8bb8ff",
  },
  gamma: {
    name: "40 Hz Gamma Focus",
    summary:
      "40 Hz auditory stimulation is an experimental research frequency. Use brief sessions and stop if it feels irritating.",
    mode: "pulse",
    frequency: 220,
    pulse: 40,
    visual: "#e58b72",
  },
  pink: {
    name: "Pink Noise Soft Masking",
    summary:
      "Pink noise lowers the intensity of higher frequencies, making a steady bed that many people find smoother than white noise.",
    mode: "noise",
    noise: "pink",
    visual: "#f0a77d",
  },
  brown: {
    name: "Brown Noise Deep Masking",
    summary:
      "Brown noise emphasizes lower frequencies for a deeper, warmer masking sound during focus or rest.",
    mode: "noise",
    noise: "brown",
    visual: "#d2a36d",
  },
};

const selectedName = document.querySelector("#selectedName");
const selectedSummary = document.querySelector("#selectedSummary");
const playButton = document.querySelector("#playButton");
const stopButton = document.querySelector("#stopButton");
const volumeControl = document.querySelector("#volume");
const timerControl = document.querySelector("#timer");
const timeLeft = document.querySelector("#timeLeft");
const customFrequency = document.querySelector("#customFrequency");
const customButton = document.querySelector("#customButton");
const presetCards = [...document.querySelectorAll(".preset")];
const canvas = document.querySelector("#waveCanvas");
const ctx = canvas.getContext("2d");
const loginTab = document.querySelector("#loginTab");
const signupTab = document.querySelector("#signupTab");
const authForm = document.querySelector("#authForm");
const authSubmit = document.querySelector("#authSubmit");
const authMessage = document.querySelector("#authMessage");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const passwordInput = document.querySelector("#passwordInput");
const rememberInput = document.querySelector("#rememberInput");
const continueButton = document.querySelector("#continueButton");

let selectedPreset = presets["432"];
let audioContext;
let masterGain;
let nodes = [];
let timerId;
let endAt = 0;
let isPlaying = false;
let animationTick = 0;
let authMode = "login";

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  loginTab.classList.toggle("active", !isSignup);
  signupTab.classList.toggle("active", isSignup);
  loginTab.setAttribute("aria-selected", String(!isSignup));
  signupTab.setAttribute("aria-selected", String(isSignup));
  document.querySelectorAll(".signup-only").forEach((field) => {
    field.classList.toggle("hidden", !isSignup);
  });
  nameInput.required = isSignup;
  passwordInput.autocomplete = isSignup ? "new-password" : "current-password";
  authSubmit.textContent = isSignup ? "Create account" : "Login";
  authMessage.textContent = "Demo account page: no password is saved or sent anywhere.";
}

function scrollToPlayer() {
  document.querySelector(".hero").scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleAuth(event) {
  event.preventDefault();
  const email = emailInput.value.trim();
  const name = nameInput.value.trim() || email.split("@")[0] || "listener";

  if (!email || passwordInput.value.length < 8) {
    authMessage.textContent = "Use a valid email and a password with at least 8 characters.";
    return;
  }

  if (rememberInput.checked) {
    localStorage.setItem("resonanceRoomListener", name);
  }

  authMessage.textContent =
    authMode === "signup"
      ? `Welcome, ${name}. Your demo account is ready for this device.`
      : `Welcome back, ${name}. Your listening room is ready.`;
  passwordInput.value = "";
  setTimeout(scrollToPlayer, 450);
}

function ensureAudio() {
  if (!audioContext) {
    audioContext = new AudioContext();
    masterGain = audioContext.createGain();
    masterGain.gain.value = Number(volumeControl.value);
    masterGain.connect(audioContext.destination);
  }
  return audioContext.resume();
}

function clearNodes() {
  nodes.forEach((node) => {
    try {
      if (typeof node.stop === "function") node.stop();
      node.disconnect();
    } catch (error) {
      // Audio nodes can already be stopped; disconnect best-effort is enough.
    }
  });
  nodes = [];
}

function createTone(frequency) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.value = 0.92;
  oscillator.connect(gain).connect(masterGain);
  oscillator.start();
  nodes.push(oscillator, gain);
}

function createBinaural(carrier, beat) {
  const merger = audioContext.createChannelMerger(2);
  const left = audioContext.createOscillator();
  const right = audioContext.createOscillator();
  const leftGain = audioContext.createGain();
  const rightGain = audioContext.createGain();
  left.frequency.value = carrier;
  right.frequency.value = carrier + beat;
  left.type = "sine";
  right.type = "sine";
  leftGain.gain.value = 0.72;
  rightGain.gain.value = 0.72;
  left.connect(leftGain).connect(merger, 0, 0);
  right.connect(rightGain).connect(merger, 0, 1);
  merger.connect(masterGain);
  left.start();
  right.start();
  nodes.push(left, right, leftGain, rightGain, merger);
}

function createPulse(frequency, pulse) {
  const oscillator = audioContext.createOscillator();
  const pulseOscillator = audioContext.createOscillator();
  const pulseGain = audioContext.createGain();
  const toneGain = audioContext.createGain();
  oscillator.type = "sine";
  pulseOscillator.type = "sine";
  oscillator.frequency.value = frequency;
  pulseOscillator.frequency.value = pulse;
  pulseGain.gain.value = 0.28;
  toneGain.gain.value = 0.44;
  pulseOscillator.connect(pulseGain).connect(toneGain.gain);
  oscillator.connect(toneGain).connect(masterGain);
  oscillator.start();
  pulseOscillator.start();
  nodes.push(oscillator, pulseOscillator, pulseGain, toneGain);
}

function createNoise(kind) {
  const bufferSize = audioContext.sampleRate * 2;
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let last = 0;

  for (let i = 0; i < bufferSize; i += 1) {
    const white = Math.random() * 2 - 1;
    if (kind === "pink") {
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    } else {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
  }

  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(masterGain);
  source.start();
  nodes.push(source);
}

async function play() {
  await ensureAudio();
  clearNodes();

  if (selectedPreset.mode === "tone") createTone(selectedPreset.frequency);
  if (selectedPreset.mode === "binaural") createBinaural(selectedPreset.carrier, selectedPreset.beat);
  if (selectedPreset.mode === "pulse") createPulse(selectedPreset.frequency, selectedPreset.pulse);
  if (selectedPreset.mode === "noise") createNoise(selectedPreset.noise);

  isPlaying = true;
  playButton.textContent = "Playing";
  startTimer();
}

function stop() {
  clearNodes();
  isPlaying = false;
  playButton.textContent = "Play";
  clearInterval(timerId);
  timerId = undefined;
  endAt = 0;
  timeLeft.textContent = "Stopped";
}

function startTimer() {
  clearInterval(timerId);
  const seconds = Number(timerControl.value);
  if (!seconds) {
    timeLeft.textContent = "Playing until stopped";
    return;
  }

  endAt = Date.now() + seconds * 1000;
  updateTimer();
  timerId = setInterval(updateTimer, 500);
}

function updateTimer() {
  const remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  timeLeft.textContent = `${minutes}:${seconds} remaining`;
  if (remaining <= 0) stop();
}

function selectPreset(key) {
  selectedPreset = presets[key];
  selectedName.textContent = selectedPreset.name;
  selectedSummary.textContent = selectedPreset.summary;
  presetCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.preset === key);
  });
  if (isPlaying) play();
}

function tuneCustom() {
  const frequency = Math.min(1000, Math.max(40, Number(customFrequency.value) || 432));
  customFrequency.value = frequency;
  selectedPreset = {
    name: `${frequency} Hz Custom Tone`,
    summary:
      "A custom pure sine tone. Choose a comfortable frequency and treat the session as mindful listening.",
    mode: "tone",
    frequency,
    visual: "#77d9ca",
  };
  selectedName.textContent = selectedPreset.name;
  selectedSummary.textContent = selectedPreset.summary;
  presetCards.forEach((card) => card.classList.remove("active"));
  if (isPlaying) play();
}

function draw() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  if (canvas.width !== Math.floor(rect.width * scale) || canvas.height !== Math.floor(rect.height * scale)) {
    canvas.width = Math.floor(rect.width * scale);
    canvas.height = Math.floor(rect.height * scale);
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(scale, scale);

  const width = rect.width;
  const height = rect.height;
  const color = selectedPreset.visual || "#77d9ca";
  const baseAmplitude = isPlaying ? 58 : 30;
  const speed = isPlaying ? 0.052 : 0.018;
  animationTick += speed;

  ctx.fillStyle = "rgba(10, 16, 18, 0.16)";
  ctx.fillRect(0, 0, width, height);

  for (let layer = 0; layer < 5; layer += 1) {
    ctx.beginPath();
    const yBase = height * (0.22 + layer * 0.14);
    const amplitude = baseAmplitude * (1 - layer * 0.1);
    for (let x = 0; x <= width; x += 8) {
      const wave =
        Math.sin(x * 0.011 + animationTick * (1.2 + layer * 0.24)) * amplitude +
        Math.cos(x * 0.023 - animationTick * (0.8 + layer * 0.14)) * amplitude * 0.28;
      const y = yBase + wave;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = layer % 2 === 0 ? color : "rgba(241, 244, 238, 0.72)";
    ctx.globalAlpha = 0.72 - layer * 0.09;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  ctx.globalAlpha = 0.95;
  ctx.fillStyle = color;
  ctx.font = "800 15px Inter, system-ui, sans-serif";
  ctx.fillText(isPlaying ? "Live signal" : "Signal idle", 26, height - 28);
  ctx.restore();

  requestAnimationFrame(draw);
}

presetCards.forEach((card) => {
  card.addEventListener("click", () => selectPreset(card.dataset.preset));
  card.tabIndex = 0;
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectPreset(card.dataset.preset);
    }
  });
});

loginTab.addEventListener("click", () => setAuthMode("login"));
signupTab.addEventListener("click", () => setAuthMode("signup"));
authForm.addEventListener("submit", handleAuth);
continueButton.addEventListener("click", scrollToPlayer);

const savedListener = localStorage.getItem("resonanceRoomListener");
if (savedListener) {
  authMessage.textContent = `Welcome back, ${savedListener}. Continue when you are ready.`;
}

playButton.addEventListener("click", play);
stopButton.addEventListener("click", stop);
customButton.addEventListener("click", tuneCustom);
timerControl.addEventListener("change", () => {
  if (isPlaying) startTimer();
});
volumeControl.addEventListener("input", () => {
  if (masterGain) masterGain.gain.value = Number(volumeControl.value);
});

draw();
