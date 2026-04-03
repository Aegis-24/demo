// Aegis Threat Intelligence Prototype - Core Logic
// Simulates YOLOv8 detections, threat scoring, Gemini narration

let activeAlerts = [];
let maxScore = 0;
let cameraFeeds = ['a1', 'a2', 'b1', 'c1'];
let nextAlertId = 1;

class ThreatScorer {
  constructor() {
    this.weights = { camera: 0.4, audio: 0.25, iot: 0.2, time: 0.15 };
    this.zones = { 'Zone A': 1.0, 'Zone B': 1.5, 'Zone C': 1.2 }; // Multipliers
  }

  scoreEvent(event) {
    let base = 0;
    if (event.type === 'loitering') base += 0.8 * this.weights.camera;
    if (event.type === 'running' || event.type === 'crowd') base += 0.6 * this.weights.camera;
    if (event.type === 'door') base += 0.9 * this.weights.iot;
    if (event.type === 'audio') base += 0.75 * this.weights.audio;
    if (event.time === 'night') base += 0.9 * this.weights.time;

    const multiplier = this.zones[event.zone] || 1.0;
    return Math.min(1.0, base * multiplier);
  }

  getLevel(score) {
    if (score <= 0) return { level: 'SAFE', color: 'success' };
    if (score > 0.65) return { level: 'CRITICAL', color: 'danger' };
    if (score > 0.35) return { level: 'MEDIUM', color: 'warning' };
    return { level: 'LOW', color: 'success' };
  }
}

const scorer = new ThreatScorer();
const geminiMock = {
  narrate: (alert) => {
    const templates = {
      loitering: `Potential loitering threat in ${alert.zone}. Track ID #${alert.track} stationary for ${alert.duration || 'extended period'}.`,
      door: `Unauthorized access attempt in ${alert.zone}. Door sensor triggered ${alert.count || 1}x during ${alert.time || 'restricted hours'}.`,
      crowd: `Crowd surge detected in ${alert.zone}. Density increased ${(alert.density || 80)}% in 40 seconds.`,
      audio: `Audio anomaly in ${alert.zone}: ${(alert.sound || 'shouting')} at ${Math.round((alert.confidence ?? 0.72) * 100)}% confidence.`
    };
    return templates[alert.type] || 'Anomaly detected.';
  }
};

// Update timestamp
function updateTime() {
  document.getElementById('timestamp').textContent = new Date().toLocaleTimeString();
}
setInterval(updateTime, 1000);

// Simulate camera feeds
function updateCameras() {
  cameraFeeds.forEach(cam => {
    const video = document.getElementById(`video-${cam}`);
    const status = document.getElementById(`status-${cam}`);
    video.textContent = Math.random() > 0.7 ? 'PERSON DETECTED' : 'SCANNING';
    if (activeAlerts.some(a => a.cam === cam)) {
      status.textContent = 'ALERT';
      status.parentElement.classList.add('alert');
    } else {
      status.textContent = 'CLEAR';
      status.parentElement.classList.remove('alert');
    }
  });
}
setInterval(updateCameras, 2000);

// Add alert
function addAlert(event) {
  const score = scorer.scoreEvent(event);
  const level = scorer.getLevel(score);
  const track = event.track || Math.floor(Math.random() * 100);

  const alert = {
    id: nextAlertId++,
    event,
    score,
    level: level.level,
    color: level.color,
    message: geminiMock.narrate(event),
    cam: event.cam || 'b1',
    timestamp: new Date().toLocaleTimeString(),
    track
  };

  activeAlerts.push(alert);
  maxScore = Math.max(...activeAlerts.map(activeAlert => activeAlert.score), 0);
  renderAlerts();
  updateThreatMeter();
  updateGemini(alert);
}

// Render alerts
function renderAlerts() {
  const container = document.getElementById('alerts');
  if (!activeAlerts.length) {
    container.innerHTML = '<div class="empty-state">No active alerts. Use the simulator to trigger an incident.</div>';
    return;
  }

  container.innerHTML = activeAlerts.map(a => `
    <div class="alert ${a.level.toLowerCase()}">
      <div class="alert-header">
        <span class="alert-level ${a.color}">${a.level}</span>
        <span class="alert-score">${a.score.toFixed(2)}</span>
      </div>
      <div class="alert-text">${a.message}</div>
      <div style="font-size:0.8rem;color:var(--text-dim);margin-top:0.5rem">${a.timestamp} · ${a.event.zone} · Track #${a.track}</div>
    </div>
  `).join('');
}

// Update threat meter
function updateThreatMeter() {
  const meterLevel = scorer.getLevel(maxScore);
  document.getElementById('max-score').textContent = maxScore.toFixed(2);
  document.getElementById('score-fill').style.width = `${maxScore * 100}%`;
  document.getElementById('score-level').textContent = meterLevel.level;
  document.getElementById('score-level').className = `score-level ${meterLevel.color}`;
}

// Update Gemini output
function updateGemini(alert) {
  document.getElementById('gemini-output').textContent = `
Threat Analysis:
${alert.message}

Score Factors:
- ${alert.event.type.toUpperCase()}: ${alert.score.toFixed(2)}
- Zone Multiplier: ${scorer.zones[alert.event.zone] || 1.0}x

Recommended Action: Monitor ${alert.event.zone} closely. Patrol if score > 0.7.
  `.trim();
}

// Simulate events
function simulateEvent(type, zone) {
  const event = {
    type,
    zone,
    time: Math.random() > 0.5 ? 'night' : 'day',
    cam: zone === 'Zone A' ? (type === 'crowd' ? 'a2' : 'a1') : zone === 'Zone B' ? 'b1' : 'c1',
    track: 40 + Math.floor(Math.random() * 60)
  };
  if (type === 'loitering') event.duration = '6min';
  if (type === 'door') event.count = 2;
  if (type === 'crowd') event.density = 89;
  if (type === 'audio') { event.sound = 'shouting'; event.confidence = 0.72; }

  addAlert(event);
}

// Clear
function clearAlerts() {
  activeAlerts = [];
  maxScore = 0;
  renderAlerts();
  updateThreatMeter();
  document.getElementById('gemini-output').textContent = 'Alerts cleared. System monitoring...';
}

// Auto-simulate occasional events
setInterval(() => {
  if (Math.random() < 0.1) simulateEvent('crowd', 'Zone A');
}, 15000);

// Init
updateTime();
renderAlerts();
updateThreatMeter();
updateCameras();
