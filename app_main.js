// ═══ MAIN RENDER ═══
function render(){
  const app=document.getElementById('app');
  let html='';
  if(!state.user){html=renderAuth();}
  else if(state.screen==='lesson'){html=renderLesson();}
  else if(state.screen==='exam'){html=renderExam();}
  else{html=`<div style="min-height:100vh">${state.screen==='home'?renderHome():state.screen==='learn'?renderLearn():state.screen==='profile'?renderProfile():renderHome()}</div>`;}
  app.innerHTML=html;
  if(state.xpToast){const t=document.createElement('div');t.className='xp-toast';t.textContent=state.xpToast;document.body.appendChild(t);setTimeout(()=>t.remove(),1700);}
  if(state.newBadge){
    const b=BADGES.find(x=>x.id===state.newBadge);
    if(b){
      const overlay=document.createElement('div');overlay.className='overlay';
      overlay.innerHTML=`<div class="modal"><div style="font-size:72px;margin-bottom:10px;display:block;animation:popIn .5s cubic-bezier(.34,1.56,.64,1)">${b.icon}</div><div style="font-family:var(--font);font-weight:900;font-size:13px;color:var(--orange);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">🎉 ${L('Indari Nshya!','New Badge!')}</div><div style="font-family:var(--font);font-weight:900;font-size:22px;margin-bottom:8px">${L(b.rw,b.en)}</div><div style="color:var(--muted);font-size:15px;margin-bottom:24px">${L("Wabikeye indari nshya!","You've earned a new badge!")}</div><button class="btn btn-green" onclick="dismissBadge()">🚀 ${L('Komeza!','Keep Going!')}</button></div>`;
      document.body.appendChild(overlay);
    }
  }
}

// ═══ GLOBAL ACTIONS ═══
window.nav=function(screen){SFX.tap();if(screen==='exam'&&!state.examDone)state.examQs=[];state.screen=screen;render();};
window.toggleLang=function(){state.lang=state.lang==='rw'?'en':'rw';save();render();};
window.setAuthMode=function(m){state.authMode=m;render();};
window.doAuth=function(){
  SFX.tap();
  const email=(document.getElementById('inp-email')||{}).value||'';
  const pass=(document.getElementById('inp-pass')||{}).value||'';
  const name=(document.getElementById('inp-name')||{}).value||'';
  const err=state.authMode==='register'?tryRegister(name,email,pass):tryLogin(email,pass);
  if(err){const d=document.getElementById('auth-err');if(d)d.innerHTML=`<div class="err-box">⚠️ ${err}</div>`;}
  else{checkBadges();save();render();}
};
window.startLesson=function(cat){_startLesson(cat);};
window.answerLesson=function(i){_answerLesson(i);};
window.nextLesson=function(){_nextLesson();};
window.startExam=function(){_startExam();};
window.answerExam=function(i){_answerExam(i);};
window.nextExam=function(){_nextExam();};
window.resetExam=function(){state.examQs=[];state.examDone=false;state.examResult=null;};
window.doLogout=function(){
  SFX.tap();
  if(state.user)localStorage.setItem('rwd_u_'+state.user.email,JSON.stringify({xp:state.xp,level:state.level,streak:state.streak,hearts:state.hearts,lastActive:state.lastActive,mastered:state.mastered,attempts:state.attempts,weak:state.weak,badges:state.badges,perfectLessons:state.perfectLessons,totalLessons:state.totalLessons,examPassed:state.examPassed,examScore:state.examScore,lang:state.lang}));
  state.user=null;state.screen='auth';state.examQs=[];
  if(state.examTimer)clearInterval(state.examTimer);
  render();
};
window.clearData=function(){
  if(confirm(L('Siba amakuru yose? Ntabwo bisubizwa.','Clear all progress? This cannot be undone.'))){
    const email=state.user?.email;
    if(email)localStorage.removeItem('rwd_u_'+email);
    Object.assign(state,{xp:0,level:1,streak:0,hearts:5,mastered:[],attempts:{},weak:[],badges:[],perfectLessons:0,totalLessons:0,examPassed:false,examScore:null});
    save();render();
  }
};
window.dismissBadge=function(){state.newBadge=null;document.querySelectorAll('.overlay').forEach(e=>e.remove());save();render();};
window.toggleNotifications=function(){toggleNotifications();};
window.setNotifyTime=function(t){setNotifyTime(t);};
window.setDailyGoal=function(n){setDailyGoal(n);};

// ═══ INIT ═══
load();
if(state.user)checkStreak();
if(state.user&&state.notifyEnabled)scheduleNotification();
try{render();}catch(e){
  document.getElementById('app').innerHTML=`<div style="padding:40px 24px;text-align:center;font-family:sans-serif"><div style="font-size:52px;margin-bottom:16px">⚠️</div><h2 style="margin-bottom:8px">Something went wrong</h2><p style="color:#888;margin-bottom:20px">Error: ${e.message}</p><button onclick="localStorage.clear();location.reload()" style="background:#58CC02;color:white;border:none;padding:14px 28px;border-radius:12px;font-size:16px;font-weight:800;cursor:pointer">🔄 Reset & Reload</button></div>`;
}
