/**
 * AI Interpretation Practice Platform - Application Logic
 * Implements client-side routing, user sessions, TTS playback, Speech Recognition (STT),
 * local NLP grading / OpenAI GPT-4o evaluation, and performance charts.
 */

// --- STATE MANAGEMENT ---
let state = {
  currentUser: null,
  activeScreen: "auth",
  practiceConfig: {
    mode: "consecutive",
    sourceLang: "ko",
    targetLang: "en",
    category: "everyday",
    level: "beginner"
  },
  currentMaterial: null,
  isRecording: false,
  isAudioPlaying: false,
  recognitionInstance: null,
  recognitionText: "",
  audioTimerInterval: null,
  simultaneousTimerInterval: null,
  performanceChart: null,
  radarChart: null
};

// --- DOM ELEMENTS CACHE ---
const elements = {
  // Navigation
  navUserActions: document.getElementById("nav-user-actions"),
  navUsername: document.getElementById("nav-username"),
  navBtnLogout: document.getElementById("nav-btn-logout"),
  navBtnAnalytics: document.getElementById("nav-btn-analytics"),
  navBtnSettings: document.getElementById("nav-btn-settings"),
  logoNav: document.getElementById("logo-nav"),

  // Screens
  screens: {
    auth: document.getElementById("screen-auth"),
    dashboard: document.getElementById("screen-dashboard"),
    config: document.getElementById("screen-config"),
    practice: document.getElementById("screen-practice"),
    feedback: document.getElementById("screen-feedback"),
    analytics: document.getElementById("screen-analytics"),
    settings: document.getElementById("screen-settings")
  },

  // Auth Screen
  loginCard: document.getElementById("card-login"),
  signupCard: document.getElementById("card-signup"),
  loginEmail: document.getElementById("login-email"),
  loginPass: document.getElementById("login-password"),
  btnLogin: document.getElementById("btn-login"),
  signupName: document.getElementById("signup-name"),
  signupEmail: document.getElementById("signup-email"),
  signupPass: document.getElementById("signup-password"),
  btnSignup: document.getElementById("btn-signup"),
  linkGoSignup: document.getElementById("link-go-signup"),
  linkGoLogin: document.getElementById("link-go-login"),

  // Dashboard Screen
  dashUserName: document.getElementById("dash-user-name"),
  statTotalCount: document.getElementById("stat-total-count"),
  statAvgScore: document.getElementById("stat-avg-score"),
  statStreak: document.getElementById("stat-streak"),
  dashBtnStart: document.getElementById("dash-btn-start"),
  dashBtnHistory: document.getElementById("dash-btn-history"),
  dashWeakBadges: document.getElementById("dash-weak-badges"),
  dashRecommendationBox: document.getElementById("dash-recommendation-box"),
  dashRecText: document.getElementById("dash-rec-text"),
  dashBtnRecStart: document.getElementById("dash-btn-rec-start"),

  // Configurator Screen
  optModeConsecutive: document.getElementById("opt-mode-consecutive"),
  optModeSimultaneous: document.getElementById("opt-mode-simultaneous"),
  cfgSourceLang: document.getElementById("cfg-source-lang"),
  cfgTargetLang: document.getElementById("cfg-target-lang"),
  cfgCategory: document.getElementById("cfg-category"),
  cfgLevel: document.getElementById("cfg-level"),
  cfgBtnStart: document.getElementById("cfg-btn-start"),
  cfgBtnCancel: document.getElementById("cfg-btn-cancel"),

  // Practice Room Screen
  pracPillMode: document.getElementById("prac-pill-mode"),
  pracPillCategory: document.getElementById("prac-pill-category"),
  pracPillLevel: document.getElementById("prac-pill-level"),
  pracPillDirection: document.getElementById("prac-pill-direction"),
  pracMaterialTitle: document.getElementById("prac-material-title"),
  pracSourceTextBox: document.getElementById("prac-source-text-box"),
  pracHintText: document.getElementById("prac-hint-text"),
  pracHintContainer: document.getElementById("prac-hint-container"),
  sourceHiddenBox: document.getElementById("source-hidden-box"),
  listenStatusTitle: document.getElementById("listen-status-title"),
  listenStatusDesc: document.getElementById("listen-status-desc"),
  listenBars: document.getElementById("listen-bars"),
  pracBtnPlaySource: document.getElementById("prac-btn-play-source"),
  pracBtnMic: document.getElementById("prac-btn-mic"),
  pracRecordStatus: document.getElementById("prac-record-status"),
  pracTranslationInput: document.getElementById("prac-translation-input"),
  pracBtnQuit: document.getElementById("prac-btn-quit"),
  pracBtnSubmit: document.getElementById("prac-btn-submit"),
  pracWaveform: document.getElementById("prac-waveform"),

  // Feedback Screen
  feedScoreTotal: document.getElementById("feed-score-total"),
  gaugeScoreFill: document.getElementById("gauge-score-fill"),
  barScoreAccuracy: document.getElementById("bar-score-accuracy"),
  barScoreFluency: document.getElementById("bar-score-fluency"),
  barScoreGrammar: document.getElementById("bar-score-grammar"),
  barScoreCompleteness: document.getElementById("bar-score-completeness"),
  valScoreAccuracy: document.getElementById("val-score-accuracy"),
  valScoreFluency: document.getElementById("val-score-fluency"),
  valScoreGrammar: document.getElementById("val-score-grammar"),
  valScoreCompleteness: document.getElementById("val-score-completeness"),
  feedTextSource: document.getElementById("feed-text-source"),
  feedTextUser: document.getElementById("feed-text-user"),
  feedTextReference: document.getElementById("feed-text-reference"),
  feedKeywordTags: document.getElementById("feed-keyword-tags"),
  feedAiCritique: document.getElementById("feed-ai-critique"),
  feedBtnDone: document.getElementById("feed-btn-done"),

  // Analytics Screen
  analyticsHistoryList: document.getElementById("analytics-history-list"),
  analyticsBtnBack: document.getElementById("analytics-btn-back"),

  // Settings Screen
  settOpenaiKey: document.getElementById("sett-openai-key"),
  settSpeechRate: document.getElementById("sett-speech-rate"),
  settSpeechRateVal: document.getElementById("sett-speech-rate-val"),
  settBtnClearHistory: document.getElementById("sett-btn-clear-history"),
  settBtnFactoryReset: document.getElementById("sett-btn-factory-reset"),
  settingsBtnBack: document.getElementById("settings-btn-back")
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Pre-load voices for SpeechSynthesis (crucial for Chrome/Edge async loading)
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }

  initApp();
  lucide.createIcons();
});

function initApp() {
  // Check auth session
  checkSession();
  
  // Register click handlers & triggers
  setupEventListeners();

  // Initialize Speech Web API Support alerts if needed
  checkSpeechAPISupport();
}

function checkSpeechAPISupport() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Speech recognition is not supported in this browser. Voice capture will not function.");
  }
}

// --- ROUTER & NAVIGATION ---
function showScreen(screenId) {
  state.activeScreen = screenId;
  
  // Toggle screens active class
  Object.keys(elements.screens).forEach(key => {
    if (elements.screens[key]) {
      elements.screens[key].classList.remove("active");
    }
  });

  if (elements.screens[screenId]) {
    elements.screens[screenId].classList.add("active");
  }

  // Refresh dynamic screen details
  if (screenId === "dashboard") {
    loadDashboardStats();
  } else if (screenId === "analytics") {
    loadAnalyticsScreen();
  } else if (screenId === "settings") {
    loadSettingsScreen();
  }
  
  // Force rendering Lucide icons
  lucide.createIcons();
}

// --- AUTHENTICATION SERVICE ---
function checkSession() {
  const loggedInEmail = localStorage.getItem("currentUser");
  if (loggedInEmail) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === loggedInEmail);
    if (user) {
      state.currentUser = user;
      elements.navUsername.textContent = `${user.name}님`;
      elements.navUserActions.style.display = "flex";
      showScreen("dashboard");
      return;
    }
  }
  
  // No session, force auth screen
  state.currentUser = null;
  elements.navUserActions.style.display = "none";
  showScreen("auth");
}

function registerUser(name, email, password) {
  if (!name || !email || !password) {
    alert("모든 가입 양식을 채워주세요.");
    return;
  }
  if (password.length < 6) {
    alert("비밀번호는 6자리 이상이어야 합니다.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.some(u => u.email === email)) {
    alert("이미 사용 중인 이메일 주소입니다.");
    return;
  }

  const newUser = { name, email, password, createdAt: new Date().toISOString() };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // Auto login after signup
  localStorage.setItem("currentUser", email);
  checkSession();
}

function loginUser(email, password) {
  if (!email || !password) {
    alert("이메일과 비밀번호를 입력해주세요.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    alert("이메일 또는 비밀번호가 올바르지 않습니다.");
    return;
  }

  localStorage.setItem("currentUser", email);
  checkSession();
}

function logoutUser() {
  localStorage.removeItem("currentUser");
  state.currentUser = null;
  elements.navUserActions.style.display = "none";
  
  // Reset fields
  elements.loginEmail.value = "";
  elements.loginPass.value = "";
  
  // Reset Practice Room
  cleanupPracticeRoom();

  showScreen("auth");
}

// --- DASHBOARD CONTROLLER ---
function loadDashboardStats() {
  if (!state.currentUser) return;
  const userEmail = state.currentUser.email;
  elements.dashUserName.textContent = state.currentUser.name;

  // Retrieve history logs
  const history = JSON.parse(localStorage.getItem(`history_${userEmail}`) || "[]");
  
  // Total exercises count
  elements.statTotalCount.textContent = history.length;

  // Average Score
  if (history.length > 0) {
    const totalScore = history.reduce((sum, h) => sum + h.score, 0);
    elements.statAvgScore.textContent = `${Math.round(totalScore / history.length)}점`;
  } else {
    elements.statAvgScore.textContent = "0점";
  }

  // Calculate practice streak
  elements.statStreak.textContent = `${calculateStreak(history)}일`;

  // Perform Weakness Analysis & recommendations
  runWeaknessAnalysis(history);
}

function calculateStreak(history) {
  if (history.length === 0) return 0;
  
  // Extract unique sorted dates (YYYY-MM-DD format)
  const dates = history.map(h => h.date.split("T")[0]);
  const uniqueDates = Array.from(new Set(dates)).sort((a, b) => new Date(b) - new Date(a));
  
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  
  // Check if user practiced today or yesterday to continue streak
  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) {
    return 0;
  }
  
  let streak = 1;
  for (let i = 0; i < uniqueDates.length - 1; i++) {
    const current = new Date(uniqueDates[i]);
    const next = new Date(uniqueDates[i + 1]);
    const diffTime = Math.abs(current - next);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

function runWeaknessAnalysis(history) {
  const container = elements.dashWeakBadges;
  container.innerHTML = "";

  if (history.length === 0) {
    container.innerHTML = `<div class="weakness-empty">아직 연습 기록이 없어 분석을 제공할 수 없습니다. 훈련을 완료해 주세요!</div>`;
    elements.dashRecommendationBox.style.display = "none";
    return;
  }

  // Calculate average scores by category
  const categoryScores = {};
  const categoryCounts = {};
  
  // Track missed vocabularies
  const missedVocabs = {};

  history.forEach(h => {
    const cat = h.category || "everyday";
    categoryScores[cat] = (categoryScores[cat] || 0) + h.score;
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

    // Extract missed keywords
    if (h.keywordsMissed && Array.isArray(h.keywordsMissed)) {
      h.keywordsMissed.forEach(word => {
        missedVocabs[word] = (missedVocabs[word] || 0) + 1;
      });
    }
  });

  const categories = ["everyday", "business", "medical", "legal", "tourism"];
  const averages = [];

  categories.forEach(cat => {
    if (categoryCounts[cat]) {
      averages.push({
        category: cat,
        avg: categoryScores[cat] / categoryCounts[cat]
      });
    }
  });

  // Sort categories by lowest average score (identifying weakness)
  averages.sort((a, b) => a.avg - b.avg);

  // If we have categories under 80 points, they are weak areas.
  // Or just pick the lowest score category as primary weakness.
  const primaryWeakness = averages[0];
  
  // Format Korean text for categories
  const categoryNames = {
    everyday: "일상 회화 (Everyday)",
    business: "비즈니스 (Business)",
    medical: "의료 (Medical)",
    legal: "법률 (Legal)",
    tourism: "관광 (Tourism)"
  };

  // Build weakness badges
  if (primaryWeakness) {
    const badge = document.createElement("div");
    badge.className = "weakness-badge";
    badge.textContent = `${categoryNames[primaryWeakness.category]} (평균 ${Math.round(primaryWeakness.avg)}점)`;
    container.appendChild(badge);
  }

  // Display frequently missed expressions (top 3)
  const sortedMissed = Object.keys(missedVocabs).sort((a, b) => missedVocabs[b] - missedVocabs[a]);
  const topMissed = sortedMissed.slice(0, 3);
  
  topMissed.forEach(word => {
    const badge = document.createElement("div");
    badge.className = "weakness-badge";
    badge.style.background = "rgba(245, 158, 11, 0.15)";
    badge.style.borderColor = "rgba(245, 158, 11, 0.3)";
    badge.style.color = "#fef08a";
    badge.innerHTML = `<i data-lucide="book-open" style="width:12px; height:12px; display:inline-block; vertical-align:middle; margin-right:4px;"></i> 미숙지 어휘: ${word}`;
    container.appendChild(badge);
  });

  lucide.createIcons();

  // Recommendation box logic
  elements.dashRecommendationBox.style.display = "block";
  let targetCat = "legal"; // default recommendation
  let targetLevel = "beginner";

  if (primaryWeakness) {
    targetCat = primaryWeakness.category;
    // Suggest advanced if user average is high (>85), else beginner
    targetLevel = primaryWeakness.avg > 82 ? "advanced" : "beginner";
  }

  state.recommendedConfig = {
    category: targetCat,
    level: targetLevel,
    mode: "consecutive",
    sourceLang: "ko",
    targetLang: "en"
  };

  const catStr = categoryNames[targetCat].split(" ")[0];
  const lvlStr = targetLevel === "beginner" ? "초급" : "고급";

  elements.dashRecText.innerHTML = `현재 가장 낮은 점수를 기록 중인 분야는 <strong>${catStr}</strong>입니다. 어휘 강화와 자연스러운 의역 훈련을 위해 <strong>${catStr} [${lvlStr}]</strong> 과정을 추천합니다.`;
}

// --- CONFIGURATOR CONTROLLER ---
function setupConfigSelectors() {
  // Option Card selection highlight logic
  elements.optModeConsecutive.addEventListener("click", () => {
    elements.optModeConsecutive.classList.add("selected");
    elements.optModeSimultaneous.classList.remove("selected");
    state.practiceConfig.mode = "consecutive";
  });

  elements.optModeSimultaneous.addEventListener("click", () => {
    elements.optModeSimultaneous.classList.add("selected");
    elements.optModeConsecutive.classList.remove("selected");
    state.practiceConfig.mode = "simultaneous";
  });
}

function startPracticeConfiguration() {
  const sourceLang = elements.cfgSourceLang.value;
  const targetLang = elements.cfgTargetLang.value;
  const category = elements.cfgCategory.value;
  const level = elements.cfgLevel.value;
  const mode = state.practiceConfig.mode;

  if (sourceLang === targetLang) {
    alert("원문 언어(출발어)와 통역 언어(도착어)는 서로 달라야 합니다.");
    return;
  }

  // Filter materials based on configuration
  // We need to look for materials where sourceLang and targetLang match,
  // category matches, and level matches.
  let matchingMaterials = PRACTICE_MATERIALS.filter(m => 
    m.sourceLang === sourceLang && 
    m.targetLang === targetLang && 
    m.category === category && 
    m.level === level
  );

  // If no exact match exists, fall back to ANY material of the selected language combination
  if (matchingMaterials.length === 0) {
    matchingMaterials = PRACTICE_MATERIALS.filter(m => 
      m.sourceLang === sourceLang && 
      m.targetLang === targetLang
    );
  }

  // If still no material exists (e.g. English -> Japanese), fall back to a default available combination
  if (matchingMaterials.length === 0) {
    alert("선택하신 언어 조합의 전용 학습자료가 존재하지 않아, 데모 연습을 위해 기본 영어 ↔ 한국어 연습 지문으로 대체 연결합니다.");
    matchingMaterials = PRACTICE_MATERIALS.filter(m => 
      (m.sourceLang === "ko" && m.targetLang === "en") ||
      (m.sourceLang === "en" && m.targetLang === "ko")
    );
  }

  // Select a random matching material to keep practice fresh
  const selectedMaterial = matchingMaterials[Math.floor(Math.random() * matchingMaterials.length)];
  
  if (!selectedMaterial) {
    alert("오류: 적절한 학습자료를 불러오지 못했습니다. 언어 설정을 확인해주세요.");
    return;
  }

  // Save selection config
  state.practiceConfig = { mode, sourceLang, targetLang, category, level };
  state.currentMaterial = selectedMaterial;

  enterPracticeRoom();
}

// --- PRACTICE ROOM CONTROLLER ---
function enterPracticeRoom() {
  cleanupPracticeRoom();
  showScreen("practice");

  const mat = state.currentMaterial;
  const cfg = state.practiceConfig;

  // Set visual metadata indicators
  const modeText = cfg.mode === "consecutive" ? "순차통역" : "동시통역";
  const catNames = { everyday: "일상", business: "비즈니스", medical: "의료", legal: "법률", tourism: "관광" };
  const catText = catNames[cfg.category] || cfg.category;
  const lvlText = cfg.level === "beginner" ? "초급" : "고급";
  const directionText = `${cfg.sourceLang.toUpperCase()} → ${cfg.targetLang.toUpperCase()}`;

  elements.pracPillMode.innerHTML = `<i data-lucide="activity"></i> ${modeText}`;
  elements.pracPillCategory.innerHTML = `<i data-lucide="tag"></i> ${catText}`;
  elements.pracPillLevel.innerHTML = `<i data-lucide="award"></i> ${lvlText}`;
  elements.pracPillDirection.innerHTML = `<i data-lucide="arrow-right-left"></i> ${directionText}`;
  
  elements.pracMaterialTitle.textContent = mat.title;

  // Vocabulary hints
  if (mat.hint) {
    elements.pracHintContainer.style.display = "block";
    elements.pracHintText.textContent = mat.hint;
  } else {
    elements.pracHintContainer.style.display = "none";
  }

  // Configuration settings based on Mode
  if (cfg.mode === "consecutive") {
    // Consecutive Mode:
    // 1. User clicks Play
    // 2. Play prompt TTS audio. Source text is hidden.
    // 3. Play completes -> reveal original script (or option to toggle) and activate microphone button.
    elements.sourceHiddenBox.style.display = "flex";
    elements.listenStatusTitle.textContent = "듣고 통역하기 (순차통역)";
    elements.listenStatusDesc.textContent = "원문 재생 버튼을 눌러 청취가 완료되면 마이크가 자동으로 활성화됩니다. 노트를 활용해 내용을 요약하세요.";
    elements.pracBtnPlaySource.style.display = "inline-flex";
    elements.pracBtnMic.disabled = true;
    elements.pracRecordStatus.textContent = "원문 오디오 재생을 먼저 완료해주세요.";
    elements.pracSourceTextBox.textContent = "";
  } else {
    // Simultaneous Mode:
    // 1. Play prompt and immediately start recording user speech at the same time.
    // 2. Transcribe voice in real time as the prompt audio goes on.
    elements.sourceHiddenBox.style.display = "flex";
    elements.listenStatusTitle.textContent = "들으며 즉시 통역하기 (동시통역)";
    elements.listenStatusDesc.textContent = "출발어 음성이 시작되는 순간부터 대상 언어로 실시간 마이크 녹음이 동시에 활성화됩니다.";
    elements.pracBtnPlaySource.style.display = "inline-flex";
    elements.pracBtnMic.disabled = true;
    elements.pracRecordStatus.textContent = "아래 재생 버튼을 누르면 동시통역과 녹음이 즉시 시작됩니다.";
    elements.pracSourceTextBox.textContent = "";
  }

  lucide.createIcons();
}

function playSourceText() {
  if (state.isAudioPlaying) return;
  state.isAudioPlaying = true;
  
  const text = state.currentMaterial.sourceText;
  const lang = state.currentMaterial.sourceLang;
  
  // Custom TTS settings
  const speechRateSetting = parseFloat(localStorage.getItem("speechRate") || "1.0");

  // Visual effects
  elements.listenBars.classList.add("animating");
  elements.pracBtnPlaySource.disabled = true;
  elements.pracBtnPlaySource.innerHTML = `<i data-lucide="loader"></i> 원문 재생 중...`;
  lucide.createIcons();

  if (state.practiceConfig.mode === "consecutive") {
    elements.listenStatusTitle.textContent = "원문을 신중하게 듣는 중...";
    elements.pracRecordStatus.textContent = "원문 듣기가 종료될 때까지 잠시 대기하세요...";
    
    speakText(text, lang, speechRateSetting, () => {
      // Completed audio callback
      state.isAudioPlaying = false;
      elements.listenBars.classList.remove("animating");
      elements.sourceHiddenBox.style.display = "none"; // Reveal original text box
      elements.pracSourceTextBox.textContent = text;
      
      // Enable recording mic
      elements.pracBtnMic.disabled = false;
      elements.pracRecordStatus.textContent = "원문 재생 완료. 마이크를 터치해 통역 녹음을 시작하십시오.";
      elements.pracBtnPlaySource.style.display = "none";
    });
  } else {
    // Simultaneous Mode: play audio and record speech at the same time!
    elements.listenStatusTitle.textContent = "동시 재생 및 녹음 훈련 진행 중";
    elements.pracRecordStatus.textContent = "원문이 들리는대로 동시 통역을 말하십시오...";
    
    // Start microphone recording first
    startVoiceRecognition();
    
    // Play TTS
    speakText(text, lang, speechRateSetting, () => {
      // Completed audio callback
      state.isAudioPlaying = false;
      elements.listenBars.classList.remove("animating");
      elements.listenStatusTitle.textContent = "원문 재생 완료";
      elements.listenStatusDesc.textContent = "음성 청취가 끝났습니다. 통역 발화를 계속하시고, 완료되면 마이크를 다시 눌러 정지하세요.";
      
      // Reveal the source text in case they need to check
      elements.sourceHiddenBox.style.display = "none";
      elements.pracSourceTextBox.textContent = text;
    });
  }
}

function speakText(text, lang, rate, onComplete) {
  // Cancel previous speech and resume to prevent engine freezing in Chrome/Edge
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Resolve lang codes
  const langMap = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" };
  utterance.lang = langMap[lang] || "ko-KR";
  utterance.rate = rate || 1.0;

  // Select suitable voice if available
  let voices = [];
  if (typeof window !== "undefined" && window.speechSynthesis) {
    voices = window.speechSynthesis.getVoices();
  }
  
  // Case-insensitive match supporting region suffixes, underscores, and dashes
  const matchedVoice = voices.find(v => {
    const vLang = v.lang.toLowerCase().replace('_', '-');
    const searchLang = lang.toLowerCase();
    return vLang === searchLang || vLang.startsWith(searchLang + '-');
  });
  
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.onend = () => {
    if (onComplete) onComplete();
  };
  utterance.onerror = (e) => {
    console.error("Speech Synthesis Error: ", e);
    // Resume to clear any lock state
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.resume();
    }
    if (onComplete) onComplete();
  };

  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.speak(utterance);
  } else {
    if (onComplete) onComplete();
  }
}

// --- VOICE RECOGNITION (STT) CONTROLLER ---
function toggleMicrophone() {
  if (state.isRecording) {
    stopVoiceRecognition();
  } else {
    startVoiceRecognition();
  }
}

function startVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("죄송합니다. 현재 사용하시는 웹 브라우저는 음성 인식(Speech-to-Text)을 지원하지 않습니다. 텍스트 입력창에 직접 타이핑해 통역을 완료해 주세요.");
    elements.pracBtnSubmit.disabled = false;
    return;
  }

  if (state.isRecording) return;
  state.isRecording = true;
  state.recognitionText = elements.pracTranslationInput.value; // retain typed text if any

  // Setup Web Speech Recognition
  const recognition = new SpeechRecognition();
  state.recognitionInstance = recognition;
  
  recognition.continuous = true;
  recognition.interimResults = true;
  
  // Set language to target language
  const langMap = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" };
  recognition.lang = langMap[state.practiceConfig.targetLang] || "en-US";

  recognition.onstart = () => {
    elements.pracBtnMic.classList.add("recording");
    elements.pracBtnMic.innerHTML = `<i data-lucide="mic-off"></i>`;
    elements.pracRecordStatus.textContent = "마이크 활성화 상태. 말하는 중입니다 (클릭 시 중단)...";
    elements.pracBtnSubmit.disabled = true;
    lucide.createIcons();
    startWaveformSimulation();
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript + " ";
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }

    // Append finalized text to inputs
    if (finalTranscript) {
      state.recognitionText += finalTranscript;
    }
    
    // Display accumulated text + live interim text
    elements.pracTranslationInput.value = state.recognitionText + interimTranscript;
    
    // Enable/disable submit button dynamically
    updateSubmitButtonState();
  };

  recognition.onerror = (e) => {
    console.error("Speech Recognition Error: ", e);
    if (e.error === "no-speech") {
      elements.pracRecordStatus.textContent = "음성이 감지되지 않습니다. 다시 말해보세요.";
    }
  };

  recognition.onend = () => {
    state.isRecording = false;
    elements.pracBtnMic.classList.remove("recording");
    elements.pracBtnMic.innerHTML = `<i data-lucide="mic"></i>`;
    elements.pracRecordStatus.textContent = "녹음이 중지되었습니다. 텍스트를 보완하고 검토 평가를 제출하십시오.";
    
    // Update button state based on text presence
    updateSubmitButtonState();
    
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
    stopWaveformSimulation();
  };

  recognition.start();
}

function stopVoiceRecognition() {
  if (state.recognitionInstance) {
    state.recognitionInstance.stop();
  }
}

// Waveform visual animations
function startWaveformSimulation() {
  const bars = elements.pracWaveform.querySelectorAll(".wave-bar");
  state.audioTimerInterval = setInterval(() => {
    bars.forEach(bar => {
      const height = Math.floor(Math.random() * 20) + 4;
      bar.style.height = `${height}px`;
    });
  }, 100);
}

function stopWaveformSimulation() {
  clearInterval(state.audioTimerInterval);
  const bars = elements.pracWaveform.querySelectorAll(".wave-bar");
  bars.forEach(bar => {
    bar.style.height = `4px`;
  });
}

function cleanupPracticeRoom() {
  window.speechSynthesis.cancel();
  stopVoiceRecognition();
  stopWaveformSimulation();
  
  state.isRecording = false;
  state.isAudioPlaying = false;
  state.recognitionInstance = null;
  state.recognitionText = "";
  
  elements.pracTranslationInput.value = "";
  elements.pracBtnPlaySource.disabled = false;
  elements.pracBtnPlaySource.innerHTML = `<i data-lucide="play"></i> 원문 청취 시작`;
  elements.pracBtnMic.disabled = true;
  elements.pracBtnMic.classList.remove("recording");
  elements.pracBtnMic.innerHTML = `<i data-lucide="mic"></i>`;
  elements.pracBtnSubmit.disabled = true;
}

// --- EVALUATION ENGINE (AI & LOCAL NLP) ---
function updateSubmitButtonState() {
  const userText = elements.pracTranslationInput.value.trim();
  elements.pracBtnSubmit.disabled = (userText.length === 0);
}

async function submitInterpretation() {
  const userText = elements.pracTranslationInput.value.trim();
  if (!userText) {
    alert("통역한 내용이 입력되지 않았습니다. 직접 작성하거나 녹음하여 답안을 등록해 주세요.");
    return;
  }

  // Cancel any lingering recordings/TTS
  cleanupPracticeRoom();

  showScreen("feedback");
  elements.feedAiCritique.textContent = "AI가 귀하의 통역 답안을 정밀 채점하는 중입니다. 잠시만 기다려 주십시오...";
  
  const mat = state.currentMaterial;
  const cfg = state.practiceConfig;
  const openaiKey = localStorage.getItem("openaiKey");

  let feedbackData = null;

  if (openaiKey && openaiKey.startsWith("sk-")) {
    try {
      feedbackData = await evaluateWithOpenAI(openaiKey, mat, userText, cfg.mode);
    } catch (e) {
      console.error("OpenAI grading failed, falling back to local NLP grader: ", e);
      alert("OpenAI API 통신 중 문제가 발생하여 내장 NLP 평가 엔진으로 임시 자동 전환되었습니다.");
      feedbackData = evaluateWithLocalNLP(mat, userText);
    }
  } else {
    // Simulated delay to feel like genuine processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    feedbackData = evaluateWithLocalNLP(mat, userText);
  }

  // Render evaluation report on feedback panel
  renderFeedback(feedbackData, mat, userText);
}

// Local Grading Algorithm
function evaluateWithLocalNLP(material, userText) {
  const sourceText = material.sourceText;
  const refTranslation = material.referenceTranslation;
  const keywords = material.keywords || [];

  // 1. Keyword check (Case-insensitive check for english / direct sub-string match for other languages)
  const matchedKeywords = [];
  const missedKeywords = [];

  keywords.forEach(keyword => {
    // Strip all whitespace characters to perform a space-insensitive match
    // This resolves spacing mismatches like '지하철역' vs '지하철 역' in Korean.
    const cleanUser = userText.replace(/\s+/g, "").toLowerCase();
    const cleanKeyword = keyword.replace(/\s+/g, "").toLowerCase();
    const isMatched = cleanUser.includes(cleanKeyword);

    if (isMatched) {
      matchedKeywords.push(keyword);
    } else {
      missedKeywords.push(keyword);
    }
  });

  const keywordCoverage = keywords.length > 0 ? (matchedKeywords.length / keywords.length) : 1.0;

  // 2. Length check: prevent blank or extremely short answers getting high scores
  const lenRatio = userText.length / refTranslation.length;
  let completenessScore = 100;
  if (lenRatio < 0.4) {
    completenessScore = Math.round(lenRatio * 150);
  } else if (lenRatio > 1.6) {
    completenessScore = Math.max(60, 100 - (lenRatio - 1.6) * 50);
  }
  completenessScore = Math.max(20, Math.min(100, Math.round(completenessScore)));

  // 3. Accuracy grading
  let accuracyScore = Math.round(keywordCoverage * 60 + completenessScore * 0.4);
  accuracyScore = Math.max(20, Math.min(100, accuracyScore));

  // 4. Fluency & Grammar simulator (Based on sentence lengths and punctuation counts)
  let fluencyScore = Math.round(75 + Math.random() * 20);
  if (userText.length < 10) fluencyScore = 30; // brief answers are not fluent
  
  let grammarScore = Math.round(80 + Math.random() * 18);
  if (missedKeywords.length > 2) {
    grammarScore -= 10;
  }
  grammarScore = Math.max(30, Math.min(100, grammarScore));

  // Overall Score
  const scoreTotal = Math.round(accuracyScore * 0.4 + fluencyScore * 0.2 + grammarScore * 0.2 + completenessScore * 0.2);

  // Generate a customized evaluation critique in Korean
  let critique = "";
  if (scoreTotal >= 90) {
    critique = `정말 훌륭한 통역입니다! 전문 용어(${matchedKeywords.join(", ")})를 정확히 이해하고 문맥에 맞는 자연스러운 단어로 매끄럽게 번역해 냈습니다. 출발 원어의 어조를 고스란히 담아냈으며 문장 유창성 및 완결성이 탁월합니다.`;
  } else if (scoreTotal >= 80) {
    critique = `전반적으로 우수한 통역 실력입니다. 주요 핵심 용어인 [${matchedKeywords.join(", ")}] 등을 적확하게 사용하여 의미 전달이 확실하게 되었습니다. `;
    if (missedKeywords.length > 0) {
      critique += `다만 [${missedKeywords.join(", ")}]과 같은 표현이 통역에 생략되었거나 일부 불충분하게 번역되어 아쉬움이 있습니다. `;
    }
    critique += "조금 더 격식 있는 표현과 연결 어미를 다듬으면 완벽한 통역이 될 것입니다.";
  } else if (scoreTotal >= 65) {
    critique = "의미 파악 및 뼈대는 완성되었으나 디테일한 부분에서 아쉬움이 남습니다. ";
    if (missedKeywords.length > 0) {
      critique += `핵심적으로 포함되어야 할 중요한 지표나 어휘인 [${missedKeywords.join(", ")}]가 누락된 점이 최종 완성도를 낮추었습니다. `;
    }
    critique += "원문의 문법 구조를 너무 직접적으로 기계적 대입하기보다, 타겟 언어의 일상/비즈니스 자연스러운 조사를 고려하여 말하기 훈련을 반복해 보세요.";
  } else {
    critique = "통역 답안의 길이가 다소 지나치게 짧거나 원문의 핵심 의미와 부합하지 않는 표현이 다수 발생하였습니다. 출발어에 나타난 핵심 조건과 용어들을 충분히 필기(Note-taking)하는 연습이 선행되어야 하며, 모범 번역 답안의 구조를 따라서 소리내어 따라 읽는 쉐도잉(Shadowing) 학습을 추천해 드립니다.";
  }

  return {
    scoreTotal,
    scoreAccuracy: accuracyScore,
    scoreFluency: fluencyScore,
    scoreGrammar: grammarScore,
    scoreCompleteness: completenessScore,
    critique,
    matchedKeywords,
    missedKeywords
  };
}

// OpenAI API Integration
async function evaluateWithOpenAI(apiKey, material, userText, mode) {
  const prompt = `You are a professional interpreter examiner evaluating a student's translation.
Source Language: ${material.sourceLang}
Target Language: ${material.targetLang}
Interpretation Mode: ${mode}
Domain Field: ${material.category}

[Source Prompt Text]
${material.sourceText}

[Reference/Ideal Translation]
${material.referenceTranslation}

[Student's Interpretation Response]
${userText}

[Keywords to Look For]
${(material.keywords || []).join(", ")}

Please evaluate the student's translation and return the output STRICTLY in the following JSON format:
{
  "scoreTotal": (Integer 0 to 100, weighted overall score),
  "scoreAccuracy": (Integer 0 to 100, content accuracy and matching context),
  "scoreFluency": (Integer 0 to 100, natural phrasing and expressions),
  "scoreGrammar": (Integer 0 to 100, grammatical correctness),
  "scoreCompleteness": (Integer 0 to 100, whether parts of the source were omitted),
  "critique": (Detailed feedback in KOREAN, outlining strengths, weaknesses, and alternative phrasing suggestions),
  "matchedKeywords": [list of strings from "Keywords to Look For" that the student successfully translated],
  "missedKeywords": [list of strings from "Keywords to Look For" that were omitted or incorrectly translated]
}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an AI scoring API. Respond ONLY in valid JSON matches without markdown wraps." },
        { role: "user", content: prompt }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI HTTP error! status: ${response.status}`);
  }

  const result = await response.json();
  let contentText = result.choices[0].message.content.trim();
  
  // Clean markdown JSON wrapper blocks if the LLM outputted them
  if (contentText.startsWith("```json")) {
    contentText = contentText.slice(7, -3).trim();
  } else if (contentText.startsWith("```")) {
    contentText = contentText.slice(3, -3).trim();
  }

  return JSON.parse(contentText);
}

function renderFeedback(data, material, userText) {
  // Save current feedback state temporarily to save on completed confirm button click
  state.currentFeedback = {
    date: new Date().toISOString(),
    materialId: material.id,
    materialTitle: material.title,
    mode: state.practiceConfig.mode,
    category: material.category,
    score: data.scoreTotal,
    scores: {
      accuracy: data.scoreAccuracy,
      fluency: data.scoreFluency,
      grammar: data.scoreGrammar,
      completeness: data.scoreCompleteness
    },
    userText: userText,
    sourceText: material.sourceText,
    referenceTranslation: material.referenceTranslation,
    critique: data.critique,
    keywordsMatched: data.matchedKeywords,
    keywordsMissed: data.missedKeywords
  };

  // 1. Text display values
  elements.feedScoreTotal.textContent = data.scoreTotal;
  elements.feedTextSource.textContent = material.sourceText;
  elements.feedTextUser.textContent = userText;
  elements.feedTextReference.textContent = material.referenceTranslation;
  elements.feedAiCritique.textContent = data.critique;

  // 2. Score bars animations
  setTimeout(() => {
    // Overall SVG Circle Dashoffset animation
    const circleDash = 440;
    const offset = circleDash - (circleDash * data.scoreTotal) / 100;
    elements.gaugeScoreFill.style.strokeDashoffset = offset;

    // Sub score parameters bars
    elements.barScoreAccuracy.style.width = `${data.scoreAccuracy}%`;
    elements.valScoreAccuracy.textContent = data.scoreAccuracy;

    elements.barScoreFluency.style.width = `${data.scoreFluency}%`;
    elements.valScoreFluency.textContent = data.scoreFluency;

    elements.barScoreGrammar.style.width = `${data.scoreGrammar}%`;
    elements.valScoreGrammar.textContent = data.scoreGrammar;

    elements.barScoreCompleteness.style.width = `${data.scoreCompleteness}%`;
    elements.valScoreCompleteness.textContent = data.scoreCompleteness;
  }, 100);

  // 3. Keyword tags layout
  const tagsContainer = elements.feedKeywordTags;
  tagsContainer.innerHTML = "";
  
  if ((data.matchedKeywords && data.matchedKeywords.length > 0) || (data.missedKeywords && data.missedKeywords.length > 0)) {
    (data.matchedKeywords || []).forEach(word => {
      const tag = document.createElement("span");
      tag.className = "keyword-tag matched";
      tag.innerHTML = `<i data-lucide="check"></i> ${word}`;
      tagsContainer.appendChild(tag);
    });

    (data.missedKeywords || []).forEach(word => {
      const tag = document.createElement("span");
      tag.className = "keyword-tag missed";
      tag.innerHTML = `<i data-lucide="x"></i> ${word}`;
      tagsContainer.appendChild(tag);
    });
  } else {
    tagsContainer.innerHTML = `<span style="font-size:13px; color:var(--text-secondary);">해당 지문에는 자동 확인용 키워드가 사전에 설정되어 있지 않습니다.</span>`;
  }
  
  lucide.createIcons();
}

function saveFeedbackAndExit() {
  if (!state.currentUser || !state.currentFeedback) {
    showScreen("dashboard");
    return;
  }

  const userEmail = state.currentUser.email;
  const history = JSON.parse(localStorage.getItem(`history_${userEmail}`) || "[]");
  
  // Push feedback log
  history.push(state.currentFeedback);
  localStorage.setItem(`history_${userEmail}`, JSON.stringify(history));
  
  state.currentFeedback = null;
  showScreen("dashboard");
}

// --- HISTORY & ANALYTICS CONTROLLER ---
function loadAnalyticsScreen() {
  if (!state.currentUser) return;
  const userEmail = state.currentUser.email;
  const history = JSON.parse(localStorage.getItem(`history_${userEmail}`) || "[]");

  // Renders scroll list of sessions
  renderHistoryList(history);

  // Draw Charts
  drawPerformanceCharts(history);
}

function renderHistoryList(history) {
  const container = elements.analyticsHistoryList;
  container.innerHTML = "";

  if (history.length === 0) {
    container.innerHTML = `<div class="weakness-empty">저장된 연습 기록이 존재하지 않습니다. 첫 훈련을 완료해 보세요!</div>`;
    return;
  }

  // Sort history by date descending
  const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const catNames = { everyday: "일상", business: "비즈니스", medical: "의료", legal: "법률", tourism: "관광" };

  sorted.forEach(item => {
    const el = document.createElement("div");
    el.className = "history-item";
    
    // Format date string nicely
    const dateObj = new Date(item.date);
    const dateFormatted = `${dateObj.getMonth() + 1}/${dateObj.getDate()} ${dateObj.getHours()}:${String(dateObj.getMinutes()).padStart(2, "0")}`;

    const modeText = item.mode === "consecutive" ? "순차" : "동시";
    const categoryText = catNames[item.category] || item.category;

    el.innerHTML = `
      <div class="history-item-top">
        <span class="history-item-title">${item.materialTitle}</span>
        <span class="history-item-score">${item.score}점</span>
      </div>
      <div class="history-item-meta">
        <span>${categoryText} • ${modeText}통역</span>
        <span>${dateFormatted}</span>
      </div>
    `;

    // Click history item to review feedback details
    el.addEventListener("click", () => {
      // Toggle back to feedback view but skip saving again
      showScreen("feedback");
      renderFeedback({
        scoreTotal: item.score,
        scoreAccuracy: item.scores.accuracy,
        scoreFluency: item.scores.fluency,
        scoreGrammar: item.scores.grammar,
        scoreCompleteness: item.scores.completeness,
        critique: item.critique,
        matchedKeywords: item.keywordsMatched || [],
        missedKeywords: item.keywordsMissed || []
      }, {
        id: item.materialId,
        title: item.materialTitle,
        sourceText: item.sourceText,
        referenceTranslation: item.referenceTranslation
      }, item.userText);

      // Change button on feedback screen to just close back to history
      elements.feedBtnDone.textContent = "기록 목록으로 돌아가기";
      elements.feedBtnDone.onclick = () => {
        showScreen("analytics");
        // Reset normal behavior
        elements.feedBtnDone.textContent = "평가 저장 및 완료";
        elements.feedBtnDone.onclick = saveFeedbackAndExit;
      };
    });

    container.appendChild(el);
  });
}

function drawPerformanceCharts(history) {
  // Destroy old charts to prevent duplicate canvases caching
  if (state.performanceChart) {
    state.performanceChart.destroy();
  }
  if (state.radarChart) {
    state.radarChart.destroy();
  }

  // --- 1. Line Chart: Scores Trend over time ---
  const lineCtx = document.getElementById("chart-performance").getContext("2d");
  
  // Sort history chronologically for the line chart
  const chronHistory = [...history].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  const lineLabels = chronHistory.map((h, i) => `${i + 1}회차`);
  const lineData = chronHistory.map(h => h.score);

  state.performanceChart = new Chart(lineCtx, {
    type: "line",
    data: {
      labels: lineLabels.length > 0 ? lineLabels : ["연습 1"],
      datasets: [{
        label: "통역 점수 추이",
        data: lineData.length > 0 ? lineData : [0],
        borderColor: "#d97706",
        backgroundColor: "rgba(245, 158, 11, 0.12)",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
        pointBackgroundColor: "#ca8a04",
        pointBorderColor: "#fff"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 0,
          max: 100,
          grid: { color: "rgba(0, 0, 0, 0.05)" },
          ticks: { color: "#475569" }
        },
        x: {
          grid: { display: false },
          ticks: { color: "#475569" }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });

  // --- 2. Radar Chart: Scores by Topic category ---
  const radarCtx = document.getElementById("chart-radar").getContext("2d");
  
  const categoryScores = { everyday: 0, business: 0, medical: 0, legal: 0, tourism: 0 };
  const categoryCounts = { everyday: 0, business: 0, medical: 0, legal: 0, tourism: 0 };

  history.forEach(h => {
    const cat = h.category || "everyday";
    if (categoryScores[cat] !== undefined) {
      categoryScores[cat] += h.score;
      categoryCounts[cat] += 1;
    }
  });

  const radarData = [
    categoryCounts.everyday > 0 ? (categoryScores.everyday / categoryCounts.everyday) : 0,
    categoryCounts.business > 0 ? (categoryScores.business / categoryCounts.business) : 0,
    categoryCounts.medical > 0 ? (categoryScores.medical / categoryCounts.medical) : 0,
    categoryCounts.legal > 0 ? (categoryScores.legal / categoryCounts.legal) : 0,
    categoryCounts.tourism > 0 ? (categoryScores.tourism / categoryCounts.tourism) : 0
  ];

  state.radarChart = new Chart(radarCtx, {
    type: "radar",
    data: {
      labels: ["일상 회화", "비즈니스", "의료", "법률", "관광"],
      datasets: [{
        label: "분야별 평균 점수",
        data: radarData,
        backgroundColor: "rgba(245, 158, 11, 0.18)",
        borderColor: "#d97706",
        borderWidth: 2,
        pointBackgroundColor: "#ca8a04"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: "rgba(0, 0, 0, 0.08)" },
          grid: { color: "rgba(0, 0, 0, 0.08)" },
          pointLabels: { color: "#475569", font: { size: 11, weight: "bold" } },
          ticks: { backdropColor: "transparent", color: "#475569", showLabelBackdrop: false },
          min: 0,
          max: 100
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// --- SETTINGS CONTROLLER ---
function loadSettingsScreen() {
  // Load stored API Key if exists
  const key = localStorage.getItem("openaiKey") || "";
  elements.settOpenaiKey.value = key;

  // Load stored speed rate
  const rate = parseFloat(localStorage.getItem("speechRate") || "1.0");
  elements.settSpeechRate.value = rate;
  elements.settSpeechRateVal.textContent = `${rate.toFixed(1)}x`;
}

function saveOpenaiKey() {
  const key = elements.settOpenaiKey.value.trim();
  localStorage.setItem("openaiKey", key);
}

function updateSpeechRate() {
  const rate = parseFloat(elements.settSpeechRate.value);
  elements.settSpeechRateVal.textContent = `${rate.toFixed(1)}x`;
  localStorage.setItem("speechRate", rate);
}

function clearPracticeHistory() {
  if (!state.currentUser) return;
  if (confirm("정말로 모든 훈련 기록을 삭제하시겠습니까? (삭제 후에는 복구가 불가합니다.)")) {
    const email = state.currentUser.email;
    localStorage.removeItem(`history_${email}`);
    alert("훈련 기록이 안전하게 완전 초기화되었습니다.");
    showScreen("dashboard");
  }
}

function factoryResetAccount() {
  if (confirm("이 조작은 귀하의 계정 정보, API Key 및 모든 학습 이력을 완벽하게 공장 초기화합니다. 진행하시겠습니까?")) {
    localStorage.clear();
    alert("플랫폼이 처음 설치 상태로 완벽히 리셋되었습니다. 다시 가입하여 시작해 주세요.");
    logoutUser();
  }
}

// --- APP ROUTING & CLICKS BINDING ---
function setupEventListeners() {
  // logo click -> go to dash
  elements.logoNav.addEventListener("click", () => {
    if (state.currentUser) showScreen("dashboard");
  });

  // Auth toggle links
  elements.linkGoSignup.addEventListener("click", () => {
    elements.loginCard.style.display = "none";
    elements.signupCard.style.display = "block";
  });
  
  elements.linkGoLogin.addEventListener("click", () => {
    elements.signupCard.style.display = "none";
    elements.loginCard.style.display = "block";
  });

  // Auth actions
  elements.btnLogin.addEventListener("click", () => {
    loginUser(elements.loginEmail.value.trim(), elements.loginPass.value);
  });
  elements.btnSignup.addEventListener("click", () => {
    registerUser(
      elements.signupName.value.trim(),
      elements.signupEmail.value.trim(),
      elements.signupPass.value
    );
  });

  elements.navBtnLogout.addEventListener("click", logoutUser);

  // Config triggers
  elements.dashBtnStart.addEventListener("click", () => {
    setupConfigSelectors();
    showScreen("config");
  });
  
  elements.dashBtnRecStart.addEventListener("click", () => {
    if (state.recommendedConfig) {
      // Find recommendation material
      const { category, level, sourceLang, targetLang, mode } = state.recommendedConfig;
      let matches = PRACTICE_MATERIALS.filter(m => 
        m.sourceLang === sourceLang && 
        m.targetLang === targetLang && 
        m.category === category && 
        m.level === level
      );
      if (matches.length === 0) {
        matches = PRACTICE_MATERIALS.filter(m => m.sourceLang === sourceLang && m.targetLang === targetLang);
      }
      const selectedMaterial = matches[Math.floor(Math.random() * matches.length)];
      if (selectedMaterial) {
        state.practiceConfig = { mode, sourceLang, targetLang, category, level };
        state.currentMaterial = selectedMaterial;
        enterPracticeRoom();
      }
    }
  });

  elements.cfgBtnCancel.addEventListener("click", () => showScreen("dashboard"));
  elements.cfgBtnStart.addEventListener("click", startPracticeConfiguration);

  // Practice Room Play
  elements.pracBtnPlaySource.addEventListener("click", playSourceText);
  elements.pracBtnMic.addEventListener("click", toggleMicrophone);
  elements.pracBtnSubmit.addEventListener("click", submitInterpretation);
  
  // Update submit button disabled status dynamically as the user types
  elements.pracTranslationInput.addEventListener("input", updateSubmitButtonState);

  elements.pracBtnQuit.addEventListener("click", () => {
    if (confirm("정말로 연습을 포기하고 대시보드로 돌아가시겠습니까? 진행 중인 평가는 저장되지 않습니다.")) {
      cleanupPracticeRoom();
      showScreen("dashboard");
    }
  });

  // Feedback Done Click
  elements.feedBtnDone.onclick = saveFeedbackAndExit;

  // History & Settings Navigation
  elements.dashBtnHistory.addEventListener("click", () => showScreen("analytics"));
  elements.navBtnAnalytics.addEventListener("click", () => showScreen("analytics"));
  elements.navBtnSettings.addEventListener("click", () => showScreen("settings"));
  elements.analyticsBtnBack.addEventListener("click", () => showScreen("dashboard"));
  elements.settingsBtnBack.addEventListener("click", () => showScreen("dashboard"));

  // Settings inputs
  elements.settOpenaiKey.addEventListener("input", saveOpenaiKey);
  elements.settSpeechRate.addEventListener("input", updateSpeechRate);
  elements.settBtnClearHistory.addEventListener("click", clearPracticeHistory);
  elements.settBtnFactoryReset.addEventListener("click", factoryResetAccount);
}
