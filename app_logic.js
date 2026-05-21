// ═══ DATA ═══
const CATS = [
  {key:'traffic',rw:"Amategeko y'Umuhanda",en:"Traffic Rules",icon:"📋",color:"#4ECDC4"},
  {key:'signs',rw:"Ibimenyetso by'Inzira",en:"Road Signs",icon:"🚦",color:"#FF6B35"},
  {key:'speed',rw:"Umuvuduko & Umutekano",en:"Speed & Safety",icon:"⚡",color:"#45B7D1"},
];

const BADGES = [
  {id:"first",icon:"🎯",en:"First Steps",rw:"Intambwe ya Mbere",check:s=>s.xp>=10},
  {id:"streak3",icon:"🔥",en:"On Fire",rw:"Umunyamwete",check:s=>s.streak>=3},
  {id:"streak7",icon:"🌟",en:"Week Warrior",rw:"Intwari y'Icyumweru",check:s=>s.streak>=7},
  {id:"perfect",icon:"💎",en:"Perfect Lesson",rw:"Isomo Rizima",check:s=>s.perfectLessons>=1},
  {id:"halfway",icon:"🏅",en:"Halfway There",rw:"Hagati y'Inzira",check:s=>s.xp>=500},
  {id:"master",icon:"🎓",en:"License Ready!",rw:"Witeguye Permis!",check:s=>s.examPassed},
];

// ═══ STATE ═══
let state = {
  screen:'auth', authMode:'login', user:null, lang:'rw',
  xp:0, level:1, streak:0, hearts:5, lastActive:null,
  mastered:[], attempts:{}, weak:[], badges:[],
  perfectLessons:0, totalLessons:0, examPassed:false, examScore:null,
  lessonCat:null, lessonQs:[], lessonIdx:0,
  lessonScore:{c:0,w:0,xp:0}, lessonAnswered:false,
  lessonSelected:null, lessonDone:false,
  examQs:[], examIdx:0, examAnswers:{}, examAnswered:false,
  examSelected:null, examTimeLeft:1200, examTimer:null, examDone:false, examResult:null,
  xpToast:null, shaking:false, newBadge:null,
  dailyGoal:10, todayMastered:0, todayDate:null,
  notifyEnabled:false, notifyTime:'08:00',
};

function save(){
  const d={user:state.user,lang:state.lang,xp:state.xp,level:state.level,streak:state.streak,hearts:state.hearts,lastActive:state.lastActive,mastered:state.mastered,attempts:state.attempts,weak:state.weak,badges:state.badges,perfectLessons:state.perfectLessons,totalLessons:state.totalLessons,examPassed:state.examPassed,examScore:state.examScore,dailyGoal:state.dailyGoal,todayMastered:state.todayMastered,todayDate:state.todayDate,notifyEnabled:state.notifyEnabled,notifyTime:state.notifyTime};
  try{localStorage.setItem('rwandadrive',JSON.stringify(d));}catch(e){}
}
function load(){
  try{const d=JSON.parse(localStorage.getItem('rwandadrive')||'{}');Object.assign(state,d);}catch(e){}
}
function resetDailyIfNewDay(){
  const today=new Date().toDateString();
  if(state.todayDate!==today){state.todayDate=today;state.todayMastered=0;}
}
function getLevelInfo(xp){
  const t=[0,100,250,500,900,1400,2000,2800,5000,7000];
  let lv=1;
  for(let i=0;i<t.length;i++) if(xp>=t[i]) lv=i+1;
  const cur=t[Math.min(lv-1,t.length-1)],nxt=t[Math.min(lv,t.length-1)];
  return{lv,pct:nxt>cur?Math.min(100,Math.round(((xp-cur)/(nxt-cur))*100)):100,toNext:Math.max(0,nxt-xp)};
}

// ═══ SOUND ═══
let actx=null;
function getCtx(){if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();return actx;}
function tone(f,s,d,t='sine',g=0.25){
  try{const c=getCtx(),o=c.createOscillator(),gn=c.createGain();o.connect(gn);gn.connect(c.destination);o.type=t;o.frequency.value=f;gn.gain.setValueAtTime(g,c.currentTime+s);gn.gain.exponentialRampToValueAtTime(0.001,c.currentTime+s+d);o.start(c.currentTime+s);o.stop(c.currentTime+s+d+.05);}catch(e){}
}
const SFX={
  correct:()=>{tone(523,0,.12);tone(659,.1,.12);tone(784,.2,.2);},
  wrong:()=>{tone(300,0,.1,'square',.18);tone(220,.1,.2,'square',.18);},
  levelup:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.2));},
  complete:()=>{[523,587,659,784].forEach((f,i)=>tone(f,i*.07,.15));},
  tap:()=>{tone(800,0,.04,'sine',.07);},
  exampass:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.1,.15));},
  examfail:()=>{[330,294,262].forEach((f,i)=>tone(f,i*.2,.25,'sawtooth',.15));}
};

// ═══ LOGIC ═══
function checkStreak(){
  const today=new Date().toDateString(),yesterday=new Date(Date.now()-86400000).toDateString();
  if(state.lastActive===today)return;
  state.streak=(state.lastActive===yesterday)?state.streak+1:1;
  state.lastActive=today;
}
function checkBadges(){
  const s={xp:state.xp,streak:state.streak,perfectLessons:state.perfectLessons,examPassed:state.examPassed};
  const nb=BADGES.filter(b=>!state.badges.includes(b.id)&&b.check(s)).map(b=>b.id);
  if(nb.length){state.badges=[...state.badges,...nb];state.newBadge=nb[0];}
}
function gainXP(amt){
  state.xp+=amt;
  const info=getLevelInfo(state.xp);
  if(info.lv>state.level){state.level=info.lv;setTimeout(()=>SFX.levelup(),200);}
  state.xpToast='+'+amt+' XP 💰';
  setTimeout(()=>{state.xpToast=null;render();},1700);
}
function shuffleArr(a){return[...a].sort(()=>Math.random()-.5);}
function recordAnswer(id,correct){
  const at=state.attempts[id]||{c:0,w:0};
  if(correct)at.c++;else at.w++;
  state.attempts[id]=at;
  if(correct&&at.c>=3&&!state.mastered.includes(id)){
    state.mastered.push(id);
    resetDailyIfNewDay();
    state.todayMastered=(state.todayMastered||0)+1;
  }
  if(!correct&&!state.weak.includes(id))state.weak.push(id);
  if(!correct)state.hearts=Math.max(0,state.hearts-1);
}
function _startLesson(cat){
  SFX.tap();
  let pool=cat==='weak'?QS.filter(q=>state.weak.includes(q.id)):QS;
  if(!pool.length)pool=QS;
  const weak=pool.filter(q=>state.weak.includes(q.id));
  const rest=shuffleArr(pool.filter(q=>!state.weak.includes(q.id)));
  state.lessonCat=cat;
  state.lessonQs=[...shuffleArr(weak),...rest].slice(0,10);
  state.lessonIdx=0;state.lessonScore={c:0,w:0,xp:0};
  state.lessonAnswered=false;state.lessonSelected=null;state.lessonDone=false;
  state.screen='lesson';render();
}
function _answerLesson(idx){
  if(state.lessonAnswered)return;
  SFX.tap();
  const q=state.lessonQs[state.lessonIdx];
  const correct=idx===q.ans;
  state.lessonSelected=idx;state.lessonAnswered=true;
  if(correct){SFX.correct();state.lessonScore.c++;state.lessonScore.xp+=10;gainXP(10);}
  else{SFX.wrong();state.lessonScore.w++;state.shaking=true;setTimeout(()=>{state.shaking=false;render();},380);}
  recordAnswer(q.id,correct);
  checkStreak();checkBadges();save();render();
}
function _nextLesson(){
  SFX.tap();
  if(state.lessonIdx+1>=state.lessonQs.length){
    const pct=Math.round((state.lessonScore.c/state.lessonQs.length)*100);
    if(pct===100){state.perfectLessons++;SFX.complete();}
    state.totalLessons++;state.lessonDone=true;
    checkBadges();save();render();
  }else{
    state.lessonIdx++;state.lessonAnswered=false;state.lessonSelected=null;render();
  }
}
function _startExam(){
  SFX.tap();
  state.examQs=shuffleArr(QS).slice(0,20);
  state.examIdx=0;state.examAnswers={};state.examAnswered=false;
  state.examSelected=null;state.examTimeLeft=1200;state.examDone=false;state.examResult=null;
  if(state.examTimer)clearInterval(state.examTimer);
  state.examTimer=setInterval(()=>{
    state.examTimeLeft--;
    const tv=document.getElementById('timerVal');
    if(tv){const m=Math.floor(state.examTimeLeft/60),s=state.examTimeLeft%60;tv.textContent=`${m}:${s.toString().padStart(2,'0')}`;}
    if(state.examTimeLeft<=0){clearInterval(state.examTimer);_finishExam();}
    else if(state.examTimeLeft<=120){const tb=document.getElementById('timerEl');if(tb)tb.classList.add('warn');}
  },1000);
  render();
}
function _answerExam(idx){
  if(state.examAnswered)return;
  SFX.tap();
  const q=state.examQs[state.examIdx];
  state.examSelected=idx;state.examAnswered=true;
  state.examAnswers[state.examIdx]=idx;
  if(idx===q.ans)SFX.correct();else SFX.wrong();
  render();
}
function _nextExam(){
  SFX.tap();
  if(state.examIdx+1>=state.examQs.length)_finishExam();
  else{state.examIdx++;state.examAnswered=false;state.examSelected=null;render();}
}
function _finishExam(){
  if(state.examTimer)clearInterval(state.examTimer);
  const score=state.examQs.reduce((acc,q,i)=>acc+(state.examAnswers[i]===q.ans?1:0),0);
  const passed=score>=16;
  if(passed){SFX.exampass();state.examPassed=true;}else SFX.examfail();
  state.examScore=score;state.examDone=true;state.examResult={score,passed};
  checkBadges();save();render();
}

// ═══ AUTH ═══
function tryLogin(email,pass){
  const s=JSON.parse(localStorage.getItem('rwd_users')||'{}');
  if(!s[email])return'Nta konti ifite iyi email';
  if(s[email].pass!==pass)return'Ijambo ryibanga siyo';
  const ud=JSON.parse(localStorage.getItem('rwd_u_'+email)||'{}');
  Object.assign(state,ud,{user:{name:s[email].name,email},screen:'home'});
  checkStreak();save();return null;
}
function tryRegister(name,email,pass){
  if(!name.trim())return'Andika amazina yawe';
  if(!email.includes('@'))return'Email ntiyujuje ibisabwa';
  if(pass.length<6)return'Ijambo ryibanga rigomba kuba nibura inyuguti 6';
  const s=JSON.parse(localStorage.getItem('rwd_users')||'{}');
  if(s[email])return'Email irakoresha konto nto';
  s[email]={name,pass};
  localStorage.setItem('rwd_users',JSON.stringify(s));
  state.user={name,email};state.screen='home';
  checkStreak();save();return null;
}

// ═══ HELPERS ═══
function L(rw,en){return state.lang==='rw'?rw:en;}
function heartsHTML(){return Array.from({length:5}).map((_,i)=>`<span class="heart-ico${i>=state.hearts?' empty':''}">❤️</span>`).join('');}
function confetti(){const cols=['#58CC02','#1CB0F6','#FF9600','#FF4B4B','#CE82FF','#FFC800'];return Array.from({length:20}).map((_,i)=>`<div class="confetti-p" style="left:${Math.random()*100}%;top:${55+Math.random()*20}%;background:${cols[i%cols.length]};width:${7+Math.random()*8}px;height:${7+Math.random()*8}px;animation-delay:${Math.random()*.4}s;animation-duration:${.8+Math.random()*.5}s;border-radius:${Math.random()>.5?'50%':'2px'}"></div>`).join('');}

function navBar(active){
  const tabs=[['home','Ahabanza','Home',`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`],['learn','Kwiga','Learn',`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>`],['exam','Isuzuma','Exam',`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>`],['profile','Umwirondoro','Profile',`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>`]];
  return`<nav class="bottom-nav">${tabs.map(([id,rw,en,ico])=>`<button class="nav-btn${active===id?' active':''}" onclick="nav('${id}')">${ico}<span>${L(rw,en)}</span></button>`).join('')}</nav>`;
}

// ═══ DAILY GOAL & NOTIFICATIONS ═══
let _notifyCheckTimer=null;
function _msUntilTime(timeStr){
  const[h,m]=timeStr.split(':').map(Number);
  const now=new Date();
  const target=new Date();
  target.setHours(h,m,0,0);
  if(target<=now)target.setDate(target.getDate()+1);
  return target-now;
}
function scheduleNotification(){
  if(_notifyCheckTimer)clearTimeout(_notifyCheckTimer);
  if(!state.notifyEnabled)return;
  const ms=_msUntilTime(state.notifyTime);
  _notifyCheckTimer=setTimeout(async()=>{
    try{
      if(Notification.permission==='granted'){
        const name=(state.user?.name||'Driver').split(' ')[0];
        new Notification('🚗 RwandaDrive — '+L('Igihe cyo Kwiga!','Time to Study!'),{
          body:L(`Murakaza neza ${name}! Komeza kwiga kugeza warangiza ikizamini.`,`Welcome back ${name}! Keep studying until you pass your exam.`),
          icon:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🚗</text></svg>',
          badge:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🚗</text></svg>',
          tag:'rwandadrive-daily',
          requireInteraction:false,
        });
      }
    }catch(e){}
    scheduleNotification(); // reschedule for next day
  },ms);
}
async function toggleNotifications(){
  if(state.notifyEnabled){
    state.notifyEnabled=false;
    if(_notifyCheckTimer)clearTimeout(_notifyCheckTimer);
    save();render();return;
  }
  if(!('Notification' in window)){alert(L('Ikirangirira cyawe ntikwemera amatangazo.','Your browser does not support notifications.'));return;}
  const perm=await Notification.requestPermission();
  if(perm==='granted'){
    state.notifyEnabled=true;
    save();
    scheduleNotification();
    render();
    // Show a sample notification immediately
    new Notification('🚗 RwandaDrive — '+L('Byashyizwe!','Notifications On!'),{
      body:L('Uzabona ikiburanisho buri munsi kuri '+state.notifyTime+'.','You will get a daily reminder at '+state.notifyTime+'.'),
      tag:'rwandadrive-setup'
    });
  } else {
    alert(L('Wemereza amatangazo muri igenamiterere rya sisitemu.','Please allow notifications in your system settings.'));
  }
}
function setNotifyTime(t){state.notifyTime=t;save();if(state.notifyEnabled){scheduleNotification();}render();}
function setDailyGoal(n){state.dailyGoal=parseInt(n)||10;save();render();}

