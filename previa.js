// Ilustrações em estilo papel recortado, desenhadas para este livro.
const PELES=['#F6D3B5','#DDA77C','#A9714A','#6E4529'];
const CABELOS={preto:'#2B1D1A',castanho:'#63391F',loiro:'#DDA83F',ruivo:'#B9562B'};
const escuro=(h,k=.82)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const EL=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(x,y,s,c,flip=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s*flip} ${s})">${c}</g>`;
const S=(c,k='s')=>`<g filter="url(#${k})">${c}</g>`;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function morro(pts,f){let d=`M-20 1020 L-20 ${pts[0]}`;const n=pts.length-1,w=1040/n;
  for(let i=0;i<n;i++){const x0=-20+i*w,x1=x0+w;d+=` C${x0+w*.45} ${pts[i]} ${x1-w*.45} ${pts[i+1]} ${x1} ${pts[i+1]}`}
  return S(P(d+' L1020 1020Z',f))}
const nuvem=(x,y,s,f='#fff')=>S(G(x,y,s,P('M-90 24 C-122 24 -124 -16 -90 -18 C-88 -54 -38 -62 -22 -38 C2 -70 58 -58 58 -20 C96 -26 108 24 72 24Z',f)));
const arvore=(x,y,s,f='#5E9B6B',t='#7A5236')=>S(G(x,y,s,P('M-9 0 L-6 -80 L6 -80 L9 0Z',t)))+S(G(x,y,s,P('M0 -210 C52 -206 74 -160 62 -128 C78 -92 44 -56 0 -58 C-44 -56 -78 -92 -62 -128 C-74 -160 -52 -206 0 -210Z',f)+L('M0 -62 L0 -150 M0 -100 L22 -124 M0 -118 L-20 -140',escuro(f,.86),5)));
const flor=(x,y,s,f)=>G(x,y,s,L('M0 0 L0 -26','#4E8A5B',4)+[0,72,144,216,288].map(a=>`<g transform="translate(0 -34) rotate(${a})">${EL(0,-8,6,9,f)}</g>`).join('')+C(0,-34,5,'#FFD66B'));
const capim=(x,y,s,f)=>G(x,y,s,L('M0 0 Q-3 -16 -12 -24 M0 0 Q1 -18 2 -32 M0 0 Q5 -14 14 -22',f,4.5));
function campo(seed,n,y0,y1,cores,verde){const r=rnd(seed);let o='';for(let i=0;i<n;i++){const x=r()*1000,y=y0+r()*(y1-y0),s=.6+((y-y0)/(y1-y0))*.7;o+=i%3?capim(x,y,s,verde):flor(x,y,s,cores[i%cores.length])}return o}
function estrelas(seed,n,ymax){const r=rnd(seed);let o='';for(let i=0;i<n;i++){const x=r()*1000,y=r()*ymax,k=1.6+r()*3.2;o+=i%6?C(x,y,k,'#FFF3C9',`opacity="${(.45+r()*.55).toFixed(2)}"`):P(`M${x} ${y-13} Q${x+2} ${y-2} ${x+13} ${y} Q${x+2} ${y+2} ${x} ${y+13} Q${x-2} ${y+2} ${x-13} ${y} Q${x-2} ${y-2} ${x} ${y-13}Z`,'#FFE9A3')}return o}
const lua=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*2.3}" fill="url(#halo)"/>`+S(C(x,y,r,'#FFF1C4'))+C(x-r*.3,y-r*.2,r*.16,'#F2DDA0')+C(x+r*.32,y+r*.25,r*.22,'#F2DDA0')+C(x+r*.15,y-r*.5,r*.1,'#F2DDA0');
const sol=(x,y,r,f='#FFD36A')=>`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="url(#halo)"/>`+S(C(x,y,r,f));

// ovelha virada para a direita, pés em y=0
function ovelha(o={}){const la=o.la||'#FFF9EE',cara=o.cara||'#6A5049',per=o.perna||'#5A433D',b=o.bebe;
  const pernas=o.deitada?EL(-24,-8,17,8,per)+EL(26,-8,17,8,per):[-38,-18,20,38].map(x=>`<rect x="${x-6}" y="-40" width="12" height="42" rx="6" fill="${per}"/>`).join('');
  const dy=o.deitada?18:0;
  const corpo=`<g transform="translate(0 ${dy})">`+P('M-62 -52 C-86 -58 -84 -92 -60 -94 C-58 -122 -22 -128 -10 -112 C6 -130 40 -124 44 -102 C70 -102 78 -70 60 -58 C62 -34 28 -26 14 -36 C-2 -22 -34 -24 -40 -38 C-54 -34 -64 -42 -62 -52Z',la)+L('M-44 -78 q10 -12 20 0 M-8 -92 q10 -12 20 0 M-16 -58 q10 -12 20 0 M24 -70 q9 -11 18 0',escuro(la,.89),4)+`</g>`;
  const hx=64,hy=-98+dy;
  const olho=o.feliz?L(`M${hx+2} ${hy-2} q6 -8 12 0`,b?'#4A352F':'#fff',3.6):C(hx+9,hy-4,b?5:4,b?'#3C2A26':'#fff')+(b?C(hx+11,hy-6,1.7,'#fff'):C(hx+10,hy-4,2,'#2b1d1a'));
  const boca=o.triste?`M${hx+24} ${hy+16} q-6 -7 -12 -1`:`M${hx+24} ${hy+13} q-6 6 -12 2`;const tri=o.triste?L(`M${hx+1} ${hy-14} q8 -1 12 -8`,'#4A352F',3)+P(`M${hx+7} ${hy+5} q6 9 0 12 q-6 -3 0 -12Z`,'#8CC4EE'):'';const cab=EL(hx-23,hy-3,17,8,escuro(cara,.93),`transform="rotate(24 ${hx-23} ${hy-3})"`)+P(`M${hx-19} ${hy-14} C${hx-14} ${hy-34} ${hx+20} ${hy-32} ${hx+22} ${hy-8} C${hx+36} ${hy+4} ${hx+28} ${hy+24} ${hx+8} ${hy+23} C${hx-14} ${hy+22} ${hx-24} ${hy+4} ${hx-19} ${hy-14}Z`,cara)+P(`M${hx-22} ${hy-16} C${hx-26} ${hy-36} ${hx-4} ${hy-44} ${hx+4} ${hy-33} C${hx+18} ${hy-36} ${hx+20} ${hy-18} ${hx+8} ${hy-18} C${hx} ${hy-10} ${hx-14} ${hy-8} ${hx-22} ${hy-16}Z`,la)+olho+EL(hx+27,hy+6,4,3,b?'#B5746A':'#3c2a26')+L(boca,b?'#B5746A':'#3c2a26',3)+tri+(b?C(hx+2,hy+9,5.5,'#F3A79B','opacity=".75"'):'');
  const laco=b?P(`M${hx-22} ${hy+18} Q${hx-6} ${hy+33} ${hx+14} ${hy+25} L${hx+13} ${hy+33} Q${hx-9} ${hy+42} ${hx-27} ${hy+25}Z`,'#E4574C')+C(hx-2,hy+39,7.5,'#FFC94D')+C(hx-2,hy+42,2,'#8a5a12'):'';
  return S(C(-70,-72+dy,13,la),'s2')+pernas+S(corpo,'s2')+laco+S(cab,'s2')}
const bebe=(o={})=>ovelha({bebe:1,cara:'#FBE3CC',perna:'#D9B596',...o});

// rosto comum. centro do rosto em 0,0; raio ~40
function rosto(p,o={}){const e=o.olhos||'aberto';
  const ol=e==='fechado'?L('M-20 0 q7 7 14 0 M6 0 q7 7 14 0','#3A2620',3.6):e==='feliz'?L('M-20 2 q7 -9 14 0 M6 2 q7 -9 14 0','#3A2620',3.8):EL(-13,0,4.4,5.6,'#33211C')+EL(13,0,4.4,5.6,'#33211C')+C(-11.4,-2,1.6,'#fff')+C(14.6,-2,1.6,'#fff');
  return ol+L('M-21 -13 q8 -6 15 -2 M6 -15 q8 -4 15 2',o.sob||'#3A2620',3)+L('M0 3 q4 7 -1 9',escuro(p,.78),3)+EL(-22,12,7,5,'#E8765F','opacity=".32"')+EL(22,12,7,5,'#E8765F','opacity=".32"')}

function cabecaJesus(o={}){const p='#C98E63',h='#4A2C1D';
  return S(P('M-44 -8 C-52 -58 52 -58 44 -8 C44 24 58 48 52 74 C34 84 24 66 22 50 L-22 50 C-24 66 -34 84 -52 74 C-58 48 -44 24 -44 -8Z',h),'s2')+`<rect x="-13" y="26" width="26" height="34" fill="${escuro(p,.86)}"/>`+P('M-35 -12 C-35 -48 35 -48 35 -12 C37 24 20 44 0 44 C-20 44 -37 24 -35 -12Z',p)+P('M-35 4 C-32 14 -20 12 -12 14 C-6 9 6 9 12 14 C20 12 32 14 35 4 C38 36 20 58 0 60 C-20 58 -38 36 -35 4Z',h)+P('M-11 21 Q0 31 11 21 Q0 25 -11 21Z','#F6E3D3')+rosto(p,o).replace(/<ellipse[^>]*opacity[^>]*>/g,'')+P('M-37 -4 C-42 -56 -6 -54 1 -40 C12 -56 44 -48 37 -4 C32 -22 20 -30 1 -37 C-16 -30 -32 -22 -37 -4Z',h)+L('M-28 -28 Q-18 -40 -6 -40 M12 -40 Q24 -38 30 -24',escuro(h,1.35),3)}
function cabecaPastor(o={}){const p='#B87B52',h='#2F1F1A';
  return S(P('M-46 -10 C-52 -62 52 -62 46 -10 C48 26 60 52 48 78 L-48 78 C-60 52 -48 26 -46 -10Z','#E9DCC0'),'s2')+P('M-33 -12 C-33 -42 33 -42 33 -12 C35 22 20 42 0 42 C-20 42 -35 22 -33 -12Z',p)+P('M-33 6 C-28 16 -18 13 -11 15 C-5 11 5 11 11 15 C18 13 28 16 33 6 C35 32 18 50 0 51 C-18 50 -35 32 -33 6Z',h)+P('M-10 22 Q0 31 10 22 Q0 25 -10 22Z','#F6E3D3')+rosto(p,o).replace(/<ellipse[^>]*opacity[^>]*>/g,'')+P('M-45 -16 C-40 -36 40 -36 45 -16 L43 -30 C36 -48 -36 -48 -43 -30Z','#B5483D')+L('M-41 6 Q-44 40 -40 72 M41 6 Q44 40 40 72','#CDB98F',4)}

const braco=(d,cor,p,mx,my,w=34)=>S(`<rect x="${mx-90}" y="${my-60}" width="180" height="150" fill="none"/>`+L(d,cor,w)+C(mx,my,w*.42,p),'s2');
// adulto em pé, pés em y=0, altura ~330
function jesusPe(o={}){const p='#C98E63',r='#FFF7E6';
  return EL(-24,-4,20,9,escuro(p,.8))+EL(26,-4,20,9,escuro(p,.8))+S(P('M-34 -232 C-58 -224 -62 -150 -78 -12 Q0 6 78 -12 C62 -150 58 -224 34 -232Z',r))+L('M-34 -14 Q-28 -90 -20 -130 M8 -8 Q8 -70 4 -120 M44 -14 Q36 -80 28 -124','#E8DCC2',5)+P('M-36 -231 C-58 -222 -62 -150 -77 -14 L-42 -7 C-30 -100 2 -170 46 -226 L34 -232Z','#3F86B5')+L('M-50 -20 C-36 -110 -2 -172 34 -220','#2F6F9B',4)+L('M-46 -128 Q10 -114 58 -130','#D9A24B',9)+(o.bracos||'')+G(0,-275,1,cabecaJesus(o))}
function jesusSentado(o={}){const p='#C98E63',r='#FFF7E6';
  return S(P('M-36 -190 C-66 -180 -74 -100 -96 -30 C-104 4 -70 8 0 8 C80 8 124 6 118 -26 C112 -56 70 -72 44 -78 C56 -120 52 -182 34 -190Z',r))+L('M-60 -14 Q-20 -46 44 -52 M10 -4 Q50 -26 96 -26','#E8DCC2',5)+P('M-38 -189 C-66 -180 -74 -100 -96 -30 C-102 -2 -84 6 -58 7 C-60 -60 -20 -130 40 -186Z','#3F86B5')+EL(104,2,22,10,escuro(p,.85))+(o.bracos||'')+G(0,-233,1,cabecaJesus(o))}
function pastorPe(o={}){const p='#B87B52',r='#A8683F';
  return EL(-22,-4,20,9,escuro(p,.75))+EL(24,-4,20,9,escuro(p,.75))+S(P('M-34 -228 C-56 -220 -60 -150 -70 -20 Q0 -4 70 -20 C60 -150 56 -220 34 -228Z',r))+P('M-14 -228 L14 -228 L20 -12 L-20 -12Z','#E9DCC0')+L('M-20 -140 L-20 -16 M20 -140 L20 -16','#8D5532',4)+L('M-52 -130 Q0 -116 52 -130','#6B3F27',10)+(o.bracos||'')+G(0,-270,1,cabecaPastor(o))}

// criança, pés em y=0, altura ~215
function cabeloTras(k){const h=k.corCabelo;return {curto:'',cacheado:[[-40,-10,22],[40,-10,22],[-44,14,17],[44,14,17],[-30,-36,22],[30,-36,22],[0,-46,24]].map(a=>C(...a,h)).join(''),liso:P('M-46 -12 C-52 -64 52 -64 46 -12 C48 20 54 44 48 66 Q0 80 -48 66 C-54 44 -48 20 -46 -12Z',h),trancas:[1,-1].map(s=>`<g transform="scale(${s} 1)">`+EL(48,16,13,14,h)+EL(52,38,12,13,h)+EL(53,58,10,12,h)+C(53,70,6,'#E4574C')+`</g>`).join('')}[k.cabelo]||''}
function cabeloFrente(k){const h=k.corCabelo,b=escuro(h,1.25);return {curto:P('M-43 -2 C-52 -62 -8 -66 6 -52 C30 -64 52 -40 43 -2 C40 -18 34 -24 24 -28 C8 -20 -18 -20 -30 -28 C-38 -20 -40 -12 -43 -2Z',h)+L('M-26 -40 Q-12 -50 2 -46',b,4),cacheado:[[-32,-26,14],[-14,-36,15],[6,-38,15],[25,-31,15],[37,-16,11],[-40,-10,11]].map(a=>C(...a,h)).join(''),liso:P('M-44 6 C-54 -60 -6 -62 0 -50 C10 -64 54 -58 44 6 C40 -14 26 -28 2 -36 C-22 -28 -40 -14 -44 6Z',h)+L('M-28 -36 Q-18 -46 -6 -46 M12 -46 Q26 -44 32 -32',b,4),trancas:P('M-44 0 C-54 -60 -6 -62 0 -50 C6 -62 54 -60 44 0 C40 -16 26 -28 0 -40 C-26 -28 -40 -16 -44 0Z',h)}[k.cabelo]}
const cabecaCr=(k,o={})=>S(cabeloTras(k)||C(0,0,1,k.pele),'s2')+EL(-42,4,8,10,escuro(k.pele,.92))+EL(42,4,8,10,escuro(k.pele,.92))+P('M-42 -8 C-42 -52 42 -52 42 -8 C44 28 24 46 0 46 C-24 46 -44 28 -42 -8Z',k.pele)+rosto(k.pele,{sob:escuro(k.corCabelo,.9),...o})+(o.boca==='aberta'?P('M-11 19 Q0 14 11 19 Q10 37 0 37 Q-10 37 -11 19Z','#8E3330')+P('M-6 32 Q0 27 6 32 Q3 37 0 37 Q-3 37 -6 32Z','#EE8078'):L('M-11 21 Q0 32 11 21','#9A4038',3.8))+cabeloFrente(k);
function crianca(k,o={}){const p=k.pele,m=k.genero==='menina';
  const pern=o.sentada?S(L('M-14 -34 Q10 -44 42 -22 M12 -32 Q34 -40 62 -16',m?p:'#39608A',24),'s2')+EL(56,-14,15,11,'#E4574C')+EL(76,-8,15,11,'#E4574C'):`<rect x="-24" y="-52" width="19" height="46" rx="8" fill="${p}"/><rect x="5" y="-52" width="19" height="46" rx="8" fill="${p}"/>`+EL(-17,-5,17,10,'#E4574C')+EL(17,-5,17,10,'#E4574C');
  const corpo=m?P('M-26 -124 C-38 -118 -40 -84 -52 -42 Q0 -30 52 -42 C40 -84 38 -118 26 -124Z','#FFC23D')+L('M-44 -52 Q0 -40 44 -52','#F39A2B',6):P('M-28 -124 C-40 -118 -38 -84 -38 -62 L38 -62 C38 -84 40 -118 28 -124Z','#FFC23D')+L('M-37 -100 L37 -100 M-38 -82 L38 -82','#F39A2B',6)+(o.sentada?'':P('M-38 -66 L38 -66 L34 -34 L3 -34 L0 -48 L-3 -34 L-34 -34Z','#39608A'));
  return (o.sentada?'':pern)+S(corpo,'s2')+(o.sentada?pern:'')+(o.bracos||'')+G(0,-165,1,cabecaCr(k,o))}
const brC=(d,k,x,y)=>braco(d,'#FFC23D',k.pele,x,y,21);

const cajado=(x,y,s)=>S(G(x,y,s,L('M0 0 L0 -270 C0 -320 58 -322 56 -278 C55 -262 40 -258 36 -266','#7A4A2B',10)),'s2');
const lampada=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="${190*s}" fill="url(#luz)"/>`+S(G(x,y,s,L('M-15 -26 Q0 -54 15 -26','#6B3F27',5)+P('M-20 -28 L20 -28 L24 26 L-24 26Z','#6B3F27')+P('M-13 -20 L13 -20 L16 18 L-16 18Z','#FFE08A')+P('M0 -14 C12 0 9 14 0 14 C-9 14 -12 0 0 -14Z','#FF9C38')),'s2');
const pedra=(x,y,s,f)=>S(G(x,y,s,P('M-90 0 C-96 -50 -54 -86 -8 -80 C44 -92 98 -44 92 0Z',f)+L('M-50 -34 Q-34 -58 -8 -58',escuro(f,1.18),6)));
const espinho=(x,y,s,f,flip=1)=>S(G(x,y,s,L('M-120 0 C-80 -120 -10 -140 40 -90 M-90 0 C-40 -80 40 -80 90 0 M-20 0 C0 -90 70 -120 120 -60',f,11)+[[-84,-74,-50],[-34,-116,-10],[22,-104,30],[-44,-52,-30],[20,-58,20],[62,-30,50],[46,-86,10],[92,-84,30]].map(a=>`<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})">${EL(0,-13,7,15,escuro(f,1.35))}</g>`).join(''),flip));

const FUNDOS={manha:['#BFE6EE','#F6F6DC'],dia:['#9ED9EA','#E9F6E2'],tarde:['#F7A65E','#FFE3A1'],noite:['#14244F','#35538A'],noite2:['#101D44','#27457C'],aurora:['#8FB7E0','#FFD9B8'],quarto:['#2A3A72','#5A6AAE']};
function quadro(fundo,c){const f=FUNDOS[fundo],id='g'+Math.random().toString(36).slice(2,8);
  const svg=`<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset=".72" stop-color="${f[1]}"/></linearGradient><radialGradient id="halo"><stop offset="0" stop-color="#FFF0B8" stop-opacity=".75"/><stop offset="1" stop-color="#FFF0B8" stop-opacity="0"/></radialGradient><radialGradient id="luz"><stop offset="0" stop-color="#FFD777" stop-opacity=".85"/><stop offset=".45" stop-color="#FFC45A" stop-opacity=".32"/><stop offset="1" stop-color="#FFC45A" stop-opacity="0"/></radialGradient><filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#1b2340" flood-opacity=".26"/></filter><filter id="s2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1b2340" flood-opacity=".22"/></filter></defs><rect width="1000" height="1000" fill="url(#${id})"/>${c}</svg>`;
  return svg.replace(/id="(halo|luz|s|s2)"/g,(m,x)=>`id="${x}-${id}"`).replace(/url\(#(halo|luz|s|s2)\)/g,(m,x)=>`url(#${x}-${id})`)}

const CENAS={capa:k=>quadro('manha',sol(770,400,62)+nuvem(150,420,.9)+nuvem(905,380,.7)+morro([600,540,620,560,600],'#A9D3A0')+arvore(105,640,1.05)+arvore(925,650,1.15,'#4F8F68')+arvore(850,640,.8,'#6BAA70')+morro([700,650,690,640,680],'#7DBB78')+G(120,790,.85,ovelha())+G(845,830,1,ovelha(),-1)+morro([830,800,815,790,820],'#5EA468')+
   G(430,900,1.28,jesusPe({olhos:'feliz',bracos:braco('M46 -204 C74 -170 84 -150 96 -128','#FFF7E6','#C98E63',99,-122,30)+G(-40,-96,.86,bebe({deitada:1,feliz:1}),-1)+braco('M-34 -196 C-40 -170 -28 -120 -34 -104','#FFF7E6','#C98E63',-42,-98,28)}))+
   G(640,905,1.3,crianca(k,{olhos:'feliz',boca:'aberta',bracos:brC('M-28 -112 C-46 -112 -58 -118 -66 -124',k,-70,-126)+brC('M28 -110 C48 -118 56 -138 62 -156',k,64,-162)}))+campo(77,26,905,985,['#FF8A7A','#fff','#FFC94D'],'#3F8453')),
dedica:k=>quadro('dia',nuvem(180,190,1)+nuvem(800,140,1.2)+nuvem(560,300,.6)+morro([830,790,840,800,830],'#8CC886')+morro([900,870,890,860,890],'#5EA468')+G(760,895,1.5,bebe({feliz:1}),-1)+campo(31,24,895,985,['#FF8A7A','#fff','#FFC94D'],'#3F8453')),
encontro:k=>quadro('manha',sol(170,170,66)+nuvem(420,150,.9)+nuvem(860,210,.8)+morro([430,360,450,380,420],'#B5DBAA')+arvore(900,520,1.6,'#4F8F68')+morro([560,500,540,490,530],'#7DBB78')+G(130,580,.7,ovelha())+morro([640,620,650,610,640],'#5EA468')+
   G(610,710,1.45,jesusSentado({olhos:'feliz',bracos:braco('M-40 -158 C-78 -130 -96 -120 -122 -122','#FFF7E6','#C98E63',-128,-123,32)+braco('M36 -158 C64 -118 60 -96 40 -84','#FFF7E6','#C98E63',34,-82,32)}),1)+
   G(290,712,1.4,crianca(k,{olhos:'aberto',boca:'aberta',bracos:brC('M28 -110 C48 -118 56 -138 62 -154',k,64,-160)+brC('M-28 -110 C-44 -96 -46 -82 -44 -70',k,-44,-66)}))+campo(12,18,690,730,['#FF8A7A','#fff','#FFC94D'],'#3F8453'))};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const FOLHAS=[
 {cena:'capa',tipo:'capa'},
 {cena:'dedica',tipo:'dedica'},
 {cena:'encontro',t:n=>[`Numa manhã de sol, ${n} subiu a colina e encontrou Jesus.`,`— Que bom ver você, ${n}! Quer ouvir uma história?`]}
];
const titulo=n=>`${n} e a ovelhinha perdida`;
function folha(i,k){const f=FOLHAS[i],n=esc(k.nome).replace(/ /g,'\u00a0'),arte=CENAS[f.cena](k);
  if(f.tipo==='capa')return `<section class="folha capa">${arte}<h1 style="--n:${Math.max(6,k.nome.length)}"><b>${n}</b><span>e a ovelhinha perdida</span></h1></section>`;
  if(f.tipo==='dedica')return `<section class="folha dedica">${arte}<div class="cartao"><p>Este livrinho foi feito para</p><strong style="--n:${Math.max(6,k.nome.length)}">${n}</strong><p>${k.de?'Com carinho, '+esc(k.de):'Com muito carinho'}</p></div></section>`;
  const p=f.t(n,k);
  return `<section class="folha ${f.tipo||''}">${arte}<div class="texto">${f.tipo==='oracao'?'<h2>Oração de boa noite</h2>':''}<p>${p.join('</p><p>')}</p>${f.tipo==='oracao'?'<small>História inspirada em Lucas 15.3-7 e João 10.3</small>':''}</div></section>`}
