const PAGES=[['index','Басты бет'],['simulator','Виртуалды зертхана'],['diagnostics','Ақауды анықтау'],['quiz','Білімді тексеру'],['practical','Практика'],['3d-lab','3D құрылғы'],['assistant','AI көмекші'],['dashboard','Кабинет'],['report','Есептер']];
const BUILT=PAGES.map(p=>p[0]);
const DB={key:'frostlab_v1',get(){try{return JSON.parse(localStorage.getItem(this.key))||{}}catch(e){return{}}},set(o){localStorage.setItem(this.key,JSON.stringify(o))},
 patch(p){const d=this.get();Object.assign(d,p);this.set(d)},
 log(t){const d=this.get();d.activity=[{t,at:new Date().toISOString()},...(d.activity||[])].slice(0,20);this.set(d)}};
(function(){const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const h=document.createElement('header');h.className='nav';
h.innerHTML='<a class="logo" href="index.html">FROST<b>LAB</b></a>'+PAGES.map(([p,n])=>`<a class="l ${p==cur?'on':''} ${BUILT.includes(p)?'':'soon'}" href="${p}.html">${n}</a>`).join('');
document.body.prepend(h);
const f=document.createElement('footer');f.textContent='FROSTLAB — оқу мақсатындағы жергілікті демо. Мәліметтер осы браузерде (localStorage) сақталады.';document.body.append(f);})();
