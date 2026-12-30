(()=>{
const T=window.THREE,$=s=>document.querySelector(s),D=document.body,mod=(a,n)=>((a%n)+n)%n,{works:W,telegram:TG,email:EM}=SITE;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;
const TYPE={clothes:'Одежда',sites:'Сайты',ads:'Реклама',ai:'ИИ-реклама'};
const SEC=[['Artelique','#ff4a12','#fff6e6'],['Одежда','#1238ff','#ffffff','clothes'],['Сайты','#d6ff1f','#0b0b0b','sites'],['Реклама','#ff5fc4','#1b0014','ads'],['ИИ-реклама','#0c0c10','#ffffff','ai']];
const PAGE={'raboty':2,'obo-mne':1,'kontakty':3};
const paint=i=>{D.style.setProperty('--b',SEC[i][1]);D.style.setProperty('--c',SEC[i][2])};
let G3=null,PM=null,route='',open=null,lastPage='',filter='';
/* ---------- страницы ---------- */
const grid=$('.grid'),f=$('.f');
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a)k in e?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...c);return e};
const fill=()=>{grid.replaceChildren(...W.filter(w=>!filter||w.type===filter).map(w=>el('a',{className:'card',href:'#raboty/'+w.id},el('img',{src:w.img,alt:w.title,loading:'lazy'}),el('span',{},w.title,el('i',{},TYPE[w.type])))));[...f.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===filter))};
[['','Все'],...Object.entries(TYPE).filter(([k])=>W.some(w=>w.type===k))].forEach(([k,n])=>{const b=el('button',{className:'p',onclick(){filter=k;fill()}},n);b.dataset.t=k;f.append(b)});fill();
$('.rows').append(...[['sites','От идеи до запуска'],['clothes','Вещи и принты'],['ads','Кадры, которые цепляют'],['ai','Съёмка без съёмок']].map(([k,t])=>el('a',{href:'#raboty',onclick(){filter=k;fill()}},TYPE[k],el('small',{},t))));
$('.links').append(...(TG?[el('a',{href:'https://t.me/'+TG,rel:'me noopener',target:'_blank'},'Telegram')]:[]),...(EM?[el('a',{href:'mailto:'+EM},'Почта')]:[]),...(TG||EM?[]:[el('p',{},'Контакты скоро будут здесь')]));
// при быстрой прокрутке сетка наклоняется, как лист на ветру
let sy=0,sv=0;const rp=$('#raboty');
const tilt=()=>{if(rp.hidden)sv=sy=0;else if(!calm){const y=rp.scrollTop;sv+=((y-sy)-sv)*.2;sy=y;grid.style.transform=Math.abs(sv)<.05?'':`rotateX(${Math.max(-16,Math.min(16,-sv*.28))}deg) scaleY(${1+Math.min(.12,Math.abs(sv)*.0022)})`;grid.style.transformOrigin=`50% ${y+innerHeight*.35}px`}requestAnimationFrame(tilt)};tilt();
/* ---------- маршруты ---------- */
const show=w=>{open=w;$('#ot').textContent=TYPE[w.type];$('#oh').textContent=w.title;$('#od').textContent=w.text||'';$('#od').hidden=!w.text;const o=$('#one');o.hidden=true;o.offsetWidth;o.hidden=false;const im=$('#one img'),v=$('#one video');im.src=w.img;im.alt=w.title;v.pause();v.hidden=!w.video;if(w.video){v.src=w.video;v.play().catch(()=>{})}else v.removeAttribute('src')};
const hideOne=()=>{open=null;$('#one').hidden=true;$('#one video').pause()};
let dir=1;
const go=()=>{const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('/');const was=route;route=h;const w=b&&W.find(x=>x.id===b);
  for(const id in PAGE)$('#'+id).hidden=w||id!==a;
  document.querySelectorAll('header nav a').forEach(x=>x.toggleAttribute('aria-current',x.hash==='#'+a));
  D.classList.toggle('view',!!w);D.classList.toggle('pg',!w&&a in PAGE);
  if(w){const n=SEC.findIndex(s=>s[3]===w.type);paint(n);show(w);if(G3)G3.open(w,n,dir);document.title=w.title+' | Artelique'}
  else{hideOne();if(G3)G3.close();if(a in PAGE){lastPage=a;paint(PAGE[a]);if(G3)G3.page(PAGE[a]);if(was.split('/')[0]!==a||!was)$('#'+a).scrollTop=0;document.title=$('#'+a+' h2').textContent+' | Artelique'}else{lastPage='';if(G3)G3.home();else if(D.classList.contains('nogl'))location.hash='raboty';document.title='Artelique: Влад, дизайнер сайтов, одежды и рекламы'}}
  dir=1};
const step=d=>{const L=W;dir=d;location.hash='raboty/'+L[mod(L.indexOf(open)+d,L.length)].id};
const back=()=>{location.hash=lastPage};
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);$('#close').onclick=back;addEventListener('hashchange',go);addEventListener('pointermove',e=>PM&&PM(e));
addEventListener('keydown',e=>{if(open){if(e.key==='Escape')back();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}else if(D.classList.contains('pg')&&e.key==='Escape')location.hash=''});
/* ---------- полёт ---------- */
const nogl=()=>{D.classList.add('nogl','on');$('#gl').hidden=true;$('#hint').hidden=true;go()};
const start=async()=>{
 const C=$('#gl');let R;try{R=new T.WebGLRenderer({canvas:C,powerPreference:'high-performance'})}catch(e){return nogl()}
 await Promise.all([document.fonts.load('900 100px F','Ж'),document.fonts.load('900 100px F','A')]).catch(()=>{});
 const pic=async u=>{const i=new Image;i.src=URL.createObjectURL(await(await fetch(u)).blob());await i.decode();return i};
 const im=await Promise.all(W.map(w=>pic(w.img).catch(()=>null)));
 T.ColorManagement.enabled=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.autoClear=false;
 const tex=(i,rep)=>{const t=new T.Texture(i);t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=8;if(rep)t.wrapS=T.RepeatWrapping;t.needsUpdate=true;return t};
 const arts=im.map(i=>i&&tex(i)),asps=im.map(i=>i?i.width/i.height:.75);
 const G={bend:{value:new T.Vector2},time:{value:0},bg:{value:new T.Color},ink:{value:new T.Color},sp:{value:0},quiet:{value:0}};
 const VB='uniform vec2 bend;uniform float time,sp;varying vec2 vU;varying float vD;vec4 view(vec4 p){vec4 v=viewMatrix*p;float d=max(-v.z,0.);vD=d;v.xy+=bend*d*d;return projectionMatrix*v;}';
 const mat=(v,f,u,o={})=>new T.ShaderMaterial({uniforms:{...G,...u},vertexShader:VB+v,fragmentShader:'uniform vec3 bg,ink;uniform float time,sp,quiet;varying vec2 vU;varying float vD;'+f,side:T.DoubleSide,...o});
 const sc=new T.Scene,cam=new T.PerspectiveCamera(78,1,.05,260),items=[],L=78,LEN=L*SEC.length;
 const word=t=>{const c=document.createElement('canvas'),x=c.getContext('2d'),F='900 420px F';t=t.toUpperCase();x.font=F;const w=x.measureText(t).width+40;c.width=Math.min(4096,w);c.height=400;x.scale(c.width/w,1);x.font=F;x.fillStyle='#fff';x.fillText(t,20,345);return{t:tex(c),a:w/400}};
 const wg=new T.PlaneGeometry(1,1,60,8);
 SEC.forEach((s,i)=>{const w=word(s[0]);for(let k=0;k<3;k++){const m=new T.Mesh(wg,mat('uniform float k;void main(){vU=uv;vec4 p=modelMatrix*vec4(position,1.);p.z+=sin(position.x*5.+time*3.)*1.1;p.y+=sin(position.x*4.+time*2.+k)*.5;gl_Position=view(p);}',
  'uniform sampler2D m;uniform float k;uniform vec3 col;void main(){float a=smoothstep(.35,.65,texture2D(m,vU).a);if(k>0.)a*=step(.5,fract(vU.y*22.-time*(1.+k)))*.9;a*=smoothstep(.2,2.5,vD)*(1.-smoothstep(62.,96.,vD))*(1.-quiet);if(a<.02)discard;gl_FragColor=vec4(col,a);}',
  {m:{value:w.t},k:{value:k},col:{value:new T.Color(s[2])}},{transparent:true,depthWrite:false}));m.userData={z:i*L+20+k*3.2,w:w.a,word:1,k};items.push(m);sc.add(m)}});
 const pg=new T.PlaneGeometry(1,1,20,20),PF='uniform sampler2D m;uniform float hot;void main(){vec3 c=texture2D(m,vU).rgb;c=mix(c,bg,smoothstep(34.,92.,vD));if(!gl_FrontFacing)c=mix(ink,c,.25);c+=hot*.08;gl_FragColor=vec4(c,1.);}';
 let n=0;const pans=[];
 SEC.forEach((s,i)=>{const own=W.map((w,j)=>j).filter(j=>arts[j]&&(!s[3]||W[j].type===s[3])),all=W.map((w,j)=>j).filter(j=>arts[j]);if(!all.length)return;
  for(let k=0;k<11;k++,n++){const pool=own.length&&k%3!==2?own:all,j=pool[(k+i)%pool.length],h=(5.4+n%4)*1.22,m=new T.Mesh(pg,mat('uniform float ph;void main(){vU=uv;vec3 q=position;q.z+=(q.x*q.x*.95+sin(q.y*5.+time*3.+ph)*.07)*(1.+sp);gl_Position=view(modelMatrix*vec4(q,1.));}',PF,{m:{value:arts[j]},ph:{value:n},hot:{value:0}}));
   const a=Math.min(asps[j],1.5),hh=a>1?h/a:h;m.scale.set(hh*asps[j],hh,h*.8);m.userData={z:i*L+30+k*5.4,a:n*2.399963,r:4.6+(n%3)*1.15,n,j};items.push(m);pans.push(m);sc.add(m)}});
 const tape=t=>{const c=document.createElement('canvas'),x=c.getContext('2d'),F='900 200px F';x.font=F;t=t.toUpperCase()+'  ';const w=x.measureText(t).width;c.width=2048;c.height=160;x.scale(2048/w,1);x.font=F;x.fillStyle='#fff';x.fillText(t,0,150);return{t:tex(c,1),a:w/160}};
 const tg=new T.PlaneGeometry(1,1,160,6),tapes=['Одежда','Сайты','Реклама','ИИ','Дизайн','Artelique'].map((t,i)=>{const q=tape((t+' ').repeat(t.length>6?2:3).trim());
  const m=new T.Mesh(tg,mat(`uniform float an,rl,off;void main(){float z=uv.x*130.;float A=an+uv.y*.28+z*.022+time*.12*(rl>.5?1.:-1.);vU=vec2((z+off)/${(q.a*2.63).toFixed(3)},uv.y);gl_Position=view(vec4(cos(A)*9.4,sin(A)*9.4,-z+4.,1.));}`,
   'uniform sampler2D m;uniform float fil;void main(){float a=smoothstep(.35,.65,texture2D(m,vU).a);if(fil>.5)a=1.-a;a*=(1.-smoothstep(40.,112.,vD))*(1.-quiet*.91);if(a<.02)discard;gl_FragColor=vec4(ink,a);}',
   {m:{value:q.t},an:{value:i/6*6.283},rl:{value:i%2},off:{value:0},fil:{value:i%3===0?1:0}},{transparent:true,depthWrite:false}));m.frustumCulled=false;sc.add(m);return m});
 const N=520,sg=new T.InstancedBufferGeometry;sg.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));sg.setIndex([0,1,2,0,2,3]);const sd=new Float32Array(N*3);for(let i=0;i<N;i++){sd[i*3]=Math.random()*6.283;sd[i*3+1]=2.4+Math.random()*6.4;sd[i*3+2]=Math.random()*110}sg.setAttribute('sd',new T.InstancedBufferAttribute(sd,3));
 const cz={value:0},st=new T.Mesh(sg,mat('attribute vec3 sd;uniform float cz;void main(){vU=position.xy;float z=-110.+mod(sd.z+cz,112.);float l=.5+sp*13.;vec2 d=vec2(cos(sd.x),sin(sd.x));gl_Position=view(vec4(d*sd.y+vec2(-d.y,d.x)*position.x*.035,z-position.y*l,1.));}','void main(){gl_FragColor=vec4(ink,(1.-smoothstep(30.,100.,vD))*.75);}',{cz},{transparent:true,depthWrite:false}));st.frustumCulled=false;sc.add(st);
 // Пойманная работа: вылетает из тоннеля и встаёт перед зрителем
 const heroes=[0,1].map(()=>{const m=new T.Mesh(pg,new T.ShaderMaterial({uniforms:{m:{value:null},time:G.time,w:{value:0}},side:T.DoubleSide,depthTest:false,transparent:true,vertexShader:'uniform float time,w;varying vec2 u;varying vec3 n;void main(){u=uv;vec3 q=position;q.z+=(q.x*q.x*.95+sin(q.y*5.+time*3.)*.07)*w+sin(q.x*3.+time*1.4)*.012;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(q,1.);}',fragmentShader:'uniform sampler2D m;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(m,u).rgb,1.);}'}));m.renderOrder=50;m.frustumCulled=false;m.visible=false;cam.add(m);return m});sc.add(cam);
 let H=heroes[0],hs=null,out=null,hid=null;
 const rt=new T.WebGLRenderTarget(4,4,{samples:4}),qs=new T.Scene,qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.ShaderMaterial({uniforms:{m:{value:rt.texture},k:{value:0},c:{value:new T.Vector2(.5,.5)},t:{value:0},fl:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D m;uniform float k,t,fl;uniform vec2 c;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54);}void main(){vec3 o=vec3(0.);float j=h(gl_FragCoord.xy+t);if(k<.004)o=texture2D(m,u).rgb;else{vec2 d=u-c;d*=1.+dot(d,d)*.25*k;for(int i=0;i<14;i++){float f=(float(i)+j)/14.;vec2 q=d*(1.-f*k*.34*smoothstep(0.,.5,length(u-c)));float a=.014*k;o+=vec3(texture2D(m,c+q*(1.+a)).r,texture2D(m,c+q).g,texture2D(m,c+q*(1.-a)).b);}o/=14.;}o=mix(o,vec3(1.),fl);o+=(j-.5)*.025;gl_FragColor=vec4(o,1.);}'});qs.add(new T.Mesh(new T.PlaneGeometry(2,2),qm));
 let q=1,asp=1;const size=()=>{const d=Math.min(devicePixelRatio||1,1.75)*q;R.setPixelRatio(d);R.setSize(innerWidth,innerHeight,false);rt.setSize(innerWidth*d,innerHeight*d);asp=innerWidth/innerHeight;cam.aspect=asp;for(const m of items){const u=m.userData;if(u.word){const w=Math.min(asp>1?15:6.4,u.w*6.4)*(1+u.k*.16);m.scale.set(w,Math.max(w/u.w,asp>1?0:3.4),1)}}};size();addEventListener('resize',size);
 const bgs=SEC.map(s=>new T.Color(s[1])),ink=SEC.map(s=>new T.Color(s[2]));
 /* управление */
 let rx=0,ry=0,x=0,y=0,imp=0,down=0,ddx=0,moved=0,hover=null,mx=-1,my=-1,last=0,warp=0;
 const at=e=>{mx=e.clientX;my=e.clientY;rx=mx/innerWidth*2-1;ry=1-my/innerHeight*2;last=performance.now()};
 PM=e=>{if(D.classList.contains('pg')){rx=e.clientX/innerWidth*2-1;ry=1-e.clientY/innerHeight*2;last=performance.now()}};const heads=document.querySelectorAll('.page h2');const live=()=>!D.classList.contains('pg')&&!open;
 C.addEventListener('wheel',e=>{e.preventDefault();if(live())imp+=Math.max(-160,Math.min(160,e.deltaY*(e.deltaMode?30:1)))*.16},{passive:false});
 C.addEventListener('pointerdown',e=>{at(e);down=performance.now();moved=0;ddx=mx;try{C.setPointerCapture(e.pointerId)}catch{}});
 C.addEventListener('pointermove',e=>{if(down){moved+=Math.abs(e.clientX-mx)+Math.abs(e.clientY-my);if(e.pointerType!=='mouse'&&live())imp+=(my-e.clientY)*.35}at(e)});
 C.addEventListener('pointerup',e=>{at(e);const s=performance.now()-down;down=0;if(s<280&&moved<14){if(open)return back();const p=pick();if(p){hid=p;location.hash='raboty/'+W[p.userData.j].id}}if(e.pointerType!=='mouse'){mx=-1}});
 C.addEventListener('pointercancel',()=>down=0);C.addEventListener('pointerleave',()=>{mx=-1});
 addEventListener('keydown',e=>{if(!live()||e.target.closest('a,button'))return;const k={ArrowDown:40,ArrowRight:40,PageDown:70,' ':70,ArrowUp:-40,ArrowLeft:-40,PageUp:-70}[e.key];if(k){e.preventDefault();imp+=k}});
 // попадание по листу считаем с тем же изгибом тоннеля, что и в шейдере
 const v=new T.Vector3,cs=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
 const pick=()=>{if(mx<0)return null;const X=mx/innerWidth*2-1,Y=1-my/innerHeight*2;let best=null,bd=60;for(const m of pans){const d=-m.position.z;if(!m.visible||d<1.2||d>bd)continue;let ok=1,s0=0;const P=[];for(const[a,b]of cs){v.set(a,b,.2).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse);const e=-v.z;if(e<.2){ok=0;break}v.x+=G.bend.value.x*e*e;v.y+=G.bend.value.y*e*e;v.applyMatrix4(cam.projectionMatrix);P.push([v.x,v.y])}if(!ok)continue;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=(b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]);if(!s0)s0=Math.sign(c);else if(Math.sign(c)!==s0){ok=0;break}}if(ok){best=m;bd=d}}return best};
 const tip=$('#tip'),lab=$('#sec'),hint=$('#hint');hint.textContent=touch||innerWidth<760?'Зажмите и летите':'Зажмите и летите. Работу можно поймать';
 let z=2,V=60,sec=-1,fl=0,acc=0,cnt=0,roll=0,op=0,t=0,p=performance.now(),force=-1;
 const cur=()=>mod(Math.floor(mod(z-20,LEN)/L),5);
 const home=()=>{force=-1;sec=-1;if(D.classList.contains('on'))warp=1},page=i=>{force=i;warp=1};
 G3={home,page,close(){force=-1;sec=-1;if(hs){out={m:H,t:0,s:1};hs=null}hid=null},
  open(w,i,d){force=i;const j=W.indexOf(w);if(!arts[j])return;if(hs){out={m:H,t:0,s:d};H=heroes[H===heroes[0]?1:0]}out&&out.m===H&&(out=null);
   H.material.uniforms.m.value=arts[j];H.visible=true;let P=new T.Vector3(d*3,-2,d>0?-70:3),Q=new T.Euler(.6,-d*1.2,.5),S=new T.Vector3(5*asps[j],5,4);
   if(hid&&hid.userData.j===j){const m=hid,e=-m.position.z;const mt=new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld),qt=new T.Quaternion;mt.decompose(P,qt,S);P.x+=G.bend.value.x*e*e;P.y+=G.bend.value.y*e*e;Q=new T.Euler().setFromQuaternion(qt);m.userData.off=z}hid=null;
   hs={t:0,P,Q,S,a:asps[j],v:w.video}}};
 const ease=k=>k<0?0:k>1?1:1-Math.pow(1-k,4);
 const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-p)/1000);p=now;
  t+=dt;acc+=dt;if(++cnt===50){if(acc/50>.024&&q>.5){q*=.82;size()}acc=cnt=0}
  const idle=now-last>2500&&(touch||mx<0),f=1-Math.exp(-dt*6);if(idle){rx=Math.sin(t*.5)*.5;ry=Math.sin(t*.83+1)*.4}x+=(rx-x)*f;y+=(ry-y)*f;
  const pg=D.classList.contains('pg');op+=((open||pg?1:0)-op)*(1-Math.exp(-dt*5));warp*=Math.exp(-dt*2.2);
  const hold=down&&now-down>180&&live()?1:0;imp*=Math.exp(-dt*2.4);
  const want=open?5:pg?(calm?4:13)+warp*90+Math.min(60,Math.abs(sv)*1.6):(calm?6:15)+hold*66+imp+warp*90;V+=(want-V)*(1-Math.exp(-dt*(open?5:3.4)));z+=V*dt;const sp=Math.min(1.25,Math.abs(V)/80);
  G.time.value=t;G.sp.value=sp;G.quiet.value=op;cz.value=mod(z,112);
  const k=force>=0?force:cur();if(k!==sec){if(sec>=0&&!calm&&!open)fl=.55;sec=k;lab.textContent=SEC[k][0];if(!D.classList.contains('pg'))paint(k)}
  G.bg.value.lerp(bgs[k],open?1-Math.exp(-dt*12):1);G.ink.value.copy(ink[k]);fl*=Math.exp(-dt*7);
  const bx=Math.sin(z*.021)*.0034+Math.sin(z*.0093)*.0022,by=Math.cos(z*.017)*.0028,o=1-op;G.bend.value.set(bx-x*.0014,by-y*.0011);
  roll+=((-bx*95-x*.22)*o-roll)*(1-Math.exp(-dt*3));cam.position.set(x*1.7*o,y*1.2*o,0);cam.rotation.set((y*.10+by*18)*o,(-x*.12-bx*18)*o,roll);cam.fov=(asp>1?72:92)+sp*34*(calm?.3:1);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  for(const m of items){const u=m.userData;let d=mod(u.z-z+8,LEN)-8;m.visible=d<115;if(!m.visible)continue;if(u.word){m.position.set(0,0,-d);m.rotation.z=Math.sin(t*.6+u.k*.4)*.05}
   else{if(pg){m.visible=false;continue}if(u.off!==undefined){if(Math.abs(z-u.off)>90||(!open&&!out))u.off=undefined;else{m.visible=false;continue}}
    const a=u.a+t*.10+z*.004,r=u.r+(asp<1?-.9:.6)+op*3.5;m.position.set(Math.cos(a)*r,Math.sin(a)*r,-d);m.rotation.set(-Math.sin(a)*.5+Math.sin(t+u.n)*.1,Math.cos(a)*.62,Math.sin(t*.7+u.n)*.16)}}
  for(const m of tapes)m.material.uniforms.off.value=z*1.35;
  const vh=2*6*Math.tan(cam.fov*Math.PI/360),vw=vh*asp;
  if(pg&&!calm)for(const h of heads)h.style.transform=`rotateX(${y*14}deg) rotateY(${x*11}deg) translateZ(${warp*260}px)`;
  if(hs){hs.t+=dt/(calm?.01:.95);const e=ease(hs.t),tall=asp<1,mw=vw*(tall?.86:.48),mh=vh*(tall?.50:.76),h=Math.min(mh,mw/hs.a),X=tall?0:-vw*.19,Y=tall?vh*.17:-vh*.02,s=hs.S;
   H.position.set(hs.P.x+(X-hs.P.x)*e,hs.P.y+(Y-hs.P.y)*e,hs.P.z+(-6-hs.P.z)*e);H.scale.set(s.x+(h*hs.a-s.x)*e,s.y+(h-s.y)*e,s.z+(h-s.z)*e);H.rotation.set(hs.Q.x*(1-e)-y*.22*e,hs.Q.y*(1-e)+(x*.42+.10)*e,hs.Q.z*(1-e));H.material.uniforms.w.value=1-e*.9;
   if(hs.v){const vd=$('#one video'),S=innerHeight/vh,w=h*hs.a*S,hh=h*S;vd.style.cssText=`left:${innerWidth/2+X*S-w/2}px;top:${innerHeight/2-Y*S-hh/2}px;width:${w}px;height:${hh}px;opacity:${e>.98?1:0}`}}
  if(out){out.t+=dt/.55;const m=out.m,e=out.t*out.t;if(out.s>0){m.position.z=-6+e*7;m.position.x-=dt*6*e;m.rotation.z-=dt*2.4*e}else{m.position.z=-6-e*70;m.rotation.y+=dt*4*e}m.material.uniforms.w.value=Math.min(1.6,e*2);if(out.t>=1){m.visible=false;out=null}}
  if(mx>=0&&!touch&&live()&&!hold){const h=pick();if(h!==hover){if(hover)hover.material.uniforms.hot.value=0;hover=h;if(h)h.material.uniforms.hot.value=1;tip.style.visibility=h?'visible':'hidden';C.style.cursor=h?'pointer':'';if(h)tip.textContent=W[h.userData.j].title}tip.style.transform=`translate(${mx+18}px,${my+14}px)`}else if(hover){hover.material.uniforms.hot.value=0;hover=null;tip.style.visibility='hidden';C.style.cursor=''}
  R.setRenderTarget(rt);R.setClearColor(G.bg.value,1);R.clear();R.render(sc,cam);R.setRenderTarget(null);const u=qm.uniforms;u.k.value=calm?0:Math.max(0,sp-.2)*(1-op);u.t.value=mod(t,10);u.c.value.set(.5+bx*20*o,.5+by*20*o);u.fl.value=fl;R.render(qs,qc)};
 G.bg.value.copy(bgs[0]);D.classList.add('on');if(!calm)V=90;go();requestAnimationFrame(frame);window.FL={set z(a){z=a},get z(){return z},pans,W,get s(){return{V,op,q}}}};
paint(0);go();if(T)start().catch(e=>{console.error(e);nogl()});else nogl();
})();
