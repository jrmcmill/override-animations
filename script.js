const throttleReasons = [
  {
    id: "throttle-2",
    category: "Throttle",
    code: "2",
    name: "Uphill Grade / Hill Climb Compensation",
    summary: "As grade rises and speed falls under load, driver adds throttle to sustain hill-climb momentum.",
    points: [
      "Uphill grade increase near override",
      "Speed dips, then recovers",
      "Strong throttle at override"
    ],
    p: { baseGap: 120, preGapDelta: -10, postGapDelta: 8, baseSpeed: 106, preSpeedDelta: -20, postSpeedDelta: 16, relPreStart: 5, relPreEnd: 10, relPostDelta: -3, accelBase: 8, accelPeak: 70, accelPost: 22, brakeBase: 2, brakePeak: 0, brakePost: 0, yawAmp: 1.0, yawFreq: 1.1, yawBias: 0, laneShift: 1, gradeBase: 1.5, gradeAmp: 3.2 }
  },
  {
    id: "throttle-3",
    category: "Throttle",
    code: "3",
    name: "Aggressive Acceleration / Passing",
    summary: "High pedal demand produces rapid acceleration for a forceful pass.",
    points: [
      "Fast lane-change style overtake",
      "Strong post-override speed gain",
      "Large accelerator demand"
    ],
    p: { baseGap: 178, preGapDelta: -6, postGapDelta: 22, baseSpeed: 96, preSpeedDelta: 2, postSpeedDelta: 21, relPreStart: 11, relPreEnd: 20, relPostDelta: -2, accelBase: 32, accelPeak: 52, accelPost: 28, brakeBase: 1, brakePeak: 0, brakePost: 0, yawAmp: 1.3, yawFreq: 1.2, yawBias: 0, laneShift: 7, gradeBase: 0.0, gradeAmp: 0.5 }
  },
  {
    id: "throttle-4",
    category: "Throttle",
    code: "4",
    name: "Sharp Lateral Maneuver / Merge",
    summary: "Override during steering-intensive merge or lane-change movement.",
    points: [
      "High yaw variation",
      "Strong lateral motion",
      "Throttle to maintain momentum"
    ],
    p: { baseGap: 112, preGapDelta: -8, postGapDelta: 12, baseSpeed: 86, preSpeedDelta: -4, postSpeedDelta: 7, relPreStart: 4, relPreEnd: 9, relPostDelta: -2, accelBase: 10, accelPeak: 48, accelPost: 12, brakeBase: 3, brakePeak: 0, brakePost: 0, yawAmp: 5.6, yawFreq: 2.1, yawBias: 0.2, laneShift: 20, gradeBase: 0.2, gradeAmp: 1.0 }
  },
  {
    id: "throttle-5",
    category: "Throttle",
    code: "5",
    name: "Moderate Passing / Overtake",
    summary: "Controlled acceleration to pass slower traffic.",
    points: [
      "Moderate overtake path",
      "Smooth speed increase",
      "Lower aggression than Cluster 3"
    ],
    p: { baseGap: 138, preGapDelta: -10, postGapDelta: 16, baseSpeed: 101, preSpeedDelta: 1, postSpeedDelta: 12, relPreStart: 8, relPreEnd: 14, relPostDelta: -3, accelBase: 17, accelPeak: 43, accelPost: 20, brakeBase: 1, brakePeak: 0, brakePost: 0, yawAmp: 1.5, yawFreq: 1.1, yawBias: 0, laneShift: 9, gradeBase: 0.2, gradeAmp: 0.8 }
  }
];

const brakeReasons = [
  {
    id: "brake-cipv-closing-reactive",
    category: "Braking",
    code: "cipv_closing_reactive",
    name: "CIPV Closing Reactive",
    summary: "Lead vehicle closes quickly, triggering reactive braking.",
    points: ["Rapid closing", "Brake pulse at override", "Gap recovery"],
    p: { baseGap: 84, preGapDelta: -18, postGapDelta: 20, baseSpeed: 90, preSpeedDelta: -3, postSpeedDelta: -8, relPreStart: 10, relPreEnd: 16, relPostDelta: -12, accelBase: 4, accelPeak: -2, accelPost: -2, brakeBase: 4, brakePeak: 62, brakePost: 22, yawAmp: 1.0, yawFreq: 1.0, yawBias: 0, laneShift: 2, gradeBase: 0.2, gradeAmp: 0.6 }
  },
  {
    id: "brake-cipv-decelerating-ahead",
    category: "Braking",
    code: "cipv_decelerating_ahead",
    name: "CIPV Decelerating Ahead",
    summary: "Lead vehicle decelerates ahead and ego brakes to preserve spacing.",
    points: ["Lead decel signature", "Controlled brake response", "Spacing preserved"],
    p: { baseGap: 96, preGapDelta: -13, postGapDelta: 16, baseSpeed: 92, preSpeedDelta: -4, postSpeedDelta: -10, relPreStart: 8, relPreEnd: 14, relPostDelta: -10, accelBase: 4, accelPeak: -1, accelPost: -2, brakeBase: 5, brakePeak: 56, brakePost: 19, yawAmp: 0.9, yawFreq: 1.0, yawBias: 0, laneShift: 2, gradeBase: 0.1, gradeAmp: 0.7 }
  },
  {
    id: "brake-hard-brake-traffic-deceleration",
    category: "Braking",
    code: "hard_brake_traffic_deceleration",
    name: "Hard Brake Traffic Deceleration",
    summary: "Abrupt traffic slowdown causes a strong brake override.",
    points: ["High brake demand", "Rapid speed reduction", "Sharp TTC recovery"],
    p: { baseGap: 72, preGapDelta: -24, postGapDelta: 24, baseSpeed: 89, preSpeedDelta: -6, postSpeedDelta: -17, relPreStart: 12, relPreEnd: 21, relPostDelta: -16, accelBase: 3, accelPeak: -2, accelPost: -2, brakeBase: 6, brakePeak: 78, brakePost: 28, yawAmp: 1.2, yawFreq: 1.2, yawBias: 0, laneShift: 2, gradeBase: 0.0, gradeAmp: 0.7 }
  },
  {
    id: "brake-steep-downgrade-engine-brake",
    category: "Braking",
    code: "steep_downgrade_engine_brake",
    name: "Steep Downgrade Engine Brake",
    summary: "Pronounced downhill condition triggers stronger braking to control speed.",
    points: ["Steep negative grade", "Pre-override speed gain tendency", "Brake controls descent"],
    p: { baseGap: 132, preGapDelta: -4, postGapDelta: 8, baseSpeed: 94, preSpeedDelta: 12, postSpeedDelta: -24, relPreStart: 6, relPreEnd: 12, relPostDelta: -9, accelBase: 6, accelPeak: -4, accelPost: -3, brakeBase: 4, brakePeak: 66, brakePost: 28, yawAmp: 0.9, yawFreq: 1.0, yawBias: 0, laneShift: 2, gradeBase: -3.0, gradeAmp: 4.0 }
  }
];

const reasons = [...throttleReasons, ...brakeReasons];

const canvas = document.getElementById("sceneCanvas");
const ctx = canvas.getContext("2d");
const throttleList = document.getElementById("throttleReasonList");
const brakeList = document.getElementById("brakeReasonList");
const reasonSelect = document.getElementById("reasonSelect");
const activeTitle = document.getElementById("activeReasonTitle");
const activeSummary = document.getElementById("activeReasonSummary");
const keyPoints = document.getElementById("keyPoints");
const pauseButton = document.getElementById("pauseButton");

const cycleSeconds = 8;
const overrideSecond = 4;
let activeId = reasons[0].id;
let isPaused = false;
let pauseStamp = 0;
let timeOffset = 0;

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function easeInOut(t) { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); }
function pulse(x, center, sigma) { const d = x - center; return Math.exp(-(d * d) / (2 * sigma * sigma)); }
function mapRange(v, a, b, c, d) { return c + (d - c) * clamp((v - a) / (b - a), 0, 1); }
function findReason(id) { return reasons.find((reason) => reason.id === id) || reasons[0]; }

function getScenarioProfile(id) {
  const map = {
    "throttle-2": { type: "hill-climb", showLead: false, tag: "HILL CLIMB" },
    "throttle-3": { type: "pass-aggressive", showLead: true, tag: "AGGRESSIVE PASS" },
    "throttle-4": { type: "merge", showLead: true, tag: "AGGRESSIVE MERGE" },
    "throttle-5": { type: "pass-moderate", showLead: true, tag: "MODERATE OVERTAKE" },
    "brake-cipv-closing-reactive": { type: "cipv-closing", showLead: true, tag: "CIPV CLOSING" },
    "brake-cipv-decelerating-ahead": { type: "cipv-decel", showLead: true, tag: "LEAD DECELERATION" },
    "brake-hard-brake-traffic-deceleration": { type: "hard-brake", showLead: true, tag: "HARD BRAKE EVENT" },
    "brake-steep-downgrade-engine-brake": { type: "downgrade", showLead: false, tag: "STEEP DOWNGRADE" }
  };
  return map[id] || { type: "default", showLead: false, tag: "OVERRIDE" };
}

function buildSelect() {
  const tg = document.createElement("optgroup");
  tg.label = "Throttle";
  throttleReasons.forEach((reason) => {
    const option = document.createElement("option");
    option.value = reason.id;
    option.textContent = `${reason.code} - ${reason.name}`;
    tg.appendChild(option);
  });

  const bg = document.createElement("optgroup");
  bg.label = "Braking";
  brakeReasons.forEach((reason) => {
    const option = document.createElement("option");
    option.value = reason.id;
    option.textContent = `${reason.code} - ${reason.name}`;
    bg.appendChild(option);
  });

  reasonSelect.append(tg, bg);
}

function createReasonButton(reason) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "reason-btn";
  button.dataset.reasonId = reason.id;
  button.setAttribute("role", "listitem");
  button.innerHTML = `<span class="reason-code">${reason.code}</span><span class="reason-name">${reason.name}</span>`;
  button.addEventListener("click", () => setActiveReason(reason.id));
  return button;
}

function renderReasonLists() {
  throttleList.innerHTML = "";
  brakeList.innerHTML = "";
  throttleReasons.forEach((reason) => throttleList.appendChild(createReasonButton(reason)));
  brakeReasons.forEach((reason) => brakeList.appendChild(createReasonButton(reason)));
}

function updateActiveCards() {
  document.querySelectorAll(".reason-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.reasonId === activeId);
  });
}

function setActiveReason(id) {
  activeId = id;
  reasonSelect.value = id;
  const reason = findReason(id);
  activeTitle.textContent = `${reason.category}: ${reason.name}`;
  activeSummary.textContent = reason.summary;
  keyPoints.innerHTML = "";
  reason.points.forEach((point) => {
    const node = document.createElement("div");
    node.className = "key-point";
    node.textContent = point;
    keyPoints.appendChild(node);
  });
  updateActiveCards();
}

function computeState(reason, seconds) {
  const p = ((seconds % cycleSeconds) + cycleSeconds) % cycleSeconds;
  const before = easeInOut(clamp(p / overrideSecond, 0, 1));
  const after = easeInOut(clamp((p - overrideSecond) / (cycleSeconds - overrideSecond), 0, 1));
  const around = pulse(p, overrideSecond, 0.5);

  const speedKph = reason.p.baseSpeed + reason.p.preSpeedDelta * before + reason.p.postSpeedDelta * after;
  const relKph = reason.p.relPreStart + (reason.p.relPreEnd - reason.p.relPreStart) * before + reason.p.relPostDelta * after;
  const gapM = reason.p.baseGap + reason.p.preGapDelta * before + reason.p.postGapDelta * after;

  const accelPct = clamp(reason.p.accelBase + reason.p.accelPeak * around + reason.p.accelPost * after, 0, 100);
  const brakePct = clamp(reason.p.brakeBase + reason.p.brakePeak * around + reason.p.brakePost * after, 0, 100);

  const yawDegPerSec = reason.p.yawBias + reason.p.yawAmp * Math.sin((p / cycleSeconds) * Math.PI * 2 * reason.p.yawFreq) * (0.4 + around * 0.6);
  const gradePct = reason.p.gradeBase + reason.p.gradeAmp * Math.sin(((p - overrideSecond) / cycleSeconds) * Math.PI * 2);

  const closingMps = relKph / 3.6;
  const ttcSeconds = closingMps > 0.6 ? gapM / closingMps : 99;

  return { p, before, after, around, speedKph, relKph, gapM, accelPct, brakePct, yawDegPerSec, gradePct, ttcSeconds };
}

function drawRoadway(seconds, state, profile) {
  const w = canvas.width;
  const h = canvas.height;
  const roadY = h * 0.48;
  const roadH = h * 0.34;
  const hillShift = mapRange(state.gradePct, -5.5, 5.5, 26, -26);

  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#3f3f43";
  ctx.fillRect(0, roadY - roadH / 2 + hillShift * 0.12, w, roadH);

  ctx.fillStyle = "#5f6c5f";
  ctx.fillRect(0, roadY - roadH / 2 - 28, w, 28);
  ctx.fillRect(0, roadY + roadH / 2, w, 32);

  if (profile.type === "hill-climb" || profile.type === "downgrade") {
    const slope = profile.type === "hill-climb" ? -0.11 : 0.11;
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-20, roadY + hillShift * 0.3);
    ctx.lineTo(w + 20, roadY + hillShift * 0.3 + slope * w);
    ctx.stroke();
  }

  const curve = 0;
  const lane1 = roadY - roadH * 0.18 + hillShift * 0.2 + curve;
  const lane2 = roadY + roadH * 0.18 + hillShift * 0.2 - curve;
  const dashSpacing = 68;
  const dashLen = 36;
  const dashOffset = (seconds * 38) % dashSpacing;

  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 4;
  [lane1, lane2].forEach((y) => {
    ctx.beginPath();
    for (let x = -dashOffset; x < w + dashLen; x += dashSpacing) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + dashLen, y);
    }
    ctx.stroke();
  });

  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, roadY - roadH / 2 + hillShift * 0.12, w, roadH);

  const timelineY = h - 26;
  const timelineX = 18;
  const timelineW = w - 36;
  const progress = state.p / cycleSeconds;

  ctx.fillStyle = "rgba(13,27,42,0.28)";
  ctx.fillRect(timelineX, timelineY, timelineW, 8);
  ctx.fillStyle = "#e07a2f";
  ctx.fillRect(timelineX, timelineY, timelineW * progress, 8);

  const overrideX = timelineX + timelineW * (overrideSecond / cycleSeconds);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(overrideX - 1, timelineY - 5, 3, 18);
}

function drawTruck(x, y, color, label) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.roundRect(-42, -16, 64, 32, 6);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(20, -13, 20, 26, 5);
  ctx.fillStyle = "#f5f8fb";
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#182430";
  ctx.fillRect(24, -9, 12, 9);

  ctx.fillStyle = "#171b21";
  ctx.beginPath();
  ctx.arc(-20, 17, 6, 0, Math.PI * 2);
  ctx.arc(4, 17, 6, 0, Math.PI * 2);
  ctx.arc(24, 17, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(13,27,42,0.85)";
  ctx.font = "600 11px IBM Plex Mono";
  ctx.fillText(label, -34, -22);

  ctx.restore();
}

function drawGauge(x, y, label, value, color) {
  const width = 110;
  const height = 10;
  ctx.fillStyle = "rgba(13,27,42,0.2)";
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width * clamp(value / 100, 0, 1), height);
  ctx.fillStyle = "#0d1b2a";
  ctx.font = "12px IBM Plex Mono";
  ctx.fillText(`${label} ${value.toFixed(0)}%`, x, y - 4);
}

function drawHud(state) {
  const x = 18;
  const y = 22;

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillRect(x, y, 282, 164);
  ctx.strokeStyle = "rgba(13,27,42,0.2)";
  ctx.strokeRect(x, y, 282, 164);

  ctx.fillStyle = "#0d1b2a";
  ctx.font = "600 12px IBM Plex Mono";
  ctx.fillText(`Speed: ${state.speedKph.toFixed(1)} km/h`, x + 12, y + 22);
  ctx.fillText(`Rel speed: ${state.relKph.toFixed(1)} km/h`, x + 12, y + 42);
  ctx.fillText(`Gap: ${state.gapM.toFixed(1)} m`, x + 12, y + 62);
  ctx.fillText(`Yaw: ${state.yawDegPerSec.toFixed(2)} deg/s`, x + 12, y + 82);
  ctx.fillText(`Grade: ${state.gradePct.toFixed(2)} %`, x + 12, y + 102);
  ctx.fillText(`TTC: ${state.ttcSeconds > 98 ? ">98" : state.ttcSeconds.toFixed(1)} s`, x + 12, y + 122);

  drawGauge(x + 12, y + 138, "Accel", state.accelPct, "#3ba75f");
  drawGauge(x + 140, y + 138, "Brake", state.brakePct, "#c44536");
}

function drawScene(seconds) {
  const reason = findReason(activeId);
  const profile = getScenarioProfile(reason.id);
  const state = computeState(reason, seconds);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawRoadway(seconds, state, profile);

  const egoX = canvas.width * 0.34;
  const baseY = canvas.height * 0.48;
  const hillLift = mapRange(state.gradePct, -6, 6, 22, -22);
  const laneTop = baseY - 48;
  const laneBottom = baseY + 48;
  const roadTop = baseY - 64;
  const roadBottom = baseY + 64;
  const laneMotion = reason.p.laneShift * Math.sin((seconds - overrideSecond) * 1.4) * (state.around + state.after * 0.6);
  const yawShift = state.yawDegPerSec * 0.55;

  let egoY = laneBottom + hillLift + laneMotion * 0.28 + yawShift;
  let traffic = [];

  if (profile.type === "hill-climb") {
    egoY = laneBottom + hillLift * 1.15 + yawShift * 0.2;
  }

  if (profile.type === "downgrade") {
    egoY = laneBottom + hillLift * 0.78 + yawShift * 0.1;
  }

  if (profile.type === "pass-aggressive" || profile.type === "pass-moderate") {
    const passAgg = profile.type === "pass-aggressive";
    const start = overrideSecond - 0.45;
    const apex = overrideSecond + (passAgg ? 0.9 : 1.3);
    const goOut = easeInOut(clamp((state.p - start) / (apex - start), 0, 1));
    const laneBlend = goOut;

    egoY = laneBottom - (laneBottom - laneTop) * laneBlend + laneMotion * 0.2 + yawShift * 0.2;

    const leadBaseX = egoX + (passAgg ? 165 : 155);
    const passGain = passAgg ? 260 : 170;
    const leadX = leadBaseX - goOut * passGain - state.after * (passAgg ? 38 : 24);

    traffic.push({ x: leadX, y: laneBottom + hillLift * 0.7, label: "TRAFFIC TRUCK", color: "#3b9dbf" });
  }

  if (profile.type === "merge") {
    const mergeIn = easeInOut(clamp((state.p - (overrideSecond - 0.7)) / 1.1, 0, 1));
    egoY = laneTop + (laneBottom - laneTop) * mergeIn;

    const frontX = egoX + 225 - mergeIn * 12;
    const rearX = egoX - 165 + mergeIn * 14;
    traffic.push({ x: frontX, y: laneBottom + hillLift * 0.6, label: "FRONT TRAFFIC", color: "#3b9dbf" });
    traffic.push({ x: rearX, y: laneBottom + hillLift * 0.6, label: "REAR TRAFFIC", color: "#4aa6c6" });
  }

  if (profile.type === "cipv-closing") {
    const leadX = egoX + mapRange(state.gapM, 50, 170, 92, 255);
    egoY = laneBottom + laneMotion * 0.15 + yawShift * 0.2;
    traffic.push({ x: leadX, y: laneBottom + hillLift * 0.6, label: "CIPV", color: "#3b9dbf" });
  }

  if (profile.type === "cipv-decel") {
    const leadBrake = easeInOut(clamp((state.p - (overrideSecond - 0.45)) / 1.2, 0, 1));
    const leadX = egoX + mapRange(state.gapM, 60, 180, 112, 280) - leadBrake * 36;
    egoY = laneBottom + laneMotion * 0.1 + yawShift * 0.2;
    traffic.push({ x: leadX, y: laneBottom + hillLift * 0.55, label: "DECELERATING LEAD", color: "#3b9dbf" });
  }

  if (profile.type === "hard-brake") {
    const frontClose = mapRange(state.gapM, 50, 180, 86, 250);
    const truck1X = egoX + frontClose;
    const truck2X = truck1X + 118;
    egoY = laneBottom + laneMotion * 0.06 + yawShift * 0.2;
    traffic.push({ x: truck1X, y: laneBottom + hillLift * 0.55, label: "TRAFFIC 1", color: "#3b9dbf" });
    traffic.push({ x: truck2X, y: laneBottom + hillLift * 0.55, label: "TRAFFIC 2", color: "#4aa6c6" });
  }

  egoY = clamp(egoY, roadTop, roadBottom);
  drawTruck(egoX, egoY, "#e07a2f", "EGO TRUCK");

  traffic.forEach((truck) => {
    const drawY = clamp(truck.y, roadTop, roadBottom);
    if (truck.x < canvas.width - 40 && truck.x > -80) {
      drawTruck(truck.x, drawY, truck.color, truck.label);
    }
  });

  if (profile.type === "hard-brake" && state.around > 0.35) {
    ctx.strokeStyle = "rgba(196,69,54,0.78)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(egoX - 52, egoY + 6);
    ctx.lineTo(egoX - 86, egoY + 14);
    ctx.moveTo(egoX - 52, egoY + 14);
    ctx.lineTo(egoX - 90, egoY + 24);
    ctx.stroke();
  }

  if (profile.type === "cipv-decel" && state.around > 0.32 && traffic.length > 0) {
    const lead = traffic[0];
    ctx.strokeStyle = "rgba(196,69,54,0.72)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lead.x - 50, lead.y + 6);
    ctx.lineTo(lead.x - 74, lead.y + 12);
    ctx.moveTo(lead.x - 50, lead.y + 14);
    ctx.lineTo(lead.x - 78, lead.y + 20);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = "600 12px IBM Plex Mono";
  ctx.fillText(profile.tag, canvas.width * 0.55, 44);

  if (state.around > 0.55) {
    ctx.fillStyle = "rgba(224,122,47,0.22)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0d1b2a";
    ctx.font = "700 14px IBM Plex Mono";
    ctx.fillText("OVERRIDE MOMENT", canvas.width * 0.5 - 72, 28);
  }

  drawHud(state);
}

function animate(timestampMs) {
  if (isPaused) {
    requestAnimationFrame(animate);
    return;
  }

  if (!timeOffset) {
    timeOffset = timestampMs;
  }

  drawScene((timestampMs - timeOffset) / 1000);
  requestAnimationFrame(animate);
}

pauseButton.addEventListener("click", () => {
  isPaused = !isPaused;
  pauseButton.textContent = isPaused ? "Resume" : "Pause";
  pauseButton.setAttribute("aria-pressed", String(isPaused));
  if (isPaused) {
    pauseStamp = performance.now();
  } else {
    timeOffset += performance.now() - pauseStamp;
  }
});

reasonSelect.addEventListener("change", (event) => setActiveReason(event.target.value));

buildSelect();
renderReasonLists();
setActiveReason(activeId);
requestAnimationFrame(animate);
