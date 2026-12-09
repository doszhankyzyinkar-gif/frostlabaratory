function draw(){
  const d=DB.get(),$=id=>document.getElementById(id);
  $('nm').textContent=d.name||'Аты көрсетілмеген';
  $('gr').textContent=d.group?'Топ: '+d.group:'Топ көрсетілмеген';
  $('rg').textContent=d.reg?'Тіркелген күні: '+new Date(d.reg).toLocaleDateString('kk-KZ'):'Тіркелген күні көрсетілмеген';
  $('av').textContent=(d.name||'?').trim().split(/\s+/).map(s=>s[0]).slice(0,2).join('').toUpperCase()||'?';
  $('in_n').value=d.name||'';
  $('in_g').value=d.group||'';

  const tests=Object.values(d.tests||{}),quizzes=d.quizzes||[],done=Object.keys(d.done||{}).length,game=d.game||{};
  $('testsCount').textContent=tests.length+'/6';
  $('avgScore').textContent=(tests.length?Math.round(tests.reduce((a,b)=>a+Number(b||0),0)/tests.length):0)+'%';
  $('points').textContent=Number(game.pts||0);
  $('practiceCount').textContent=done+'/2';

  const sim=d.lastSim;
  $('sim').innerHTML=sim
    ? `COP: <b>${Number(sim.cop).toFixed(2)}</b><br>Салқындату қуаты (Qₑ): <b>${Number(sim.Qe).toFixed(2)} кВт</b><br>Te: ${sim.Te} °C · Tc: ${sim.Tc} °C · Камера: ${sim.cabin} °C<br><small>${new Date(sim.at).toLocaleString('kk-KZ')} · модельдік мәндер</small>`
    : 'Әзірге сақталған нәтиже жоқ. Симуляторда тәжірибе жасап, нәтижені осы жерден көріңіз.';

  $('act').innerHTML=(d.activity||[]).slice(0,5).map(a=>`<li>${escapeText(a.t)}<time>${new Date(a.at).toLocaleString('kk-KZ')}</time></li>`).join('')||'<li>Әзірге әрекеттер жоқ.</li>';

  const l=d.learn3d;
  $('st').innerHTML=[
    ['Тақырыптық тесттер',`${tests.length}/6 · орташа ${tests.length?Math.round(tests.reduce((a,b)=>a+Number(b||0),0)/tests.length):0}%`],
    ['Білімді тексеру',`${quizzes.length} әрекет${quizzes.length&&quizzes[0].p!==undefined?' · соңғы нәтиже '+quizzes[0].p+'%':''}`],
    ['Практикалық тапсырмалар',`${done}/2 орындалды`],
    ['3D құрылғыны анықтау',l?`${l.ok}/${l.total}`:'Әзірге орындалмаған'],
    ['3D ойын',`${Number(game.pts||0)} ұпай · миссия ${game.done?Object.keys(game.done).length:0}/5`]
  ].map(([label,value])=>`<div class="stat-line"><span>${label}</span><strong>${value}</strong></div>`).join('');
}
function escapeText(value){
  return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
document.getElementById('profileForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('in_n').value.trim(),g=document.getElementById('in_g').value.trim();
  if(!n){alert('Аты-жөнін енгізіңіз.');return;}
  const d=DB.get();DB.patch({name:n,group:g,reg:d.reg||new Date().toISOString()});
  DB.log('Профиль жаңартылды');draw();
  document.getElementById('saveHint').textContent='Өзгерістер сәтті сақталды.';
});
document.getElementById('rs').onclick=()=>{
  if(confirm('Барлық FROSTLAB прогресі мен профиль деректері өшірілсін бе?')){
    localStorage.removeItem(DB.key);draw();
    document.getElementById('saveHint').textContent='Жергілікті деректер тазартылды.';
  }
};
draw();
