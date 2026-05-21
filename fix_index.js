const fs = require('fs');

const htmlTop = `<!DOCTYPE html>
<html lang="rw">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>RwandaDrive - Gamified Driving Exam</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"></script>
  <style>
    :root {
      --primary: #58CC02;
      --primary-dark: #46A302;
      --primary-light: #89E219;
      --primary-bg: #F0FDE4;
      --secondary: #1CB0F6;
      --secondary-dark: #0FA4E8;
      --accent: #FF9600;
      --accent-dark: #E08500;
      --danger: #FF4B4B;
      --danger-dark: #E53935;
      --warning: #FFC800;
      --purple: #CE82FF;
      --purple-dark: #A560D4;
      --bg: #F7F7F7;
      --surface: #FFFFFF;
      --border: #E5E5E5;
      --text: #3C3C3C;
      --text-muted: #777;
      --text-light: #AAA;
      --shadow: 0 2px 8px rgba(0,0,0,0.08);
      --shadow-lg: 0 4px 20px rgba(0,0,0,0.12);
      --radius: 12px;
      --radius-lg: 20px;
      --radius-xl: 28px;
      --font: 'Nunito', sans-serif;
      --bottom-nav-h: 70px;
    }

    body {
      font-family: var(--font);
      overscroll-behavior-y: contain;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      background-color: #f3f4f6;
    }
    
    .btn-3d { transition: all 0.1s; }
    .btn-3d:active:not(:disabled) { transform: translateY(4px); border-bottom-width: 0px !important; margin-top: 4px; }
    
    .fade-in { animation: fadeIn 0.3s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    
    .animate-pop { animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
    @keyframes popIn { 0%{transform:scale(0.5);opacity:0} 70%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
    
    .animate-shake { animation: shake 0.4s ease; }
    @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }
    
    .progress-bar { background: var(--border); border-radius: 99px; height: 12px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 99px; background: var(--primary); transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
    
    .hearts { display: flex; gap: 4px; align-items: center; }
    .heart { font-size: 22px; transition: transform 0.2s; }
    .heart.empty { filter: grayscale(1) opacity(0.3); }
    
    .streak-badge { background: linear-gradient(135deg, #FF6B35, #FF9600); color: white; font-family: var(--font); font-weight: 900; font-size: 14px; padding: 6px 12px; border-radius: 99px; display: inline-flex; align-items: center; gap: 4px; }
    .xp-badge { background: var(--warning); color: #7A5000; font-family: var(--font); font-weight: 900; font-size: 13px; padding: 4px 10px; border-radius: 99px; display: inline-flex; align-items: center; gap: 3px; }
    .level-badge { background: var(--purple); color: white; font-family: var(--font); font-weight: 900; padding: 4px 10px; border-radius: 99px; font-size: 13px; display: inline-flex; align-items: center; gap: 4px; }
    
    .bottom-nav { position: absolute; bottom: 0; left: 0; width: 100%; background: var(--surface); border-top: 2px solid var(--border); display: flex; align-items: stretch; height: var(--bottom-nav-h); z-index: 100; }
    .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; border: none; background: transparent; font-family: var(--font); font-weight: 850; font-size: 11px; color: var(--text-muted); text-decoration: none; transition: color 0.15s; padding: 8px 4px; }
    .nav-item.active { color: var(--primary); }
    .nav-item svg { width: 24px; height: 24px; }
    
    .category-card { background: var(--surface); border: 2px solid var(--border); border-radius: var(--radius-lg); padding: 16px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 16px; margin-bottom: 12px; text-decoration: none; color: inherit; }
    .category-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
    .cat-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; }
    .cat-info { flex: 1; text-align: left; }
    .cat-name { font-family: var(--font); font-weight: 900; font-size: 16px; margin-bottom: 4px; color: var(--text); }
    .cat-progress-bar { background: var(--border); border-radius: 99px; height: 8px; overflow: hidden; margin-bottom: 4px; }
    .cat-progress-fill { height: 100%; border-radius: 99px; transition: width 0.5s; }
    .cat-stats { font-size: 12px; color: var(--text-muted); font-weight: 700; }
    
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 200; animation: fadeIn 0.2s ease; }
    .modal { background: var(--surface); border-radius: var(--radius-xl); padding: 28px 24px; width: 90%; max-width: 400px; text-align: center; border: 2px solid var(--border); box-shadow: var(--shadow-lg); }
    
    .badge-item { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: var(--radius); background: var(--bg); border: 2px solid var(--border); margin-bottom: 8px; }
    .badge-icon { font-size: 32px; }
    .badge-info { flex: 1; text-align: left; }
    .badge-name { font-family: var(--font); font-weight: 800; font-size: 15px; color: var(--text); }
    .badge-earned { font-size: 12px; color: var(--primary); font-weight: 700; }
    .badge-locked { filter: grayscale(1) opacity(0.4); }
    
    .lang-toggle { background: var(--bg); border: 2px solid var(--border); border-radius: 99px; padding: 4px 12px; font-family: var(--font); font-weight: 800; font-size: 13px; cursor: pointer; color: var(--text); display: flex; align-items: center; gap: 4px; transition: all 0.2s; }
    .lang-toggle:hover { border-color: var(--primary); color: var(--primary); }
    
    .xp-toast { position: fixed; top: 80px; right: 16px; background: var(--warning); color: #7A5000; font-family: var(--font); font-weight: 900; font-size: 18px; padding: 8px 16px; border-radius: 99px; z-index: 300; animation: xpToast 1.5s ease forwards; }
    @keyframes xpToast { 0%{transform:translateY(0) scale(0.8);opacity:0} 20%{transform:translateY(-10px) scale(1.1);opacity:1} 70%{opacity:1} 100%{transform:translateY(-40px) scale(1);opacity:0} }
    
    .option-btn { width: 100%; background: var(--surface); border: 2px solid var(--border); border-radius: var(--radius-lg); padding: 16px; text-align: left; font-family: var(--font); font-size: 15px; font-weight: 700; color: var(--text); cursor: pointer; transition: all 0.15s; display: flex; align-items: center; gap: 12px; border-bottom-width: 4px; }
    .option-btn:hover:not(:disabled) { border-color: var(--secondary); background: #F0F9FF; }
    .option-btn.selected { border-color: var(--secondary); background: #E0F2FE; }
    .option-btn.correct { border-color: var(--primary); background: var(--primary-bg); color: var(--primary-dark); }
    .option-btn.wrong { border-color: var(--danger); background: #FFF0F0; color: var(--danger); }
    .option-letter { width: 32px; height: 32px; border-radius: 50%; background: var(--bg); border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 13px; flex-shrink: 0; }
    .option-btn.correct .option-letter { background: var(--primary); border-color: var(--primary); color: white; }
    .option-btn.wrong .option-letter { background: var(--danger); border-color: var(--danger); color: white; }
    .option-btn.disabled { opacity: 0.7; pointer-events: none; }
    
    .feedback-banner { border-radius: var(--radius-xl) var(--radius-xl) 0 0; padding: 20px 24px; animation: slideUp 0.3s ease; }
    .feedback-banner.correct { background: var(--primary-bg); border-top: 4px solid var(--primary); }
    .feedback-banner.wrong { background: #FFF0F0; border-top: 4px solid var(--danger); }
    .feedback-title { font-family: var(--font); font-size: 20px; font-weight: 900; margin-bottom: 6px; }
    .feedback-banner.correct .feedback-title { color: var(--primary-dark); }
    .feedback-banner.wrong .feedback-title { color: var(--danger); }
    .feedback-text { font-size: 14px; color: var(--text-muted); line-height: 1.5; font-weight: 700; }
    
    @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  </style>
</head>
<body class="bg-slate-100 text-slate-700 h-screen w-screen overflow-hidden flex flex-col items-center justify-center">
  <div id="app" class="h-full w-full max-w-md bg-white sm:rounded-3xl sm:h-[90vh] sm:shadow-2xl relative flex flex-col overflow-hidden"></div>
  <script>
    const safeStorage = {
      getItem: (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } },
      setItem: (key, val) => { try { localStorage.setItem(key, val); } catch (e) { console.error('Storage error:', e); } }
    };
    const config = {
      dingUrl: 'https://actions.google.com/sounds/v1/ui/positive_feedback.ogg',
      buzzUrl: 'https://actions.google.com/sounds/v1/ui/error.ogg',
      examLength: 20,
      passScore: 15
    };
    const questions = `;

const questionsData = fs.readFileSync('questions_formatted.js', 'utf8');

const htmlBottom = `${questionsData};
    let state = {
      username: safeStorage.getItem('rwandadrive_username') || safeStorage.getItem('provis_username') || '',
      highScore: parseInt(safeStorage.getItem('rwandadrive_highscore') || safeStorage.getItem('provis_highscore')) || 0,
      totalCorrect: parseInt(safeStorage.getItem('rwandadrive_total_correct') || safeStorage.getItem('provis_total_correct')) || 0,
      totalXP: parseInt(safeStorage.getItem('rwandadrive_total_xp')) || (parseInt(safeStorage.getItem('rwandadrive_total_correct') || safeStorage.getItem('provis_total_correct')) * 10) || 0,
      streak: parseInt(safeStorage.getItem('rwandadrive_streak') || safeStorage.getItem('provis_streak')) || 0,
      lastActiveDate: safeStorage.getItem('rwandadrive_last_active_date') || safeStorage.getItem('provis_last_active_date') || '',
      hearts: parseInt(safeStorage.getItem('rwandadrive_hearts')) ?? 5,
      lastHeartRecharge: parseInt(safeStorage.getItem('rwandadrive_last_heart_recharge')) || Date.now(),
      badges: JSON.parse(safeStorage.getItem('rwandadrive_badges') || '[]'),
      language: safeStorage.getItem('rwandadrive_language') || 'rw',
      soundEnabled: safeStorage.getItem('rwandadrive_sound_enabled') !== 'false',
      totalLessons: parseInt(safeStorage.getItem('rwandadrive_total_lessons')) || 0,
      perfectLessons: parseInt(safeStorage.getItem('rwandadrive_perfect_lessons')) || 0,
      stats: JSON.parse(safeStorage.getItem('rwandadrive_stats') || safeStorage.getItem('provis_stats') || '{}'),
      activeTab: 'home',
      currentMode: null,
      questionsPool: [],
      currentIndex: 0,
      currentScore: 0,
      answered: false,
      timeLeft: 0,
      timerInterval: null
    };

    const CATEGORIES = {
      signs: { en: "Road Signs", rw: "Ibimenyetso by'Inzira", icon: "🚦", color: "#FF6B35" },
      rules: { en: "Traffic Rules", rw: "Amategeko y'Umuhanda", icon: "📋", color: "#4ECDC4" },
      speed: { en: "Speed & Distance", rw: "Umuvuduko & Intera", icon: "⚡", color: "#45B7D1" },
      safety: { en: "Safety & Emergencies", rw: "Umutekano & Ivuka", icon: "🛡️", color: "#96CEB4" },
      priority: { en: "Right of Way", rw: "Uburenganzira bw'Inzira", icon: "🔀", color: "#FFEAA7" },
      parking: { en: "Parking Rules", rw: "Amategeko y'Ikibuga", icon: "🅿️", color: "#DDA0DD" },
    };

    const BADGES = [
      { id: "first_lesson", icon: "🎯", en: "First Steps", rw: "Intambwe ya Mbere", descEn: "Earned your first XP!", descRw: "Wabonye XP za mbere!", condition: (s) => s.totalXP >= 10 },
      { id: "streak_3", icon: "🔥", en: "On Fire", rw: "Umunyamwete", descEn: "Maintain a 3-day streak!", descRw: "Komeza umwete mu minsi 3!", condition: (s) => s.streak >= 3 },
      { id: "streak_7", icon: "🌟", en: "Week Warrior", rw: "Intwari y'Icyumweru", descEn: "Maintain a 7-day streak!", descRw: "Komeza umwete mu minsi 7!", condition: (s) => s.streak >= 7 },
      { id: "signs_master", icon: "🚦", en: "Signs Master", rw: "Inzobere mu Bimenyetso", descEn: "Master Road Signs category!", descRw: "Yamenye ibimenyetso neza!", condition: (s) => getCategoryProgressPct('signs') >= 80 },
      { id: "rules_master", icon: "📋", en: "Rules Scholar", rw: "Inzobere mu Mategeko", descEn: "Master Traffic Rules category!", descRw: "Yamenye amategeko neza!", condition: (s) => getCategoryProgressPct('rules') >= 80 },
      { id: "perfect_lesson", icon: "💎", en: "Perfect Score", rw: "Amanota Yuzuye", descEn: "Get 100% in a study session!", descRw: "Gukora session nta kosa!", condition: (s) => s.perfectLessons >= 1 },
      { id: "halfway", icon: "🏆", en: "Halfway There", rw: "Hagati y'Inzira", descEn: "Earn 500 XP!", descRw: "Gukusanya 500 XP!", condition: (s) => s.totalXP >= 500 },
      { id: "exam_passed", icon: "🎓", en: "License Ready!", rw: "Witeguye Permis!", descEn: "Pass the final mock exam!", descRw: "Gutsinda ikizamini nsoza!", condition: (s) => s.highScore >= config.passScore },
    ];

    const translations = {
      rw: {
        welcomeTitle: "RwandaDrive",
        welcomeSub: "Witegure gutsinda ikizamini cy'uruhushya rwawe!",
        enterName: "Andika izina ryawe...",
        startBtn: "Tangira",
        greeting: "Muraho",
        keepLearning: "Komeza kwiga kugeza ubonye impinduka!",
        level: "Urwego",
        xp: "XP",
        hearts: "Mitima",
        toNextLevel: "XP ugeze ku rwego rukurikira",
        maxLevel: "Urwego rwa Max!",
        dailyGoal: "Intego ya Buri Munsi",
        masteredOf: "yamenye kuri",
        questions: "ibibazo",
        continueStudy: "📚 Komeza Kwiga",
        reviewWeak: "🔁 Poratike Ibibazo Bigoye",
        takeExam: "🎓 Suzuma Nyirizina",
        examLocked: "🔒 Suzuma Zingegurwa kuri 70%",
        examLockedSub: "Komeza kwiga ugeze kuri 70%!",
        examPassed: "Wapitiye Isuzuma!",
        examScore: "Amanota",
        studyHeader: "📚 Kwiga",
        studySub: "Hitamo icyiciro wifuza kwiga. Komeza kwisubiraho kugeza ubashye.",
        weakTitle: "Ibibazo Bigoye",
        weakSub: "ibibazo biracyategereza isuzumwa",
        howItWorksTitle: "Uburyo bwo Kwiga",
        howItWorksLines: [
          "• Subiza ibibazo 3 neza kugira ngo ubashye",
          "• Ibibazo wasubije nabi bigaruka inshuro nyinshi",
          "• Uzuza inzego zose mbere yo gufata isuzuma"
        ],
        examHeader: "🎓 Ikizamini Nsoza",
        examSub: "Ikizamini cyo kugerageza gikurikiza amabwiriza nyamukuru y'ibizamini bya leta.",
        examRulesTitle: "Amabwiriza y'Isuzuma",
        examRules: [
          "📝 Ibibazo 20 byatoranyijwe mu byiciro byose",
          "⏱️ Iminota 20 y'igihe cy'isuzuma",
          "🎯 Amanota 15/20 asabwa kugira ngo utsinde",
          "💔 Nta mitima ihungabana muri iki kizamini"
        ],
        startExamBtn: "Tangira Ikizamini",
        profileHeader: "Umwirondoro",
        settingsTitle: "Igenamiterere",
        langSetting: "Indimi",
        soundSetting: "Amajwi",
        logoutBtn: "🚪 Sohoka",
        questionMasteredLabel: "Ibibazo Yamenye",
        lessonsDoneLabel: "Session Zirangiye",
        dayStreakLabel: "Iminsi y'Umwete",
        weakQsLabel: "Ibibazo Bigoye",
        badgesTitle: "Imidari Yawe",
        bestScore: "Amanota menshi",
        noHeartsTitle: "Nta mitima usigaje! 💔",
        noHeartsSub: "Ugomba gutegereza iminota 30 ngo umutima wuzure, cyangwa wuzuze imitima yawe ako kanya kugira ngo ukomeze!",
        refillBtn: "❤️ Wuzuza Ako Kanya",
        backHomeBtn: "Subira Ahabanza",
        tryAgainBtn: "Subira Gukora",
        perfectSession: "Ibanze! Nta kosa!",
        greatSession: "Biragenze neza!",
        practiceSession: "Komeza Kwiga!",
        correctLabel: "Neza",
        wrongLabel: "Nabi",
        xpLabel: "XP",
        finishLessonBtn: "✅ Rangiza Isomo",
        exitConfirm: "Urifuza guhagarika iyi session?",
        teachFactTitle: "Iga Itegeko",
        readyBtn: "Ndyiteguye",
        questionLabel: "Ikibazo",
        correctAlert: "🎉 Ni byo!",
        wrongAlert: "😔 Ntabwo ari byo",
        continueBtn: "Komeza →",
        homeTab: "Ahabanza",
        learnTab: "Kwiga",
        examTab: "Isuzuma",
        profileTab: "Umwirondoro"
      },
      en: {
        welcomeTitle: "RwandaDrive",
        welcomeSub: "Master the road. Pass your exam.",
        enterName: "Enter your name...",
        startBtn: "Get Started",
        greeting: "Hello",
        keepLearning: "Keep learning until you pass your driving test!",
        level: "Level",
        xp: "XP",
        hearts: "Hearts",
        toNextLevel: "XP to next level",
        maxLevel: "Max Level Reached!",
        dailyGoal: "Daily Goal",
        masteredOf: "mastered of",
        questions: "questions",
        continueStudy: "📚 Continue Learning",
        reviewWeak: "🔁 Review Weak Areas",
        takeExam: "🎓 Take Mock Exam",
        examLocked: "🔒 Exam Unlocks at 70%",
        examLockedSub: "Reach 70% overall progress to unlock!",
        examPassed: "Exam Passed!",
        examScore: "Score",
        studyHeader: "📚 Learn",
        studySub: "Choose a category to study. Repeat until you master it.",
        weakTitle: "Weak Questions",
        weakSub: "questions need review",
        howItWorksTitle: "How it works",
        howItWorksLines: [
          "• Answer a question correctly to start mastering it",
          "• Wrong answers come back more often",
          "• Complete all categories before the final exam"
        ],
        examHeader: "🎓 Mock Exam",
        examSub: "This test mimics the style and constraints of the official Rwanda driving test.",
        examRulesTitle: "Exam Guidelines",
        examRules: [
          "📝 20 random questions from all categories",
          "⏱️ 20 minutes countdown timer",
          "🎯 15 out of 20 correct answers to pass",
          "💔 No hearts are lost during the mock exam"
        ],
        startExamBtn: "Start Exam Now",
        profileHeader: "Profile",
        settingsTitle: "Settings",
        langSetting: "Language",
        soundSetting: "Sound Effects",
        logoutBtn: "🚪 Log Out",
        questionMasteredLabel: "Questions Mastered",
        lessonsDoneLabel: "Sessions Done",
        dayStreakLabel: "Day Streak",
        weakQsLabel: "Weak Questions",
        badgesTitle: "Your Badges",
        bestScore: "Best Score",
        noHeartsTitle: "No Hearts Left! 💔",
        noHeartsSub: "Hearts recharge 1 every 30 minutes. You can refill them instantly to keep learning!",
        refillBtn: "❤️ Refill Instantly",
        backHomeBtn: "Back to Home",
        tryAgainBtn: "Try Again",
        perfectSession: "Perfect! No mistakes!",
        greatSession: "Great job!",
        practiceSession: "Keep practicing!",
        correctLabel: "Correct",
        wrongLabel: "Wrong",
        xpLabel: "XP",
        finishLessonBtn: "✅ Finish Lesson",
        exitConfirm: "Do you want to exit this session?",
        teachFactTitle: "Study Fact",
        readyBtn: "I'm Ready",
        questionLabel: "Question",
        correctAlert: "🎉 Correct!",
        wrongAlert: "😔 Incorrect",
        continueBtn: "Continue →",
        homeTab: "Home",
        learnTab: "Learn",
        examTab: "Exam",
        profileTab: "Profile"
      }
    };

    function t(key) {
      return translations[state.language][key] || translations['rw'][key] || key;
    }

    const appEl = document.getElementById('app');

    function saveState() {
      safeStorage.setItem('rwandadrive_username', state.username);
      safeStorage.setItem('rwandadrive_highscore', state.highScore);
      safeStorage.setItem('rwandadrive_total_correct', state.totalCorrect);
      safeStorage.setItem('rwandadrive_total_xp', state.totalXP);
      safeStorage.setItem('rwandadrive_streak', state.streak);
      safeStorage.setItem('rwandadrive_last_active_date', state.lastActiveDate);
      safeStorage.setItem('rwandadrive_hearts', state.hearts);
      safeStorage.setItem('rwandadrive_last_heart_recharge', state.lastHeartRecharge);
      safeStorage.setItem('rwandadrive_badges', JSON.stringify(state.badges));
      safeStorage.setItem('rwandadrive_language', state.language);
      safeStorage.setItem('rwandadrive_sound_enabled', state.soundEnabled ? 'true' : 'false');
      safeStorage.setItem('rwandadrive_total_lessons', state.totalLessons);
      safeStorage.setItem('rwandadrive_perfect_lessons', state.perfectLessons);
      safeStorage.setItem('rwandadrive_stats', JSON.stringify(state.stats));
    }

    function playSound(type) {
      if (!state.soundEnabled) return;
      let url = '';
      if (type === 'correct') url = config.dingUrl;
      else if (type === 'wrong') url = config.buzzUrl;
      else if (type === 'tap') url = 'https://actions.google.com/sounds/v1/ui/click.ogg';
      else if (type === 'complete') url = 'https://actions.google.com/sounds/v1/ui/positive_feedback.ogg';
      else if (type === 'streak') url = 'https://actions.google.com/sounds/v1/ui/notification.ogg';
      
      if (url) {
        const audio = new Audio(url);
        audio.volume = 0.4;
        audio.play().catch(() => {});
      }
    }

    function getLevelInfo(xp) {
      const thresholds = [0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000, 7000];
      let level = 1;
      for (let i = 0; i < thresholds.length; i++) {
        if (xp >= thresholds[i]) level = i + 1;
      }
      const current = thresholds[Math.min(level - 1, thresholds.length - 1)];
      const next = thresholds[Math.min(level, thresholds.length - 1)];
      const progress = next > current ? ((xp - current) / (next - current)) * 100 : 100;
      return { level, progress: Math.min(progress, 100), xpForNext: next - xp > 0 ? next - xp : 0 };
    }

    function getQuestionCategory(q) {
      const text = (q.q + " " + q.opts.join(" ")).toLowerCase();
      if (text.includes("icyapa") || text.includes("ibimenyetso") || text.includes("itara") || text.includes("kimenyetso") || text.includes("amatara")) return "signs";
      if (text.includes("umuvuduko") || text.includes("km/h") || text.includes("intera") || text.includes("amasegonda")) return "speed";
      if (text.includes("guparika") || text.includes("guhagarara") || text.includes("kuhagarara") || text.includes("gucanika")) return "parking";
      if (text.includes("inzira") || text.includes("iburyo") || text.includes("ibumoso") || text.includes("rondabu") || text.includes("isangano") || text.includes("kunyuranaho") || text.includes("kunyuraho")) return "priority";
      if (text.includes("umutekano") || text.includes("akaga") || text.includes("impanuka") || text.includes("ubutabazi") || text.includes("polisi") || text.includes("ubwishingizi") || text.includes("ibihe")) return "safety";
      return "rules";
    }

    function isQuestionMastered(idx) {
      const stat = state.stats[idx];
      return stat && stat.right > 0 && stat.right >= stat.wrong;
    }

    function getCategoryQuestions(catKey) {
      return questions.filter(q => getQuestionCategory(q) === catKey);
    }

    function getCategoryProgressPct(catKey) {
      const catQs = getCategoryQuestions(catKey);
      if (catQs.length === 0) return 0;
      const masteredCount = catQs.filter(q => isQuestionMastered(q.id)).length;
      return Math.round((masteredCount / catQs.length) * 100);
    }

    function getWeakQuestionIndices() {
      const weak = [];
      questions.forEach((q, idx) => {
        const stat = state.stats[idx];
        if (stat && stat.wrong > stat.right) {
          weak.push(idx);
        }
      });
      return weak;
    }

    function checkHeartRecharge() {
      if (state.hearts >= 5) return;
      const now = Date.now();
      const elapsed = now - state.lastHeartRecharge;
      const heartsToAdd = Math.floor(elapsed / (30 * 60 * 1000));
      if (heartsToAdd > 0) {
        state.hearts = Math.min(5, state.hearts + heartsToAdd);
        state.lastHeartRecharge = now - (elapsed % (30 * 60 * 1000));
        saveState();
      }
    }

    function updateStreak() {
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const lastActive = state.lastActiveDate;
      if (lastActive !== today) {
        if (lastActive === yesterday) {
          state.streak++;
        } else {
          state.streak = 1;
        }
        state.lastActiveDate = today;
        saveState();
      }
    }

    function checkNewBadges() {
      const currentBadges = state.badges || [];
      const newlyEarned = BADGES.filter(b => !currentBadges.includes(b.id) && b.condition(state));
      if (newlyEarned.length > 0) {
        newlyEarned.forEach(b => {
          state.badges.push(b.id);
          showBadgePopup(b);
        });
        saveState();
      }
    }

    function showBadgePopup(badge) {
      const popup = document.createElement('div');
      popup.className = 'modal-overlay';
      popup.style.zIndex = '1000';
      popup.innerHTML = \`
        <div class="modal animate-pop">
          <div class="text-8xl mb-4">\${badge.icon}</div>
          <div class="text-amber-500 font-bold uppercase tracking-widest text-xs mb-2">
            🎉 \${state.language === 'rw' ? 'Icupa Gishya!' : 'New Badge!'}
          </div>
          <h2 class="text-3xl font-black text-slate-800 mb-2">\${state.language === 'rw' ? badge.rw : badge.en}</h2>
          <p class="text-slate-500 mb-6 font-bold text-sm">\${state.language === 'rw' ? badge.descRw : badge.descEn}</p>
          <button onclick="this.closest('.modal-overlay').remove(); playSound('tap');" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-sm">
            🚀 \${state.language === 'rw' ? 'Komeza!' : 'Keep Going!'}
          </button>
        </div>
      \`;
      document.body.appendChild(popup);
      playSound('complete');
    }

    function showXpToast(amount) {
      const toast = document.createElement('div');
      toast.className = 'xp-toast';
      toast.innerText = \`+\${amount} XP 💰\`;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 1500);
    }

    function switchTab(tabId) {
      playSound('tap');
      state.activeTab = tabId;
      renderDashboard();
    }

    function toggleLanguage() {
      playSound('tap');
      state.language = state.language === 'en' ? 'rw' : 'en';
      saveState();
      if (!state.username) {
        renderWelcome();
      } else {
        renderDashboard();
      }
    }

    function toggleSound() {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      renderDashboard();
      playSound('tap');
    }

    function signOutUser() {
      if (confirm(state.language === 'rw' ? 'Urifuza gusohoka?' : 'Are you sure you want to sign out?')) {
        playSound('tap');
        state.username = '';
        state.totalXP = 0;
        state.streak = 0;
        state.lastActiveDate = '';
        state.hearts = 5;
        state.lastHeartRecharge = Date.now();
        state.badges = [];
        state.totalLessons = 0;
        state.perfectLessons = 0;
        state.stats = {};
        state.activeTab = 'home';
        state.currentMode = null;
        saveState();
        renderWelcome();
      }
    }

    function initApp() {
      if (safeStorage.getItem('provis_username') && !safeStorage.getItem('rwandadrive_username')) {
        saveState();
      }
      if (!state.username) {
        renderWelcome();
      } else {
        renderDashboard();
      }
    }

    function renderWelcome() {
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col bg-white h-full relative overflow-y-auto">
          <!-- Hero Section -->
          <div class="bg-gradient-to-br from-green-500 to-blue-500 text-white py-12 px-6 text-center shadow-md relative">
            <div class="absolute right-4 top-4">
              <button class="lang-toggle text-white bg-white/20 border-white/30" onclick="toggleLanguage()">
                🌍 \${state.language.toUpperCase()}
              </button>
            </div>
            <div class="text-6xl mb-4 animate-pop">🚗</div>
            <h1 class="text-4xl font-black tracking-tight">\${t('welcomeTitle')}</h1>
            <p class="text-slate-100 font-bold text-sm mt-2 opacity-95">\${t('welcomeSub')}</p>
          </div>
          
          <!-- Onboarding Form -->
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div class="space-y-6 pt-4">
              <div class="space-y-2">
                <label class="block text-slate-500 font-black text-xs uppercase tracking-widest text-left">\${state.language === 'rw' ? 'Amazina Yanyu' : 'Full Name'}</label>
                <input id="nameInput" type="text" placeholder="\${t('enterName')}" class="w-full bg-slate-50 border-2 border-slate-200 focus:border-green-400 focus:bg-white rounded-2xl py-4 px-6 text-center font-black text-lg focus:outline-none transition-all duration-200">
              </div>
              
              <!-- Features list -->
              <div class="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div class="flex items-center gap-3 text-xs font-black text-slate-500">
                  <span class="text-base">🎯</span>
                  <span>\${state.language === 'rw' ? '327+ Ibibazo by\\'Ibizami' : '327+ Official Exam Questions'}</span>
                </div>
                <div class="flex items-center gap-3 text-xs font-black text-slate-500">
                  <span class="text-base">🔥</span>
                  <span>\${state.language === 'rw' ? 'Umwete n\\'ishimwe rya XP' : 'Daily Streak & XP Rewards'}</span>
                </div>
                <div class="flex items-center gap-3 text-xs font-black text-slate-500">
                  <span class="text-base">🏆</span>
                  <span>\${state.language === 'rw' ? 'Imidari n\\'ibikorwa by\\'umwihariko' : 'Badges & Achievements'}</span>
                </div>
              </div>
            </div>
            
            <button onclick="saveUser()" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-md mt-6">
              🚀 \${t('startBtn')}
            </button>
          </div>
        </div>
      \`;
    }

    function saveUser() {
      const name = document.getElementById('nameInput').value.trim();
      if (!name) return;
      
      playSound('complete');
      state.username = name;
      state.hearts = 5;
      state.lastHeartRecharge = Date.now();
      state.streak = 1;
      state.lastActiveDate = new Date().toDateString();
      saveState();
      renderDashboard();
    }

    function renderDashboard() {
      checkHeartRecharge();
      
      const mastered = questions.filter((_, i) => isQuestionMastered(i)).length;
      const overallPct = Math.round((mastered / questions.length) * 100);
      const { level, progress, xpForNext } = getLevelInfo(state.totalXP);
      
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col h-full bg-slate-50 relative pb-[70px]">
          <!-- Top Bar -->
          <div class="bg-white border-b-2 border-slate-100 px-5 py-4 flex items-center justify-between sticky top-0 z-50">
            <div class="logo font-black text-xl text-green-500 flex items-center gap-2">🚗 RwandaDrive</div>
            <div class="flex items-center gap-3">
              <button class="lang-toggle" onclick="toggleLanguage()">
                🌍 \${state.language.toUpperCase()}
              </button>
              <div class="streak-badge">🔥 \${state.streak}</div>
              <div class="flex items-center gap-1 font-black text-red-500">
                ❤️ <span id="topHearts">\${state.hearts}</span>
              </div>
            </div>
          </div>
          
          <!-- Content Container -->
          <div id="tabContent" class="flex-1 overflow-y-auto px-5 py-6">
          </div>
          
          <!-- Bottom Navigation -->
          <nav class="bottom-nav">
            <button onclick="switchTab('home')" class="nav-item \${state.activeTab === 'home' ? 'active' : ''}">
              <svg viewBox="0 0 24 24" fill="\${state.activeTab === 'home' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <span>\${t('homeTab')}</span>
            </button>
            <button onclick="switchTab('learn')" class="nav-item \${state.activeTab === 'learn' ? 'active' : ''}">
              <svg viewBox="0 0 24 24" fill="\${state.activeTab === 'learn' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
              <span>\${t('learnTab')}</span>
            </button>
            <button onclick="switchTab('exam')" class="nav-item \${state.activeTab === 'exam' ? 'active' : ''}">
              <svg viewBox="0 0 24 24" fill="\${state.activeTab === 'exam' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
              <span>\${t('examTab')}</span>
            </button>
            <button onclick="switchTab('profile')" class="nav-item \${state.activeTab === 'profile' ? 'active' : ''}">
              <svg viewBox="0 0 24 24" fill="\${state.activeTab === 'profile' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>\${t('profileTab')}</span>
            </button>
          </nav>
        </div>
      \`;
      
      if (state.activeTab === 'home') renderHomeTab(overallPct, level, progress, xpForNext);
      else if (state.activeTab === 'learn') renderLearnTab();
      else if (state.activeTab === 'exam') renderExamTab(overallPct);
      else if (state.activeTab === 'profile') renderProfileTab(mastered, level, progress, xpForNext);
    }

    function renderHomeTab(overallPct, level, progress, xpForNext) {
      const el = document.getElementById('tabContent');
      const h = new Date().getHours();
      let greeting = h < 12 ? t('greeting') + ' mwaramutse' : h < 17 ? t('greeting') + ' mwiriwe' : t('greeting') + ' muraho';
      if (state.language === 'en') {
        greeting = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
      }
      const weakCount = getWeakQuestionIndices().length;
      
      el.innerHTML = \`
        <div class="fade-in space-y-6">
          <!-- Greeting -->
          <div>
            <h1 class="text-2xl font-black text-slate-800 text-left">\${greeting}, \${state.username.split(' ')[0]}! 👋</h1>
            <p class="text-slate-400 font-bold text-sm mt-1 text-left">\${t('keepLearning')}</p>
          </div>
          
          <!-- Stats Row -->
          <div class="grid grid-cols-3 gap-3">
            <div class="bg-white rounded-2xl p-4 text-center border-2 border-slate-100 shadow-sm">
              <div class="text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">\${t('level')}</div>
              <div class="text-xl font-black text-purple-500">⭐ \${level}</div>
            </div>
            <div class="bg-white rounded-2xl p-4 text-center border-2 border-slate-100 shadow-sm">
              <div class="text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">\${t('xp')}</div>
              <div class="text-xl font-black text-amber-500">💰 \${state.totalXP}</div>
            </div>
            <div class="bg-white rounded-2xl p-4 text-center border-2 border-slate-100 shadow-sm">
              <div class="text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">\${t('hearts')}</div>
              <div class="text-xl font-black text-red-500">❤️ \${state.hearts}</div>
            </div>
          </div>
          
          <!-- Level Progress Card -->
          <div class="bg-purple-50 rounded-2xl p-5 border-2 border-purple-100 shadow-sm">
            <div class="flex justify-between items-center mb-2">
              <span class="font-black text-purple-700 text-sm">⭐ \${t('level')} \${level}</span>
              <span class="text-xs text-purple-500 font-bold">
                \${xpForNext > 0 ? \`\${xpForNext} \${t('toNextLevel')}\` : t('maxLevel')}
              </span>
            </div>
            <div class="progress-bar" style="height: 14px;">
              <div class="progress-fill" style="width: \${progress}%; background-color: var(--purple);"></div>
            </div>
          </div>
          
          <!-- Daily Goal Card -->
          <div class="bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm flex items-center gap-4">
            <div class="text-4xl">🎯</div>
            <div class="flex-1 text-left">
              <h3 class="font-black text-slate-800 text-base">\${t('dailyGoal')}</h3>
              <p class="text-xs text-slate-400 font-bold mt-0.5">
                \${questions.filter((_, i) => isQuestionMastered(i)).length}/\${questions.length} \${t('masteredOf')} \${t('questions')}
              </p>
              <div class="progress-bar mt-2" style="height: 10px;">
                <div class="progress-fill" style="width: \${overallPct}%;"></div>
              </div>
            </div>
            <div class="text-2xl font-black text-green-500">\${overallPct}%</div>
          </div>
          
          <!-- Quick Actions -->
          <div class="space-y-3 pt-2">
            <button onclick="startLeastCompletedCategory()" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-sm flex items-center justify-center">
              \${t('continueStudy')}
            </button>
            
            \${weakCount > 0 ? \`
              <button onclick="startMode('exercise')" class="w-full bg-amber-500 hover:bg-amber-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-amber-600 btn-3d shadow-sm flex items-center justify-center">
                \${t('reviewWeak')} (\${weakCount})
              </button>
            \` : ''}
            
            \${overallPct >= 70 ? \`
              <button onclick="startMode('exam')" class="w-full bg-slate-800 hover:bg-slate-700 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-slate-900 btn-3d shadow-sm flex items-center justify-center">
                \${t('takeExam')}
              </button>
            \` : \`
              <div class="bg-slate-100 border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center">
                <div class="text-3xl mb-2">🔒</div>
                <h4 class="font-black text-slate-700 text-sm">\${t('examLocked')}</h4>
                <p class="text-xs text-slate-400 font-bold mt-1">\${t('examLockedSub')}</p>
              </div>
            \`}
          </div>
          
          <!-- Last exam result -->
          \${state.highScore >= config.passScore ? \`
            <div class="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-5 text-center">
              <div class="text-4xl mb-2">🎓</div>
              <h4 class="font-black text-green-700 text-base">\${t('examPassed')}</h4>
              <p class="text-xs text-slate-500 font-bold mt-1">\${t('examScore')}: \${state.highScore}/20</p>
            </div>
          \` : ''}
        </div>
      \`;
    }

    function renderLearnTab() {
      const el = document.getElementById('tabContent');
      const weakCount = getWeakQuestionIndices().length;
      
      let html = \`
        <div class="fade-in space-y-4">
          <div>
            <h1 class="text-2xl font-black text-slate-800 text-left">\${t('studyHeader')}</h1>
            <p class="text-slate-400 font-bold text-sm mt-1 text-left">\${t('studySub')}</p>
          </div>
          
          <div class="space-y-3 pt-2">
      \`;
      
      Object.entries(CATEGORIES).forEach(([key, cat]) => {
        const catQs = getCategoryQuestions(key);
        const masteredCount = catQs.filter(q => isQuestionMastered(q.id)).length;
        const pct = catQs.length ? Math.round((masteredCount / catQs.length) * 100) : 0;
        
        html += \`
          <div class="category-card" onclick="startMode('learn', '\${key}')">
            <div class="cat-icon" style="background-color: \${cat.color}15; color: \${cat.color};">
              \${cat.icon}
            </div>
            <div class="cat-info">
              <div class="cat-name">\${state.language === 'rw' ? cat.rw : cat.en}</div>
              <div class="cat-progress-bar">
                <div class="cat-progress-fill" style="width: \${pct}%; background-color: \${cat.color};"></div>
              </div>
              <div class="cat-stats">
                \${masteredCount}/\${catQs.length} \${t('masteredOf')} \${t('questions')} • \${pct}%
                \${pct === 100 ? ' ✅' : ''}
              </div>
            </div>
            <div class="text-slate-300 font-bold text-xl">›</div>
          </div>
        \`;
      });
      
      if (weakCount > 0) {
        html += \`
          <div class="category-card border-amber-300" style="background-color: #FFFDF9;" onclick="startMode('exercise')">
            <div class="cat-icon bg-amber-100 text-amber-500">
              🔁
            </div>
            <div class="cat-info">
              <div class="cat-name text-amber-700">\${t('weakTitle')}</div>
              <div class="cat-stats text-amber-600">
                \${weakCount} \${t('weakSub')}
              </div>
            </div>
            <div class="text-amber-400 font-bold text-xl">›</div>
          </div>
        \`;
      }
      
      html += \`
          </div>
          
          <!-- Info Box -->
          <div class="bg-slate-100 rounded-2xl p-5 border-2 border-slate-200 mt-4 text-left">
            <h4 class="font-black text-slate-700 text-sm mb-2">💡 \${t('howItWorksTitle')}</h4>
            <div class="text-xs text-slate-500 font-bold space-y-1.5 leading-relaxed">
              \${t('howItWorksLines').map(line => \`<p>\${line}</p>\`).join('')}
            </div>
          </div>
        </div>
      \`;
      
      el.innerHTML = html;
    }

    function renderExamTab(overallPct) {
      const el = document.getElementById('tabContent');
      el.innerHTML = \`
        <div class="fade-in space-y-6">
          <div>
            <h1 class="text-2xl font-black text-slate-800 text-left">\${t('examHeader')}</h1>
            <p class="text-slate-400 font-bold text-sm mt-1 text-left">\${t('examSub')}</p>
          </div>
          
          <!-- Exam Banner -->
          <div class="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-lg text-center relative overflow-hidden">
            <div class="absolute -right-10 -bottom-10 text-9xl opacity-10">🎓</div>
            <div class="text-5xl mb-4">🎓</div>
            <h2 class="text-2xl font-black mb-1">RwandaDrive Exam</h2>
            <p class="text-slate-300 text-xs font-bold uppercase tracking-wider">\${state.language === 'rw' ? 'Isuzumabumenyi Nyamukuru' : 'Official Simulation'}</p>
          </div>
          
          <!-- Guidelines Card -->
          <div class="bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm space-y-4 text-left">
            <h3 class="font-black text-slate-800 text-base border-b-2 border-slate-50 pb-2">📋 \${t('examRulesTitle')}</h3>
            <div class="space-y-3">
              \${t('examRules').map(rule => \`
                <div class="flex items-center gap-3 font-bold text-slate-600 text-sm">
                  <span>\${rule}</span>
                </div>
              \`).join('')}
            </div>
          </div>
          
          <!-- Start Button -->
          <div class="pt-2">
            \${overallPct >= 70 ? \`
              <button onclick="startMode('exam')" class="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-slate-950 btn-3d shadow-md flex items-center justify-center">
                🚀 \${t('startExamBtn')}
              </button>
            \` : \`
              <div class="bg-slate-100 border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center">
                <div class="text-3xl mb-2">🔒</div>
                <h4 class="font-black text-slate-700 text-sm">\${t('examLocked')}</h4>
                <p class="text-xs text-slate-400 font-bold mt-1">\${t('examLockedSub')}</p>
              </div>
            \`}
          </div>
        </div>
      \`;
    }

    function renderProfileTab(mastered, level, progress, xpForNext) {
      const el = document.getElementById('tabContent');
      const earned = state.badges || [];
      
      el.innerHTML = \`
        <div class="fade-in space-y-6 pb-6">
          <!-- Header -->
          <div class="flex justify-between items-center">
            <h1 class="text-2xl font-black text-slate-800">\${t('profileHeader')}</h1>
            <button onclick="signOutUser()" class="text-red-500 font-black text-sm hover:text-red-700 transition-colors">
              \${state.language === 'rw' ? 'Sohoka' : 'Sign Out'}
            </button>
          </div>
          
          <!-- Profile Card -->
          <div class="bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm text-center flex flex-col items-center">
            <div class="w-20 h-20 rounded-2xl bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center text-white text-3xl font-black mb-3 shadow-md">
              \${(state.username || 'D')[0].toUpperCase()}
            </div>
            <h2 class="text-xl font-black text-slate-800">\${state.username}</h2>
            <p class="text-slate-400 font-bold text-xs mt-0.5">RwandaDrive Student</p>
            
            <div class="flex justify-center gap-2 mt-4">
              <span class="level-badge">⭐ \${t('level')} \${level}</span>
              <span class="streak-badge">🔥 \${state.streak} \${state.language === 'rw' ? 'Iminsi' : 'Days'}</span>
            </div>
          </div>
          
          <!-- Stats Grid -->
          <div class="grid grid-cols-2 gap-3 text-left">
            <div class="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-sm">
              <div class="text-2xl mb-1">🎯</div>
              <div class="text-lg font-black text-slate-800">\${mastered}/\${questions.length}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">\${t('questionMasteredLabel')}</div>
            </div>
            <div class="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-sm">
              <div class="text-2xl mb-1">📚</div>
              <div class="text-lg font-black text-slate-800">\${state.totalLessons}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">\${t('lessonsDoneLabel')}</div>
            </div>
            <div class="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-sm">
              <div class="text-2xl mb-1">🏆</div>
              <div class="text-lg font-black text-slate-800">\${state.highScore}/20</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">\${t('bestScore')}</div>
            </div>
            <div class="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-sm">
              <div class="text-2xl mb-1">🔁</div>
              <div class="text-lg font-black text-slate-800">\${getWeakQuestionIndices().length}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">\${t('weakQsLabel')}</div>
            </div>
          </div>
          
          <!-- Badges Section -->
          <div class="space-y-3 text-left">
            <h3 class="font-black text-slate-800 text-base flex items-center gap-2">
              🏅 \${t('badgesTitle')} 
              <span class="text-slate-300 text-sm font-bold">\${earned.length}/\${BADGES.length}</span>
            </h3>
            
            <div class="space-y-2">
              \${BADGES.map(b => {
                const isEarned = earned.includes(b.id);
                return \`
                  <div class="badge-item \${isEarned ? '' : 'badge-locked'}">
                    <span class="badge-icon">\${b.icon}</span>
                    <div class="badge-info text-left">
                      <div class="badge-name">\${state.language === 'rw' ? b.rw : b.en}</div>
                      \${isEarned ? \`<div class="badge-earned">✅ \${state.language === 'rw' ? 'Wabikeye!' : 'Earned!'}</div>\` : \`<div class="text-xs text-slate-400 font-bold mt-0.5">\${state.language === 'rw' ? b.descRw : b.descEn}</div>\`}
                    </div>
                    \${!isEarned ? '<span class="text-slate-300">🔒</span>' : ''}
                  </div>
                \`;
              }).join('')}
            </div>
          </div>
          
          <!-- Settings Section -->
          <div class="space-y-3 text-left">
            <h3 class="font-black text-slate-800 text-base">⚙️ \${t('settingsTitle')}</h3>
            <div class="bg-white rounded-2xl border-2 border-slate-100 p-4 shadow-sm space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <div class="font-bold text-slate-700 text-sm">\${t('langSetting')}</div>
                  <div class="text-xs text-slate-400 font-bold mt-0.5">\${state.language === 'en' ? '🇬🇧 English' : '🇷🇼 Kinyarwanda'}</div>
                </div>
                <button onclick="toggleLanguage()" class="bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-1.5 font-black text-xs text-slate-600 hover:border-green-400 hover:text-green-500 transition-all">
                  \${state.language === 'rw' ? 'Hindura' : 'Switch'}
                </button>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-bold text-slate-700 text-sm">\${t('soundSetting')}</div>
                  <div class="text-xs text-slate-400 font-bold mt-0.5">\${state.soundEnabled ? '🔊 On' : '🔇 Off'}</div>
                </div>
                <button onclick="toggleSound()" class="bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-1.5 font-black text-xs text-slate-600 hover:border-green-400 hover:text-green-500 transition-all">
                  \${state.soundEnabled ? (state.language === 'rw' ? 'Funga' : 'Turn Off') : (state.language === 'rw' ? 'Fungura' : 'Turn On')}
                </button>
              </div>
            </div>
          </div>
        </div>
      \`;
    }

    function startLeastCompletedCategory() {
      playSound('tap');
      let lowestCat = 'signs';
      let lowestPct = 101;
      Object.keys(CATEGORIES).forEach(catKey => {
        const pct = getCategoryProgressPct(catKey);
        if (pct < lowestPct) {
          lowestPct = pct;
          lowestCat = catKey;
        }
      });
      startMode('learn', lowestCat);
    }

    function clearExamTimer() { 
      if (state.timerInterval) { 
        clearInterval(state.timerInterval); 
        state.timerInterval = null; 
      } 
    }

    function startMode(mode, category) {
      clearExamTimer();
      state.currentMode = mode;
      state.currentIndex = 0;
      state.currentScore = 0;
      state.answered = false;
      selectedOptionIdx = null;
      
      const sessionQuestions = [];
      const allIndices = questions.map((_, i) => i);
      
      if (mode === 'learn') {
        const catQuestions = questions.filter(q => getQuestionCategory(q) === category);
        if (catQuestions.length === 0) {
          alert('No questions in this category!');
          state.currentMode = null;
          renderDashboard();
          return;
        }
        
        const catIndices = questions
          .map((q, idx) => ({ q, idx }))
          .filter(item => getQuestionCategory(item.q) === category)
          .map(item => item.idx);
          
        const unvisited = catIndices.filter(i => !state.stats[i]);
        const wrongOnes = catIndices.filter(i => state.stats[i] && state.stats[i].wrong > 0);
        const priorityPool = [...unvisited, ...wrongOnes];
        const randomPool = catIndices.filter(i => !priorityPool.includes(i));
        
        const combined = [
          ...priorityPool.sort(() => Math.random() - 0.5), 
          ...randomPool.sort(() => Math.random() - 0.5)
        ];
        
        const size = Math.min(10, combined.length);
        for (let i = 0; i < size; i++) {
          const qIndex = combined[i];
          sessionQuestions.push({...questions[qIndex], originalIndex: qIndex});
        }
        state.questionsPool = sessionQuestions;
        renderTeach();
      } else if (mode === 'exercise') {
        const weakIndices = getWeakQuestionIndices();
        if (weakIndices.length === 0) {
          alert('No weak questions to review!');
          state.currentMode = null;
          renderDashboard();
          return;
        }
        
        weakIndices.sort(() => Math.random() - 0.5);
        const size = Math.min(10, weakIndices.length);
        for (let i = 0; i < size; i++) {
          const qIndex = weakIndices[i];
          sessionQuestions.push({...questions[qIndex], originalIndex: qIndex});
        }
        state.questionsPool = sessionQuestions;
        renderQuestion();
      } else if (mode === 'exam') {
        const shuffled = [...allIndices].sort(() => Math.random() - 0.5);
        const size = Math.min(20, shuffled.length);
        for (let i = 0; i < size; i++) {
          const qIndex = shuffled[i];
          sessionQuestions.push({...questions[qIndex], originalIndex: qIndex});
        }
        state.questionsPool = sessionQuestions;
        state.timeLeft = 1200;
        
        state.timerInterval = setInterval(() => {
          state.timeLeft--;
          const timerVal = document.getElementById('timerVal');
          if (timerVal) {
            const mins = Math.floor(state.timeLeft / 60).toString().padStart(2, '0');
            const secs = (state.timeLeft % 60).toString().padStart(2, '0');
            timerVal.innerText = \`\${mins}:\${secs}\`;
            if (state.timeLeft <= 120) {
              const badge = document.getElementById('timerBadge');
              if (badge) {
                badge.classList.remove('bg-red-50', 'text-red-500', 'border-red-200');
                badge.classList.add('bg-red-500', 'text-white', 'border-red-600', 'animate-pulse');
              }
            }
          }
          if (state.timeLeft <= 0) {
            clearExamTimer();
            finishSession();
          }
        }, 1000);
        
        renderQuestion();
      }
    }

    function renderTeach() {
      const q = state.questionsPool[state.currentIndex];
      const progress = (state.currentIndex / state.questionsPool.length) * 100;
      const cat = CATEGORIES[getQuestionCategory(q)] || { icon: "🚗", color: "#58CC02" };
      
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col fade-in bg-blue-50/70 h-full relative pb-24">
          <!-- Lesson Progress Bar -->
          <div class="px-5 py-5 flex items-center justify-between bg-white border-b-2 border-slate-100">
            <button onclick="confirmExit()" class="text-slate-400 hover:text-slate-600 text-2xl transition-colors font-bold">✕</button>
            <div class="flex-1 mx-4">
              <div class="progress-bar" style="height: 12px;">
                <div class="progress-fill" style="width: \${progress}%;"></div>
              </div>
            </div>
            <div class="flex items-center gap-1 font-black text-red-500">
              ❤️ <span>\${state.hearts}</span>
            </div>
          </div>
          
          <!-- Category Indicator -->
          <div class="px-5 pt-6 flex justify-start">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black" style="background-color: \${cat.color}15; color: \${cat.color};">
              \${cat.icon} \${state.language === 'rw' ? cat.rw : cat.en}
            </span>
          </div>
          
          <!-- Fact Study Card -->
          <div class="flex-1 px-5 flex flex-col justify-center items-center text-center">
            <div class="w-24 h-24 bg-white text-blue-500 rounded-3xl flex items-center justify-center text-5xl mb-6 shadow-md border-2 border-blue-100 animate-pop">
              💡
            </div>
            <h2 class="text-blue-600 font-black uppercase tracking-widest text-xs mb-3">\${t('teachFactTitle')}</h2>
            <p class="text-2xl font-black text-slate-800 leading-snug max-w-sm">\${q.fact}</p>
          </div>
          
          <!-- Next Action Button -->
          <div class="absolute bottom-0 left-0 w-full p-5 border-t-2 border-slate-100 bg-white">
            <button onclick="playSound('tap'); renderQuestion();" class="w-full bg-blue-500 hover:bg-blue-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-blue-600 btn-3d shadow-sm">
              \${t('readyBtn')}
            </button>
          </div>
        </div>
      \`;
    }

    let selectedOptionIdx = null;

    function selectOption(idx) {
      if (state.answered) return;
      playSound('tap');
      selectedOptionIdx = idx;
      
      document.querySelectorAll('.option-btn').forEach((btn, i) => {
        if (i === idx) {
          btn.classList.add('selected');
        } else {
          btn.classList.remove('selected');
        }
      });
      
      const checkBtn = document.getElementById('checkBtn');
      if (checkBtn) {
        checkBtn.disabled = false;
        checkBtn.classList.remove('bg-slate-200', 'text-slate-400', 'border-slate-300', 'opacity-50', 'cursor-not-allowed');
        checkBtn.classList.add('bg-blue-500', 'text-white', 'border-blue-600');
        checkBtn.innerText = state.language === 'rw' ? 'Genzura' : 'Check';
      }
    }

    function renderQuestion() {
      state.answered = false;
      selectedOptionIdx = null;
      
      const q = state.questionsPool[state.currentIndex];
      const progress = (state.currentIndex / state.questionsPool.length) * 100;
      const cat = CATEGORIES[getQuestionCategory(q)] || { icon: "🚗", color: "#58CC02" };
      
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col fade-in h-full relative pb-24">
          <!-- Session Header -->
          <div class="px-5 py-5 flex items-center justify-between bg-white border-b-2 border-slate-100">
            <button onclick="confirmExit()" class="text-slate-400 hover:text-slate-600 text-2xl transition-colors font-bold">✕</button>
            <div class="flex-1 mx-4">
              <div class="progress-bar" style="height: 12px;">
                <div class="progress-fill" style="width: \${progress}%;"></div>
              </div>
            </div>
            
            \${state.currentMode === 'exam' ? \`
              <div class="bg-red-50 text-red-500 px-3 py-1 rounded-xl text-xs font-black flex items-center border border-red-200 animate-fade" id="timerBadge">
                <i class="fa-solid fa-clock mr-1"></i><span id="timerVal">\${Math.floor(state.timeLeft / 60).toString().padStart(2, '0')}:\${(state.timeLeft % 60).toString().padStart(2, '0')}</span>
              </div>
            \` : \`
              <div class="flex items-center gap-1 font-black text-red-500">
                ❤️ <span>\${state.hearts}</span>
              </div>
            \`}
          </div>
          
          <!-- Category Indicator -->
          <div class="px-5 pt-4 flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black" style="background-color: \${cat.color}15; color: \${cat.color};">
              \${cat.icon} \${state.language === 'rw' ? cat.rw : cat.en}
            </span>
            <span class="text-slate-400 text-xs font-bold font-black">\${state.currentIndex + 1}/\${state.questionsPool.length}</span>
          </div>
          
          <!-- Question Body -->
          <div class="px-5 pt-4 text-left">
            <h2 class="text-xl font-black text-slate-800 leading-tight">\${q.q}</h2>
          </div>
          
          <!-- Options Grid -->
          <div class="flex-1 px-5 py-6 space-y-3 overflow-y-auto">
            \${q.opts.map((opt, i) => \`
              <button id="opt-\${i}" onclick="selectOption(\${i})" class="option-btn">
                <span class="option-letter">\${String.fromCharCode(65 + i)}</span>
                <span class="flex-1 leading-snug text-left">\${opt}</span>
              </button>
            \`).join('')}
          </div>
          
          <!-- Bottom Action Area -->
          <div id="actionArea" class="absolute bottom-0 left-0 w-full p-5 border-t-2 border-slate-100 bg-white">
            <button id="checkBtn" disabled onclick="checkAnswer()" class="w-full bg-slate-200 text-slate-400 font-black text-xl py-4 rounded-2xl border-b-4 border-slate-300 btn-3d opacity-50 cursor-not-allowed">
              \${state.language === 'rw' ? 'Hitamo' : 'Select'}
            </button>
          </div>
        </div>
      \`;
    }

    function checkAnswer() {
      if (state.answered || selectedOptionIdx === null) return;
      state.answered = true;
      
      const q = state.questionsPool[state.currentIndex];
      const correct = selectedOptionIdx === q.ans;
      const qIdx = q.originalIndex;
      
      if (!state.stats[qIdx]) state.stats[qIdx] = { right: 0, wrong: 0 };
      
      let xpGained = 0;
      if (correct) {
        state.currentScore++;
        state.totalCorrect++;
        state.stats[qIdx].right++;
        xpGained = 10;
        state.totalXP += xpGained;
        playSound('correct');
        showXpToast(xpGained);
      } else {
        state.stats[qIdx].wrong++;
        playSound('wrong');
        if (state.currentMode !== 'exam') {
          state.hearts = Math.max(0, state.hearts - 1);
          state.lastHeartRecharge = Date.now();
        }
      }
      
      saveState();
      
      document.querySelectorAll('.option-btn').forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.add('disabled');
        btn.classList.remove('selected');
        
        if (i === q.ans) {
          btn.classList.add('correct');
        } else if (i === selectedOptionIdx && !correct) {
          btn.classList.add('wrong');
        }
      });
      
      const actionArea = document.getElementById('actionArea');
      actionArea.className = \`absolute bottom-0 left-0 w-full p-5 border-t-2 bg-white \${correct ? 'border-green-100 bg-green-50/90' : 'border-red-100 bg-red-50/90'} transition-colors duration-300 z-10 text-left\`;
      
      actionArea.innerHTML = \`
        <div class="fade-in">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="text-lg">\${correct ? '🎉' : '😔'}</span>
            <h3 class="text-lg font-black \${correct ? 'text-green-700' : 'text-red-700'}">
              \${correct ? t('correctAlert') : t('wrongAlert')}
            </h3>
          </div>
          <p class="text-xs \${correct ? 'text-green-600' : 'text-red-600'} font-bold mb-4 leading-relaxed">\${q.fact}</p>
          <button onclick="nextQuestion()" class="w-full \${correct ? 'bg-green-500 hover:bg-green-400 border-green-600' : 'bg-red-500 hover:bg-red-400 border-red-600'} text-white font-black text-xl py-4 rounded-2xl border-b-4 btn-3d shadow-sm">
            \${t('continueBtn')}
          </button>
        </div>
      \`;
    }

    function nextQuestion() {
      if (state.hearts <= 0 && state.currentMode !== 'exam') {
        renderNoHeartsScreen();
        return;
      }
      
      state.currentIndex++;
      if (state.currentIndex < state.questionsPool.length) {
        if (state.currentMode === 'learn') {
          renderTeach();
        } else {
          renderQuestion();
        }
      } else {
        finishSession();
      }
    }

    function renderNoHeartsScreen() {
      clearExamTimer();
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col items-center justify-center p-10 text-center fade-in bg-white h-full">
          <div class="text-8xl mb-6">💔</div>
          <h1 class="text-3xl font-black text-red-500 mb-2">\${t('noHeartsTitle')}</h1>
          <p class="text-slate-400 mb-10 font-bold text-sm leading-relaxed">\${t('noHeartsSub')}</p>
          
          <div class="w-full space-y-3">
            <button onclick="refillHearts()" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-sm">
              ❤️ \${t('refillBtn')} (Free)
            </button>
            <button onclick="playSound('tap'); state.currentMode = null; renderDashboard();" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-black text-xl py-4 rounded-2xl border-b-4 border-slate-300 btn-3d shadow-sm">
              \${t('backHomeBtn')}
            </button>
          </div>
        </div>
      \`;
    }

    function refillHearts() {
      playSound('complete');
      state.hearts = 5;
      state.lastHeartRecharge = Date.now();
      saveState();
      
      if (state.questionsPool && state.currentIndex < state.questionsPool.length) {
        if (state.currentMode === 'learn') {
          renderTeach();
        } else {
          renderQuestion();
        }
      } else {
        state.currentMode = null;
        renderDashboard();
      }
    }

    function finishSession() {
      clearExamTimer();
      playSound('complete');
      
      const isExam = state.currentMode === 'exam';
      const passed = isExam ? state.currentScore >= config.passScore : true;
      const pct = Math.round((state.currentScore / state.questionsPool.length) * 100);
      const isPerfect = pct === 100;
      
      state.totalLessons++;
      if (isPerfect) {
        state.perfectLessons++;
      }
      
      if (isExam) {
        if (state.currentScore > state.highScore) {
          state.highScore = state.currentScore;
        }
      }
      
      updateStreak();
      checkNewBadges();
      saveState();
      
      appEl.innerHTML = \`
        <div class="flex-1 flex flex-col items-center justify-center p-8 text-center fade-in bg-white h-full relative overflow-y-auto">
          <div class="text-7xl mb-4 animate-pop">
            \${isPerfect ? '💎' : passed ? '🎉' : '🔥'}
          </div>
          
          <h1 class="text-3xl font-black \${passed ? 'text-green-500' : 'text-orange-500'} mb-2">
            \${isPerfect ? t('perfectSession') : passed ? t('greatSession') : t('practiceSession')}
          </h1>
          
          <p class="text-slate-400 font-bold text-sm mb-8">
            \${state.language === 'rw' 
              ? \`Wabonye \${state.currentScore} kuri \${state.questionsPool.length} ibibazo\` 
              : \`You answered \${state.currentScore} out of \${state.questionsPool.length} correctly\`}
          </p>
          
          <!-- Stats Cards -->
          <div class="grid grid-cols-3 gap-3 w-full mb-10">
            <div class="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4">
              <div class="text-2xl font-black text-green-500">\${state.currentScore}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">\${t('correctLabel')}</div>
            </div>
            <div class="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4">
              <div class="text-2xl font-black text-red-500">\${state.questionsPool.length - state.currentScore}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">\${t('wrongLabel')}</div>
            </div>
            <div class="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4">
              <div class="text-2xl font-black text-amber-500">+\${state.currentScore * 10}</div>
              <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">\${t('xpLabel')}</div>
            </div>
          </div>
          
          <div class="w-full space-y-3">
            <button onclick="playSound('tap'); state.currentMode = null; renderDashboard();" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-sm">
              \${t('finishLessonBtn')}
            </button>
            <button onclick="startMode('\${state.currentMode}', '\${state.currentMode === 'learn' ? getQuestionCategory(state.questionsPool[0]) : ''}')" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-black text-xl py-4 rounded-2xl border-b-4 border-slate-300 btn-3d shadow-sm">
              🔁 \${t('tryAgainBtn')}
            </button>
          </div>
        </div>
      \`;
      
      if (passed) {
        confetti({ particleCount: 150, spread: 75, origin: { y: 0.6 } });
      }
    }

    function confirmExit() {
      if (confirm(t('exitConfirm'))) {
        clearExamTimer();
        playSound('tap');
        state.currentMode = null;
        renderDashboard();
      }
    }

    initApp();
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', htmlTop + htmlBottom);
console.log('Fixed index.html and restored all logic.');
