const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik: taruh lagu di folder music/ (lagu.mp3), atau ganti src di <audio id="bgm"> pada index.html
const audio=$('#bgm');let mute=false;
function startMusic(){audio.volume=.5;audio.play().then(()=>document.body.classList.add('playing')).catch(()=>{})}
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone')&&!mute)audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');startMusic();document.body.classList.add('in');if(typeof onOpen=='function')onOpen()};
// percikan bintang
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// muncul pelan saat di-scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(r=>io.observe(r));
// pohon: urutan doa mengikuti urutan bola di index.html
const WS=[
 "May your smile never run out of reasons.",          // pink (atas)
 "May life spoil you with lovely little surprises.",  // hijau
 "May all the love you give return to you tenfold.",  // kuning (tengah)
 "May I always be one of your happiest places.",      // putih
 "May happiness chase you wherever you wander.",      // pink (bawah)
 "May all your little dreams find their way to you."  // kuning (bawah)
];
const LAST="How fortunate I am that your footsteps chose to walk beside mine.";
const seen=new Set();let lastShown=false,lastTimer;
$$('.or').forEach((o,i)=>o.onclick=e=>{
 o.classList.remove('sw');void o.getBoundingClientRect();o.classList.add('sw');
 clearTimeout(lastTimer);$('#wish').textContent=WS[i];burst(e.clientX,e.clientY);
 seen.add(i);
 // kalimat penutup muncul setelah keenam bola dibuka
 if(seen.size==WS.length&&!lastShown)lastTimer=setTimeout(()=>{$('#wish').textContent=LAST;lastShown=true},4000);
});
// manusia salju
const P=$$('.pc'),B=$$('#tray button'),have=new Set(),can=i=>i<3?(i==0||have.has(i-1)):have.has(2);
function ref(){B.forEach((b,i)=>{b.disabled=have.has(i)||!can(i);b.classList.toggle('ok',have.has(i))})}
B.forEach((b,i)=>b.onclick=e=>{have.add(i);P[i].classList.add('show');ref();
 const r=$('#sm-svg').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*(i<3?.8-i*.2:.4),'❄');
 if(have.size==8){$('#page').classList.add('done');$('#hi').classList.add('on');$('#again').classList.add('on')}});
$('#again').onclick=()=>{have.clear();P.forEach(p=>p.classList.remove('show'));$('#page').classList.remove('done');$('#hi').classList.remove('on');$('#again').classList.remove('on');ref()};
const GG=["hehe, geli!","jangan dicolek, dingin!","Merry Christmas!","aku nggak bakal meleleh kok","Hullo, Cherlys!"];let gi=0;
$('#sm-svg').onclick=e=>{if(have.size<8)return;$('#hi').textContent=GG[gi++%GG.length];burst(e.clientX,e.clientY,'❄')};
ref();
