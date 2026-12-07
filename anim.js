(function(){
const W=1280,H=720;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=(p,a,b)=>cl((p-a)/(b-a),0,1);
const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const lp=(a,b,t)=>a+(b-a)*t;
const fx=n=>Math.round(n*10)/10;
const M=x=>1416-x;
const bnum=s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

function garage(){return `<rect width="${W}" height="${H}" fill="#E6ECF4"/><rect y="560" width="${W}" height="160" fill="#C3CCD8"/>`+
 [0,1,2,3,4,5,6].map(i=>`<rect x="${i*200-40}" y="590" width="120" height="10" rx="5" fill="#B0BBC9"/>`).join('')+
 `<rect x="60" y="80" width="10" height="480" fill="#F2D24B"/><rect x="1210" y="80" width="10" height="480" fill="#F2D24B"/>`}

function car(o={}){
 const L=o.lights||0,d=o.door||0,h=o.hood||0,x0=o.x||0;
 const hood=`<path d="M930 452 L1030 470 Q1038 472 1036 480 L930 470 Z" fill="#C9CED6" stroke="#8C939E" stroke-width="2"/>`;
 const ang=-h*58;
 let s=`<g transform="translate(${x0} 0) translate(1416 0) scale(-1 1)">`;
 s+=`<ellipse cx="705" cy="566" rx="350" ry="14" fill="#00000022"/>`;
 s+=`<path d="M372 525 Q372 478 418 466 L548 456 Q610 382 700 374 L826 374 Q892 382 936 452 L1012 466 Q1044 476 1044 520 L1044 540 Q1044 548 1034 548 L380 548 Q372 548 372 540 Z" fill="#D7DBE2" stroke="#8C939E" stroke-width="3"/>`;
 s+=`<path d="M566 456 Q618 392 702 386 L760 386 L760 456 Z" fill="#3B4A5E"/><path d="M772 386 L824 386 Q878 394 914 452 L772 456 Z" fill="#3B4A5E"/>`;
 s+=`<rect x="375" y="482" width="22" height="20" rx="4" fill="#C0392B"/>`;
 s+=`<path d="M1010 470 L1040 478 L1040 498 L1010 494 Z" fill="${L>0?'#FFF3B0':'#EEF2F7'}" stroke="#8C939E"/>`;
 if(L>0)s+=`<circle cx="1030" cy="486" r="${30+30*L}" fill="#FFF3B0" opacity="${.55*L}"/><circle cx="386" cy="492" r="${24+24*L}" fill="#FF8A7A" opacity="${.5*L}"/>`;
 s+=`<line x1="620" y1="470" x2="1000" y2="482" stroke="#8C939E" stroke-width="2"/>`;
 if(d>0){s+=`<rect x="766" y="388" width="${fx(-150*0)}" height="0"/>`;}
 s+=`<g transform="translate(762 0) scale(${fx(1-d*.55)} 1) translate(-762 0)"><path d="M766 388 L766 540 L612 540 L612 462 Q640 400 702 390 Z" fill="${d>0?'#C2C7CF':'#D7DBE2'}" stroke="#8C939E" stroke-width="2"/><rect x="630" y="476" width="34" height="8" rx="4" fill="#8C939E"/></g>`;
 if(d>0)s+=`<path d="M612 462 Q640 400 702 390 L760 390 L760 540 L612 540 Z" fill="#2C2C2A" opacity="${.85*d}"/><circle cx="700" cy="470" r="34" fill="none" stroke="#555" stroke-width="10" opacity="${d}"/>`;
 s+=`<g transform="rotate(${fx(ang)} 930 452)">${hood}</g>`;
 if(h>.9)s+=`<line x1="1000" y1="476" x2="${fx(lp(1000,1010,1))}" y2="${fx(lp(476,372,(h-.9)*10))}" stroke="#555" stroke-width="4"/>`;
 s+=`<path d="M560 452 Q616 382 702 376 L826 376 Q884 384 920 450" fill="none" stroke="#2C2C2A" stroke-width="7" stroke-linecap="round"/>`;s+=`<path d="M1000 548 L1062 540 L1062 528" fill="none" stroke="#E8ECF2" stroke-width="9" stroke-linecap="round"/><path d="M1000 548 L1062 540" fill="none" stroke="#9AA1AA" stroke-width="2"/><path d="M420 552 L356 546 L356 530" fill="none" stroke="#E8ECF2" stroke-width="9" stroke-linecap="round"/><circle cx="1024" cy="528" r="7" fill="#EEF2F7" stroke="#8C939E"/>`;[500,890].forEach(c=>{s+=`<circle cx="${c}" cy="548" r="50" fill="#1B1B1B"/><circle cx="${c}" cy="548" r="32" fill="#2C2C2A"/>`+[0,72,144,216,288].map(a=>`<line x1="${c}" y1="548" x2="${fx(c+Math.cos(a*Math.PI/180)*31)}" y2="${fx(548+Math.sin(a*Math.PI/180)*31)}" stroke="#C9CED6" stroke-width="6" stroke-linecap="round"/>`).join('')+`<circle cx="${c}" cy="548" r="8" fill="#5F5E5A"/>`});
 return s+'</g>';
}

function man(x,y,o={}){
 const f=o.face||1,w=o.walk||0,sw=Math.sin(w)*22,c=o.crouch||0;
 const yy=y+c*70;
 const arm=(sx,sy,ang,col,held)=>{const r=ang*Math.PI/180;const ex=sx+Math.sin(r)*78*f,ey=sy+Math.cos(r)*78;return `<line x1="${fx(sx)}" y1="${fx(sy)}" x2="${fx(ex)}" y2="${fx(ey)}" stroke="${col}" stroke-width="16" stroke-linecap="round"/><circle cx="${fx(ex)}" cy="${fx(ey)}" r="10" fill="#C68B59"/>`+(held==='remote'?`<rect x="${fx(ex-8)}" y="${fx(ey-22)}" width="16" height="26" rx="4" fill="#222"/><circle cx="${fx(ex)}" cy="${fx(ey-14)}" r="3" fill="#E24B4A"/>`:'')};
 const leg=(a)=>{const r=a*Math.PI/180;const kx=x+Math.sin(r)*48,ky=yy-95+Math.cos(r)*48*(1-c*.4);return `<path d="M${x} ${yy-95} L${fx(kx)} ${fx(ky)} L${fx(kx+(c?18*f:0))} ${y}" stroke="#26215C" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${fx(kx+(c?18*f:0)+8*f)}" cy="${y}" rx="18" ry="8" fill="#222"/>`};
 let s=leg(-sw)+leg(sw);
 s+=arm(x-6*f,yy-176,(o.armB??(-sw*.8)),'#14775A');
 s+=`<rect x="${x-26}" y="${yy-190}" width="52" height="100" rx="20" fill="#1D9E75"/>`;
 s+=`<circle cx="${x}" cy="${yy-218}" r="28" fill="#C68B59"/><path d="M${x-28} ${yy-224} Q${x} ${yy-262} ${x+28} ${yy-224} Q${x+8} ${yy-236} ${x-28} ${yy-224}" fill="#2C2C2A"/><circle cx="${x+12*f}" cy="${yy-220}" r="3.5" fill="#222"/><path d="M${x+6*f} ${yy-204} q${8*f} 4 ${14*f} -2" stroke="#7a4a2a" stroke-width="2.5" fill="none"/>`;
 s+=arm(x+6*f,yy-176,(o.armF??(sw*.8)),'#1D9E75',o.hold);
 return s;
}

function bubble(x,y,txt,col){col=col||'#0F6E56';const w=txt.length*15+40;return `<g><rect x="${x-w/2}" y="${y-28}" width="${w}" height="44" rx="22" fill="#fff" stroke="${col}" stroke-width="3"/><text x="${x}" y="${y+2}" text-anchor="middle" font-size="22" font-weight="600" fill="${col}" dominant-baseline="middle">${txt}</text></g>`}
function check(x,y,s,op){return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${s})"><circle r="34" fill="#1D9E75"/><path d="M-15 1 L-4 13 L17 -11" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function cross(x,y,s,op){return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${s})"><circle r="34" fill="#E24B4A"/><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`}
function hand(x,y,r){return `<g transform="translate(${fx(x)} ${fx(y)}) rotate(${r||0})"><rect x="-14" y="0" width="28" height="70" rx="12" fill="#1D9E75"/><circle cx="0" cy="-4" r="20" fill="#C68B59"/><rect x="-5" y="-40" width="10" height="34" rx="5" fill="#C68B59"/></g>`}
function inset(x,y,w,h,inner,op){return `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#FFFFFF" stroke="#1D9E75" stroke-width="5"/><g>${inner}</g></g>`}

function bay(o={}){
 let s=`<rect width="${W}" height="${H}" fill="#C3CCD8"/><rect x="40" y="40" width="1200" height="640" rx="40" fill="#D7DBE2"/><rect x="70" y="70" width="1140" height="580" rx="26" fill="#2A2E35"/><rect x="70" y="70" width="1140" height="48" fill="#16181C"/><text x="640" y="100" text-anchor="middle" font-size="18" fill="#8A93A3">উইন্ডশিল্ড</text>`;
 s+=`<rect x="250" y="135" width="140" height="80" rx="14" fill="#BBA94E"/><rect x="290" y="165" width="60" height="30" fill="#F2D24B"/><circle cx="320" cy="140" r="18" fill="#222"/>`;
 s+=`<rect x="95" y="175" width="140" height="140" rx="14" fill="#111"/>`;
 s+=`<rect x="125" y="360" width="44" height="190" rx="14" fill="#F4F4F0"/><circle cx="147" cy="358" r="26" fill="#222"/>`;
 s+=`<rect x="320" y="210" width="330" height="240" rx="20" fill="#9AA1AA"/>`+[0,1,2,3].map(i=>`<rect x="${350+i*70}" y="250" width="44" height="40" rx="8" fill="#22252B"/>`).join('')+`<circle cx="420" cy="330" r="24" fill="#16181C"/>`;
 s+=`<circle cx="300" cy="440" r="16" fill="none" stroke="#F2C230" stroke-width="8"/>`;
 s+=`<rect x="340" y="470" width="270" height="140" rx="18" fill="#16181C"/>`;
 s+=`<rect x="680" y="130" width="100" height="120" rx="18" fill="#EFEDE6"/><circle cx="730" cy="138" r="22" fill="#222" stroke="#F2D24B" stroke-width="5"/>`;
 s+=`<path d="M790 170 Q880 140 1000 175" stroke="#E8743B" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M800 190 Q900 170 1060 205" stroke="#E8743B" stroke-width="14" fill="none" stroke-linecap="round"/>`;
 s+=`<rect x="770" y="230" width="360" height="300" rx="22" fill="#B7BCC3"/><text x="950" y="390" text-anchor="middle" font-size="26" font-weight="700" fill="#6B717A">HYBRID</text>`;
 s+=`<rect x="1080" y="180" width="110" height="120" rx="14" fill="#111"/>`;
 s+=`<circle cx="700" cy="560" r="24" fill="#E24B4A" stroke="#fff" stroke-width="3"/><circle cx="800" cy="580" r="20" fill="#222"/>`;
 s+=`<rect x="70" y="610" width="1140" height="40" fill="#C9CED6"/><text x="640" y="638" text-anchor="middle" font-size="18" fill="#6B717A">সামনের বাম্পার</text>`;
 if(o.dim){s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${.5*o.dim}"/>`;}
 return s;
}
const T={oil:[300,440],brk:[320,175],cool:[730,190],wsh:[147,358],rad:[700,560],inv:[800,580],org:[900,165]};
function ring(k,p,col){const [x,y]=T[k];const r=46+8*Math.sin(p*12);return `<circle cx="${x}" cy="${y}" r="${fx(r)}" fill="none" stroke="${col||'#FAC775'}" stroke-width="7"/>`}

function tank(x,y,w,h,lvl,col,top,bot,tl,bl){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#F2F1EC" stroke="#9AA1AA" stroke-width="4"/><rect x="${x+4}" y="${fx(y+h-h*lvl)}" width="${w-8}" height="${fx(h*lvl-4)}" rx="14" fill="${col}"/><line x1="${x-10}" y1="${y+h*top}" x2="${x+w+10}" y2="${y+h*top}" stroke="#222" stroke-width="4" stroke-dasharray="10 6"/><line x1="${x-10}" y1="${y+h*bot}" x2="${x+w+10}" y2="${y+h*bot}" stroke="#222" stroke-width="4" stroke-dasharray="10 6"/><text x="${x+w+22}" y="${y+h*top+8}" font-size="26" font-weight="700" fill="#222">${tl}</text><text x="${x+w+22}" y="${y+h*bot+8}" font-size="26" font-weight="700" fill="#222">${bl}</text>`}

function dash(o={}){
 let s=`<rect width="${W}" height="${H}" fill="#D9E3EE"/><path d="M0 0 H${W} V180 Q640 140 0 180 Z" fill="#AFC6DC"/><path d="M0 170 Q640 120 1280 170 V720 H0 Z" fill="#2B2E34"/>`;
 s+=`<rect x="150" y="190" width="150" height="70" rx="10" fill="#111"/>`+[[175,215],[245,215],[175,245],[245,245]].map(([x,y],i)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="700" fill="#EAF2FF" dominant-baseline="middle">${o.tpms?bnum(o.tpms[i]):'--'}</text>`).join('');
 s+=`<text x="225" y="285" text-anchor="middle" font-size="16" fill="#9AA4BA">TPMS</text>`;
 s+=`<rect x="250" y="300" width="360" height="200" rx="16" fill="#111"/><rect x="262" y="312" width="336" height="176" rx="10" fill="#1E2A3A"/>`;
 s+=`<rect x="250" y="520" width="360" height="150" rx="18" fill="#1A1C20"/>`;
 const ac=o.ac||{};
 s+=`<rect x="330" y="530" width="200" height="40" rx="6" fill="#9BD15A"/><text x="430" y="551" text-anchor="middle" font-size="24" font-weight="700" fill="#173404" dominant-baseline="middle">${ac.temp||'22.0'}°</text>`;
 s+=`<circle cx="290" cy="600" r="34" fill="#2C2C2A" stroke="#888" stroke-width="3"/><text x="290" y="602" text-anchor="middle" font-size="18" fill="#fff" dominant-baseline="middle">A/C</text><circle cx="290" cy="575" r="5" fill="${ac.acOn?'#7CFC00':'#444'}"/>`;
 s+=`<circle cx="570" cy="600" r="34" fill="#2C2C2A" stroke="#888" stroke-width="3"/><text x="570" y="590" text-anchor="middle" font-size="15" fill="#fff">AUTO</text><text x="570" y="614" text-anchor="middle" font-size="15" fill="#fff">OFF</text>`;
 const btn=(x,y,t,on,hl)=>`<rect x="${x}" y="${y}" width="62" height="34" rx="6" fill="${hl?'#FAC775':'#2C2C2A'}" stroke="#666"/><text x="${x+31}" y="${y+18}" text-anchor="middle" font-size="14" fill="${hl?'#412402':'#fff'}" dominant-baseline="middle">${t}</text>`+(on!==undefined?`<circle cx="${x+8}" cy="${y+8}" r="4" fill="${on?'#7CFC00':'#444'}"/>`:'');
 s+=btn(336,582,'FRONT',undefined,ac.front)+btn(336,622,'REAR')+btn(408,600,'nanoe')+btn(470,582,'বাতাস',ac.recirc)+btn(470,622,'দিক');
 s+=`<rect x="760" y="210" width="400" height="190" rx="40" fill="#111"/><circle cx="880" cy="305" r="70" fill="#1B2431" stroke="#3A4A62" stroke-width="4"/><line x1="880" y1="305" x2="${fx(880+Math.cos((o.fuelA??-2.4))*58)}" y2="${fx(305+Math.sin((o.fuelA??-2.4))*58)}" stroke="#FF6B4A" stroke-width="5" stroke-linecap="round"/><text x="880" y="355" text-anchor="middle" font-size="15" fill="#9AA4BA">ফুয়েল</text><text x="828" y="300" font-size="14" fill="#9AA4BA">E</text><text x="922" y="300" font-size="14" fill="#9AA4BA">F</text>`;
 s+=`<rect x="980" y="240" width="150" height="130" rx="12" fill="#06223A"/>`;
 if(o.ready)s+=`<text x="1055" y="290" text-anchor="middle" font-size="32" font-weight="800" fill="#5DCAA5" opacity="${o.ready}">READY</text>`;
 if(o.warn){s+=`<g opacity="${o.warn}"><path d="M1010 350 l16 -28 l16 28 z" fill="#E24B4A"/><text x="1060" y="350" font-size="22" font-weight="800" fill="#E24B4A">(!)</text><circle cx="1110" cy="338" r="10" fill="#EF9F27"/></g>`;}
 if(o.brakeLamp)s+=`<text x="1055" y="345" text-anchor="middle" font-size="26" font-weight="800" fill="#E24B4A" opacity="${o.brakeLamp}">(!)</text>`;
 s+=`<circle cx="960" cy="560" r="190" fill="none" stroke="#151618" stroke-width="34"/><rect x="840" y="540" width="240" height="40" rx="20" fill="#151618"/><circle cx="960" cy="560" r="50" fill="#151618"/>`;
 return s;
}

const S=[
 {d:7,c:'রিমোট চেপে গাড়ি আনলক করুন। গাড়ির বাতি দুইবার জ্বলে উঠবে।',f(p){
  const wp=sg(p,0,.45),x=lp(110,300,ez(wp));const raise=sg(p,.45,.55);const sig=sg(p,.55,.8);const bl=(p>.62&&p<.72)||(p>.8&&p<.9)?1:0;
  let s=garage()+car({lights:bl});
  s+=man(M(x),560,{face:-1,walk:wp*14*(wp<1?1:0),armF:lp(10,150,raise),hold:'remote'});
  if(sig>0)[0,1,2].forEach(i=>{const r=30+i*30+sig*40;s+=`<path d="M${x+90} ${400-i*0} m0 0" />`;s+=`<circle cx="${M(x)-70}" cy="330" r="${fx(r)}" fill="none" stroke="#1D9E75" stroke-width="5" opacity="${fx(cl(1-sig-i*.15,0,1))}"/>`});
  if(p>.62)s+=bubble(716,320,p>.8?'আনলক ✓':'বিপ বিপ!');
  return s}},
 {d:7,c:'ড্রাইভারের দরজা খুলুন। প্যাডেলের উপরে, দরজার পাশের কোণে কালো লিভার (গাড়ির হুডের ছবি আঁকা) নিজের দিকে টানুন। হুড একটু খুলে যাবে।',f(p){
  const door=ez(sg(p,.25,.5));const x=lp(300,560,ez(sg(p,0,.3)));
  let s=garage()+car({door,hood:p>.85?.06:0});
  s+=man(M(x),560,{face:-1,walk:sg(p,0,.3)*12*(p<.3?1:0),armF:lp(10,70,door)});
  const ins=sg(p,.5,.62),pull=ez(sg(p,.65,.85));
  s+=inset(40,60,400,300,`<g transform="translate(-800 0)"><rect x="860" y="80" width="360" height="260" rx="16" fill="#2B2E34"/><text x="1040" y="118" text-anchor="middle" font-size="22" fill="#fff">প্যাডেলের উপরে, দরজার পাশে</text><rect x="${fx(960-pull*40)}" y="190" width="120" height="50" rx="12" fill="#888"/><path d="M${fx(985-pull*40)} 222 l20 -18 l40 0 l20 18 z" fill="#2B2E34"/>${hand(1050-pull*40,250,-90)}<text x="1040" y="315" text-anchor="middle" font-size="22" fill="#FAC775">টানুন ←</text></g>`,ins);
  if(p>.85)s+=bubble(416,330,'খট!');
  return s}},
 {d:7,c:'সামনে গিয়ে হুডের নিচে মাঝখানের ছোট লিভার সরিয়ে হুড তুলুন। রড দিয়ে আটকে দিন।',f(p){
  const x=lp(560,1120,ez(sg(p,0,.35)));const hood=lp(.06,1,ez(sg(p,.4,.85)));
  let s=garage()+car({door:1,hood});
  s+=man(M(x),560,{face:1,walk:sg(p,0,.35)*12*(p<.35?1:0),armF:p>.4?lp(60,165,ez(sg(p,.4,.85))):10});
  if(p>.88)s+=bubble(416,250,'হুড খোলা ✓');
  return s}},
 {d:9,c:'ইঞ্জিন অয়েল: হলুদ রিংয়ের ডিপস্টিক টেনে টিস্যু দিয়ে মুছুন, আবার পুরো ঢুকিয়ে টেনে দেখুন। তেল দুই দাগের মাঝে থাকলে ঠিক।',f(p){
  let s=bay({dim:sg(p,0,.12)})+ring('oil',p);
  const out1=ez(sg(p,.15,.3)),wipe=sg(p,.3,.48),in1=ez(sg(p,.48,.6)),out2=ez(sg(p,.62,.75)),res=sg(p,.78,.88);
  const pos=p<.48?out1:p<.62?1-in1:out2;
  const oilH=p<.3?150:p<.48?lp(150,0,wipe):p<.62?0:60;
  const yy=lp(400,170,pos);
  let inn=`<text x="1000" y="120" text-anchor="middle" font-size="24" font-weight="600" fill="#222">ডিপস্টিক</text><rect x="985" y="${fx(yy-20)}" width="30" height="20" rx="8" fill="#F2C230"/><rect x="993" y="${fx(yy)}" width="14" height="240" fill="#C9CED6"/><rect x="993" y="${fx(yy+240-oilH)}" width="14" height="${oilH}" fill="#EF9F27"/><circle cx="1000" cy="${fx(yy+160)}" r="5" fill="#222"/><circle cx="1000" cy="${fx(yy+215)}" r="5" fill="#222"/>`;
  if(p>.62){inn+=`<text x="1040" y="${fx(yy+166)}" font-size="22" font-weight="700" fill="#222">F</text><text x="1040" y="${fx(yy+221)}" font-size="22" font-weight="700" fill="#222">L</text>`}
  if(wipe>0&&wipe<1)inn+=`<rect x="960" y="${fx(yy+90+wipe*140)}" width="80" height="44" rx="10" fill="#fff" stroke="#bbb"/>`;
  inn+=`<rect x="972" y="430" width="56" height="210" rx="10" fill="#5F5E5A"/><text x="1000" y="625" text-anchor="middle" font-size="16" fill="#fff">ইঞ্জিন</text>`;
  s+=inset(840,90,320,560,inn,sg(p,.1,.18));
  s+=check(1080,560,1,res);
  return s}},
 {d:7,c:'ব্রেক ফ্লুইড: ড্রাইভারের দিকে কাঁচের কাছে হলুদ স্টিকারের ট্যাংক। তরল MIN আর MAX এর মাঝে থাকলে ঠিক।',f(p){
  let s=bay({dim:sg(p,0,.12)})+ring('brk',p);
  s+=inset(840,130,360,440,tank(910,200,150,240,lp(.2,.55,ez(sg(p,.2,.6))),'#F7D774',.2,.75,'MAX','MIN')+check(985,520,1,sg(p,.7,.8)),sg(p,.08,.18));
  return s}},
 {d:8,c:'কুল্যান্ট: কমলা তারের পাশে সাদা ট্যাংক। গোলাপি তরল F আর L এর মাঝে থাকলে ঠিক। গরম অবস্থায় ক্যাপ খুলবেন না।',f(p){
  let s=bay({dim:sg(p,0,.12)})+ring('cool',p);
  s+=inset(840,110,360,480,tank(910,200,150,240,lp(.2,.5,ez(sg(p,.2,.55))),'#F2A7C3',.25,.75,'F','L')+`<circle cx="985" cy="190" r="26" fill="#222" stroke="#F2D24B" stroke-width="5"/>`+cross(1060,170,.7,sg(p,.6,.7))+check(985,535,1,sg(p,.75,.85)),sg(p,.08,.18));
  return s}},
 {d:7,c:'ওয়াশার পানি: সামনের কোণে লম্বা সাদা নল, কালো ক্যাপ। খুলে দেখুন, কম হলে পানি আর ওয়াশার লিকুইড দিন।',f(p){
  let s=bay({dim:sg(p,0,.12)})+ring('wsh',p);
  s+=inset(840,130,360,440,`<rect x="975" y="230" width="60" height="260" rx="20" fill="#F4F4F0" stroke="#9AA1AA" stroke-width="4"/><rect x="979" y="${fx(lp(420,300,ez(sg(p,.3,.7))))}" width="52" height="${fx(lp(66,186,ez(sg(p,.3,.7))))}" rx="16" fill="#85B7EB"/><circle cx="1005" cy="${fx(220-sg(p,.15,.3)*40)}" r="34" fill="#222"/>`+check(1005,525,1,sg(p,.75,.85)),sg(p,.08,.18));
  return s}},
 {d:7,c:'লাল রেডিয়েটর ক্যাপ আর পাশের কালো ক্যাপ (ইনভার্টার কুল্যান্ট): শুধু চোখে দেখুন, লিক বা ভেজা দাগ নেই তো।',f(p){
  let s=bay({dim:sg(p,0,.12)})+ring('rad',p,'#F09595')+ring('inv',p);
  s+=inset(840,170,360,360,`<circle cx="960" cy="320" r="50" fill="#E24B4A" stroke="#fff" stroke-width="5"/><circle cx="1100" cy="330" r="40" fill="#222"/><text x="1020" y="440" text-anchor="middle" font-size="24" font-weight="600" fill="#A32D2D">গরমে খুলবেন না</text>`+cross(1010,240,.7,sg(p,.4,.5)),sg(p,.08,.18));
  return s}},
 {d:8,c:'কমলা মোটা তার হাই-ভোল্টেজ, কখনো ছোঁবেন না। চেক শেষে হুডের রড খুলে হুড নামিয়ে হালকা চাপে লাগিয়ে দিন।',f(p){
  if(p<.5){let s=bay({dim:sg(p,0,.1)})+ring('org',p,'#E24B4A');s+=inset(840,190,360,300,`<path d="M890 330 Q1010 270 1150 330" stroke="#E8743B" stroke-width="34" fill="none" stroke-linecap="round"/>`+cross(1020,410,1,sg(p,.1,.2))+`<text x="1020" y="250" text-anchor="middle" font-size="26" font-weight="700" fill="#A32D2D">হাই-ভোল্টেজ</text>`,sg(p,.05,.15));return s}
  const q=sg(p,.5,1),hood=1-ez(sg(q,.15,.7));let s=garage()+car({door:1,hood});s+=man(M(1120),560,{face:1,armF:lp(165,60,ez(sg(q,.15,.7)))});if(q>.75)s+=bubble(416,300,'হুড বন্ধ ✓');return s}},
 {d:9,c:'গাড়ির চারপাশে ঘুরে দেখুন: চাকা ফোলা ঠিক আছে, নিচে তেল বা পানির ফোঁটা নেই, বাতিগুলো জ্বলছে।',f(p){
  const a=sg(p,0,.35),b=sg(p,.35,.65),c=sg(p,.65,1);
  let x=p<.35?lp(1120,960,ez(a)):p<.65?lp(960,700,ez(b)):700;
  let s=garage()+car({door:1,lights:c>0&&(c<.3||c>.55)?1:0});
  s+=man(M(x),560,{face:1,walk:(p<.65)?p*30:0,crouch:p<.35?sg(a,.5,.8):p<.65?sg(b,.4,.7):0});
  if(p<.35)s+=`<circle cx="526" cy="548" r="${fx(70+4*Math.sin(p*20))}" fill="none" stroke="#FAC775" stroke-width="8"/>`+check(526,420,1,sg(a,.75,.95))+(a>.75?bubble(526,360,'চাকা ঠিক'):'');
  else if(p<.65)s+=`<ellipse cx="716" cy="590" rx="200" ry="22" fill="none" stroke="#FAC775" stroke-width="6"/>`+(b>.7?bubble(716,650,'নিচে ফোঁটা নেই ✓'):'');
  else s+=bubble(716,320,'বাতি জ্বলে ✓');
  return s}},
 {d:8,c:'ভেতরে বসে ব্রেক চেপে POWER বাটন চাপুন। সবুজ READY জ্বললে আর লাল/হলুদ সতর্কবাতি নিভে গেলে ঠিক।',f(p){
  const w=sg(p,.15,.3)*(1-sg(p,.5,.7));
  let s=dash({warn:w,ready:sg(p,.6,.75)});
  s+=`<circle cx="1055" cy="305" r="${fx(110+6*Math.sin(p*14))}" fill="none" stroke="#FAC775" stroke-width="7"/>`;
  s+=check(1180,180,1,sg(p,.8,.9));
  return s}},
 {d:8,c:'ব্রেক প্যাডেল ২–৩ বার চাপুন: শক্ত লাগলে ঠিক। হ্যান্ডব্রেক নামালে মিটারের লাল (!) বাতি নিভে যায়।',f(p){
  const press=Math.max(0,Math.sin(sg(p,0,.55)*Math.PI*3));
  let s=`<rect width="${W}" height="${H}" fill="#2B2E34"/><rect x="0" y="560" width="${W}" height="160" fill="#1E2024"/><text x="440" y="120" text-anchor="middle" font-size="26" fill="#fff">পায়ের কাছে</text>`;
  s+=`<g transform="translate(0 ${fx(press*40)})"><rect x="340" y="300" width="200" height="110" rx="18" fill="#9AA1AA"/><rect x="420" y="160" width="20" height="150" fill="#6B717A"/></g><rect x="620" y="300" width="70" height="150" rx="14" fill="#9AA1AA"/><text x="440" y="480" text-anchor="middle" font-size="24" fill="#fff">ব্রেক</text><text x="655" y="480" text-anchor="middle" font-size="20" fill="#fff">এক্সেলারেটর</text>`;
  s+=`<ellipse cx="440" cy="${fx(380+press*40)}" rx="110" ry="40" fill="#222"/><rect x="380" y="${fx(400+press*40)}" width="120" height="300" rx="40" fill="#26215C"/>`;
  const hb=sg(p,.6,.8);
  s+=inset(820,120,380,420,`<text x="1010" y="180" text-anchor="middle" font-size="24" fill="#222">হ্যান্ডব্রেক</text><g transform="rotate(${fx(lp(-28,0,ez(hb)))} 930 430)"><rect x="920" y="250" width="26" height="190" rx="12" fill="#2C2C2A"/></g><rect x="1040" y="300" width="130" height="80" rx="12" fill="#06223A"/><text x="1105" y="350" text-anchor="middle" font-size="34" font-weight="800" fill="#E24B4A" opacity="${fx(1-hb)}">(!)</text>`+check(1105,470,1,sg(p,.85,.95)),sg(p,.5,.6));
  return s}},
 {d:7,c:'TPMS স্ক্রিনে চার চাকার PSI দেখুন। চারটা প্রায় সমান আর দরজার স্টিকারের মানের কাছাকাছি থাকলে ঠিক।',f(p){
  const n=Math.floor(sg(p,.15,.5)*4.99);const v=['৩৩','৩৩','৩৩','৩৩'];
  let s=dash({tpms:[0,1,2,3].map(i=>i<n?'33':'--')});
  s+=`<rect x="130" y="175" width="190" height="125" rx="16" fill="none" stroke="#FAC775" stroke-width="7"/>`;
  s+=inset(420,200,480,300,`<rect x="450" y="230" width="420" height="200" rx="18" fill="#111"/>`+[[540,300],[780,300],[540,380],[780,380]].map(([x,y],i)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="54" font-weight="800" fill="${i<n?'#9BD15A':'#555'}" dominant-baseline="middle">${i<n?v[i]:'--'}</text>`).join('')+`<text x="660" y="470" text-anchor="middle" font-size="22" fill="#222">সংখ্যাগুলো উদাহরণ, স্টিকারের মান দেখুন</text>`,sg(p,.1,.2));
  s+=check(960,520,1,sg(p,.7,.8));
  return s}},
 {d:9,c:'শীতে এসি: A/C বন্ধ, তাপমাত্রা ২৪–২৬°, বাইরের বাতাস (রিসার্কুলেশন বন্ধ)। কাঁচ ঘামলে FRONT চাপুন।',f(p){
  const a=p>.2,t=p<.4?'22.0':p<.5?'23.0':'24.0',r=p<.6,fr=p>.75;
  let s=dash({ac:{acOn:!a,temp:t,recirc:false,front:fr}});
  s+=`<rect x="236" y="512" width="388" height="170" rx="22" fill="none" stroke="#FAC775" stroke-width="7"/>`;
  if(p<.3)s+=bubble(290,470,'A/C বন্ধ');else if(p<.55)s+=bubble(430,470,'২৪°');else if(p<.75)s+=bubble(500,470,'বাইরের বাতাস');else s+=bubble(367,470,'কাঁচ ঘামলে FRONT');
  s+=`<circle cx="478" cy="590" r="5" fill="${r?'#7CFC00':'#444'}"/>`;
  return s}},
 {d:8,c:'ফুয়েল কমপক্ষে ১/৪ ট্যাংক রাখুন। সব ঠিক থাকলে নিশ্চিন্তে গাড়ি চালান!',f(p){
  if(p<.5){const a=lp(-2.4,-1.2,ez(sg(p,.05,.35)));let s=dash({ready:1,fuelA:a});s+=`<circle cx="880" cy="305" r="95" fill="none" stroke="#FAC775" stroke-width="7"/>`+check(880,450,1,sg(p,.35,.45));return s}
  const q=sg(p,.5,1);let s=`<rect width="${W}" height="${H}" fill="#E1F5EE"/>`+check(640,300,lp(.5,2.2,ez(sg(q,0,.4))),1)+`<text x="640" y="520" text-anchor="middle" font-size="56" font-weight="700" fill="#0F6E56" opacity="${sg(q,.3,.5)}">সব চেক শেষ!</text><text x="640" y="590" text-anchor="middle" font-size="32" fill="#085041" opacity="${sg(q,.45,.65)}">নিরাপদে গাড়ি চালান</text>`;return s}}
];
let acc=0;S.forEach(s=>{s.t0=acc;acc+=s.d});
const total=acc;
function draw(t){t=cl(t,0,total-0.001);let i=S.findIndex(s=>t<s.t0+s.d);if(i<0)i=S.length-1;const s=S[i];const p=(t-s.t0)/s.d;
 return {svg:`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;font-family:'Hind Siliguri',sans-serif">${s.f(p)}</svg>`,cap:s.c,idx:i}}
window.AXIO_ANIM={W,H,S,total,draw};
})();
