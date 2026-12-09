/* FROSTLAB 3D: бірінші жақтан тоңазытқыш жөндеу симуляторы (Three.js r128) */
(()=>{
const $=s=>document.querySelector(s),W=$('#w'),V3=THREE.Vector3,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),touch='ontouchstart' in window;
let sd=5;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
const M=(c,m=.2,r=.5,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
const TL=[['screw','Бұрағыш'],['wrench','Тарту кілті'],['pliers','Қысқыш'],['meter','Мультиметр'],['flash','Қол шамы'],['kit','Жөндеу жинағы']],PRICE={pliers:3000,meter:5000,kit:4000},PP=800,TD={screw:'Бұранда бұрауға, қатайтуға: желдеткіш, шам.',wrench:'Компрессор гайкалары.',pliers:'Термостат пен тақта қосылымдары.',meter:'Кернеуді өлшеп, ақауды анықтайды.',flash:'Қараңғы жерді жарықтандырады.',kit:'Тығыздағыш пен жалпы жөндеу.'};
// компоненттер: [атауы, түсіндірме, құрал, түсі, істен шығу себебі]
const C={comp:['Компрессор','Хладагентті сығып айдайтын «жүрек». Қосылымдары кілтпен бекітіледі.','wrench',0x2b2f36,'орамасы күйген'],fan:['Желдеткіш','Суық ауаны камераға таратады.','screw',0x3a3f47,'мотор қатып қалған'],thermo:['Термостат','Температураны бақылап, компрессорды қосып-өшіреді.','pliers',0xd9a21b,'контакт жанған'],board:['Басқару тақтасы','Датчиктер мен жүктемені басқаратын электрондық тақта.','pliers',0x1f7a3d,'тізбек үзілген'],light:['Ішкі жарық шамы','Есік ашылғанда камераны жарықтандырады.','screw',0xfff0b0,'шам жанып кеткен'],seal:['Есік тығыздағышы','Есікті корпусқа тығыз жауып, жылу кіруін болдырмайды.','kit',0x1d1f22,'резеңке жарылған']};
const X={cond:['Конденсатор','Қысылған ыстық буды суытып, жылуды сыртқа береді.'],evap:['Буландырғыш','Хладагент қайнап, камерадан жылу алады.'],shelf:['Шыны сөре','Өнімдерді ретпен қоюға арналған.'],drawer:['Жәшік','Көкөніс пен мұздатылған өнімді сақтайды.'],hinge:['Топса','Есікті корпусқа бекітіп, айналуға мүмкіндік береді.'],handle:['Есік тұтқасы','Есікті ашуға арналған ұстағыш.'],door:['Есік','F — ашу/жабу. Тығыздағышпен тығыз жабылуы керек.']};
const LV=[
{n:'Бір есікті',B:[2.2,3.4,2],c:0xe8edf0,D:[[0,.3,1,1]],R:[[0,0,1,.28]],S:2,T:4},
{n:'Екі есікті',B:[2.8,4.6,2.4],c:0xdfe6e8,D:[[0,.36,1,1],[0,0,1,.34]],R:[],S:3,T:3},
{n:'Side-by-Side',B:[3.6,5,2.4],c:0xc9d1d6,D:[[0,0,.48,1],[.52,0,1,1]],R:[],S:4,T:3},
{n:'French Door',B:[3.4,5.2,2.4],c:0xd7dde0,D:[[0,.36,.49,1],[.51,.36,1,1]],R:[[0,.02,1,.33]],S:3,T:3},
{n:'Төменгі мұздатқышты',B:[2.8,5,2.3],c:0xeceff1,D:[[0,.36,1,1]],R:[[0,.02,1,.18],[0,.19,1,.34]],S:3,T:3},
{n:'Ақылды (Smart)',B:[3.6,5.4,2.5],c:0x8d979e,D:[[0,.36,.49,1],[.51,.36,1,1]],R:[[0,.02,1,.3]],S:3,T:3,scr:1},
{n:'Коммерциялық мұздатқыш',B:[4.2,5.8,2.8],c:0xb0bec5,D:[[0,0,.5,1],[.5,0,1,1]],R:[],S:5,T:-18,th:1}];
const MS=[
['Айгүл Ж.','Абай к-сі 12, 4-пәтер','Тоңазытқыш салқындатпайды',['comp'],1,'Оңай',7000,600,1],
['Ерлан Т.','Достық д-лы 45, 9-пәтер','Мұздатқыш бөлім істемейді',['fan'],2,'Оңай',8500,0,1],
['Марат С.','Сәтбаев к-сі 7, үй','Есік тығыз жабылмайды',['seal'],3,'Орташа',9500,540,2],
['Дина К.','Назарбаев д-лы 101, 31-пәтер','Компрессор бұзылған, температура жоғары',['comp','thermo'],4,'Орташа',16000,720,2],
['Нұрлан Б.','Қонаев к-сі 3, 2-үй','Ішкі жарық жанбайды',['light','board'],6,'Қиын',19000,720,3],
['Әсел М.','Райымбек д-лы 220, пәтер 5','Ерекше шу, температура жоғары',['fan','thermo','board'],5,'Қиын',24000,840,4],
['«FrostMarket» дүкені','Тәуелсіздік д-лы 8','Мұздатқыш салқындатпайды',['comp','fan','thermo'],7,'Сарапшы',42000,900,5]];
const SV={get(){return Object.assign({money:9000,xp:0,rep:0,done:[],tools:['screw','wrench','flash'],vol:.6,sens:1},DB.get().sim||{})},set(o){DB.patch({sim:o})}};let G=SV.get();const lvl=()=>1+Math.floor(G.xp/120);
// ---- дыбыс
let AC,MG,hum,musT;const au=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=G.vol;MG.connect(AC.destination);}catch(e){}}return AC;};
const tone=(f,d=.12,t='sine',v=.08)=>{if(!au())return;const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(MG);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d);};
const noise=(d=.08,v=.2,f=500)=>{if(!au())return;const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;fl.type='lowpass';fl.frequency.value=f;g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(MG);s.start();};
const music=on=>{clearInterval(musT);if(on&&au()){let i=0;const n=[261,329,392,523,392,329,293,349,440,587,440,349];musT=setInterval(()=>{tone(n[i++%12],.5,'triangle',.05);},320);}};
// ---- сахна
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;W.insertBefore(R.domElement,W.firstChild);if(touch)document.body.classList.add('touch');
const SC=new THREE.Scene(),CA=new THREE.PerspectiveCamera(70,1,.05,60);SC.add(CA,new THREE.HemisphereLight(0xfff4e0,0x6a5a4a,.55));
const FL=new THREE.SpotLight(0xffffff,0,14,.45,.4);FL.position.set(.2,-.1,0);FL.target.position.set(0,0,-5);CA.add(FL,FL.target);
let HG=new THREE.Group(),FG,ST={mode:'menu'};SC.add(HG);
const HA=new THREE.Group(),HL=new THREE.Group(),HR=new THREE.Group(),skin=M(0xe0b090,0,.8),sl=M(0x1ea7ff,0,.7);
const arm=(x)=>{const g=new THREE.Group(),a=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.5),sl),h=new THREE.Mesh(new THREE.BoxGeometry(.1,.08,.13),skin);h.position.z=-.3;g.add(a,h);g.position.set(x,-.32,-.45);g.rotation.x=.15;return g;};
HL.add(arm(-.28));HR.add(arm(.28));HA.add(HL,HR);CA.add(HA);const HOLDL=new THREE.Group(),HOLDR=new THREE.Group();HOLDL.position.set(-.28,-.28,-.8);HOLDR.position.set(.28,-.26,-.8);CA.add(HOLDL,HOLDR);
function rb(w,h,d,r,m){const s=new THREE.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2-.002,h/2-.002);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2,curveSegments:4});g.translate(0,0,-d/2);const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o;}
const bx=(w,h,d,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o;};
const cyl=(r,h,m,x=0,y=0,z=0,ax=0)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,14),m);o.position.set(x,y,z);o.rotation.x=ax;o.castShadow=true;return o;};
function cm(k,bad){const g=new THREE.Group(),col=bad?0x4a3a30:C[k][3];g.userData.spin=null;
if(k==='comp'){g.add(cyl(.17,.4,M(col,.7,.35),0,0,0),cyl(.04,.25,M(0xb87333,.9,.3),.12,.25,0,Math.PI/2),cyl(.04,.2,M(0xb87333,.9,.3),-.1,.28,0));}
else if(k==='fan'){const sp=new THREE.Group();for(let i=0;i<4;i++){const b=bx(.16,.05,.01,M(col,.2,.5),Math.cos(i*1.57)*.08,Math.sin(i*1.57)*.08,0);b.rotation.z=i*1.57+.5;sp.add(b);}g.add(sp,new THREE.Mesh(new THREE.TorusGeometry(.14,.012,6,20),M(0x222)));g.userData.spin=sp;}
else if(k==='thermo'){g.add(bx(.16,.1,.07,M(col,.3,.5)),cyl(.03,.05,M(0xcccccc,.8,.3),0,0,.06,Math.PI/2));}
else if(k==='board'){g.add(bx(.3,.2,.02,M(col,.2,.6)));for(let i=0;i<5;i++)g.add(bx(.04,.03,.02,M(0x111),-.1+i*.05,.02*(i%2?1:-1),.02));}
else if(k==='light')g.add(new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),M(bad?0x555555:0xffffff,0,.3,{emissive:0xffe9a0,emissiveIntensity:0})));
else g.add(bx(.7,.03,.02,M(bad?0x555a5e:col,0,.9)));
g.traverse(o=>o.castShadow=true);return g;}
// ---- үй мен тоңазытқыш
let INT=[],OB=[],RM,SP=[];
function build(mi){while(HG.children.length)HG.remove(HG.children[0]);INT=[];OB=[];SP=[];const hm=mi<0;if(hm)mi=0;sd=11+mi*13;const m=MS[mi],L=LV[m[4]-1],rw=hm?9:7+mi%3,rd=6,wc=[0xe9dfd0,0xcfdde6,0xe4d3d3,0xd9e4d4,0xe6e0c8,0xd4d8e6,0xcfcfcf][mi],hh=2.8;RM={rw,rd};
const fc=document.createElement('canvas');fc.width=fc.height=128;const x=fc.getContext('2d');x.fillStyle=['#8a5a35','#b08a5a','#6d6d70'][mi%3];x.fillRect(0,0,128,128);x.strokeStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,i*16);x.lineTo(128,i*16);x.stroke();x.beginPath();x.moveTo((i*37)%128,i*16);x.lineTo((i*37)%128,i*16+16);x.stroke();}const ft=new THREE.CanvasTexture(fc);ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(rw/1.5,rd/1.5);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(rw,rd),M(0xffffff,0,.55,{map:ft}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;HG.add(fl);
const wm=M(wc,0,.9);[[0,hh/2,-rd/2,rw,hh,.1],[0,hh/2,rd/2,rw,hh,.1],[-rw/2,hh/2,0,.1,hh,rd],[rw/2,hh/2,0,.1,hh,rd]].forEach(q=>HG.add(bx(q[3],q[4],q[5],wm,q[0],q[1],q[2])));
const ce=bx(rw,.1,rd,M(0xf5f5f5,0,.9),0,hh,0);HG.add(ce);
const win=bx(.05,1.1,1.8,M(0xcfe8ff,0,.2,{emissive:0xbfe0ff,emissiveIntensity:.9}),-rw/2+.07,1.6,-.5);HG.add(win,bx(.08,1.2,.08,M(0xffffff),-rw/2+.08,1.6,-.5),bx(.08,.06,1.9,M(0xffffff),-rw/2+.08,1.6,-.5));
const dr=bx(.06,2.05,1,M(0x7a5a3a,0,.7),rw/2-.07,1.03,rd/2-1.2);HG.add(dr);
const lamp=new THREE.PointLight(0xfff0d8,1.1,12);lamp.position.set(0,hh-.3,0);lamp.castShadow=true;lamp.shadow.mapSize.set(512,512);HG.add(lamp,new THREE.Mesh(new THREE.SphereGeometry(.14,12,10),M(0xffffff,0,.3,{emissive:0xfff0d0,emissiveIntensity:1.5})));HG.children[HG.children.length-1].position.copy(lamp.position);if(hm)return home(rw,rd,hh);
const cw=M([0xdad2c6,0x5a6b7a,0xc9b79c][mi%3],.1,.6),cw2=cw;const cx0=-rw/2+.1,cx1=rw/2-3,clen=cx1-cx0,ccx=(cx0+cx1)/2,cz=-rd/2+.35;
HG.add(bx(clen,.85,.6,cw,ccx,.43,cz),bx(clen+.04,.05,.64,M(0x34383c,.3,.35),ccx,.88,cz),bx(clen,.7,.35,cw,ccx,2.0,-rd/2+.2));
for(let i=0;i<Math.floor(clen/.6);i++){HG.add(bx(.01,.7,.02,M(0x222),cx0+.6*i+.6,.43,cz+.31),bx(.01,.5,.02,M(0x222),cx0+.6*i+.6,2.0,-rd/2+.4));}
HG.add(bx(.7,.12,.5,M(0x9aa5ad,.9,.25),ccx-.8,.92,cz),cyl(.02,.3,M(0xc0c8cc,.9,.2),ccx-.8,1.05,cz-.2));
OB.push([cx0,cx1,-rd/2,-rd/2+.65]);
const tb=bx(1.1,.05,1.1,M(0x8a6a48,0,.6),-1.2,.76,1.0);HG.add(tb);[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(q=>HG.add(bx(.06,.76,.06,M(0x5a4430),-1.2+q[0],.38,1+q[1])));OB.push([-1.8,-.6,.4,1.6]);
HG.add(bx(2.2,.01,1.6,M(0x7a2f2f,0,1),1.5,.01,.5));
const fw=L.B[0]*.5,fh=L.B[1]*.5,fd=L.B[2]*.5,fx=rw/2-1.5,fz=-rd/2+1.8+fd/2;FG=new THREE.Group();FG.position.set(fx,0,fz);HG.add(FG);OB.push([fx-fw/2-.05,fx+fw/2+.05,fz-fd/2-.05,fz+fd/2+.05]);
const st=M(L.c,.85,.28),pl=M(0xf4f6f7,.05,.4),rub=M(0x15171a,0,.95),gl=M(0xbfe8f5,.1,.05,{transparent:true,opacity:.35}),t=.04;
[[-fw/2+t/2,fh/2,0,t,fh,fd],[fw/2-t/2,fh/2,0,t,fh,fd],[0,fh-t/2,0,fw,t,fd],[0,t/2+.06,0,fw,t,fd]].forEach(q=>{const w=rb(q[3],q[4],q[5],.02,st);w.position.set(q[0],q[1],q[2]);FG.add(w);});
FG.add(bx(fw-t*2,fh-.1,.02,pl,0,fh/2,-fd/2+.02));
const dh=[],th=L.th?.08:.05;
L.D.forEach((r,i)=>{const dw=(r[2]-r[0])*fw-.015,dhh=(r[3]-r[1])*fh-.015,cx=((r[0]+r[2])/2-.5)*fw,cy=(r[1]+r[3])/2*fh,hs=r[0]<.1?-1:1,pv=new THREE.Group();pv.position.set(cx+hs*dw/2,cy,fd/2+.03);const d=rb(dw,dhh,th,.025,st);d.position.x=-hs*dw/2;pv.add(d);const hd=cyl(.012,Math.min(.6,dhh*.5),M(0xc9d0d4,.95,.2),-hs*(dw-.1),0,th/2+.04);d.add(hd);hd.position.set(-hs*(dw/2-.06)*(-1)*-1,0,th/2+.04);hd.position.x=-hs*(dw/2-.06);pv.userData={ref:{t:'door',i,hs,o:0,a:0}};pv.userData.ref.pv=pv;FG.add(pv);dh.push(pv);INT.push(pv);
if(L.scr&&i===0){const s=bx(dw*.5,dhh*.25,.01,M(0x0a2340,.1,.2,{emissive:0x1ea7ff,emissiveIntensity:.6}),-hs*dw/2,.2,th/2+.01);pv.add(s);}});
FG.userData.doors=dh;const ys=L.R.reduce((q,r)=>r[4]?q:Math.max(q,r[3]),0)*fh+.08;
for(let i=0;i<L.S;i++){const s=bx(fw-.12,.012,fd-.14,gl,0,ys+(i+1)*(fh-ys-.5)/(L.S+1),.02);s.userData.ref={t:'x',k:'shelf'};FG.add(s);INT.push(s);}
L.R.forEach((r,i)=>{const dw=(r[2]-r[0])*fw-.08,h2=(r[3]-r[1])*fh-.06,cx=((r[0]+r[2])/2-.5)*fw,cy=(r[1]+r[3])/2*fh,dd=r[4]?fd*.5:fd*.7;const d=bx(dw,h2,dd,M(0xcfe6f0,.1,.3,{transparent:true,opacity:.8}),cx,cy,r[4]?-.05:fd/2-dd/2-.03);d.userData.ref={t:'x',k:'drawer'};FG.add(d);INT.push(d);});
const il=new THREE.PointLight(0xfff2d0,0,2.5);il.position.set(0,fh-.2,.1);FG.add(il);FG.userData.il=il;
const cd=bx(fw*.6,fh*.3,.02,M(0x999999,.9,.4),0,fh*.4,-fd/2-.03);cd.userData.ref={t:'x',k:'cond'};FG.add(cd);INT.push(cd);
const pos={comp:[0,.3,-fd/2-.2],fan:[0,fh-.5,-fd/2+.2],thermo:[-fw/2+.25,fh-.35,0],board:[fw/2-.3,fh-.45,-fd/2-.06],light:[0,fh-.12,.1],seal:[0,fh/2,fd/2+.01]};
FG.userData.cs={};
Object.keys(C).forEach(k=>{const bad=m[3].includes(k),mesh=cm(k,bad),c={k,bad,st:'in',tight:0,scr:2,diag:false,mesh,home:new V3(...pos[k])};mesh.position.copy(c.home);if(k==='fan'||k==='light'||k==='thermo')mesh.position.z=pos[k][2];if(k==='seal'){mesh.children[0].scale.set(fh*.8/.7,1,1);mesh.rotation.z=Math.PI/2;mesh.position.set(-fw/2+.04,fh/2,fd/2+.075);}
mesh.userData.ref={t:'c',c};FG.add(mesh);INT.push(mesh);c.scr=[];for(let i=0;i<2;i++){const s=cyl(.012,.02,M(0xaaaaaa,.9,.3),(i?.08:-.08)+pos[k][0],pos[k][1]+(k==='comp'?.2:.1),pos[k][2]+(k==='seal'?0:.05),Math.PI/2);FG.add(s);c.scr.push(s);}c.left=2;FG.userData.cs[k]=c;});
FG.userData.L=L;
// қосалқы бөлшектер
const spots=[];for(let i=0;i<8;i++)spots.push(i<2?[-1.2+rnd()*.7-.35,.8,1+rnd()*.6-.3]:i<4?[ccx+rnd()*2-1,.92,cz]:[-rw/2+1+rnd()*(rw-5),0,.5+rnd()*2]);
const keys=[...m[3],...Object.keys(C).filter(k=>!m[3].includes(k)).sort(()=>rnd()-.5).slice(0,2)];keys.forEach((k,i)=>{const mesh=cm(k,false),p=spots[i%spots.length];mesh.position.set(p[0],p[1]+.1,p[2]);mesh.rotation.y=rnd()*6;mesh.userData.ref={t:'sp',it:{k,mesh,held:false}};HG.add(mesh);INT.push(mesh);SP.push(mesh.userData.ref.it);});
return L;}
// ---- күй / ойын
const P={x:0,z:0,y:0,yaw:0,pitch:0,vy:0,ph:0,gr:true,sp:0,hs:0},K={};let inv=[null,null,null],sel=0,tsel=0,sw=0,tgt=null;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const say=(id,t,ms=2600)=>{const e=$(id);e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),ms);},warn=t=>{say('#wr',t,3600);tone(140,.25,'sawtooth');},msg=t=>say('#ms',t,2200);
const cs=()=>Object.values(FG.userData.cs).filter(c=>c.bad);
function prog(){let a=0;cs().forEach(c=>{a+=(c.diag?1:0)+(c.st==='in'?0:1)+(['new','ok'].includes(c.st)?1:0)+(c.st==='ok'?1:0);});return a/(cs().length*4||1);}
function tasks(){const t=[];cs().forEach(c=>{const n=C[c.k][0];t.push(['Мультиметр: '+n,c.diag],['Ал: '+n,c.st!=='in'],['Орнат: '+n,c.st==='new'||c.st==='ok'],['Бекіт: '+n,c.st==='ok']);});t.push(['Тексеру (T)',!!ST.testDone]);return t;}
const chime=()=>{tone(660,.15,'triangle');setTimeout(()=>tone(880,.15,'triangle'),110);setTimeout(()=>tone(1175,.3,'triangle'),220);};
function hud(){const m=ST.m;$('#sc').className='pn';$('#sc').innerHTML=`<b>${G.money.toLocaleString()} ₸</b><small>Деңгей ${lvl()} · XP ${G.xp} · бедел ${G.rep}${m?'<br>⏱ '+(ST.lim?fmt(Math.max(0,ST.lim-ST.t)):fmt(ST.t)):''}<br>Құрал: <b>${TL[tsel][1]}</b> (дөңгелек)</small>`;
$('#inv').innerHTML=inv.map((x,i)=>`<div class="${i===sel?'on':''}">${x?'<b>'+C[x.k][0]+'</b><small>қосалқы</small>':'<small>'+(i+1)+'-ұяшық бос</small>'}</div>`).join('');$('#lc').className='pn';
if(!m){$('#lc').innerHTML='<b>Техник бөлмесі</b><br><small>Үстелден құрал сатып ал · сөреден қосалқы бөлшек ал · телефонды (F) ашып шақыру қабылда</small>';return;}
const tk=tasks(),dn=tk.filter(x=>x[1]).length;if(ST.ld!==undefined&&dn>ST.ld){if(dn===tk.length-1&&!ST.rc){ST.rc=1;say('#ms','REPAIR COMPLETED!',2400);chime();}else if(!ST.testDone){say('#ms','TASK COMPLETED!',1500);chime();}}ST.ld=dn;
$('#lc').innerHTML=`<b>${m[2]}</b> · ${m[0]} <span class="cnt">${dn}/${tk.length}</span><div class="pb"><i style="width:${dn/tk.length*100}%"></i></div><div class="tk">${tk.map(x=>`<span class="${x[1]?'dn':''}">${x[1]?'✔':'○'} ${x[0]}</span>`).join('')}</div>`;}

function toolMesh(k){const m=M(0x9aa5ad,.8,.3),o=new THREE.Group();if(k==='screw'){o.add(cyl(.012,.18,m,0,0,-.1,Math.PI/2),cyl(.02,.08,M(0xf36b3b),0,0,0,Math.PI/2));}else if(k==='wrench')o.add(bx(.03,.03,.28,m),bx(.08,.03,.05,m,0,0,-.15));else if(k==='pliers')o.add(bx(.02,.02,.2,M(0xd33)),bx(.04,.02,.08,m,0,0,-.13));else if(k==='meter')o.add(bx(.1,.16,.03,M(0xf2c200)),bx(.06,.04,.005,M(0x112),0,.04,.02));else if(k==='flash')o.add(cyl(.02,.2,M(0x333),0,0,-.05,Math.PI/2));else o.add(bx(.14,.08,.1,M(0xd33)));return o;}
const hit=(o,w,h,d)=>o.add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false})));
const mark=(o,k)=>{if(o.userData.mk)o.remove(o.userData.mk);const q=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),M(0x000,0,.3,{emissive:G.tools.includes(k)?0x22dd66:0xff8a30,emissiveIntensity:1.4}));q.position.y=.2;o.add(q);o.userData.mk=q;};
function home(rw,rd,hh){FG=new THREE.Group();FG.userData={doors:[],cs:{},L:LV[0]};HG.add(FG);const wd=M(0x8a6a48,0,.6),mt=M(0x6f7a82,.8,.35),tx=-rw/2+2.5,tz=-rd/2+1.3;
HG.add(bx(3,.06,1,wd,tx,.9,tz));[[-1.4,-.4],[1.4,-.4],[-1.4,.4],[1.4,.4]].forEach(q=>HG.add(bx(.07,.9,.07,wd,tx+q[0],.45,tz+q[1])));OB.push([tx-1.55,tx+1.55,tz-.6,tz+.6]);HG.add(bx(3,.6,.04,M(0x4a4f55,.3,.6),tx,1.5,-rd/2+.1));
TL.forEach((t,i)=>{const o=toolMesh(t[0]);o.scale.setScalar(2);o.position.set(tx-1.2+i*.48,.99,tz+.05);o.rotation.y=Math.PI/2+(i%2?.3:-.3);hit(o,.25,.15,.2);o.userData.ref={t:'shop',k:t[0],mesh:o};mark(o,t[0]);HG.add(o);INT.push(o);});
const sx=rw/2-2.4,sz=-rd/2+.35;[0,1].forEach(r=>HG.add(bx(2.6,.05,.5,wd,sx,1.1+r*.75,sz)));[-1.25,1.25].forEach(x=>HG.add(bx(.05,1.9,.5,wd,sx+x,.95,sz)));OB.push([sx-1.4,sx+1.4,-rd/2,-rd/2+.7]);
Object.keys(C).forEach((k,i)=>{const o=cm(k,false);o.position.set(sx-1.0+(i%3)*.95,1.1+(i<3?0:.75)+.27,sz);o.scale.setScalar(1.2);hit(o,.4,.4,.4);o.userData.ref={t:'pbuy',k};HG.add(o);INT.push(o);});
const dx=-rw/2+.7,dz=rd/2-1.5;HG.add(bx(.7,.05,1.1,wd,dx,.75,dz),bx(.06,.75,.06,wd,dx,.37,dz-.5),bx(.06,.75,.06,wd,dx,.37,dz+.5));OB.push([dx-.4,dx+.4,dz-.6,dz+.6]);
const ph=new THREE.Group();ph.add(bx(.08,.012,.16,M(0x111,.5,.3)),bx(.07,.004,.14,M(0x0a2340,.1,.2,{emissive:0x1ea7ff,emissiveIntensity:1}),0,.008,0));ph.position.set(dx,.8,dz);hit(ph,.3,.2,.3);ph.userData.ref={t:'phone'};HG.add(ph);INT.push(ph);
HG.add(bx(2,.45,.9,M(0x44546a,0,.9),rw/2-1.3,.25,rd/2-1.1),bx(2,.5,.2,M(0x44546a,0,.9),rw/2-1.3,.6,rd/2-.6));OB.push([rw/2-2.3,rw/2-.3,rd/2-1.6,rd/2-.5]);}

const setHeld=()=>{HOLDL.clear();const x=inv[sel];if(x){x.mesh.position.set(0,0,0);x.mesh.rotation.set(0,0,0);x.mesh.scale.setScalar(1);HOLDL.add(x.mesh);}HOLDR.clear();const o=toolMesh(TL[tsel][0]);o.rotation.y=-.3;HOLDR.add(o);};
let swT=0;const owned=()=>TL.map((t,i)=>i).filter(i=>G.tools.includes(TL[i][0]));
function selTool(i,f){if(i===tsel&&!f)return;tsel=i;swT=1;tone(380,.05,'square',.03);}
const cycle=d=>{const o=owned();if(!o.length)return;selTool(o[(o.indexOf(tsel)+d+o.length)%o.length]);};
function phone(){if(ST.mode==='play')ST.mode='pause';menu('calls');}
function goHome(){ST={mode:'play',home:1,t:0,err:0,lim:0,ld:0};build(-1);P.x=0;P.z=RM.rd/2-1.2;P.yaw=0;P.pitch=0;FL.intensity=0;setHeld();$('#ov').classList.remove('on');hud();music(false);msg('Техник бөлмесі');if(!touch&&R.domElement.requestPointerLock)R.domElement.requestPointerLock();}
function raycast(){const rc=new THREE.Raycaster();rc.setFromCamera({x:0,y:0},CA);rc.far=3.2;const h=rc.intersectObjects(INT,true);tgt=null;if(h.length){let o=h[0].object;while(o&&!(o.userData&&o.userData.ref))o=o.parent;if(o)tgt=o.userData.ref;}}
const need=k=>G.tools.includes(k)?true:(warn('Құрал жоқ: '+TL.find(t=>t[0]===k)[1]+'. Техник бөлмесінің үстелінен сатып ал.'),false);
function interact(){if(ST.mode!=='play'||!tgt)return;const T=tgt,tk=TL[tsel][0];sw=1;
if(T.t==='shop'){const k=T.k,n=TL.find(q=>q[0]===k)[1];if(!G.tools.includes(k)){if(G.money<PRICE[k])return warn('Ақша жеткіліксіз: '+PRICE[k]+' ₸ керек.');G.money-=PRICE[k];G.tools.push(k);SV.set(G);mark(T.mesh,k);chime();msg('Сатып алынды: '+n);}else msg('Қолға алынды: '+n);selTool(TL.findIndex(q=>q[0]===k),1);hud();return;}
if(T.t==='pbuy'){const i=inv.findIndex(x=>!x);if(i<0)return warn('Инвентарь толы (3/3). G — жерге қою.');if(G.money<PP)return warn('Ақша жеткіліксіз: '+PP+' ₸ керек.');G.money-=PP;SV.set(G);inv[i]={k:T.k,mesh:cm(T.k,false),held:false};sel=i;setHeld();tone(700,.15,'triangle');msg('Сатып алынды: '+C[T.k][0]);hud();return;}
if(T.t==='phone'){phone();return;}
if(T.t==='door'){T.o=!T.o;noise(.25,.2,300);return;}
if(T.t==='sp'){const i=inv.findIndex(x=>!x);if(i<0)return warn('Инвентарь толы (3/3). G — жерге қою.');inv[i]=T.it;T.it.held=true;HG.remove(T.it.mesh);INT.splice(INT.indexOf(T.it.mesh),1);sel=i;setHeld();tone(500,.08);hud();return;}
if(T.t!=='c')return;const c=T.c;
if(tk==='meter'){if(!need('meter'))return;c.diag=true;tone(1200,.15,'square',.05);msg(c.bad?'⚠ '+C[c.k][0]+': ақаулы ('+C[c.k][4]+')':'✔ '+C[c.k][0]+': сау');hud();return;}
if(tk==='flash'){FL.intensity=FL.intensity?0:1.6;return;}
if(c.st==='in'){if(!c.bad){ST.err++;return warn(C[c.k][0]+' сау — оны алуға болмайды.');}if(!c.diag)return warn('Алдымен мультиметрмен тексер (4).');if(tk!==C[c.k][2])return warn(C[c.k][0]+' үшін керегі: '+TL.find(t=>t[0]===C[c.k][2])[1]+' ('+(TL.findIndex(t=>t[0]===C[c.k][2])+1)+').');
 c.scr[--c.left].visible=false;noise(.1,.25,2500);tone(900,.06,'sawtooth',.04);if(c.left<=0){c.st='out';c.mesh.visible=false;c.tight=0;c.left=2;msg('Ескі '+C[c.k][0]+' алынды');}hud();return;}
if(c.st==='out'){const x=inv[sel];if(!x)return warn('Қосалқы бөлшек керек: үйдің ішінен тап (үстел, үстелше, еден).');if(x.k!==c.k){ST.err++;return warn(C[x.k][0]+' бұл жерге сәйкес емес. Мұнда — '+C[c.k][0]+': '+C[c.k][1]);}
 HOLDL.clear();c.mesh=x.mesh;c.mesh.position.copy(c.home);c.mesh.rotation.set(0,0,0);c.mesh.visible=true;FG.add(c.mesh);c.mesh.userData.ref={t:'c',c};INT.push(c.mesh);if(c.k==='seal'){c.mesh.children[0].scale.set(1.3,1,1);}inv[sel]=null;c.st='new';c.tight=0;c.scr.forEach(s=>s.visible=false);tone(660,.15,'triangle');msg('Жаңа '+C[c.k][0]+' қойылды — енді бекіт');hud();return;}
if(c.st==='new'){if(tk!==C[c.k][2])return warn('Бекіту үшін: '+TL.find(t=>t[0]===C[c.k][2])[1]);c.tight++;noise(.1,.25,2500);tone(700,.06,'sawtooth',.04);if(c.tight>=2){c.st='ok';c.scr.forEach(s=>s.visible=true);msg('✔ '+C[c.k][0]+' бекітілді');tone(990,.2,'triangle');}hud();}}
function inspect(){if(ST.mode!=='play')return;const ic=$('#ic');let a=null;if(tgt){if(tgt.t==='shop')a=[TL.find(q=>q[0]===tgt.k)[1]+(G.tools.includes(tgt.k)?' (сенде бар)':' — '+PRICE[tgt.k]+' ₸'),TD[tgt.k]];else if(tgt.t==='pbuy')a=[C[tgt.k][0]+' — '+PP+' ₸',C[tgt.k][1]];else if(tgt.t==='phone')a=['Смартфон','Клиент шақырулары: F басып тапсырыс таңда.'];else if(tgt.t==='c')a=[C[tgt.c.k][0],C[tgt.c.k][1]+' Құрал: '+TL.find(t=>t[0]===C[tgt.c.k][2])[1]+'.'];else if(tgt.t==='sp')a=[C[tgt.it.k][0]+' (қосалқы)',C[tgt.it.k][1]];else if(tgt.t==='x')a=X[tgt.k];else if(tgt.t==='door')a=X.door;}
if(!a){ic.style.display='none';return;}ic.style.display='block';ic.innerHTML=`<h4>${a[0]}</h4><small>${a[1]}</small>`;clearTimeout(ic._t);ic._t=setTimeout(()=>ic.style.display='none',9000);}
function drop(){const x=inv[sel];if(!x||ST.mode!=='play')return;inv[sel]=null;HOLDL.clear();const m=x.mesh;m.position.set(P.x-Math.sin(P.yaw)*.9,.15,P.z-Math.cos(P.yaw)*.9);x.held=false;HG.add(m);INT.push(m);hud();}
function rot(){const x=inv[sel];if(x){HOLDL.rotation.y+=Math.PI/4;tone(520,.05);}}
function test(){if(ST.mode!=='play'||!ST.m)return;const L=FG.userData.L;if(prog()<1)return warn('Тексеру қатесі: жөндеу аяқталмаған — '+cs().filter(c=>c.st!=='ok').map(c=>C[c.k][0]).join(', '));if(FG.userData.doors.some(d=>d.userData.ref.o))return warn('Тексеру қатесі: есіктер жабылмаған.');ST.mode='test';ST.tt=0;ST.log=[];ST.temp=24;$('#gg').className='pn';$('#gg').style.display='block';$('#ic').style.display='block';if(au()){hum=AC.createOscillator();const g=AC.createGain();g.gain.value=.05;hum.type='sawtooth';hum.frequency.value=55;hum.connect(g);g.connect(MG);hum.start();}}
const TS=[[.5,'Компрессор жұмысын тексеру'],[2,'Ішкі жарық'],[3.2,'Желдеткіш'],[4.4,'Есіктің дұрыс жабылуы'],[6,'Температура төмендеуде'],[10,'Салқындату жүйесі жұмыс істейді']];
function tstep(dt){ST.tt+=dt;const t=ST.tt,cs_=FG.userData.cs;TS.forEach((q,i)=>{if(t>=q[0]&&!ST['c'+i]){ST['c'+i]=1;tone(800,.15,'triangle');ST.log.push('✔ '+q[1]);$('#ic').innerHTML='<h4>Диагностикалық сынақ</h4><small>'+ST.log.join('<br>')+'</small>';if(i===1)FG.userData.il.intensity=1.2;}});
cs_.comp.mesh.position.x=cs_.comp.home.x+Math.sin(t*60)*.004;if(t>3.2&&cs_.fan.mesh.userData.spin)cs_.fan.mesh.userData.spin.rotation.z+=dt*20;
if(t>6)ST.temp=24+(FG.userData.L.T-24)*cl((t-6)/3.5,0,1);$('#gg').innerHTML=`<small>Камера</small><div class="t">${ST.temp.toFixed(1)}°C</div><small>мақсат ${FG.userData.L.T}°C</small>`;if(t>10)done();}
function done(){ST.mode='end';if(hum){try{hum.stop();}catch(e){}hum=null;}$('#gg').style.display='none';$('#ic').style.display='none';const rt=cl(5-ST.err-(ST.lim&&ST.t>ST.lim*.8?1:0),1,5);ST.testDone=1;say('#ms','MISSION COMPLETED!',2400);chime();const m=ST.m,fast=ST.lim?Math.max(0,Math.floor((ST.lim-ST.t)/ST.lim*.3*m[6])):0,pen=ST.err*500,pay=Math.max(m[6]/2,m[6]+fast-pen);G.money+=pay;G.xp+=40+m[4]*20;G.rep+=Math.max(1,3-ST.err);ST.rt=1;if(!G.done.includes(ST.mi))G.done.push(ST.mi);SV.set(G);DB.log('3D жөндеу: '+m[2]);tone(880,.4,'triangle');
setTimeout(()=>ov(`<h2 style="color:#7be0a8">Жұмыс аяқталды!</h2><p>${m[0]} — ${LV[m[4]-1].n}</p><p>Төлем: <b>${m[6].toLocaleString()} ₸</b>${fast?`<br>Жылдамдық бонусы: +${fast} ₸`:''}${pen?`<br>Қателер айыбы: −${pen} ₸`:''}<br><b>Алынды: ${pay.toLocaleString()} ₸</b> · +${40+m[4]*20} XP<br>Уақыт: ${fmt(ST.t)} · Қателер: ${ST.err}<br>Клиент бағасы: <b>${'★'.repeat(rt)}${'☆'.repeat(5-rt)}</b></p><button data-a="calls">Келесі шақыру</button><button data-a="m">Мәзір</button>`),1500);}
function fail(){ST.mode='end';ov('<h2 style="color:#ff8a70">Уақыт бітті</h2><p>Тапсырыс орындалмады.</p><button data-a="r">Қайталау</button><button data-a="m">Мәзір</button>');}
function startMission(i){const m=MS[i];if(lvl()<m[8])return;ST={mode:'play',mi:i,m,t:0,err:0,lim:m[7]||0,ld:0};build(i);P.x=0;P.z=RM.rd/2-1.2;P.yaw=0;P.pitch=0;HOLDL.clear();FL.intensity=0;setHeld();$('#ov').classList.remove('on');hud();music(false);msg('Шақыру: '+m[2]);if(!touch&&R.domElement.requestPointerLock)R.domElement.requestPointerLock();}
// ---- мәзір
function ov(h){const o=$('#ov');o.innerHTML='<div class="box">'+h+'</div>';o.classList.add('on');if(document.exitPointerLock)document.exitPointerLock();}
const back='<button data-a="m">← Мәзір</button>';
function menu(pg){if(ST.mode==='play')ST.mode='pause';if(!FG)build(0);const lg='<h2>FROST<span style="color:#F36B3B">LAB</span> <small>REPAIR SIM</small></h2>';let h=lg;
if(!pg)h+=`<button data-a="play">▶ PLAY</button><button data-a="career">CAREER MODE</button><button data-a="set">SETTINGS</button><button data-a="ctl">CONTROLS</button><button data-a="exit">EXIT</button>${ST.mode==='pause'?'<button data-a="c">Жалғастыру</button>':''}`;
else if(pg==='career')h+=`<p><b>Техник деңгейі ${lvl()}</b> (${['Жаңадан бастаушы','Көмекші','Техник','Шебер','Сарапшы','Маман'][Math.min(5,lvl()-1)]})<br>Ақша: <b>${G.money.toLocaleString()} ₸</b> · XP: ${G.xp} · Бедел: ${G.rep}<br>Орындалған шақыру: ${G.done.length}/${MS.length}</p><small>Жаңа модельдер мен қиын шақырулар деңгейге қарай ашылады.</small>${back}`;
else if(pg==='calls')h+=MS.map((m,i)=>{const lk=lvl()<m[8];return `<button data-a="m${i}" ${lk?'disabled style="opacity:.45"':''}><b>${m[0]}</b> · ${m[1]}<br><small>${m[2]} · ${LV[m[4]-1].n} · ${m[5]} · ${m[6].toLocaleString()} ₸${m[7]?' · '+fmt(m[7]):''}${lk?' · 🔒 деңгей '+m[8]:''}${G.done.includes(i)?' ✔':''}</small></button>`;}).join('')+'<button data-a="c">Жабу</button>';
else if(pg==='garage')h+=`<p>Ақша: <b>${G.money.toLocaleString()} ₸</b></p>`+TL.map(t=>`<button data-a="b${t[0]}" ${G.tools.includes(t[0])?'disabled':''}>${t[1]} — ${G.tools.includes(t[0])?'бар ✔':(PRICE[t[0]]||0)+' ₸'}</button>`).join('')+back;
else if(pg==='set')h+=`<p>Дыбыс <input id="sv" type="range" min="0" max="1" step=".1" value="${G.vol}"><br>Тінтуір сезімталдығы <input id="ss" type="range" min=".4" max="2" step=".1" value="${G.sens}"></p>${back}`;
else if(pg==='ctl')h+=`<p><small>WASD жүру · Shift жүгіру · Space секіру · тінтуір — қарау · F әрекет (алу/орнату/бұрау) · E зерттеу · G қою · R айналдыру · тінтуір дөңгелегі — құралды ауыстыру (жоғары — келесі, төмен — алдыңғы) · R ұстап дөңгелек — бөлшекті айналдыру · 1–6 құрал · Z қосалқы ұяшық · T тексеру · Esc тоқтату. Техник бөлмесі: үстел — құрал сатып алу, сөре — бөлшек, телефон — шақырулар</small></p>${back}`;
ov(h);music(!ST.home&&!ST.m);const sv=$('#sv'),ss=$('#ss');if(sv)sv.oninput=()=>{G.vol=+sv.value;if(MG)MG.gain.value=G.vol;SV.set(G);};if(ss)ss.oninput=()=>{G.sens=+ss.value;SV.set(G);};}
$('#ov').addEventListener('click',e=>{const a=e.target.closest('button');if(!a||!a.dataset.a||a.disabled)return;const v=a.dataset.a;if(v==='play')goHome();else if(v==='calls'){goHome();phone();}else if(v==='exit')location.href='index.html';else if(v==='m'){if(ST.m||ST.home){ST={mode:'menu',t:0};build(0);}menu();}else if(v==='c'){ST.mode='play';$('#ov').classList.remove('on');music(false);if(!touch&&R.domElement.requestPointerLock)R.domElement.requestPointerLock();}else if(v==='r')startMission(ST.mi);else if(v[0]==='m')startMission(+v.slice(1));else if(v[0]==='b'){const k=v.slice(1);if(G.money>=PRICE[k]){G.money-=PRICE[k];G.tools.push(k);SV.set(G);tone(900,.2,'triangle');}menu('garage');}else menu(v);});
// ---- енгізу
const KM={KeyW:'w',KeyS:'s',KeyA:'a',KeyD:'d',ShiftLeft:'r',ShiftRight:'r'};
addEventListener('keydown',e=>{if(KM[e.code])K[KM[e.code]]=1;if(e.repeat)return;const c=e.code;if(c==='Space'){K.j=1;e.preventDefault();}else if(c==='KeyF')interact();else if(c==='KeyG')drop();else if(c==='KeyR'){K.rr=1;rot();}else if(c==='KeyE')inspect();else if(c==='KeyT')test();else if(c==='KeyZ'){sel=(sel+1)%3;setHeld();hud();}else if(c==='KeyP'&&ST.home&&ST.mode==='play')phone();else if(c==='Escape'&&ST.mode==='play'){ST.mode='pause';menu();}else if(c.startsWith('Digit')&&+c[5]>=1&&+c[5]<=6&&(ST.m||ST.home)){const q=+c[5]-1;if(G.tools.includes(TL[q][0]))selTool(q);else warn('Бұл құрал әлі жоқ — техник бөлмесіндегі үстелден сатып ал.');hud();}});
addEventListener('keyup',e=>{if(KM[e.code])K[KM[e.code]]=0;if(e.code==='Space')K.j=0;if(e.code==='KeyR')K.rr=0;});
addEventListener('wheel',e=>{e.preventDefault();if(ST.mode!=='play')return;if(K.rr&&inv[sel]){HOLDL.rotation.y+=e.deltaY*.005;return;}cycle(e.deltaY<0?1:-1);hud();},{passive:false});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&ST.mode==='play'){ST.mode='pause';menu();}});
R.domElement.addEventListener('click',()=>{if(ST.mode==='play'&&!touch&&!document.pointerLockElement&&R.domElement.requestPointerLock)R.domElement.requestPointerLock();else interact();});
addEventListener('mousemove',e=>{if(ST.mode==='play'&&document.pointerLockElement){P.yaw-=e.movementX*.0022*G.sens;P.pitch=cl(P.pitch-e.movementY*.0022*G.sens,-1.4,1.4);}});
const TT={},JY={x:0,y:0};W.addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(t.target.closest('#js'))TT[t.identifier]='j';else if(t.target.tagName==='CANVAS')TT[t.identifier]={x:t.clientX,y:t.clientY};}},{passive:true});
W.addEventListener('touchmove',e=>{for(const t of e.changedTouches){const k=TT[t.identifier];if(k==='j'){const r=$('#js').getBoundingClientRect();JY.x=cl((t.clientX-r.left-60)/50,-1,1);JY.y=cl((t.clientY-r.top-60)/50,-1,1);}else if(k&&ST.mode==='play'){P.yaw-=(t.clientX-k.x)*.005;P.pitch=cl(P.pitch-(t.clientY-k.y)*.004,-1.4,1.4);k.x=t.clientX;k.y=t.clientY;}}},{passive:true});
W.addEventListener('touchend',e=>{for(const t of e.changedTouches){if(TT[t.identifier]==='j')JY.x=JY.y=0;delete TT[t.identifier];}});
$('#js').innerHTML='<i></i>';$('#tb').innerHTML=['F','E','G','T','⤒','🔧'].map((l,i)=>`<button data-k="${i}">${l}</button>`).join('');$('#tb').addEventListener('touchstart',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k==null)return;e.preventDefault();[interact,inspect,drop,test,()=>{K.j=1;setTimeout(()=>K.j=0,120);},()=>{cycle(1);hud();}][+k]();},{passive:false});
function size(){const w=W.clientWidth,h=W.clientHeight;R.setSize(w,h);CA.aspect=w/h;CA.updateProjectionMatrix();}addEventListener('resize',size);size();
// ---- цикл
const clk=new THREE.Clock();let lastStep=0;const pr=$('#pr');
function frame(){requestAnimationFrame(frame);const dt=Math.min(clk.getDelta(),.05),T=clk.elapsedTime;
if(ST.mode==='play'||ST.mode==='test'||ST.mode==='end'){HA.visible=HOLDL.visible=HOLDR.visible=true;const can=ST.mode==='play',ix=can?(K.d?1:0)-(K.a?1:0)+JY.x:0,iz=can?(K.w?1:0)-(K.s?1:0)-JY.y:0,len=Math.hypot(ix,iz),sp=K.r?4.2:2.4;
 if(len>.05){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);P.x+=(fx*iz+rx*ix)/len*sp*dt;P.z+=(fz*iz+rz*ix)/len*sp*dt;P.ph+=dt*sp*2.6;P.sp=1;if(Math.sin(P.ph)<-.95&&T-lastStep>.25){lastStep=T;noise(.07,.18,420);}}else P.sp=0;
 P.x=cl(P.x,-RM.rw/2+.4,RM.rw/2-.4);P.z=cl(P.z,-RM.rd/2+.4,RM.rd/2-.4);OB.forEach(o=>{if(P.x>o[0]-.35&&P.x<o[1]+.35&&P.z>o[2]-.35&&P.z<o[3]+.35){const d=[P.x-(o[0]-.35),o[1]+.35-P.x,P.z-(o[2]-.35),o[3]+.35-P.z],m=Math.min(...d),i=d.indexOf(m);if(i===0)P.x=o[0]-.35;else if(i===1)P.x=o[1]+.35;else if(i===2)P.z=o[2]-.35;else P.z=o[3]+.35;}});
 if(K.j&&P.gr&&can){P.vy=4.2;P.gr=false;}P.vy-=11*dt;P.y+=P.vy*dt;if(P.y<=0){if(!P.gr)noise(.1,.2,300);P.y=0;P.vy=0;P.gr=true;}
 CA.position.set(P.x,1.65+P.y+Math.sin(P.ph*2)*.03*P.sp,P.z);CA.rotation.set(P.pitch,P.yaw,Math.sin(P.ph)*.006*P.sp,'YXZ');
 sw=Math.max(0,sw-dt*4);HR.rotation.x=-sw*.5+Math.sin(P.ph)*.03*P.sp;HR.position.z=-sw*.12;HL.position.y=Math.sin(P.ph+1)*.01*P.sp;HOLDR.rotation.x=-sw*.6;HOLDR.position.z=-.8-sw*.1;if(swT>0){const p0=swT;swT=Math.max(0,swT-dt*5);if(p0>.5&&swT<=.5)setHeld();}HOLDR.position.y=-.26-Math.sin(swT*Math.PI)*.35;
 FG.userData.doors.forEach(d=>{const r=d.userData.ref,t=r.o?r.hs*1.5:0;d.rotation.y+=(t-d.rotation.y)*Math.min(1,dt*5);});
 if(ST.mode==='play'){ST.t+=dt;raycast();if(ST.lim&&ST.t>=ST.lim)fail();hud._t=(hud._t||0)+dt;if(hud._t>1){hud._t=0;hud();}let tx='';if(tgt){const t=tgt;tx=t.t==='shop'?(G.tools.includes(t.k)?'F — қолға алу: ':'F — сатып алу ('+PRICE[t.k]+' ₸): ')+TL.find(q=>q[0]===t.k)[1]+' · E — зерттеу':t.t==='pbuy'?'F — сатып алу ('+PP+' ₸): '+C[t.k][0]+' · E — зерттеу':t.t==='phone'?'F — шақыруларды ашу':t.t==='door'?'F — есік ашу/жабу':t.t==='sp'?'F — алу · E — зерттеу: '+C[t.it.k][0]:t.t==='c'?'F — '+C[t.c.k][0]+' ('+TL[tsel][1]+') · E — зерттеу':'E — зерттеу: '+X[t.k][0];}pr.style.display=tx?'block':'none';if(tx)pr.textContent=tx;}else pr.style.display='none';
 if(ST.mode==='test')tstep(dt);}
else{HA.visible=HOLDL.visible=HOLDR.visible=false;const a=T*.15;CA.position.set(Math.cos(a)*2.5+RM.rw/2-1.5,1.6,Math.sin(a)*1.5+1);CA.rotation.set(-.1,0,0,'YXZ');CA.lookAt(RM.rw/2-1.5,1,-RM.rd/2+2.8);pr.style.display='none';}
R.render(SC,CA);}
menu();frame();
})();
