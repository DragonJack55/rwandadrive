function renderExam(){
  const overallPct=Math.round((state.mastered.length/QS.length)*100);
  if(!state.examQs.length){
    return`<div class="top-nav"><button onclick="nav('home')" style="background:none;border:none;cursor:pointer;font-size:22px;color:var(--muted)">←</button><h2 style="font-family:var(--font);font-weight:900">🎓 ${L('Isuzuma','Exam')}</h2><div style="width:36px"></div></div>
<div class="page">
<div style="background:#1A1A2E;border-radius:var(--rxl);padding:26px;text-align:center;margin-bottom:16px;color:#fff"><div style="font-size:60px;margin-bottom:12px">🎓</div><h1 style="font-family:var(--font);font-weight:900;font-size:22px;margin-bottom:6px">${L('Isuzuma rya Nyirizina','Final Driving Exam')}</h1><p style="opacity:.8;font-size:14px">${L('Witeguye? Niyo nzira!','Are you ready? This is it!')}</p></div>
<div class="card">
<h3 style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:12px">📋 ${L("Amategeko y'Isuzuma",'Exam Rules')}</h3>
${[['❓',L('Ibibazo 20 byose','20 questions total')],['✅',L('Ugomba 16/20 kugira ngo upite (80%)','Need 16/20 to pass (80%)')],['⏱️',L("Iminota 20 y'igihe",'20 minutes time limit')],['🎯',L("Isa n'isuzuma rya nyirizina","Simulates the real Rwanda exam")]].map(([ico,txt])=>`<div style="display:flex;gap:10px;margin-bottom:8px"><span style="font-size:16px">${ico}</span><span style="font-size:13px;color:var(--muted)">${txt}</span></div>`).join('')}
</div>
${overallPct>=50?`<button class="btn btn-dark" onclick="startExam()">🚀 ${L('Tangira Isuzuma','Start Exam')}</button>`:`<div style="background:#FFF0F0;border:2px solid var(--red);border-radius:var(--rl);padding:18px;text-align:center"><div style="font-size:38px;margin-bottom:8px">🔒</div><div style="font-family:var(--font);font-weight:900;font-size:15px;margin-bottom:5px">${L('Isuzuma Rifunguka kuri 50%','Exam Requires 50% Progress')}</div><div style="font-size:13px;color:var(--muted)">${L(`Ufite ${overallPct}%`,`You're at ${overallPct}%`)} — ${L('Komeza kwiga!','Keep studying!')}</div><button class="btn btn-green" onclick="nav('learn')" style="margin-top:14px">📚 ${L('Garuka Kwiga','Back to Study')}</button></div>`}
</div>${navBar('exam')}`;
  }
  if(state.examDone&&state.examResult){
    const{score,passed}=state.examResult;
    return`<div class="page" style="text-align:center;padding-top:44px">${passed?confetti():''}<span class="big-emoji">${passed?'🎓':'😔'}</span><h1 style="font-family:var(--font);font-weight:900;font-size:28px;margin-bottom:8px;color:${passed?'var(--green-d)':'var(--red)'}">${passed?L('Warangije neza!','You Passed!'):L('Wananiwe','Not Quite')}</h1><p style="color:var(--muted);font-size:15px;margin-bottom:26px">${L(`Wabonye ${score} kuri 20`,`You scored ${score} out of 20`)}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px"><div style="background:${passed?'var(--green-bg)':'#FFF0F0'};border:2px solid ${passed?'var(--green)':'var(--red)'};border-radius:var(--rl);padding:18px"><div style="font-family:var(--font);font-weight:900;font-size:44px;color:${passed?'var(--green-d)':'var(--red)'}">${score}</div><div style="font-size:12px;color:var(--muted)">${L('Neza','Correct')}</div></div><div style="background:var(--bg);border:2px solid var(--border);border-radius:var(--rl);padding:18px"><div style="font-family:var(--font);font-weight:900;font-size:44px">${Math.round((score/20)*100)}%</div><div style="font-size:12px;color:var(--muted)">${L('Amanota','Score')}</div></div></div>${passed?`<div style="background:var(--green-bg);border:2px solid var(--green);border-radius:var(--rl);padding:16px;margin-bottom:20px"><div style="font-size:30px;margin-bottom:6px">🏆</div><div style="font-family:var(--font);font-weight:900;font-size:16px;color:var(--green-d);margin-bottom:4px">${L('Witeguye Isuzuma rya Nyirizina!','Ready for the Real Test!')}</div><div style="font-size:13px;color:var(--muted)">${L('Genda RURA cyangwa ishuri ry\'imodoka ukore isuzuma ryawe.','Head to RURA or your driving school for the real exam.')}</div></div>`:`<div style="background:#FFF0F0;border:2px solid var(--red);border-radius:var(--rl);padding:14px;margin-bottom:20px;font-size:13px;color:var(--muted);line-height:1.6">${L(`Ugomba nibura 16 kugira ngo upite. Wabonyeho ${score}. Garuka kwiga ibibazo bigoye.`,`You need at least 16 to pass. You got ${score}. Review weak areas and try again.`)}</div>`}<button class="btn btn-green" onclick="resetExam();nav('learn')">📚 ${L('Garuka Kwiga','Back to Study')}</button>${!passed?`<button class="btn btn-blue" onclick="startExam()">🔁 ${L('Subiramo Isuzuma','Retake Exam')}</button>`:''}</div>`;
  }
  const q=state.examQs[state.examIdx];
  if(!q)return'';
  const m=Math.floor(state.examTimeLeft/60),s=state.examTimeLeft%60;
  return`<div style="min-height:100vh;display:flex;flex-direction:column;background:#fff">
<div class="exam-bar"><span style="color:#fff;font-family:var(--font);font-weight:800;font-size:13px">${state.examIdx+1}/20</span><div style="flex:1;margin:0 10px;background:rgba(255,255,255,.2);border-radius:99px;height:7px"><div style="height:100%;background:var(--green);border-radius:99px;width:${(state.examIdx/20)*100}%;transition:width .3s"></div></div><span class="timer" id="timerEl">⏱ <span id="timerVal">${m}:${s.toString().padStart(2,'0')}</span></span></div>
<div style="flex:1;padding:14px 16px">
<div class="q-card"><div style="font-size:11px;color:var(--muted);font-weight:700;margin-bottom:7px;text-transform:uppercase">${L('Ikibazo','Question')} ${state.examIdx+1}</div>${q.image ? `<img src="questions/${q.image}" alt="Question Image" style="display:block;margin:0 auto 12px auto;max-height:160px;max-width:100%;border-radius:var(--r);object-fit:contain"/>` : ''}<div class="q-text">${q.q}</div></div>
${q.opts.map((opt,i)=>{let cls='opt-btn';if(state.examAnswered){if(i===q.ans)cls+=' correct';else if(i===state.examSelected)cls+=' wrong';}return`<button class="${cls}" onclick="answerExam(${i})" ${state.examAnswered?'disabled':''}><span class="opt-letter">${['A','B','C','D'][i]}</span><span style="flex:1;line-height:1.4">${opt}</span></button>`;}).join('')}
</div>
${state.examAnswered?`<div class="feedback-bar ${state.examSelected===q.ans?'ok':'bad'}"><div class="feedback-title">${state.examSelected===q.ans?'✅ '+L('Ni byo!','Correct!'):'❌ '+L('Ntabwo ari byo','Incorrect')}</div><button class="btn ${state.examSelected===q.ans?'btn-green':'btn-red'}" onclick="nextExam()" style="margin-bottom:0">${state.examIdx+1>=20?L('🎓 Rangiza Isuzuma','🎓 Finish Exam'):L('Komeza →','Next →')}</button></div>`:''}
</div>`;
}

function renderProfile(){
  const{lv,pct,toNext}=getLevelInfo(state.xp);
  const earned=state.badges;
  return`<div class="top-nav"><h2 style="font-family:var(--font);font-weight:900;font-size:19px">👤 ${L('Umwirondoro','Profile')}</h2><button onclick="doLogout()" style="background:none;border:none;cursor:pointer;color:var(--red);font-family:var(--font);font-weight:800;font-size:13px">${L('Sohoka','Logout')}</button></div>
<div class="page">
<div style="text-align:center;margin-bottom:20px"><div class="avatar">${(state.user?.name||'U')[0].toUpperCase()}</div><div style="font-family:var(--font);font-weight:900;font-size:20px;margin-bottom:3px">${state.user?.name||'Driver'}</div><div style="color:var(--muted);font-size:13px;margin-bottom:10px">${state.user?.email||''}</div><div style="display:flex;justify-content:center;gap:8px"><span class="pill" style="background:var(--purple);color:#fff">⭐ ${L(`Urwego ${lv}`,`Level ${lv}`)}</span><span class="pill pill-orange">🔥 ${state.streak} ${L('iminsi','days')}</span></div></div>
<div class="lvl-card"><div style="display:flex;justify-content:space-between;margin-bottom:7px"><span style="font-family:var(--font);font-weight:900;font-size:14px">${L(`Urwego ${lv}`,`Level ${lv}`)}</span><span style="font-size:12px;color:var(--muted)">${toNext>0?`${toNext} XP ${L('bisigaye','to go')}`:'🏆 Max!'}</span></div><div class="prog" style="height:12px"><div class="prog-fill" style="width:${pct}%"></div></div></div>
<h3 style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:10px">📊 ${L('Imibare Yawe','Your Stats')}</h3>
<div class="stat-grid">
${[{v:`${state.mastered.length}/${QS.length}`,l:L('Yamenye','Mastered'),i:'🎯'},{v:state.totalLessons||0,l:L('Amasomo','Lessons'),i:'📚'},{v:state.streak||0,l:L("Iminsi y'Umwete",'Streak'),i:'🔥'},{v:state.xp,l:'XP',i:'💰'},{v:state.examPassed?'✅':'❌',l:L('Isuzuma','Exam'),i:'🎓'},{v:state.examScore?`${state.examScore}/20`:'—',l:L('Amanota Menshi','Best Score'),i:'🏆'}].map(s=>`<div class="stat-tile"><div style="font-size:18px;margin-bottom:3px">${s.i}</div><div class="stat-tile-val">${s.v}</div><div class="stat-tile-lbl">${s.l}</div></div>`).join('')}
</div>
<h3 style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:10px">🏅 ${L('Imidari Yawe','Your Badges')} <span style="font-family:var(--body);font-weight:600;font-size:13px;color:var(--muted)">${earned.length}/${BADGES.length}</span></h3>
${BADGES.map(b=>`<div class="badge-row${earned.includes(b.id)?' earned':' locked'}"><span style="font-size:26px">${b.icon}</span><div><div style="font-family:var(--font);font-weight:800;font-size:14px">${L(b.rw,b.en)}</div><div style="font-size:11px;color:${earned.includes(b.id)?'var(--green)':'var(--light)'};font-weight:700">${earned.includes(b.id)?'✅ '+L('Wabikeye!','Earned!'):'🔒 '+L('Bifunze','Locked')}</div></div></div>`).join('')}

<div style="margin-top:16px;background:var(--bg);border-radius:var(--rl);padding:16px">
  <h3 style="font-family:var(--font);font-weight:900;font-size:15px;margin-bottom:14px">🔔 ${L("Amatangazo y'Buri Munsi",'Daily Reminder')}</h3>
  <div style="background:#fff;border-radius:var(--r);border:2px solid ${state.notifyEnabled?'var(--green)':'var(--border)'};padding:14px;margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <div>
        <div style="font-family:var(--font);font-weight:800;font-size:14px">${state.notifyEnabled?'🔔 '+L('Amatangazo Arashyizweho','Reminders Active'):'🔕 '+L('Amatangazo Atarashyizweho','Reminders Off')}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:2px">${state.notifyEnabled?L('Uzabazwa kuri','You\'ll be reminded at')+' '+state.notifyTime:L('Fungura kugira ngo uhabwe ikiburanisho buri munsi','Enable to get a daily study nudge')}</div>
      </div>
      <button onclick="toggleNotifications()" style="border:none;border-radius:22px;padding:8px 16px;font-family:var(--font);font-weight:800;font-size:13px;cursor:pointer;background:${state.notifyEnabled?'var(--red)':'var(--green)'};color:#fff">${state.notifyEnabled?L('Siba','Turn Off'):L('Fungura','Enable')}</button>
    </div>
    ${state.notifyEnabled?`
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border)">
      <div>
        <div style="font-family:var(--font);font-weight:700;font-size:13px">⏰ ${L('Igihe cy\'Ikiburanisho','Reminder Time')}</div>
        <div style="font-size:11px;color:var(--muted)">${L('Hitamo igihe cyiza kuwe','Choose your preferred time')}</div>
      </div>
      <input type="time" value="${state.notifyTime}" onchange="setNotifyTime(this.value)" style="border:2px solid var(--green);border-radius:8px;padding:6px 10px;font-family:var(--font);font-weight:700;font-size:14px;color:var(--green-d);background:#F0FDE4;outline:none"/>
    </div>`:``}
  </div>

  <h3 style="font-family:var(--font);font-weight:900;font-size:15px;margin-bottom:12px">🎯 ${L('Intego ya Buri Munsi','Daily Goal')}</h3>
  <div style="background:#fff;border-radius:var(--r);border:2px solid var(--border);padding:14px;margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <div style="font-family:var(--font);font-weight:800;font-size:14px">${L('Ibibazo ngomba kubara','Questions to master per day')}</div>
      <div style="font-family:var(--font);font-weight:900;font-size:22px;color:var(--blue)">${state.dailyGoal||10}</div>
    </div>
    <input type="range" min="5" max="50" step="5" value="${state.dailyGoal||10}" oninput="setDailyGoal(this.value)" style="width:100%;accent-color:var(--blue);height:6px"/>
    <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px"><span>5</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50</span></div>
  </div>

  <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-top:1px solid var(--border)">
    <div><div style="font-family:var(--font);font-weight:800;font-size:14px">${L('Indimi','Language')}</div><div style="font-size:12px;color:var(--muted)">${state.lang==='rw'?'🇷🇼 Kinyarwanda':'🇬🇧 English'}</div></div>
    <button onclick="toggleLang()" class="btn btn-outline" style="width:auto;padding:8px 14px;font-size:13px">${L('Hindura','Switch')}</button>
  </div>
  <button onclick="clearData()" class="btn btn-red" style="font-size:13px;padding:10px;margin-top:4px">🗑️ ${L('Siba Amakuru Yose','Clear All Data')}</button>
</div>

<button class="btn btn-red" onclick="doLogout()" style="margin-top:6px">🚪 ${L('Sohoka','Sign Out')}</button>
</div>${navBar('profile')}`;
}
