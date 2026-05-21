// ═══ SCREENS ═══
function renderAuth(){
  return`<div style="max-width:480px;margin:0 auto;background:#fff;min-height:100vh">
<div class="auth-hero"><div style="font-size:72px;margin-bottom:14px">🚗</div><h1>RwandaDrive</h1><p style="opacity:.9;font-size:15px">Witegure gutsinda ikizamini cy'uruhushya!</p><p style="font-size:12px;opacity:.75;margin-top:5px">Master the road. Pass your exam.</p></div>
<div style="padding:24px 20px">
<div class="tab-switch"><button class="tab-btn${state.authMode==='login'?' active':''}" onclick="setAuthMode('login')">🔑 ${L('Injira','Sign In')}</button><button class="tab-btn${state.authMode==='register'?' active':''}" onclick="setAuthMode('register')">✨ ${L('Iyandikishe','Register')}</button></div>
<h2 style="font-family:var(--font);font-weight:900;font-size:22px;margin-bottom:18px">${state.authMode==='login'?L('Murakaza neza!','Welcome back!'):L('Fungura konti','Create account')}</h2>
<div id="auth-err"></div>
${state.authMode==='register'?`<div class="input-wrap"><label>${L('Amazina yuzuye','Full Name')}</label><input id="inp-name" placeholder="${L('Amazina yawe...','Your full name...')}" type="text"/></div>`:''}
<div class="input-wrap"><label>Email</label><input id="inp-email" placeholder="email@example.com" type="email"/></div>
<div class="input-wrap"><label>${L('Ijambo ryibanga','Password')}</label><input id="inp-pass" placeholder="••••••••" type="password" onkeydown="if(event.key==='Enter')doAuth()"/></div>
<button class="btn btn-green" onclick="doAuth()">${state.authMode==='login'?'🚀 '+L('Injira','Sign In'):'🎉 '+L('Fungura Konti','Create Account')}</button>
<div style="margin-top:18px;background:var(--bg);border-radius:var(--rl);padding:14px">
<div style="font-family:var(--font);font-weight:900;font-size:13px;margin-bottom:8px">✨ ${L('Ibiri muri iyi porogaramu:','What you get:')}</div>
${['🎯 '+L('Ibibazo 327 by\'ukuri','327 real exam questions'),'🔥 '+L('Sisitemu ya XP n\'iminsi y\'umwete','XP & daily streaks'),'🏆 '+L('Imidari & ibyakozwe','Badges & achievements'),'📊 '+L('Gukurikirana aho ugeze','Progress tracking'),'🌍 '+L('Ikinyarwanda & Icyongereza','Kinyarwanda & English'),'🎓 '+L('Ikizamini cya nyirizina','Full exam simulation')].map(f=>`<div style="font-size:13px;color:var(--muted);margin-bottom:5px">${f}</div>`).join('')}
</div></div></div>`;
}

function renderHome(){
  const{lv,pct,toNext}=getLevelInfo(state.xp);
  const mastered=state.mastered.length,total=QS.length;
  const pctMastered=Math.round((mastered/total)*100);
  const h=new Date().getHours();
  const greet=state.lang==='rw'?(h<12?'Mwaramutse':h<17?'Mwiriwe':'Muraho'):(h<12?'Good morning':h<17?'Good afternoon':'Good evening');
  const name=(state.user?.name||'Driver').split(' ')[0];
  resetDailyIfNewDay();
  const todayDone=state.todayMastered||0;
  const goal=state.dailyGoal||10;
  const goalPct=Math.min(100,Math.round((todayDone/goal)*100));
  const goalDone=todayDone>=goal;
  return`
<div class="top-nav"><div class="logo">🚗 RwandaDrive</div><div style="display:flex;gap:8px;align-items:center"><button class="pill pill-lang" onclick="toggleLang()">🌍 ${state.lang==='rw'?'EN':'RW'}</button><button onclick="nav('profile')" style="background:${state.notifyEnabled?'#58CC02':'#eee'};border:none;border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px" title="${L('Amatangazo','Notifications')}">${state.notifyEnabled?'🔔':'🔕'}</button><span class="pill pill-orange">🔥 ${state.streak}</span></div></div>
<div class="page">
<div style="margin-bottom:18px"><h1 style="font-family:var(--font);font-size:24px;font-weight:900;margin-bottom:3px">${greet}, ${name}! 👋</h1><p style="color:var(--muted);font-size:14px">${L('Komeza kwiga kugeza impinduka yawe!','Keep learning until you pass!')}</p></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px">
<div class="stat-box"><div class="stat-val" style="color:#A560D4">${lv}</div><div class="stat-lbl">${L('Urwego','Level')}</div></div>
<div class="stat-box"><div class="stat-val" style="color:var(--orange-d)">${state.xp}</div><div class="stat-lbl">XP</div></div>
<div class="stat-box"><div style="font-size:13px;margin-top:2px">${'❤️'.repeat(Math.min(state.hearts,5))}${'🖤'.repeat(Math.max(0,5-state.hearts))}</div><div class="stat-lbl">${L('Imitima','Hearts')}</div></div>
</div>
<div class="lvl-card"><div style="display:flex;justify-content:space-between;margin-bottom:7px"><span style="font-family:var(--font);font-weight:900;font-size:14px">⭐ ${L(`Urwego ${lv}`,`Level ${lv}`)}</span><span style="font-size:12px;color:var(--muted)">${toNext>0?`${toNext} XP ${L('bisigaye','to go')}`:'🏆 Max!'}</span></div><div class="prog" style="height:12px"><div class="prog-fill" style="width:${pct}%"></div></div></div>
<div class="goal-card" style="background:${goalDone?'linear-gradient(135deg,#F0FDE4,#E4FAD1)':'#fff'};border:2px solid ${goalDone?'var(--green)':'var(--border)'}">
  <div style="font-size:38px">${goalDone?'🏆':'🎯'}</div>
  <div style="flex:1;pointer-events:none">
    <div style="font-family:var(--font);font-weight:900;font-size:15px;margin-bottom:2px;color:${goalDone?'var(--green-d)':'var(--text)'}">
      ${goalDone?L('Intego Yakozwe! 🎉','Goal Achieved! 🎉'):L('Intego ya Buri Munsi','Daily Goal')}
    </div>
    <div style="font-size:12px;color:var(--muted);margin-bottom:7px">${L(`Yamenye ${todayDone}/${goal} uyu munsi`,`Mastered ${todayDone}/${goal} today`)} · ${L(`Byose: ${mastered}/${total}`,`Total: ${mastered}/${total}`)}</div>
    <div class="prog" style="height:9px"><div class="prog-fill" style="width:${goalPct}%;background:${goalDone?'var(--green)':'var(--blue)'}"></div></div>
  </div>
  <div style="font-family:var(--font);font-weight:900;font-size:20px;color:${goalDone?'var(--green)':'var(--blue)'}">${goalPct}%</div>
</div>
<button class="btn btn-green" onclick="nav('learn')">📚 ${L('Komeza Kwiga','Continue Learning')}</button>
${state.weak.length>0?`<button class="btn btn-blue" onclick="startLesson('weak')">🔁 ${L(`Subiramo Ibibazo Bigoye (${state.weak.length})`,`Practice Weak Questions (${state.weak.length})`)}</button>`:''}
${pctMastered>=50?`<button class="btn btn-dark" onclick="nav('exam')">🎓 ${L('Fata Ikizamini','Take Final Exam')}</button>`:`<div class="lock-card"><div style="font-size:28px;margin-bottom:7px">🔒</div><div style="font-family:var(--font);font-weight:900;font-size:14px;margin-bottom:4px">${L('Ikizamini Gifunguka iyo umaze kwiga nibura 50%','Exam Unlocks at 50%')}</div><div style="font-size:12px;color:var(--muted)">${L(`Ufite ${pctMastered}% — Komeza kwiga!`,`You're at ${pctMastered}% — Keep studying!`)}</div></div>`}
</div>${navBar('home')}`;
}

function renderLearn(){
  return`
<div class="top-nav"><h2 style="font-family:var(--font);font-weight:900;font-size:19px">📚 ${L('Kwiga','Learn')}</h2><span class="pill pill-orange">💰 ${state.xp} XP</span></div>
<div class="page">
<p style="color:var(--muted);font-size:14px;margin-bottom:16px">${L('Hitamo uburyo bwo kwiga.','Choose how to study.')}</p>
<button class="cat-card" onclick="startLesson('all')"><div class="cat-icon" style="pointer-events:none; background:#4ECDC422">📋</div><div style="flex:1;pointer-events:none"><div style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:5px">${L("Ibibazo Byose 327","All 327 Questions")}</div><div class="prog" style="height:7px;margin-bottom:3px"><div class="prog-fill" style="width:${Math.round((state.mastered.length/QS.length)*100)}%"></div></div><div style="font-size:11px;color:var(--muted);font-weight:700">${state.mastered.length}/${QS.length} ${L('yamenye','mastered')} • ${Math.round((state.mastered.length/QS.length)*100)}%</div></div><span style="color:var(--light);font-size:22px;pointer-events:none">›</span></button>
<button class="cat-card" onclick="startLesson('shuffle')" style="border-color:var(--blue)"><div class="cat-icon" style="pointer-events:none; background:#1CB0F622">🎲</div><div style="flex:1;pointer-events:none"><div style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:5px">${L("Ibibazo Bivanze","Random Mix")}</div><div style="font-size:11px;color:var(--muted);font-weight:700">${L('10 ibibazo byitoranijwe','10 random questions')}</div></div><span style="color:var(--light);font-size:22px;pointer-events:none">›</span></button>
${state.weak.length>0?`<button class="cat-card" onclick="startLesson('weak')" style="border-color:var(--orange)"><div class="cat-icon" style="pointer-events:none; background:#FF960022">🔁</div><div style="flex:1;pointer-events:none"><div style="font-family:var(--font);font-weight:900;font-size:16px;margin-bottom:5px">${L('Ibibazo Bigoye','Review Weak Areas')}</div><div style="font-size:11px;color:var(--orange);font-weight:700">${state.weak.length} ${L('ibibazo bisigaye','questions need review')}</div></div><span style="color:var(--orange);font-size:22px;pointer-events:none">›</span></button>`:''}
<div style="background:var(--bg);border-radius:var(--rl);padding:14px;margin-top:4px"><div style="font-family:var(--font);font-weight:900;font-size:13px;margin-bottom:7px">💡 ${L('Uburyo bwo Kwiga','How it works')}</div><div style="font-size:12px;color:var(--muted);line-height:1.7">${[L('Subiza neza inshuro 3 kugira ngo ubashye ikibazo','Answer correctly 3× to master a question'),L('Ibibazo wasubije nabi bigaruka inshuro nyinshi','Wrong answers return more often'),L('Uzuza 50% mbere yo gufata ikizamini','Complete 50% before the final exam')].map(t=>`• ${t}`).join('<br>')}</div></div>
</div>${navBar('learn')}`;
}

function renderLesson(){
  const qs=state.lessonQs,idx=state.lessonIdx,total=qs.length;
  if(!total)return`<div style="text-align:center;padding:60px 20px"><div style="font-size:48px;margin-bottom:16px">😅</div><h2 style="font-family:var(--font)">${L('Nta bibazo bibonetse','No questions found')}</h2><button class="btn btn-outline" onclick="nav('learn')" style="margin-top:16px">← ${L('Subira Inyuma','Back')}</button></div>`;
  if(state.lessonDone){
    const{c,w,xp:xpEarned}=state.lessonScore;
    const pct=Math.round((c/total)*100);
    const perfect=pct===100;
    return`<div class="complete-wrap">${perfect?confetti():''}<span class="big-emoji">${perfect?'🌟':pct>=70?'💪':'📖'}</span><h1 style="font-family:var(--font);font-weight:900;font-size:26px;margin-bottom:8px">${perfect?L('Ibanze! Nta kosa!','Perfect! No Mistakes!'):pct>=70?L('Biragenze neza!','Great Job!'):L('Komeza Kwiga!','Keep Practicing!')}</h1><p style="color:var(--muted);font-size:15px;margin-bottom:28px">${L(`Wabonye ${c} kuri ${total}`,`You got ${c} out of ${total} correct`)}</p><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:28px"><div style="background:var(--green-bg);border:2px solid var(--green);border-radius:var(--rl);padding:14px;text-align:center"><div style="font-family:var(--font);font-weight:900;font-size:28px;color:var(--green-d)">${c}</div><div style="font-size:11px;color:var(--muted)">${L('Neza','Correct')}</div></div><div style="background:#FFF0F0;border:2px solid var(--red);border-radius:var(--rl);padding:14px;text-align:center"><div style="font-family:var(--font);font-weight:900;font-size:28px;color:var(--red)">${w}</div><div style="font-size:11px;color:var(--muted)">${L('Nabi','Wrong')}</div></div><div style="background:#FFF9E6;border:2px solid var(--yellow);border-radius:var(--rl);padding:14px;text-align:center"><div style="font-family:var(--font);font-weight:900;font-size:28px;color:#7A5000">+${xpEarned}</div><div style="font-size:11px;color:var(--muted)">XP</div></div></div><button class="btn btn-green" onclick="nav('learn')">✅ ${L('Rangiza Isomo','Finish Lesson')}</button><button class="btn btn-outline" onclick="_startLesson(state.lessonCat)">🔁 ${L('Subira Gukora','Try Again')}</button></div>`;
  }
  const q=qs[idx];
  const progress=Math.round((idx/total)*100);
  return`<div style="min-height:100vh;display:flex;flex-direction:column;background:#fff">
<div style="padding:12px 16px;border-bottom:2px solid var(--border);background:#fff;position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:10px">
<button onclick="nav('learn')" style="background:none;border:none;cursor:pointer;font-size:20px;color:var(--light);padding:2px 6px;border-radius:8px">✕</button>
<div style="flex:1"><div class="prog" style="height:12px"><div class="prog-fill" style="width:${progress}%"></div></div></div>
<div class="hearts">${heartsHTML()}</div>
</div>
<div style="flex:1;padding:14px 16px">
<div style="margin-bottom:12px"><span style="font-size:11px;color:var(--muted);font-weight:700;text-transform:uppercase">${L('Ikibazo','Question')} ${idx+1}/${total}</span></div>
<div class="q-card${state.shaking?' shake':''}">${q.image ? `<img src="questions/${q.image}" alt="Question Image" style="display:block;margin:0 auto 12px auto;max-height:160px;max-width:100%;border-radius:var(--r);object-fit:contain"/>` : ''}<div class="q-text">${q.q}</div></div>
<div>${q.opts.map((opt,i)=>{let cls='opt-btn';if(state.lessonAnswered){if(i===q.ans)cls+=' correct';else if(i===state.lessonSelected)cls+=' wrong';}else if(i===state.lessonSelected)cls+=' selected';return`<button class="${cls}" onclick="answerLesson(${i})" ${state.lessonAnswered?'disabled':''}><span class="opt-letter">${['A','B','C','D'][i]}</span><span style="flex:1;line-height:1.4">${opt}</span>${state.lessonAnswered&&i===q.ans?'<span>✅</span>':''}${state.lessonAnswered&&i===state.lessonSelected&&i!==q.ans?'<span>❌</span>':''}</button>`;}).join('')}</div>
</div>
${state.lessonAnswered?`<div class="feedback-bar ${state.lessonSelected===q.ans?'ok':'bad'}"><div class="feedback-title">${state.lessonSelected===q.ans?'🎉 '+L('Ni byo!','Correct!'):'😔 '+L('Ntabwo ari byo','Incorrect')}</div><div class="feedback-exp">${q.fact}</div><button class="btn ${state.lessonSelected===q.ans?'btn-green':'btn-red'}" onclick="nextLesson()" style="margin-bottom:0">${L('Komeza →','Continue →')}</button></div>`:''}
</div>`;
}
