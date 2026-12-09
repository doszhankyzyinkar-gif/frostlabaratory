const P=[['amb','Қоршаған орта температурасы, °C',15,45,25],['pow','Компрессор қуаты, кВт',0.1,1.5,0.5],['load','Жылулық жүктеме, кВт',0.1,2,0.6],['te','Булану температурасы Te, °C',-30,5,-10],['dt','Конденсатор ΔT (Tc − орта), K',8,30,15],['eta','Карно тиімділігі η',0.3,0.7,0.5,0.01]];
const C=document.getElementById('ctl');P.forEach(([k,n,a,b,v,s])=>{C.insertAdjacentHTML('beforeend',`<div class="row"><label>${n}<b id="v_${k}">${v}</b></label><input type="range" id="${k}" min="${a}" max="${b}" step="${s||(b-a>20?1:0.05)}" value="${v}"></div>`);
document.getElementById(k).oninput=e=>{document.getElementById('v_'+k).textContent=e.target.value;calc()}});
const g=k=>+document.getElementById(k).value;let run=false,cab=25,t=0,last={};
const ch=new Chart(document.getElementById('ch'),{type:'line',data:{labels:[],datasets:[{label:'Камера температурасы, °C',data:[],borderColor:'#F36B3B',tension:.3,pointRadius:0},{label:'Qₑ − Qжүктеме, кВт',data:[],borderColor:'#8D9690',tension:.3,pointRadius:0}]},options:{animation:false,scales:{x:{title:{display:true,text:'уақыт, шартты бірлік'}}}}});
function calc(){const Te=g('te'),Tc=g('amb')+g('dt'),K=273.15;const cop=g('eta')*(Te+K)/(Tc-Te);
const Qe=g('pow')*cop,ratio=(Tc+K)/(Te+K);last={Te,Tc,cop,Qe,ratio,load:g('load'),pow:g('pow'),amb:g('amb')};
document.getElementById('kpi').innerHTML=[['COP',cop.toFixed(2)],['Салқындату қуаты, кВт',Qe.toFixed(2)],['Tc, °C',Tc.toFixed(0)],['Te, °C',Te],['Қысым қатынасы (индекс)',ratio.toFixed(2)],['Камера, °C',cab.toFixed(1)]].map(([a,b])=>`<div><div class="mut">${a}</div><div class="big">${b}</div></div>`).join('');
const w=[];if(Qe<g('load'))w.push('Салқындату қуаты жүктемеден аз: камера қажетті деңгейге суымайды.');if(Tc-Te>45)w.push('Tc мен Te айырмасы өте үлкен: COP төмендейді, компрессорға жүктеме артады.');if(cop<2)w.push('COP 2-ден төмен: жүйе тиімсіз жұмыс істейді.');
document.getElementById('w').innerHTML=w.map(x=>`<div class="warn">${x}</div>`).join('')}
setInterval(()=>{if(!run)return;t++;cab+=(last.load-last.Qe)*0.25;cab=Math.max(last.Te+2,Math.min(cab,last.amb));ch.data.labels.push(t);ch.data.datasets[0].data.push(+cab.toFixed(2));ch.data.datasets[1].data.push(+(last.Qe-last.load).toFixed(2));if(t>60){ch.data.labels.shift();ch.data.datasets.forEach(d=>d.data.shift())}ch.update();calc()},500);
document.getElementById('go').onclick=e=>{run=!run;e.target.textContent=run?'Тоқтату':'Іске қосу';if(run&&t==0)cab=last.amb};
document.getElementById('rs').onclick=()=>{run=false;t=0;cab=g('amb');ch.data.labels=[];ch.data.datasets.forEach(d=>d.data=[]);ch.update();document.getElementById('go').textContent='Іске қосу';calc()};
document.getElementById('sv').onclick=()=>{DB.patch({lastSim:{...last,cabin:+cab.toFixed(1),at:new Date().toISOString()}});DB.log('Симулятор нәтижесі сақталды');alert('Нәтиже кабинетте сақталды.')};
calc();cab=last.amb;
