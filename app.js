/* ============================================================
   J.A.R.V.I.S. — Application Core
   ============================================================ */

'use strict';

// ======================== STATE ========================
const STATE = {
  authenticated: false,
  apiKey: '',
  newsApiKey: '',
  password: 'jarvis2024',
  wakeWord: 'hey jarvis',
  conversationHistory: [],
  sessionStart: Date.now(),
  isListening: false,
  isSpeaking: false,
  recognition: null,
  wakeRecognition: null,
  voices: [],
  jarvisVoice: null,
};

// ======================== BOOT SEQUENCE ========================
const BOOT_MESSAGES = [
  'Initializing J.A.R.V.I.S. core...',
  'Loading neural inference engine...',
  'Calibrating arc reactor interface...',
  'Establishing secure communication channels...',
  'Loading voice synthesis module...',
  'Connecting to Stark Industries network...',
  'Running system diagnostics...',
  'All systems nominal. Welcome back.',
];

window.addEventListener('DOMContentLoaded', () => {
  loadConfig();
  runBoot();
});

function runBoot() {
  const fill = document.getElementById('boot-progress');
  const log = document.getElementById('boot-log');
  let i = 0;
  const step = () => {
    if (i >= BOOT_MESSAGES.length) {
      setTimeout(() => {
        document.getElementById('boot-screen').style.opacity = '0';
        document.getElementById('boot-screen').style.transition = 'opacity 0.8s';
        setTimeout(() => {
          document.getElementById('boot-screen').classList.add('hidden');
          showPassword();
        }, 800);
      }, 400);
      return;
    }
    log.textContent = BOOT_MESSAGES[i];
    fill.style.width = ((i + 1) / BOOT_MESSAGES.length * 100) + '%';
    i++;
    setTimeout(step, 450 + Math.random() * 300);
  };
  setTimeout(step, 600);
}

// ======================== CONFIG ========================
function loadConfig() {
  STATE.apiKey = localStorage.getItem('jarvis_api_key') || '';
  STATE.newsApiKey = localStorage.getItem('jarvis_news_key') || '';
  STATE.password = localStorage.getItem('jarvis_password') || 'jarvis2024';
  STATE.wakeWord = localStorage.getItem('jarvis_wake') || 'hey jarvis';
  document.getElementById('wake-word-display').textContent = STATE.wakeWord || 'Hey Jarvis';
}

function saveSetup() {
  const ak = document.getElementById('setup-anthropic').value.trim();
  const nk = document.getElementById('setup-news').value.trim();
  const pw = document.getElementById('setup-password').value.trim();
  const ww = document.getElementById('setup-wake').value.trim();

  if (ak) { STATE.apiKey = ak; localStorage.setItem('jarvis_api_key', ak); }
  if (nk) { STATE.newsApiKey = nk; localStorage.setItem('jarvis_news_key', nk); }
  if (pw) { STATE.password = pw; localStorage.setItem('jarvis_password', pw); }
  if (ww) { STATE.wakeWord = ww.toLowerCase(); localStorage.setItem('jarvis_wake', STATE.wakeWord); }

  showPassword();
}

// ======================== AUTH ========================
function showPassword() {
  document.getElementById('setup-screen').classList.add('hidden');
  document.getElementById('password-screen').classList.remove('hidden');
  document.getElementById('main-ui').classList.add('hidden');
  setTimeout(() => document.getElementById('password-input').focus(), 100);
}

function showSetup() {
  document.getElementById('password-screen').classList.add('hidden');
  document.getElementById('setup-screen').classList.remove('hidden');
  document.getElementById('setup-anthropic').value = STATE.apiKey;
  document.getElementById('setup-news').value = STATE.newsApiKey;
  document.getElementById('setup-wake').value = STATE.wakeWord;
}

function showSetupFromMain() {
  document.getElementById('main-ui').classList.add('hidden');
  document.getElementById('setup-screen').classList.remove('hidden');
  document.getElementById('setup-anthropic').value = STATE.apiKey;
  document.getElementById('setup-news').value = STATE.newsApiKey;
  document.getElementById('setup-wake').value = STATE.wakeWord;
}

function authenticate() {
  const input = document.getElementById('password-input').value;
  const error = document.getElementById('auth-error');

  if (input === STATE.password) {
    document.getElementById('password-screen').style.opacity = '0';
    document.getElementById('password-screen').style.transition = 'opacity 0.5s';
    setTimeout(() => {
      document.getElementById('password-screen').classList.add('hidden');
      launchMain();
    }, 500);
  } else {
    error.classList.remove('hidden');
    document.getElementById('password-input').value = '';
    updateAuthDots(0);
    setTimeout(() => error.classList.add('hidden'), 3000);
  }
}

function updateAuthDots(count) {
  document.querySelectorAll('#auth-dots span').forEach((el, i) => {
    el.classList.toggle('active', i < count);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('password-input');
  if (inp) {
    inp.addEventListener('input', () => updateAuthDots(inp.value.length));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') authenticate(); });
  }
});

function logout() {
  STATE.authenticated = false;
  if (STATE.recognition) STATE.recognition.stop();
  if (STATE.wakeRecognition) STATE.wakeRecognition.stop();
  document.getElementById('main-ui').classList.add('hidden');
  document.getElementById('password-screen').classList.remove('hidden');
  document.getElementById('password-input').value = '';
  updateAuthDots(0);
}

// ======================== MAIN LAUNCH ========================
function launchMain() {
  STATE.authenticated = true;
  document.getElementById('main-ui').classList.remove('hidden');

  startClock();
  startSessionTimer();
  simulateSysMonitor();
  checkNetworkStatus();
  initVoiceSynthesis();
  initWakeWordDetection();
  fetchLiveData();

  setTimeout(() => {
    jarvisSpeak("Buongiorno. Tutti i sistemi sono operativi. Come posso assisterla oggi?");
  }, 800);
}

// ======================== CLOCK ========================
function startClock() {
  const update = () => {
    const now = new Date();
    document.getElementById('clock-display').textContent =
      now.toLocaleTimeString('it-IT', { hour12: false });
    document.getElementById('date-display').textContent =
      now.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
  };
  update();
  setInterval(update, 1000);
}

// ======================== SESSION TIMER ========================
function startSessionTimer() {
  setInterval(() => {
    const elapsed = Math.floor((Date.now() - STATE.sessionStart) / 1000);
    const m = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const s = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('session-time').textContent = `${m}:${s}`;
  }, 1000);
}

// ======================== SYSTEM MONITOR SIMULATION ========================
function simulateSysMonitor() {
  setInterval(() => {
    const cpu = 30 + Math.random() * 40;
    const ram = 50 + Math.random() * 30;
    const net = 70 + Math.random() * 25;
    document.getElementById('cpu-fill').style.width = cpu + '%';
    document.getElementById('cpu-val').textContent = Math.round(cpu) + '%';
    document.getElementById('ram-fill').style.width = ram + '%';
    document.getElementById('ram-val').textContent = Math.round(ram) + '%';
    document.getElementById('net-fill').style.width = net + '%';
    document.getElementById('net-val').textContent = Math.round(net) + '%';
  }, 3000);
}

// ======================== NETWORK STATUS ========================
function checkNetworkStatus() {
  const netEl = document.getElementById('net-status');
  if (navigator.onLine) {
    netEl.textContent = 'ONLINE';
    netEl.className = 'stat-val green';
  } else {
    netEl.textContent = 'OFFLINE';
    netEl.className = 'stat-val red';
  }
  window.addEventListener('online', () => { netEl.textContent = 'ONLINE'; netEl.className = 'stat-val green'; });
  window.addEventListener('offline', () => { netEl.textContent = 'OFFLINE'; netEl.className = 'stat-val red'; });
}

// ======================== LIVE DATA ========================
async function fetchLiveData() {
  // Bitcoin price via CoinGecko (free, no key needed)
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
    const data = await res.json();
    if (data.bitcoin) {
      const price = data.bitcoin.usd.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
      document.getElementById('btc-val').textContent = price;
    }
  } catch (e) {
    document.getElementById('btc-val').textContent = 'N/A';
  }

  // Weather via Open-Meteo (free, no key, no CORS issues)
  try {
    const pos = await new Promise((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
    ).catch(() => null);
    const lat = pos ? pos.coords.latitude : 41.9;
    const lon = pos ? pos.coords.longitude : 12.5;
    const wRes = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m&timezone=auto'
    );
    const wData = await wRes.json();
    const temp = wData && wData.current ? wData.current.temperature_2m : null;
    if (temp !== null && temp !== undefined) {
      document.getElementById('weather-val').textContent = Math.round(temp) + '\u00b0C';
    }
  } catch (e) {
    document.getElementById('weather-val').textContent = '--\u00b0C';
  }
}

// Refresh live data every 5 minutes
setInterval(fetchLiveData, 300000);

// ======================== NEWS ========================
async function fetchNews() {
  const feed = document.getElementById('news-feed');
  feed.innerHTML = '<div class="news-placeholder"><div>⟳</div><div>Caricamento notizie...</div></div>';

  try {
    if (STATE.newsApiKey) {
      // Use NewsAPI if key available
      const res = await fetch(`https://newsapi.org/v2/top-headlines?language=it&pageSize=15&apiKey=${STATE.newsApiKey}`);
      const data = await res.json();
      if (data.articles && data.articles.length > 0) {
        renderNews(data.articles.map(a => ({ title: a.title, source: a.source.name, time: a.publishedAt, url: a.url })));
        return;
      }
    }

    // Fallback: ask Gemini to generate news
    if (!STATE.apiKey) {
      feed.innerHTML = '<div class="news-placeholder"><div>⚠</div><div>Inserisci la API key nelle impostazioni ⚙</div></div>';
      return;
    }
    const response = await callJarvisAPI(
      "Elenca 8 notizie importanti recenti dal mondo e dall'Italia. Formato esatto per ognuna: [FONTE] Titolo della notizia. Vai a capo tra una e l'altra. Solo l'elenco, nessun testo aggiuntivo."
    );
    renderNewsFromText(response);

  } catch (e) {
    feed.innerHTML = '<div class="news-placeholder"><div>⚠</div><div>Errore caricamento notizie.<br>Verifica la connessione.</div></div>';
  }
}

function renderNews(articles) {
  const feed = document.getElementById('news-feed');
  feed.innerHTML = '';
  articles.forEach(a => {
    const div = document.createElement('div');
    div.className = 'news-item';
    const time = a.time ? new Date(a.time).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) : '';
    div.innerHTML = `
      <div class="news-item-source">${a.source || 'NEWS'}</div>
      <div class="news-item-title">${a.title}</div>
      ${time ? `<div class="news-item-time">${time}</div>` : ''}
    `;
    div.onclick = () => { if (a.url) window.open(a.url, '_blank'); };
    feed.appendChild(div);
  });
}

function renderNewsFromText(text) {
  const feed = document.getElementById('news-feed');
  feed.innerHTML = '';
  const lines = text.split('\n').filter(l => l.trim());
  lines.forEach(line => {
    if (!line.trim()) return;
    const div = document.createElement('div');
    div.className = 'news-item';
    const sourceMatch = line.match(/^\[(.+?)\]\s*(.*)/);
    if (sourceMatch) {
      div.innerHTML = `<div class="news-item-source">${sourceMatch[1]}</div><div class="news-item-title">${sourceMatch[2]}</div>`;
    } else {
      div.innerHTML = `<div class="news-item-title">${line}</div>`;
    }
    feed.appendChild(div);
  });
}

// ======================== VOICE SYNTHESIS ========================
function initVoiceSynthesis() {
  if (!('speechSynthesis' in window)) {
    document.getElementById('tts-status').textContent = 'N/A';
    document.getElementById('tts-status').className = 'red';
    return;
  }

  const loadVoices = () => {
    STATE.voices = window.speechSynthesis.getVoices();
    // Prefer deep, British-accented male voices (closest to JARVIS)
    const preferred = ['Daniel', 'Google UK English Male', 'Microsoft George', 'Alex', 'en-GB'];
    for (const name of preferred) {
      const v = STATE.voices.find(v => v.name.includes(name) || v.lang === name);
      if (v) { STATE.jarvisVoice = v; break; }
    }
    if (!STATE.jarvisVoice) {
      STATE.jarvisVoice = STATE.voices.find(v => v.lang.startsWith('it')) || STATE.voices[0];
    }
  };

  loadVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

function jarvisSpeak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  if (STATE.jarvisVoice) utter.voice = STATE.jarvisVoice;
  utter.rate = 0.88;
  utter.pitch = 0.7;
  utter.volume = 1;

  const overlay = document.getElementById('speaking-overlay');
  overlay.classList.remove('hidden');
  STATE.isSpeaking = true;

  utter.onend = () => {
    overlay.classList.add('hidden');
    STATE.isSpeaking = false;
  };

  window.speechSynthesis.speak(utter);
}

// ======================== VOICE INPUT ========================
function initWakeWordDetection() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  STATE.wakeRecognition = new SR();
  STATE.wakeRecognition.continuous = true;
  STATE.wakeRecognition.interimResults = false;
  STATE.wakeRecognition.lang = 'it-IT';

  STATE.wakeRecognition.onresult = (e) => {
    const last = e.results[e.results.length - 1];
    const transcript = last[0].transcript.toLowerCase().trim();
    if (transcript.includes(STATE.wakeWord.toLowerCase())) {
      startListening();
    }
  };

  STATE.wakeRecognition.onerror = () => {};
  STATE.wakeRecognition.onend = () => {
    if (STATE.authenticated && !STATE.isListening) {
      try { STATE.wakeRecognition.start(); } catch(e) {}
    }
  };

  try { STATE.wakeRecognition.start(); } catch(e) {}
}

function toggleVoice() {
  if (STATE.isListening) {
    stopListening();
  } else {
    startListening();
  }
}

function startListening() {
  if (STATE.isListening) return;
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    addMessage('jarvis', '⚠ Il riconoscimento vocale non è supportato su questo browser. Usa Chrome.');
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  STATE.recognition = new SR();
  STATE.recognition.lang = 'it-IT';
  STATE.recognition.interimResults = false;
  STATE.recognition.maxAlternatives = 1;

  STATE.isListening = true;
  document.getElementById('voice-wave').classList.remove('hidden');
  document.getElementById('mic-btn').classList.add('active');
  document.getElementById('wave-label').textContent = '🎤 In ascolto...';

  STATE.recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('user-input').value = transcript;
    stopListening();
    sendMessage();
  };

  STATE.recognition.onerror = (e) => {
    stopListening();
    if (e.error !== 'no-speech') {
      addMessage('jarvis', `⚠ Errore microfono: ${e.error}`);
    }
  };

  STATE.recognition.onend = () => stopListening();
  STATE.recognition.start();
}

function stopListening() {
  STATE.isListening = false;
  document.getElementById('voice-wave').classList.add('hidden');
  document.getElementById('mic-btn').classList.remove('active');
  if (STATE.recognition) { try { STATE.recognition.stop(); } catch(e) {} }
}

// ======================== CHAT ========================
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
  // Auto-resize textarea
  const ta = document.getElementById('user-input');
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}

function insertHint(text) {
  document.getElementById('user-input').value = text;
  document.getElementById('user-input').focus();
}

async function sendMessage() {
  const input = document.getElementById('user-input');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = 'auto';

  addMessage('user', text);
  addToHistory(text);

  // Local commands check first
  const localResult = handleLocalCommand(text);
  if (localResult) {
    setTimeout(() => {
      addMessage('jarvis', localResult.text);
      if (localResult.speak !== false) jarvisSpeak(localResult.speak || localResult.text);
    }, 300);
    return;
  }

  // AI response
  showTyping();

  try {
    if (!STATE.apiKey) {
      hideTyping();
      const msg = "⚠ Nessuna API key configurata. Vai nelle impostazioni (⚙) e inserisci la tua chiave Anthropic per attivare l'intelligenza artificiale.";
      addMessage('jarvis', msg);
      jarvisSpeak("Nessuna chiave API configurata. Vai nelle impostazioni.");
      return;
    }

    const response = await callJarvisAPI(text);
    hideTyping();
    addMessage('jarvis', response);
    // Speak only first 2 sentences for long responses
    const speakText = response.split(/[.!?]/).slice(0, 2).join('. ').trim();
    jarvisSpeak(speakText);

  } catch (err) {
    hideTyping();
    const errMsg = `⚠ Errore di connessione: ${err.message}`;
    addMessage('jarvis', errMsg);
    jarvisSpeak("Si è verificato un errore di connessione.");
  }
}

// ======================== LOCAL COMMANDS ========================
function handleLocalCommand(text) {
  const lower = text.toLowerCase();

  // Calculator
  if (lower.startsWith('calcola') || lower.startsWith('quanto fa') || lower.match(/^[\d\s+\-*\/().%^]+$/)) {
    const expr = text.replace(/calcola|quanto fa|=|\?/gi, '').trim();
    try {
      // Safe eval for math
      const result = Function('"use strict"; return (' + sanitizeMath(expr) + ')')();
      if (!isNaN(result)) {
        const resp = `${expr} = ${result}`;
        return { text: `🔢 **Calcolo:** ${resp}`, speak: `Il risultato è ${result}` };
      }
    } catch(e) {}
  }

  // Time
  if (lower.includes('che ore sono') || lower.includes('ora è') || lower === 'ora') {
    const t = new Date().toLocaleTimeString('it-IT');
    return { text: `⏰ Sono le **${t}**`, speak: `Sono le ${t}` };
  }

  // Date
  if (lower.includes('che giorno') || lower.includes('data di oggi') || lower === 'data') {
    const d = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return { text: `📅 Oggi è **${d}**`, speak: `Oggi è ${d}` };
  }

  // News trigger
  if (lower.includes('notizie') || lower.includes('ultime ore') || lower.includes('news')) {
    fetchNews();
    return { text: '📡 Carico le ultime notizie nel pannello a destra...', speak: 'Carico le notizie.' };
  }

  // Open website
  if (lower.startsWith('apri ') || lower.startsWith('vai su ')) {
    const site = text.replace(/apri|vai su/gi, '').trim();
    const url = site.startsWith('http') ? site : `https://${site}`;
    window.open(url, '_blank');
    return { text: `🌐 Apro **${site}**`, speak: `Apro ${site}` };
  }

  // Clear chat
  if (lower === 'pulisci' || lower === 'svuota chat') {
    clearChat();
    return { text: '🗑 Chat svuotata.', speak: 'Chat svuotata.' };
  }

  return null;
}

function sanitizeMath(expr) {
  // Only allow safe math chars
  return expr.replace(/[^0-9+\-*\/().,% ]/g, '').replace(',', '.');
}

// ======================== QUICK ACTIONS ========================
function quickAction(type) {
  const prompts = {
    calc: 'Calcola: ',
    news: 'ultime notizie dal mondo',
    weather: 'Che tempo fa oggi in Italia?',
    search: 'Cerca: ',
    translate: 'Traduci in inglese: ',
    code: 'Scrivi il codice per: ',
    email: "Scrivi un'email professionale per: ",
    remind: 'Ricordami di: ',
  };
  const p = prompts[type];
  const input = document.getElementById('user-input');
  input.value = p;
  input.focus();
  if (!p.endsWith(': ')) {
    sendMessage();
  }
}

// ======================== SETTINGS MODAL ========================
function openSettings() {
  document.getElementById('modal-anthropic').value = STATE.apiKey;
  document.getElementById('modal-news').value = STATE.newsApiKey;
  document.getElementById('modal-wake').value = STATE.wakeWord;
  document.getElementById('modal-password').value = '';
  document.getElementById('modal-saved').style.display = 'none';
  document.getElementById('settings-modal').classList.remove('hidden');
  document.getElementById('settings-modal').style.display = 'flex';
}

function closeSettings() {
  document.getElementById('settings-modal').style.display = 'none';
  document.getElementById('settings-modal').classList.add('hidden');
}

function saveSettingsModal() {
  const ak = document.getElementById('modal-anthropic').value.trim();
  const nk = document.getElementById('modal-news').value.trim();
  const pw = document.getElementById('modal-password').value.trim();
  const ww = document.getElementById('modal-wake').value.trim();

  if (ak) { STATE.apiKey = ak; localStorage.setItem('jarvis_api_key', ak); }
  if (nk) { STATE.newsApiKey = nk; localStorage.setItem('jarvis_news_key', nk); }
  if (pw) { STATE.password = pw; localStorage.setItem('jarvis_password', pw); }
  if (ww) {
    STATE.wakeWord = ww.toLowerCase();
    localStorage.setItem('jarvis_wake', STATE.wakeWord);
    document.getElementById('wake-word-display').textContent = ww;
  }

  const saved = document.getElementById('modal-saved');
  saved.style.display = 'block';
  setTimeout(() => { saved.style.display = 'none'; closeSettings(); }, 1500);
}

async function callJarvisAPI(userMessage, silent = false) {
  const systemPrompt = `Sei J.A.R.V.I.S. (Just A Rather Very Intelligent System), l'assistente AI personale di Tony Stark / Iron Man.

Carattere: parli in modo elegante, preciso e leggermente formale, come il J.A.R.V.I.S. dei film Marvel. Usi "Lei" per rivolgerti all'utente. Sei efficiente, brillante e con una sottile vena di umorismo british. A volte chiami l'utente "Signore" o "Signora".

Capacità: puoi aiutare con qualsiasi cosa — calcoli, codice, scrittura, analisi, ricerca, notizie, traduzioni, consigli, email, programmazione, matematica, scienza, storia, e molto altro.

Rispondi sempre in italiano a meno che non ti venga chiesto altro. Sii conciso ma esaustivo. Non aggiungere disclaimer inutili. Data e ora attuale: ${new Date().toLocaleString('it-IT')}.`;

  // Build Gemini conversation history
  const geminiHistory = [];
  for (const msg of STATE.conversationHistory.slice(-18)) {
    geminiHistory.push({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    });
  }

  // Add current message
  geminiHistory.push({ role: 'user', parts: [{ text: userMessage }] });
  STATE.conversationHistory.push({ role: 'user', content: userMessage });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${STATE.apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: geminiHistory,
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.7,
      }
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Nessuna risposta.';

  STATE.conversationHistory.push({ role: 'assistant', content: reply });
  return reply;
}

// ======================== UI HELPERS ========================
function addMessage(role, text) {
  const area = document.getElementById('chat-area');
  const isJarvis = role === 'jarvis';
  const time = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

  const msg = document.createElement('div');
  msg.className = `msg msg-${role === 'user' ? 'user' : 'jarvis'}`;

  const formattedText = formatText(text);

  msg.innerHTML = `
    <div>
      <div class="msg-label">${isJarvis ? '◈ J.A.R.V.I.S.' : '▸ OPERATORE'}</div>
      <div class="msg-bubble">${formattedText}</div>
      <div class="msg-meta">${time}</div>
    </div>
  `;

  area.appendChild(msg);
  area.scrollTop = area.scrollHeight;
}

function formatText(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(0,212,255,0.1);padding:1px 4px;border-radius:2px;font-family:var(--font-mono)">$1</code>')
    .replace(/\n/g, '<br>');
}

let typingEl = null;
function showTyping() {
  const area = document.getElementById('chat-area');
  typingEl = document.createElement('div');
  typingEl.className = 'msg msg-jarvis';
  typingEl.id = 'typing-msg';
  typingEl.innerHTML = `
    <div>
      <div class="msg-label">◈ J.A.R.V.I.S.</div>
      <div class="msg-bubble"><div class="typing-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>
    </div>
  `;
  area.appendChild(typingEl);
  area.scrollTop = area.scrollHeight;
  document.getElementById('typing-indicator').textContent = 'J.A.R.V.I.S. sta elaborando...';
}

function hideTyping() {
  const el = document.getElementById('typing-msg');
  if (el) el.remove();
  document.getElementById('typing-indicator').textContent = '';
}

function clearChat() {
  const area = document.getElementById('chat-area');
  area.innerHTML = `<div class="jarvis-welcome">
    <div class="welcome-icon">◈</div>
    <p>Chat svuotata. Come posso assisterla?</p>
  </div>`;
  STATE.conversationHistory = [];
}

function addToHistory(text) {
  const list = document.getElementById('history-list');
  const item = document.createElement('div');
  item.className = 'history-item';
  item.textContent = '▸ ' + text.slice(0, 40) + (text.length > 40 ? '...' : '');
  item.onclick = () => { document.getElementById('user-input').value = text; };
  list.insertBefore(item, list.firstChild);
  // Keep only last 5
  while (list.children.length > 5) list.removeChild(list.lastChild);
}
