if(!document.getElementById('c')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap';window.__css=new Promise(r=>l.onload=r);document.head.appendChild(l);document.body.innerHTML='<div id="log"></div><canvas id="c" width="1080" height="1350" style="width:432px;height:540px;display:block;margin:8px auto"></canvas><canvas id="s" width="1080" height="900" style="display:none;width:1080px"></canvas>';}
const cv=document.getElementById('c'),c=cv.getContext('2d'),W=1080,H=1350,X=90;
const K={navy:'#0B2545',teal:'#13A89E',tealD:'#0E7C74',sand:'#E9B44C',mist:'#EEF4F8',mute:'#4B5A6B',line:'#DCE4EC',w1:'#E6EFF6',w2:'#D3E3EE'};
const cl=v=>Math.max(0,Math.min(1,v)),eo=p=>1-Math.pow(1-p,3),eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const A=(t,s,d=.7)=>eo(cl((t-s)/d));
function font(sz,w=700,f='Space Grotesk'){c.font=`${w} ${sz}px "${f}"`}
function wrap(s,maxW){const out=[];for(const para of s.split('\n')){let line='';for(const wd of para.split(' ')){const tt=line?line+' '+wd:wd;if(c.measureText(tt).width>maxW&&line){out.push(line);line=wd}else line=tt}out.push(line)}return out}
function T(s,x,y,o={}){const sz=o.size||44;font(sz,o.w||700,o.f||'Space Grotesk');c.letterSpacing=(o.ls!=null?o.ls:(sz>=60?-sz*.03:0))+'px';c.fillStyle=o.color||K.navy;c.textAlign=o.align||'left';c.textBaseline='alphabetic';const L=wrap(s,o.maxW||W-2*X),lh=o.lh||sz*1.1;L.forEach((l,i)=>c.fillText(l,x,y+i*lh));c.letterSpacing='0px';return y+(L.length-1)*lh}
function R(t,s,fn,dy=36,d=.7){const p=A(t,s,d);if(p<=0)return;c.save();c.globalAlpha*=p;c.translate(0,(1-p)*dy);fn(p);c.restore()}
function rr(x,y,w,h,r,col){if(w<=0)return;c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fill()}
const kick=(t,s,txt,y=330)=>R(t,s,()=>T(txt,X,y,{size:26,w:600,f:'Inter',color:K.tealD,ls:3}));
const title=(t,s,txt,y,sz=84)=>R(t,s,()=>T(txt,X,y,{size:sz,lh:sz*1.08}));
const body=(t,s,txt,y,o={})=>R(t,s,()=>T(txt,X+(o.x||0),y,{size:o.size||38,w:o.w||400,f:'Inter',color:o.color||K.mute,maxW:o.maxW||W-2*X-(o.x||0),lh:(o.size||38)*1.38}));
const src=(t,txt)=>R(t,.6,()=>T(txt,X,1150,{size:22,w:500,f:'Inter',color:'#6B7A8C',maxW:W-2*X}),0);
function stat(t,s,big,label,y,o={}){const col=o.col||400;R(t,s,()=>{T(big,X,y,{size:o.size||84,color:o.color||K.navy});T(label,X+col,y-(o.lift||40),{size:30,w:400,f:'Inter',color:K.mute,maxW:W-2*X-col,lh:40})})}
function tick(x,y,p){c.fillStyle=K.teal;c.beginPath();c.arc(x,y,22,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-10,y+1);c.lineTo(x-3,y+8);c.lineTo(x+11,y-8);c.stroke()}
const check=(t,s,txt,y)=>R(t,s,()=>{tick(X+22,y-13);T(txt,X+70,y,{size:40,w:500,f:'Inter',maxW:W-2*X-70})});
function cta(t,s,y,line){R(t,s,()=>{rr(X,y,W-2*X,160,80,K.navy);T('Book a free consultation →',X+64,y+78,{size:48,color:'#fff'});T(line||'brandkeel · Grow steady. Get valued.',X+64,y+122,{size:26,w:500,f:'Inter',color:K.sand})})}
function counter(t,s,dur,to,fmt,y,sz=220,col=K.navy){R(t,s,()=>{const v=to*eio(cl((t-s)/dur));T(fmt(v),X,y,{size:sz,color:col})})}

function bg(t,prog,tag){
  c.fillStyle='#fff';c.fillRect(0,0,W,H);
  font(40,700);c.letterSpacing='-1.2px';c.fillStyle=K.navy;c.textAlign='left';c.textBaseline='alphabetic';c.fillText('brandkeel',X,120);
  const bw=c.measureText('brandkeel').width,bx=c.measureText('brand').width;c.letterSpacing='0px';
  const y0=136,kx=X+bx+(bw-bx)/2;c.strokeStyle=K.teal;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(X+2,y0);c.lineTo(kx-14,y0);c.lineTo(kx,y0+12);c.lineTo(kx+14,y0);c.lineTo(X+bw-2,y0);c.stroke();
  T(tag,W-X,116,{size:22,w:600,f:'Inter',color:K.mute,align:'right',ls:2});
  const base=1240,wave=(x,dy,sp,off,amp)=>base+dy+Math.sin(x/120+t*sp+off)*amp+Math.sin(x/53-t*sp*1.3)*amp*.4;
  [[K.w1,0,.6,0,10],[K.w2,26,.9,2,8]].forEach(([col,dy,sp,off,amp])=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=10)c.lineTo(x,wave(x,dy,sp,off,amp));c.lineTo(W,H);c.closePath();c.fill()});
  const px=X+prog*(W-2*X),py=wave(px,0,.6,0,10),tilt=(wave(px+8,0,.6,0,10)-wave(px-8,0,.6,0,10))/16*.8;
  c.save();c.translate(px,py);c.rotate(tilt);c.strokeStyle=K.navy;c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(0,8);c.lineTo(0,40);c.stroke();c.fillStyle=K.sand;c.beginPath();c.ellipse(0,42,10,5,0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.moveTo(-36,-4);c.lineTo(36,-4);c.lineTo(25,11);c.lineTo(-25,11);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-4);c.lineTo(0,-64);c.stroke();
  c.fillStyle=K.teal;c.beginPath();c.moveTo(4,-62);c.lineTo(32,-10);c.lineTo(4,-10);c.closePath();c.fill();
  c.fillStyle='#C9DAE8';c.beginPath();c.moveTo(-4,-52);c.lineTo(-26,-10);c.lineTo(-4,-10);c.closePath();c.fill();
  c.restore();
}

const VIDS={
stock:{tag:'LOGBOOK · 01',scenes:[
 {d:6,f:t=>{kick(t,.2,'1-MINUTE LOGBOOK · STOCK');title(t,.5,'The $1.7 trillion\nleak.',470,112);body(t,1.3,'Why running out, and running over, quietly sinks good brands.',760,{size:40,maxW:820})}},
 {d:10,f:t=>{body(t,.2,'Every year, retailers worldwide lose',330,{size:40});counter(t,.4,2.2,1.7,v=>'$'+v.toFixed(1)+'T',560);body(t,2.8,'to out-of-stocks and overstock. That is 6.2% of all retail sales.',680,{size:44,w:500,color:K.navy,maxW:860});src(t,'Source: IHL Group, Inventory Distortion Study 2026')}},
 {d:11,f:t=>{title(t,.2,'Most of it is\nempty shelves.',380);const bw=W-2*X,by=600,bh=110,p=eio(cl((t-1)/1.6));R(t,.8,()=>{rr(X,by,bw,bh,18,K.mist);rr(X,by,bw*.682*p,bh,18,K.navy);if(p>.98)rr(X+bw*.682+4,by,bw*.318-4,bh,18,K.sand)});
   R(t,2.6,()=>{T('68%',X,by+220,{size:96});T('Out-of-stocks · $1.2T',X,by+275,{size:30,w:500,f:'Inter',color:K.mute});T('32%',W-X,by+220,{size:96,align:'right'});T('Overstock · $562B',W-X,by+275,{size:30,w:500,f:'Inter',color:K.mute,align:'right'})});
   body(t,3.8,'Shoppers who find nothing to buy rarely wait. They buy from someone else.',1010,{size:36,maxW:880});src(t,'Source: IHL Group, 2023 study ($1.77T total)')}},
 {d:10,f:t=>{title(t,.2,'Running out\nhurts twice.',380);
   [[1,'You lose today’s sale.','The shopper buys a rival’s product instead.',520],[2,'You can lose tomorrow’s too.','On marketplaces, listings that keep going out of stock can slip down the search.',790]].forEach(([n,h,s,y],i)=>R(t,1+i*1.4,()=>{rr(X,y,W-2*X,230,28,K.mist);c.fillStyle=K.teal;c.beginPath();c.arc(X+70,y+72,32,0,7);c.fill();T(String(n),X+70,y+86,{size:38,color:'#fff',align:'center'});T(h,X+130,y+86,{size:42});T(s,X+130,y+140,{size:30,w:400,f:'Inter',color:K.mute,maxW:W-2*X-170,lh:40})}))}},
 {d:12,f:t=>{kick(t,.2,'REAL CASE · PELOTON, 2022');title(t,.4,'Too much stock\nis a leak too.',440);
   stat(t,1.4,'$1.1B','of stock on hand by June 2022, about 4× two years earlier',700);stat(t,2.6,'$222M','set aside for stock it could not sell above cost',860);stat(t,3.8,'$2.8B','lost in that one year',1020);src(t,'Source: Peloton fiscal 2022 annual report (10-K)')}},
 {d:11,f:t=>{title(t,.2,'The fix:\na reorder point.',380);R(t,1,()=>{rr(X,500,W-2*X,250,28,K.mist);T('Daily sales × days to restock',X+50,585,{size:44});T('+ safety stock = reorder point',X+50,650,{size:44,color:K.tealD});T('e.g. 20 a day × 30 days + 150 spare = reorder at 750',X+50,712,{size:28,w:500,f:'Inter',color:K.mute})});
   body(t,2.4,'Set it for your top sellers. When stock hits that number, reorder. Every time.',840,{size:36,maxW:880});cta(t,4.2,950)}}]},
hero:{tag:'LOGBOOK · 02',scenes:[
 {d:6,f:t=>{kick(t,.2,'1-MINUTE LOGBOOK · HERO PRODUCTS');title(t,.5,'How one cup built\na $750M brand.',470,104);body(t,1.3,'Stanley’s Quencher, and what it teaches small brands.',760,{size:40,maxW:820})}},
 {d:14,f:t=>{title(t,.2,'Stanley’s yearly sales',330,64);body(t,.6,'Powered by one product: the 40 oz Quencher tumbler.',395,{size:32});
   const data=[['2019',73],['2020',94],['2022',402],['2023*',750]],base=1060,maxH=520,gw=(W-2*X)/4,bw=gw-48;
   c.fillStyle=K.line;c.fillRect(X,base,W-2*X,2);
   data.forEach(([yr,v],i)=>{const p=eio(cl((t-1.2-i*.7)/1.2)),h=Math.max(4,maxH*v/750*p),x=X+i*gw+24;R(t,1.1+i*.7,()=>{rr(x,base-h,bw,h+2,10,i===3?K.sand:K.navy);c.fillStyle=K.navy;c.fillRect(x,base-6,bw,6);if(i===3){c.fillStyle=K.sand;c.fillRect(x,base-6,bw,6)}T('$'+Math.round(v*p)+'M',x+bw/2,base-h-18,{size:40,align:'center'});T(yr,x+bw/2,base+48,{size:30,w:500,f:'Inter',color:K.mute,align:'center'})},0)});
   R(t,5.2,()=>{rr(X+20,560,330,74,37,K.mist);T('10× in four years',X+185,608,{size:32,color:K.tealD,align:'center'})});
   src(t,'Source: CNBC Make It, Dec 2023. *2023 projected; 2021 not shown.')}},
 {d:10,f:t=>{title(t,.2,'Find your hero.\nThen feed it.',380);check(t,1.2,'Never let it run out.',620);check(t,2.2,'Back it with most of your ad money.',740);check(t,3.2,'Collect its reviews first. They sell the next thousand.',860)}},
 {d:10,f:t=>{title(t,.2,'A hero is also a\nsingle point of failure.',380,76);
   R(t,1,()=>{const cx=X+170,cy=720,r=150,p=eio(cl((t-1.2)/1.4));c.lineWidth=56;c.strokeStyle=K.mist;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();c.strokeStyle=K.navy;c.beginPath();c.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*.6*p);c.stroke();T(Math.round(60*p)+'%',cx,cy+22,{size:64,align:'center'})});
   body(t,1.8,'If one product is over half your sales, one stock-out, copycat or bad review hits the whole brand.',630,{size:34,x:400});
   body(t,3.2,'Our rule of thumb: build a second hero before you need one.',1000,{size:36,w:600,color:K.tealD})}},
 {d:12,f:t=>{kick(t,.2,'REAL CASE · GLOSSIER, 2023');title(t,.4,'When growth stalls,\nadd a channel.',440);
   stat(t,1.4,'~600','Sephora stores, after years of selling mostly direct',700);stat(t,2.6,'~$100M','in Sephora sales in the first year',860,{size:76});stat(t,3.8,'+73%','total sales growth, to an estimated ~$275M',1020);src(t,'Sources: Contrary Research; Bloomberg and Retail Boss estimates')}},
 {d:8,f:t=>{title(t,.2,'Hero first.\nThen a second engine.',400,78);body(t,1.2,'We help small brands build both, with numbers you can trust.',640,{size:38,maxW:860});cta(t,2.4,800)}}]},
value:{tag:'LOGBOOK · 03',scenes:[
 {d:6,f:t=>{kick(t,.2,'1-MINUTE LOGBOOK · VALUE');title(t,.5,'What makes a brand\nworth buying?',470,86);body(t,1.3,'Three real exits, one warning, and the five things buyers pay for.',760,{size:40,maxW:840})}},
 {d:10,f:t=>{kick(t,.2,'DOLLAR SHAVE CLUB · 2016');counter(t,.4,2,1000,v=>v<999.5?'$'+Math.round(v)+'M':'$1B',560);body(t,2.4,'Unilever paid cash, about 6.6× the brand’s 2015 sales of ~$152M.',680,{size:42,w:500,color:K.navy,maxW:880});body(t,3.8,'Why so much? 3 million+ members on a subscription. Buyers pay for customers who come back.',880,{size:34,maxW:880});src(t,'Sources: IMD Business School; Multiples.vc')}},
 {d:9,f:t=>{kick(t,.2,'NATIVE DEODORANT · 2017');counter(t,.4,1.8,100,v=>'$'+Math.round(v)+'M',560);body(t,2.2,'Procter & Gamble bought it for cash, about two years after launch.',680,{size:42,w:500,color:K.navy,maxW:880});body(t,3.6,'A focused product line, sold online, growing fast.',880,{size:34,maxW:880});src(t,'Source: TechCrunch, Nov 2017')}},
 {d:10,f:t=>{kick(t,.2,'GYMSHARK · 2020');counter(t,.4,1.8,1,v=>v<.995?'£'+Math.round(v*1000)+'M':'£1B+',560);body(t,2.2,'General Atlantic paid £200M for 21% of the fitness brand.',680,{size:42,w:500,color:K.navy,maxW:880});body(t,3.6,'Built in eight years around a loyal online fitness community.',880,{size:34,maxW:880});src(t,'Sources: Drapers; Private Equity Wire')}},
 {d:11,f:t=>{kick(t,.2,'THE WARNING · ALLBIRDS');title(t,.4,'Hype is not value.',450);
   stat(t,1.4,'$4B+','value on its first day as a public company (2021)',640,{size:70,col:470,lift:30});stat(t,2.6,'53%→44%','gross margin, 2021 to 2022',800,{size:70,col:470,lift:30});stat(t,3.8,'$289M→$27M','cash, end of 2021 to end of 2025',960,{size:60,col:470,lift:30});src(t,'Source: Allbirds filings, via StoreHero')}},
 {d:14,f:t=>{title(t,.2,'What buyers pay for',360,76);['Steady growth, not one big spike','Customers who come back','Profit on every order','More than one sales channel','Clean monthly numbers'].forEach((s,i)=>check(t,1+i*.8,s,480+i*86));body(t,5.6,'We help you build all five.',960,{size:36,w:600,color:K.tealD});cta(t,6.6,1000,'brandkeel · Grow steady. Get valued.')}}]}
};
for(const k in VIDS)VIDS[k].total=VIDS[k].scenes.reduce((a,s)=>a+s.d,0);
function run(V,t){let acc=0;for(const s of V.scenes){if(t<acc+s.d){const lt=t-acc,fade=Math.min(cl(lt/.35),cl((s.d-lt)/.35));bg(t,cl(t/V.total),V.tag);c.save();c.globalAlpha=fade;s.f(lt,s.d);c.restore();return}acc+=s.d}bg(t,1,V.tag)}
async function ready(){if(window.__css)await window.__css;await document.fonts.load('700 40px "Space Grotesk"');await document.fonts.load('400 40px Inter');await document.fonts.load('500 40px Inter');await document.fonts.load('600 40px Inter');await document.fonts.ready}
window.show=async(id,t)=>{await ready();document.getElementById('s').style.display='none';cv.style.display='block';run(VIDS[id],t)};
window.sheet=async id=>{await ready();const V=VIDS[id],s=document.getElementById('s'),sc=s.getContext('2d');sc.fillStyle='#c9d3dc';sc.fillRect(0,0,1080,900);let acc=0;V.scenes.forEach((sn,i)=>{run(V,acc+sn.d-.5);sc.drawImage(cv,(i%3)*360+4,Math.floor(i/3)*450+4,352,440);acc+=sn.d});s.style.display='block';cv.style.display='none';s.scrollIntoView()};
window.record=async id=>{await ready();cv.style.display='block';document.getElementById('s').style.display='none';const V=VIDS[id];run(V,0);const st=cv.captureStream(30);const mr=new MediaRecorder(st,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:12e6});const ch=[];mr.ondataavailable=e=>e.data.size&&ch.push(e.data);const stopped=new Promise(r=>mr.onstop=r);window.__status='recording '+id;mr.start(1000);const t0=performance.now();await new Promise(res=>{(function loop(){const t=(performance.now()-t0)/1000;if(t>=V.total+.1){res();return}run(V,Math.min(t,V.total-.001));requestAnimationFrame(loop)})()});mr.stop();await stopped;const b=new Blob(ch,{type:'video/webm'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='brandkeel-'+id+'.webm';document.body.appendChild(a);a.click();window.__status='done '+id+' '+b.size};
window.frames=async(id,fps=30)=>{await ready();const V=VIDS[id],n=Math.round(V.total*fps),parts=[];window.__status='rendering '+id+' 0/'+n;for(let i=0;i<n;i++){run(V,i/fps);parts.push(await new Promise(r=>cv.toBlob(r,'image/jpeg',.92)));if(i%60===0)window.__status='rendering '+id+' '+i+'/'+n}const b=new Blob(parts,{type:'application/octet-stream'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='brandkeel-'+id+'.mjpeg';document.body.appendChild(a);a.click();window.__status='done '+id+' '+b.size};
ready().then(()=>run(VIDS.stock,3));
window.encode=async(id,fps=30)=>{await ready();const V=VIDS[id],n=Math.round(V.total*fps),frs=[];
const enc=new VideoEncoder({output:ch=>{const b=new Uint8Array(ch.byteLength);ch.copyTo(b);frs.push({b,pts:Math.round(ch.timestamp*fps/1e6)})},error:e=>{window.__status='err '+e.message}});
enc.configure({codec:'vp09.00.40.08',width:W,height:H,bitrate:6e6,framerate:fps});
for(let i=0;i<n;i++){run(V,i/fps);const fr=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(fr,{keyFrame:i%90===0});fr.close();
 while(enc.encodeQueueSize>6)await new Promise(r=>setTimeout(r,4));if(i%30===0){window.__status='enc '+id+' '+i+'/'+n;await new Promise(r=>setTimeout(r,0))}}
await enc.flush();enc.close();
const hdr=new ArrayBuffer(32),dv=new DataView(hdr);[68,75,73,70].forEach((ch,k)=>dv.setUint8(k,ch));dv.setUint16(4,0,true);dv.setUint16(6,32,true);[86,80,57,48].forEach((ch,k)=>dv.setUint8(8+k,ch));dv.setUint16(12,W,true);dv.setUint16(14,H,true);dv.setUint32(16,fps,true);dv.setUint32(20,1,true);dv.setUint32(24,frs.length,true);
const parts=[hdr];for(const f of frs){const fh=new ArrayBuffer(12),d=new DataView(fh);d.setUint32(0,f.b.length,true);d.setUint32(4,f.pts,true);d.setUint32(8,0,true);parts.push(fh,f.b)}
const blob=new Blob(parts,{type:'application/octet-stream'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='brandkeel-'+id+'.ivf';document.body.appendChild(a);a.click();window.__status='done '+id+' '+blob.size+' frames '+frs.length};
