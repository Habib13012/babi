/* Zone utile Meta : tout le texte entre y=270 et y=1250 (interface Reels/Stories autour). Le recadrage 4:5 garde y=85..1435. */
const shift=d=>camera.setViewOffset(W,H,0,d,W,H);
const PH={};await Promise.all([6684176,6624309,7078729,7820627,6624311,11019477,7414071,7296490].map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{PH[n]=i;r();};i.src=`./img/pexels/${n}.jpg`;})));
/* vraie photo plein cadre : fx = centre horizontal (0..1), h = hauteur affichée, dy = haut de la photo, léger zoom continu */
function shot(t,t0,n,fx,h,dy,o={}){const im=PH[n],z=1+(o.z??.016)*(t-t0),hh=h*z,ww=im.width/im.height*hh,sx=(o.shake||0)*noise2D(t*21,1,4),sy=(o.shake||0)*noise2D(3,t*21,6);
  ctx.fillStyle=INK;ctx.fillRect(0,0,W,H);ctx.drawImage(im,clamp(W/2-fx*ww,W-ww+12,-12)+sx,dy-(hh-h)*.4+sy,ww,hh);if(o.dim){ctx.fillStyle=`rgba(11,26,43,${o.dim})`;ctx.fillRect(0,0,W,H);}
  const e=dy+8,T=e+440;let g=ctx.createLinearGradient(0,0,0,T);const q=e/T;g.addColorStop(0,INK);g.addColorStop(q,INK);g.addColorStop(q+(1-q)*.3,INK+'c0');g.addColorStop(q+(1-q)*.65,INK+'48');g.addColorStop(1,INK+'00');ctx.fillStyle=g;ctx.fillRect(0,0,W,T);
  const b=Math.min(dy+h,1800);g=ctx.createLinearGradient(0,b-480,0,b-20);g.addColorStop(0,INK+'00');g.addColorStop(1,INK);ctx.fillStyle=g;ctx.fillRect(0,b-480,W,H);}
function bubble(t,a,rows,y,o={}){const k=back(t,a,a+.4);if(k<=0)return;const h=70+rows.length*72;ctx.save();ctx.translate(W/2,y+h/2);ctx.scale(k,k);ctx.translate(-W/2,-y-h/2);
  if(o.tail!==false){ctx.fillStyle=o.bg||PAPER;ctx.beginPath();ctx.moveTo(690,y+12);ctx.lineTo(742,y-52);ctx.lineTo(772,y+12);ctx.fill();}
  rr(100,y,880,h,46,o.bg||PAPER);rows.forEach((r,i)=>st.drawText(r,W/2,y+88+i*72,{size:54,weight:700,family:SANS,color:o.c||NAVY,align:'center',maxWidth:800,letterSpacing:-1,role:'bubble'}));ctx.restore();}
function feuillette(t,a,l1,l2){                                  // le livre s'ouvre (3 s)
  bg('#2b5273',NAVY,.5,.48);book.visible=true;sun.intensity=1.25;hemi.intensity=.5;rim.intensity=.2;const o=E3(t,a+.75,a+1.4);
  pose(o,E3(t,a+1.2,a+1.8),E3(t,a+1.65,a+2.25),E3(t,a+2.1,a+2.7));
  book.position.set(lerp(-BW/2,0,o),lerp(-5,0,O3(t,a,a+.6)),lerp(1.2,0,o));book.rotation.set(-.12,lerp(lerp(-.75,-.2,O3(t,a,a+.8)),.05,o),lerp(.05,-.015,o));
  shift(40);cam(0,.1,lerp(14.2,16.9,E3(t,a+.7,a+1.5)),0,.1,0);draw3D();title(t,a+.1,l1,l2,{y:375,size:88,size2:114,dy:112});
}
function affiches(t,a,l1,l2,only){
  bg('#e9e5db','#d8d1c2');fan.visible=true;wall.material.opacity=.28;sun.intensity=1.2;hemi.intensity=.5;rim.intensity=.2;
  const L=[[-1.2,.85,.13,0],[1.2,.9,-.1,.12],[-1.25,-.9,-.09,.2],[1.25,-.85,.12,.3],[0,.0,-.03,.62]];
  posters.forEach((g,i)=>{const s=a+.05+i*.16,k=O3(t,s,s+.5),l=L[i];g.visible=k>0&&(!only||i===4);g.position.set(only?0:l[0]*(1+(1-k)*.6),lerp((only?0:l[1])-7,only?0:l[1],k),l[3]+(1-k)*2.5-.3);g.rotation.set((1-k)*.6,only?.1*Math.sin(t*1.2):0,(only?.03:l[2])+(1-k)*.8);g.scale.setScalar(only?1.12:.76);});
  shift(50);cam(.5*Math.sin((t-a)*.6),.1,18.4,0,.1,0);draw3D();title(t,a+.05,l1,l2,{y:365,size:96,size2:122,dy:118,c:NAVY,c2:'#b9541a'});
}
function final(t,a){
  bg('#2f5a7c',INK,.5,.42);const s=O3(t,a,a+.9);ctx.save();const g=ctx.createRadialGradient(W/2,800,40,W/2,800,560);g.addColorStop(0,'#e8843c88');g.addColorStop(1,'#e8843c00');ctx.globalAlpha=s;ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
  book.visible=true;pose(0,0,0,0);wall.visible=false;const an=lerp(-1.6,-.34,s)+.08*Math.sin((t-a-.8)*1.2);book.rotation.set(-.03,an,.02);book.position.set(-Math.cos(an)*BW/2,.04*Math.sin(t*1.8),Math.sin(an)*BW/2);
  shift(160);cam(0,0,20.6,0,0,0);draw3D();
  title(t,a+.1,'Reprenez la main.','Sans cris ni guerre.',{size:96,size2:126,dy:122,gap:.9,y:365});
  const k=O3(t,a+.7,a+1.2);if(k>0){st.drawText('Guide PDF de 25 pages + 3 bonus',W/2,1122,{size:46,weight:700,family:SANS,color:PAPER,align:'center',alpha:k,role:'offer'});
    logo(W/2,1205,O3(t,a+.9,a+1.4));}
}
const PUBS={
 1:{cuts:[2.5,4.9,8.4,11.5],r(t){
   if(t<2.5){shot(t,0,6684176,.42,1500,290);title(t,-.35,'« Encore','5 minutes ! »',{y:370,size:112,size2:160,dy:146});}
   else if(t<4.9){shot(t,2.5,6624309,.46,1640,250,{z:.05,shake:7*Math.exp(-(t-2.5)*.9)});title(t,2.55,'Ça finit','en cris.',{y:350,size:112,size2:170,dy:148,gap:.08});}
   else if(t<8.4){shot(t,4.9,7078729,.36,1420,400);title(t,5.0,'Et si vous aviez','les mots ?',{y:365,size:100,size2:160,dy:148});bubble(t,5.9,['« Tu es en colère parce','que tu voulais continuer. »'],1085);}
   else if(t<11.5)feuillette(t,8.4,'Un guide simple,','à lire en une soirée.');else final(t,11.5);}},
 2:{cuts:[2.8,9.1,11.5],r(t){
   if(t<2.8){shot(t,0,7820627,.53,1350,560);title(t,-.35,'Ne dites plus :','',{y:345,size:92});const k=O3(t,.15,.5),sh=t>1.3?0:6*noise2D(t*22,1,2);
     ['« Tu es','insupportable ! »'].forEach((r,i)=>{const w=st.drawText(r,W/2+sh,(i?620:490),{size:i?142:142,weight:400,style:'italic',family:SERIF,color:PAPER,align:'center',alpha:k,maxWidth:920,role:'phrase'}).width;
       const u=O3(t,1.35+i*.18,1.65+i*.18);if(u>0){ctx.strokeStyle=EMBER;ctx.lineWidth=18;ctx.lineCap='round';ctx.beginPath();const x=W/2-Math.min(w,920)/2-20,y=450+i*130;ctx.moveTo(x,y+10);ctx.lineTo(x+(Math.min(w,920)+40)*u,y+10-14*u);ctx.stroke();}});}
   else if(t<9.1){shot(t,2.8,6624311,.47,1720,270);title(t,2.9,'Dites','plutôt :',{y:330,size:88,size2:140,dy:122});
     bubble(t,3.6,['« Tu as le droit','d’être en colère. »'],880,{tail:false});bubble(t,6.2,['« Je ne change pas la règle,','mais je reste avec toi. »'],1105,{tail:false,bg:EMBER,c:INK});}
   else if(t<11.5)affiches(t,9.1,'Des phrases','prêtes à dire.',true);else final(t,11.5);}},
 3:{cuts:[6.6,11.5],r(t){
   if(t<6.6){shot(t,0,11019477,.47,1400,240);title(t,-.35,'Avant d’éteindre,','prévenez.',{y:365,size:100,size2:150,dy:138});
     const steps=[[1.6,'10'],[4.15,'5'],[5.35,'1']],i=t<4.15?0:t<5.35?1:2,s=steps[i],k=i===0?O3(t,.3,.8):1,val=[1,.5,.1],p=i===0?1:lerp(val[i-1],val[i],O3(t,s[0]-.1,s[0]+.5));
     const cx=W/2,cy=1050,R=185;ctx.fillStyle='#0b1a2be0';ctx.globalAlpha=O3(t,.3,.8);ctx.beginPath();ctx.arc(cx,cy,R+42,0,7);ctx.fill();ctx.globalAlpha=1;ctx.save();ctx.globalAlpha=k;ctx.lineCap='round';ctx.lineWidth=30;ctx.strokeStyle='#f4f2ec1c';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.strokeStyle=EMBER;ctx.beginPath();ctx.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+Math.PI*2*p*.9999);ctx.stroke();ctx.restore();
     const z=1+.22*Math.exp(-Math.max(0,t-(i?s[0]:2.9))*7)*(t>=(i?s[0]:2.9)?1:0);ctx.save();ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy);
     st.drawText(s[1],cx,cy-18,{size:180,weight:800,family:SANS,color:PAPER,align:'center',baseline:'middle',alpha:k,letterSpacing:-10,role:'num'});st.drawText(i===2?'minute':'minutes',cx,cy+98,{size:44,weight:600,family:SANS,color:SOFT,align:'center',alpha:k,role:'unit'});ctx.restore();}
   else if(t<11.5){ctx.fillStyle=PAPER;ctx.fillRect(0,0,W,H);ctx.fillStyle=TEAL;ctx.beginPath();ctx.arc(1010,130,170,0,7);ctx.fill();title(t,6.7,'Quand on éteint :','les 5 temps',{y:365,size:88,size2:140,dy:132,c:NAVY,c2:'#c9641f'});
     ['Prévenir avant','Éteindre calmement','Nommer l’émotion','Répéter la règle, une fois','Rester proche'].forEach((s,i)=>{const a=i?8.0+i*.35:7.0,k=back(t,a,a+.4);if(k<=0)return;const y=560+i*138,hot=i===0;ctx.save();ctx.globalAlpha=clamp((t-a)/.15,0,1);ctx.translate((1-k)*160,0);ctx.shadowColor='#12283e22';ctx.shadowBlur=22;ctx.shadowOffsetY=7;rr(100,y,880,118,30,hot?NAVY:'#fff');ctx.shadowColor='transparent';
       ctx.fillStyle=EMBER;ctx.beginPath();ctx.arc(172,y+59,37*k,0,7);ctx.fill();st.drawText(String(i+1),172,y+61,{size:44,weight:800,family:SANS,color:'#fff',align:'center',baseline:'middle',role:'num'});st.drawText(s,240,y+61,{size:48,weight:700,family:SANS,color:hot?PAPER:NAVY,baseline:'middle',maxWidth:700,letterSpacing:-1,role:'step'});ctx.restore();});}
   else final(t,11.5);}},
 4:{cuts:[3.2,7.4,9.7,11.5],r(t){
   if(t<3.2){shot(t,0,7414071,.52,1500,330);title(t,-.35,'Changer les règles','en un soir ?',{y:365,size:96,size2:150,dy:140});const k=back(t,1.45,1.8);if(k>0){ctx.save();ctx.translate(W/2,1130);ctx.rotate(-.05);ctx.scale(k,k);rr(-210,-100,420,190,50,EMBER);ctx.restore();ctx.save();ctx.translate(W/2,1130);ctx.rotate(-.05);ctx.scale(k,k);st.drawText('Non.',0,0,{size:130,weight:800,family:SANS,color:INK,align:'center',baseline:'middle',letterSpacing:-4,role:'non'});ctx.restore();}}
   else if(t<7.4){bg(NAVY2,INK,.5,.48);title(t,3.3,'14 jours.','Un pas par jour.',{size:116,size2:132,dy:132,y:365});const p=clamp((t-3.9)/2.6,0,1)*14.01;let d=0;
     [['Observer',3,'#5fb0c0'],['Préparer',4,EMBER],['Appliquer',7,PAPER]].forEach(([n,c,col],r)=>{const y=655+r*218,k=O3(t,3.4+r*.12,3.9+r*.12);st.drawText(n,92,y,{size:48,weight:800,family:SANS,color:col,alpha:k,role:'phase'});
       for(let i=0;i<c;i++,d++){const x=142+i*132.6,on=clamp(p-d,0,1),s=on>0?1+.2*Math.sin(Math.PI*on):1;ctx.save();ctx.globalAlpha=k;ctx.beginPath();ctx.arc(x,y+82,48*s,0,7);ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();if(on>0){ctx.globalAlpha=k*on;ctx.fillStyle=col;ctx.fill();}ctx.restore();st.drawText(String(d+1),x,y+84,{size:40,weight:800,family:SANS,color:on>.5?INK:col,align:'center',baseline:'middle',alpha:k,role:'day'});}});}
   else if(t<9.7){shot(t,7.4,7296490,.6,1400,400);title(t,7.45,'30 idées','sans écran.',{y:365,size:108,size2:150,dy:140});}
   else if(t<11.5)affiches(t,9.7,'Et 3 affiches','à accrocher.');else final(t,11.5);}}};
function render(t){reset();const p=PUBS[PUB];p.r(t);
  for(const c of p.cuts){const u=(t-c)/.18;if(u>-1&&u<1){ctx.fillStyle=EMBER;const h=H*1.02,y=u<0?H-h*Easing.easeInCubic(1+u):0,hh=u<0?h:h*(1-Easing.easeOutCubic(u));ctx.fillRect(0,y,W,hh);}}}
