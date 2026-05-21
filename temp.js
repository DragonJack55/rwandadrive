  <script>
    // Configuration & Data
    const config = {
      dingUrl: 'https://actions.google.com/sounds/v1/ui/positive_feedback.ogg',
      buzzUrl: 'https://actions.google.com/sounds/v1/ui/error.ogg',
      examLength: 20, // Final mock exam size
      passScore: 15    // Passing criteria
    };

    // 10 Sample Questions (Kinyarwanda)
    const questions = [
      {
        q: "Itara ritukura ku masangano y'imihanda risobanura iki?",
        fact: "Itara ritukura risobanura ko ugomba guhagarara byanze bikunze.",
        opts: ["Komeza witonze", "Hagarara", "Genda vuba", "Gabanya umuvuduko"],
        ans: 1,
        img: null
      },
      {
        q: "Umuvuduko ntarengwa mu gace k'amashuri ni uwuhe?",
        fact: "Umuvuduko ntarengwa mu gace k'amashuri ni 30 km/h kugira ngo urenge abana umutekano.",
        opts: ["30 km/h", "50 km/h", "80 km/h", "100 km/h"],
        ans: 0,
        img: null
      },
      {
        q: "Ikimenyetso cya 'STOP' (Hagarara) gifite ishusho ki?",
        fact: "Ikimenyetso cya STOP (Hagarara) kiba gifite ishusho y'impande umunani (Octagon).",
        opts: ["Urukiramende", "Uruziga", "Mpande umunani (Octagon)", "Mpande eshatu"],
        ans: 2,
        img: null
      },
      {
        q: "Iyo wumvise ihoni ry'imodoka y'imbangukiragutabara, ugomba gukora iki?",
        fact: "Iyo wumvise ambulance, ugomba gusatira uruhande rw'iburyo ugahagarara kugira ngo uyipishe.",
        opts: ["Kuvuduka cyane", "Kuyibuza inzira", "Gusatira iburyo ugahagarara", "Gukomeza urugendo"],
        ans: 2,
        img: null
      },
      {
        q: "Ni nde ufite uburenganzira bwo kubanza mu chorongosho (Roundabout)?",
        fact: "Mu chorongosho, imodoka isanzwe mo imbere niyo ifite uburenganzira bwo kubanza.",
        opts: ["Imodoka yinjira", "Imodoka isanzwe mo imbere", "Imodoka nini", "Imodoka yose yihuta"],
        ans: 1,
        img: null
      },
      {
        q: "Kunyura ku yindi modoka (Overtaking) byemewe gukorerwa ruhande ruhe?",
        fact: "Kunyura ku yindi modoka (overtaking) byemewe gukorerwa ku ruhande rw'ibumoso gusa.",
        opts: ["Iburyo", "Ibumoso", "Aho ubonye hose", "Hagati y'imodoka ebyiri"],
        ans: 1,
        img: null
      },
      {
        q: "Iyo imodoka yawe ipfiriye mu muhanda, ubanza gushyiraho ikihe kimenyetso?",
        fact: "Iyo imodoka ipfiriye mu muhanda, ugomba guhita ushyiraho ikimenyetso cya Triangle inyuma yayo.",
        opts: ["Ikimenyetso cya Triange", "Gucana amatara yose", "Kuzamura ikiganza", "Gushyira ishami ry'igiti"],
        ans: 0,
        img: null
      },
      {
        q: "Umurongo wera udacagaguye mu muhanda usobanura iki?",
        fact: "Umurongo wera udacagaguye usobanura ko bitemewe kuwunyuraho (No overtaking).",
        opts: ["Wemerewe kuwunyuraho", "Ntibemewe kuwunyuraho", "Aho guhagarara", "Inzira y'abanyamaguru"],
        ans: 1,
        img: null
      },
      {
        q: "Kuvugira kuri telefone utwaye imodoka byemewe ryari?",
        fact: "Kuvugira kuri telefone utwaye byemewe gusa iyo ukoresha uburyo bwa 'Hands-free'.",
        opts: ["Iyo ugenda buhoro", "Iyo ukoresha 'Hands-free'", "Iyo umuhanda ugaragara", "Ntibyemewe na gato"],
        ans: 1,
        img: null
      },
      {
        q: "Iyo ugeze ku cyapa cyerekana ko abanyamaguru bambuka, ugomba gukora iki?",
        fact: "Ku cyapa cy'abanyamaguru bambuka, ugomba kugabanya umuvuduko no guhagarara niba hari abambuka.",
        opts: ["Kuvutiza ihoni", "Kongera umuvuduko", "Kugabanya umuvuduko no guhagarara", "Gukomeza niba nta mupolisi"],
        ans: 2,
        img: null
      }
    ];

    // App State Management
    let state = {
      username: localStorage.getItem('provis_username') || '',
      highScore: parseInt(localStorage.getItem('provis_highscore')) || 0,
      totalCorrect: parseInt(localStorage.getItem('provis_total_correct')) || 0,
      currentMode: null, // 'learn' or 'exam'
      questionsPool: [],
      currentIndex: 0,
      currentScore: 0,
      answered: false,
      timeLeft: 1200, // 20 minutes in seconds
      timerInterval: null
    };

    // Helper to clear timer
    function clearExamTimer() {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
    }

    // Preload Audio
    const ding = new Audio(config.dingUrl);
    const buzz = new Audio(config.buzzUrl);

    // DOM Root
    const appEl = document.getElementById('app');

    // -- Initialization --
    function init() {
      if (state.username) {
        renderDashboard();
      } else {
        renderOnboarding();
      }
    }

    // -- Screens --

    // 1. Onboarding Screen
    function renderOnboarding() {
      appEl.innerHTML = `
        <div class="flex-1 flex flex-col justify-center items-center p-8 text-center fade-in">
          <div class="w-32 h-32 bg-green-500 rounded-[2rem] flex items-center justify-center mb-8 shadow-lg transform -rotate-6">
            <i class="fa-solid fa-car text-white text-6xl"></i>
          </div>
          <h1 class="text-4xl font-black text-slate-800 mb-2">Ikaze kuri Provis</h1>
          <p class="text-slate-500 mb-10 text-lg font-bold">Iyige amategeko y'umuhanda mu buryo bw'umukino!</p>
          
          <div class="w-full">
            <input type="text" id="nameInput" placeholder="Andika izina ryawe hano..." class="w-full border-2 border-slate-200 rounded-2xl px-5 py-4 text-lg font-black text-slate-700 focus:outline-none focus:border-green-400 focus:bg-green-50 transition-colors mb-6 text-center shadow-sm placeholder-slate-300" autocomplete="off" />
            
            <button onclick="saveName()" class="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-green-600 btn-3d shadow-sm uppercase tracking-wide">
              Komeza <i class="fa-solid fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      `;
    }

    function saveName() {
      const input = document.getElementById('nameInput').value.trim();
      if (input.length > 0) {
        state.username = input;
        localStorage.setItem('provis_username', input);
        renderDashboard();
      } else {
        // Shake effect on empty input
        const inputEl = document.getElementById('nameInput');
        inputEl.classList.add('animate-bounce');
        setTimeout(() => inputEl.classList.remove('animate-bounce'), 1000);
      }
    }

    // 2. Dashboard Screen
    function renderDashboard() {
      appEl.innerHTML = `
        <div class="flex-1 flex flex-col p-6 fade-in bg-slate-50 relative">
          
          <!-- Header -->
          <div class="flex justify-between items-center mb-8 mt-2">
            <div>
              <h2 class="text-3xl font-black text-slate-800">Muraho,</h2>
              <h2 class="text-3xl font-black text-green-500">${state.username}!</h2>
            </div>
            <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm text-green-500 font-black text-2xl uppercase">
              ${state.username.charAt(0)}
            </div>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div class="bg-white p-5 rounded-3xl border-2 border-slate-100 shadow-sm flex flex-col items-center text-center">
              <div class="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                <i class="fa-solid fa-crown text-yellow-500 text-xl"></i>
              </div>
              <p class="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1">Amanota (Exam)</p>
              <p class="text-3xl font-black text-slate-700">${state.highScore}<span class="text-lg text-slate-300">/${config.examLength}</span></p>
            </div>
            <div class="bg-white p-5 rounded-3xl border-2 border-slate-100 shadow-sm flex flex-col items-center text-center">
              <div class="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                <i class="fa-solid fa-fire text-orange-500 text-xl"></i>
              </div>
              <p class="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1">Ibyo watsinze</p>
              <p class="text-3xl font-black text-slate-700">${state.totalCorrect}</p>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex-1 flex flex-col justify-center space-y-4">
            <button onclick="startMode('learn')" class="w-full bg-blue-500 hover:bg-blue-400 text-white font-black text-xl py-5 rounded-2xl border-b-4 border-blue-600 btn-3d shadow-sm flex items-center justify-center">
              <i class="fa-solid fa-book-open text-2xl mr-3 opacity-90"></i> Kwiga (Learn)
            </button>
            
            <button onclick="startMode('exam')" class="w-full bg-purple-500 hover:bg-purple-400 text-white font-black text-xl py-5 rounded-2xl border-b-4 border-purple-600 btn-3d shadow-sm flex items-center justify-center">
              <i class="fa-solid fa-stopwatch text-2xl mr-3 opacity-90"></i> Ikizamini Nsoza
            </button>
          </div>
          
          <div class="mt-6 text-center">
            <button onclick="logout()" class="text-slate-400 font-bold text-sm hover:text-red-500 uppercase tracking-widest">
              <i class="fa-solid fa-arrow-right-from-bracket mr-1"></i> Sohoka
            </button>
          </div>
        </div>
      `;
    }

    function logout() {
      clearExamTimer();
      localStorage.removeItem('provis_username');
      state.username = '';
      init();
    }

    // 3. Question & Exam Setup
    function startMode(mode) {
      clearExamTimer();
      state.currentMode = mode;
      state.currentIndex = 0;
      state.currentScore = 0;
      
      if (mode === 'learn') {
        // Randomize all 10 questions for learning
        state.questionsPool = [...questions].sort(() => 0.5 - Math.random());
        renderTeach();
      } else {
        // Exam Mode: select config.examLength (20) questions randomly with replacement
        state.questionsPool = [];
        for (let i = 0; i < config.examLength; i++) {
          const randomIndex = Math.floor(Math.random() * questions.length);
          state.questionsPool.push(questions[randomIndex]);
        }
        
        // Start 20 minute timer
        state.timeLeft = 1200;
        state.timerInterval = setInterval(() => {
          state.timeLeft--;
          const timerDisplay = document.getElementById('timerDisplay');
          if (timerDisplay) {
            timerDisplay.innerText = `${Math.floor(state.timeLeft / 60).toString().padStart(2, '0')}:${(state.timeLeft % 60).toString().padStart(2, '0')}`;
          }
          if (state.timeLeft <= 0) {
            clearExamTimer();
            finishSession();
          }
        }, 1000);
        
        renderQuestion();
      }
    }

    // -- Teaching Screen --
    function renderTeach() {
      const q = state.questionsPool[state.currentIndex];
      const progress = ((state.currentIndex) / state.questionsPool.length) * 100;

      appEl.innerHTML = `
        <div class="flex-1 flex flex-col fade-in bg-blue-50 h-full relative pb-24">
          
          <div class="px-5 py-5 flex items-center space-x-4">
            <button onclick="confirmExit()" class="text-slate-400 hover:text-slate-600 text-2xl transition-colors">
              <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
              <div class="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out" style="width: ${progress}%"></div>
            </div>
            <div class="text-slate-400 font-bold text-sm">
               Kwiga
            </div>
          </div>

          <div class="flex-1 px-5 flex flex-col justify-center items-center text-center">
            <div class="w-24 h-24 bg-white text-blue-500 rounded-full flex items-center justify-center text-5xl mb-8 shadow-sm border-4 border-blue-200">
              <i class="fa-solid fa-lightbulb"></i>
            </div>
            
            <h2 class="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Iga Itegeko</h2>
            
            <p class="text-2xl font-black text-slate-800 leading-snug mb-8">
              ${q.fact}
            </p>
          </div>

          <div class="absolute bottom-0 left-0 w-full p-5 border-t-2 border-slate-100 bg-white">
            <button onclick="renderQuestion()" class="w-full bg-blue-500 text-white font-black text-xl py-4 rounded-2xl border-b-4 border-blue-600 btn-3d uppercase tracking-wide">
              Ndabyumvise (Got it)
            </button>
          </div>
        </div>
      `;
    }

    // 4. Active Question Screen
    function renderQuestion() {
      state.answered = false;
      const q = state.questionsPool[state.currentIndex];
      
      // Progress bar calculation
      const progress = ((state.currentIndex) / state.questionsPool.length) * 100;

      appEl.innerHTML = `
        <div class="flex-1 flex flex-col fade-in bg-white h-full relative pb-24">
          
          <!-- Top Bar -->
          <div class="px-5 py-5 flex flex-col space-y-4">
            <div class="flex items-center space-x-4">
              <button onclick="confirmExit()" class="text-slate-300 hover:text-slate-500 text-2xl transition-colors">
                <i class="fa-solid fa-xmark"></i>
              </button>
              <div class="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full bg-green-500 rounded-full transition-all duration-300 ease-out" style="width: ${progress}%"></div>
              </div>
              <div class="text-slate-400 font-bold text-sm">
                 ${state.currentIndex + 1}/${state.questionsPool.length}
              </div>
            </div>
            
            ${state.currentMode === 'exam' ? `
              <div class="flex justify-between items-center w-full px-1">
                <span class="text-slate-400 font-bold uppercase tracking-widest text-xs">Ikizamini</span>
                <div class="bg-red-50 text-red-500 px-3 py-1.5 rounded-xl text-sm font-black flex items-center shadow-sm border border-red-200">
                  <i class="fa-solid fa-clock mr-2"></i> 
                  <span id="timerDisplay">${Math.floor(state.timeLeft / 60).toString().padStart(2, '0')}:${(state.timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Content -->
          <div class="flex-1 px-5 overflow-y-auto pb-4">
            <h2 class="text-2xl font-black text-slate-800 mb-8 mt-2 leading-snug">
              ${q.q}
            </h2>
            
            ${q.img ? `<img src="${q.img}" class="w-full rounded-2xl mb-6 shadow-sm border-2 border-slate-100" />` : ''}

            <div class="space-y-4" id="optionsContainer">
              ${q.opts.map((opt, i) => `
                <button onclick="handleAnswer(${i})" id="opt-${i}" class="answer-btn w-full text-left px-5 py-4 rounded-2xl border-2 border-slate-200 font-bold text-lg text-slate-600 hover:bg-slate-50 transition-colors btn-3d">
                  ${opt}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Feedback Bottom Bar -->
          <div id="bottomBar" class="absolute bottom-0 left-0 w-full p-5 border-t-2 border-slate-100 bg-white flex items-center justify-between opacity-0 pointer-events-none transition-opacity duration-300">
            <div id="feedbackText" class="font-black text-2xl flex items-center"></div>
            <button onclick="nextQuestion()" id="nextBtn" class="bg-green-500 text-white font-black text-lg px-8 py-3 rounded-2xl border-b-4 border-green-600 btn-3d uppercase tracking-wide">
              Komeza
            </button>
          </div>
        </div>
      `;
    }

    function handleAnswer(selectedIndex) {
      if (state.answered) return;
      state.answered = true;

      const q = state.questionsPool[state.currentIndex];
      const isCorrect = selectedIndex === q.ans;
      const options = document.querySelectorAll('.answer-btn');

      // Disable all options
      options.forEach(opt => {
        opt.classList.add('disabled');
        opt.classList.remove('btn-3d');
      });

      const selectedBtn = document.getElementById(`opt-${selectedIndex}`);
      const correctBtn = document.getElementById(`opt-${q.ans}`);
      
      const bottomBar = document.getElementById('bottomBar');
      const feedbackText = document.getElementById('feedbackText');
      const nextBtn = document.getElementById('nextBtn');

      if (isCorrect) {
        ding.currentTime = 0;
        ding.play().catch(e => console.log('Audio error:', e));
        
        selectedBtn.classList.add('correct');
        
        bottomBar.classList.add('bg-green-50');
        bottomBar.classList.remove('border-slate-100');
        bottomBar.classList.add('border-green-200');
        
        feedbackText.innerHTML = '<div class="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm text-green-500"><i class="fa-solid fa-check"></i></div> Ni byo!';
        feedbackText.classList.add('text-green-500');
        
        nextBtn.className = "bg-green-500 text-white font-black text-lg px-8 py-3 rounded-2xl border-b-4 border-green-600 btn-3d uppercase tracking-wide";
        
        state.currentScore++;
        state.totalCorrect++;
        localStorage.setItem('provis_total_correct', state.totalCorrect);
      } else {
        buzz.currentTime = 0;
        buzz.play().catch(e => console.log('Audio error:', e));
        
        selectedBtn.classList.add('wrong');
        correctBtn.classList.remove('disabled');
        correctBtn.classList.add('correct'); // Show correct answer
        
        bottomBar.classList.add('bg-red-50');
        bottomBar.classList.remove('border-slate-100');
        bottomBar.classList.add('border-red-200');
        
        feedbackText.innerHTML = '<div class="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm text-red-500"><i class="fa-solid fa-xmark"></i></div> Si byo!';
        feedbackText.classList.add('text-red-500');
        
        nextBtn.className = "bg-red-500 text-white font-black text-lg px-8 py-3 rounded-2xl border-b-4 border-red-600 btn-3d uppercase tracking-wide";
      }

      bottomBar.classList.remove('opacity-0', 'pointer-events-none');
    }

    function nextQuestion() {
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

    function confirmExit() {
      if (confirm("Ushaka gusohoka koko? Amanota yawe ntabwo abikwa.")) {
        clearExamTimer();
        renderDashboard();
      }
    }

    // 5. Finishing Logic
    function finishSession() {
      clearExamTimer();
      if (state.currentMode === 'exam') {
        // Update High Score if needed
        if (state.currentScore > state.highScore) {
          state.highScore = state.currentScore;
          localStorage.setItem('provis_highscore', state.highScore);
        }
        renderExamResults();
      } else {
        // Learn mode simply returns to dashboard
        renderDashboard();
      }
    }

    // 6. Exam Results Screen
    function renderExamResults() {
      const isPass = state.currentScore >= config.passScore;
      
      if (isPass) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#58cc02', '#ffea00', '#ff4b4b']
        });
      }

      // Pre-evaluate Tailwind classes so they are picked up by the CDN parser
      const bgColor = isPass ? 'bg-green-50' : 'bg-red-50';
      const circleBorderColor = isPass ? 'border-green-400' : 'border-red-400';
      const scoreTextColor = isPass ? 'text-green-500' : 'text-red-500';
      const titleColor = isPass ? 'text-green-600' : 'text-red-600';
      const btnBgColor = isPass ? 'bg-green-500' : 'bg-red-500';
      const btnBorderColor = isPass ? 'border-green-600' : 'border-red-600';
      
      const title = isPass ? 'Watsinze! 🎉' : 'Watsinzwe 😢';
      const msg = isPass 
        ? "Wakoze neza cyane! Uzi amategeko y'umuhanda."
        : `Wagize amanota ${state.currentScore}. Ukeneye nibura ${config.passScore} kugira ngo utsinde. Komeza wige!`;

      appEl.innerHTML = `
        <div class="flex-1 flex flex-col p-6 fade-in ${bgColor} justify-center items-center text-center">
          
          <div class="w-40 h-40 rounded-full border-8 ${circleBorderColor} bg-white flex items-center justify-center mb-8 shadow-2xl">
            <span class="text-5xl font-black ${scoreTextColor}">${state.currentScore}<span class="text-2xl text-slate-300">/${config.examLength}</span></span>
          </div>
          
          <h2 class="text-4xl font-black ${titleColor} mb-4">
            ${title}
          </h2>
          
          <p class="text-lg font-bold text-slate-600 mb-10 max-w-xs">
            ${msg}
          </p>
          
          <div class="w-full max-w-xs space-y-4">
            <button onclick="startMode('exam')" class="w-full ${btnBgColor} text-white font-black text-xl py-4 rounded-2xl border-b-4 ${btnBorderColor} btn-3d shadow-sm uppercase tracking-wide">
              Subiramo (Retry)
            </button>
            <button onclick="renderDashboard()" class="w-full bg-white text-slate-400 hover:text-slate-600 font-black text-xl py-4 rounded-2xl border-2 border-slate-200 btn-3d uppercase tracking-wide">
              Ahabanza (Home)
            </button>
          </div>
          
        </div>
      `;
    }

    // Boot App
    init();
  </script>
