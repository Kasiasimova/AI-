import * as THREE from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import pops from './pops.json';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/* ───────── НАСТРОЙКИ: меняйте здесь ─────────
 Устройство для каждой системы по порядку:
 L ноутбук, M монитор, T планшет, V планшет вертикально, P телефон, K касса */
const KIND=['L','M','L','T','K','T','P','L','P','P','T','M','L','V','T','V','M','M','L','T'];
// Первый экран: какие устройства парят вокруг портрета. [номер, x, y, z, поворот, наклон, размер]
const HERO=[[1,2.55,-1.05,.7,-.6,.1,.62],[7,-2.05,-.85,.75,.5,.06,.74],[18,2.75,1.0,-1.5,-.5,.08,.66],[10,-2.1,1.25,-1.1,.45,-.08,.7]];
const HERO_PHONE=[[1,1.35,-1.35,.8,-.55,.1,.42],[7,-1.35,-1.05,.7,.45,.06,.52],[18,1.45,1.25,-1.6,-.4,.1,.5],[10,-1.4,1.15,-1,.4,-.08,.5]];
// Экран «Какой сайт я могу сделать»: пять форматов вместе
const SITES=[[3,.35,.75,-.7,-.35,.06,.86],[19,-1.0,-.75,.15,.3,.06,.62],[10,1.75,-.75,1,-.4,.05,.72],[16,2.05,1.1,-1.9,-.5,.04,.6],[7,.55,-1.0,1.25,-.2,.05,.6]];

// Картинки лежат в public/3d: s экран, b фон, c карточки (c1_ky, c1_en на других языках)
const nums=Array.from({length:20},(_,i)=>i+1),cardsOf=l=>nums.map(i=>`/3d/c${i}${l==='ru'?'':'_'+l}.webp`);
const ART={screens:nums.map(i=>`/3d/s${i}.webp`),places:nums.map(i=>`/3d/b${i}.webp`),cards:{ru:cardsOf('ru'),ky:cardsOf('ky'),en:cardsOf('en')},room:'/3d/room.jpg',pops};

const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=t=>t*t*(3-2*t);
const phone=()=>innerWidth<=760;
const canvas=document.getElementById('stage');
let lang=document.documentElement.lang;
addEventListener('sitelang',()=>{lang=document.documentElement.lang;devices.forEach(v=>v.lang())});
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true})}catch{canvas.remove();throw new Error('WebGL недоступен: показываем страницу без 3D')}
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,80);

/* ───────── Студийный свет: светящиеся панели, которые отражаются в металле и стекле ───────── */
const dome=new THREE.Mesh(new THREE.SphereGeometry(30,48,24),new THREE.MeshBasicMaterial({color:'#12264f',side:THREE.BackSide}));
const lightRoom=()=>{const room=new THREE.Scene(),panel=(w,h,x,y,z,c,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
 room.background=new THREE.Color('#12264f');room.add(dome);
 panel(9,5,0,9,2,'#ffffff',7);panel(3,10,-10,2,4,'#bcd4ff',5);panel(4,9,10,3,-1,'#ffb58a',7);panel(8,2,2,-9,4,'#3d6fc4',2);panel(2,7,5,3,10,'#ffffff',3);
 const gen=new THREE.PMREMGenerator(renderer),old=scene.environment;scene.environment=gen.fromScene(room,.012).texture;old?.dispose();gen.dispose();scene.environmentIntensity=.95};
lightRoom();
const key=new THREE.DirectionalLight('#fff4ea',1.6);key.position.set(3,6,7);scene.add(key);
const rim=new THREE.DirectionalLight('#ffa877',2.4);rim.position.set(8,4,-5);scene.add(rim);

/* ───────── Материалы и детали ───────── */
const std=(color,metalness,roughness,more)=>new THREE.MeshPhysicalMaterial({color,metalness,roughness,...more});
const alu=std('#c5c9d1',1,.3),titan=std('#8b8d93',1,.27),black=std('#0a0b0e',.1,.25,{clearcoat:.6}),keyM=std('#17181c',.1,.55),white=std('#eceef2',.05,.35,{clearcoat:.4}),paper=std('#ffffff',0,.9),legM=new THREE.MeshBasicMaterial({transparent:true,color:'#cfd3dc',depthWrite:false}),lensM=std('#05060a',.2,.05,{clearcoat:1});
// блик на стекле: чёрная плёнка, от которой видно только отражение
const gloss=std('#000000',0,.06,{transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,envMapIntensity:.42});
const rr=(w,h,r,cx=0,cy=0,path=new THREE.Shape())=>{const a=w/2,b=h/2;path.moveTo(cx-a+r,cy-b);path.lineTo(cx+a-r,cy-b);path.absarc(cx+a-r,cy-b+r,r,-Math.PI/2,0);path.lineTo(cx+a,cy+b-r);path.absarc(cx+a-r,cy+b-r,r,0,Math.PI/2);path.lineTo(cx-a+r,cy+b);path.absarc(cx-a+r,cy+b-r,r,Math.PI/2,Math.PI);path.lineTo(cx-a,cy-b+r);path.absarc(cx-a+r,cy-b+r,r,Math.PI,Math.PI*1.5);return path};
// плита со скруглёнными углами и фаской; лицевая сторона на z = 0
const slab=(w,h,d,r,bev=.012)=>{const g=new THREE.ExtrudeGeometry(rr(w-bev*2,h-bev*2,Math.max(.005,r-bev)),{depth:d-bev*2,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:14});g.translate(0,0,-d+bev);return g};
// кусок картинки экрана со скруглёнными углами; u,v,uw,vh в долях экрана от левого верхнего угла
const cut=(W,H,u=0,v=0,uw=1,vh=1,r=.02)=>{const w=uw*W,h=vh*H,g=new THREE.ShapeGeometry(rr(w,h,Math.min(r,h/2-.001)),10),p=g.attributes.position,q=g.attributes.uv;for(let i=0;i<p.count;i++)q.setXY(i,u+(p.getX(i)/w+.5)*uw,1-v-vh+(p.getY(i)/h+.5)*vh);return g};
const box=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z),cyl=(r,h,x,y,z)=>new THREE.CylinderGeometry(r,r,h,32).rotateX(Math.PI/2).translate(x,y,z);
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
const DIM={L:[2.6,1.625,.03],M:[3,1.6875,.02],T:[2.28,1.71,.05],V:[1.71,2.28,.05],P:[.98,2.038,.12],K:[2.0,1.5,.03]};
const SHARE={
 P:{body:slab(1.07,2.13,.1,.17,.02),face:slab(1.045,2.105,.012,.158,.004),island:slab(.27,.075,.004,.037,.001),side:mergeGeometries([box(.012,.26,.035,.54,.35,-.05),box(.012,.15,.035,-.54,.5,-.05),box(.012,.15,.035,-.54,.28,-.05)]),bump:slab(.46,.48,.04,.12),eyes:mergeGeometries([cyl(.09,.03,-.1,.1,0),cyl(.09,.03,-.1,-.11,0),cyl(.09,.03,.11,0,0)])},
 T:{body:slab(2.46,1.89,.075,.13,.02),face:slab(2.43,1.86,.01,.12,.003)},
 M:{body:slab(3.1,1.79,.07,.05,.015),face:slab(3.08,1.77,.01,.045,.003),neck:slab(.42,1.1,.05,.02),foot:slab(1.15,.75,.035,.06)},
 L:{lid:slab(2.76,1.8,.045,.09,.012),face:slab(2.73,1.77,.008,.08,.002),base:slab(2.76,1.86,.075,.09,.02),well:slab(2.36,.86,.006,.04,.002),pad:slab(1.0,.6,.004,.04,.001),hinge:new THREE.CylinderGeometry(.032,.032,2.1,20).rotateZ(Math.PI/2),
  keys:(()=>{const a=[];for(let r=0;r<5;r++){const n=r==4?9:14,w=2.28;for(let c=0;c<n;c++){let kw=w/14-.022,x=-w/2+(c+.5)*w/14;if(r==4){kw=c==4?w*5/14-.022:w/14-.022;x=c<4?-w/2+(c+.5)*w/14:c==4?-w/2+6.5*w/14:-w/2+(c+4.5)*w/14}a.push(box(kw,.132,.016,x,.33-r*.16,.008))}}return mergeGeometries(a)})()},
 K:{body:slab(2.14,1.64,.09,.08,.02),face:slab(2.11,1.61,.01,.07,.003),neck:slab(.7,.9,.09,.05),foot:slab(1.5,1.15,.09,.12),printer:slab(.82,.8,.72,.1,.03),slot:box(.6,.02,.07,0,0,0),paper:box(.52,.62,.004,0,.31,0),term:slab(.44,.86,.1,.07,.02),tface:slab(.36,.34,.01,.03,.002),tkeys:mergeGeometries([...Array(12)].map((_,i)=>box(.08,.055,.015,(i%3-1)*.11,-.06-Math.floor(i/3)*.08,.005)))},
};
SHARE.V={body:slab(1.89,2.46,.075,.13,.02),face:slab(1.86,2.43,.01,.12,.003)};
const DOT=new THREE.CircleGeometry(.013,20),STAND={foot:new THREE.CylinderGeometry(.46,.48,.045,56),arm:slab(.2,1.25,.035,.06)};
const FLOOR=-1.15,LOW={L:-1.005,M:-1.175,K:-.99,T:-1.09,P:-1.2,V:-1.36}; // нижняя точка устройства, чтобы оно стояло на столе
// буквы на клавишах ноутбука
{const c=document.createElement('canvas');c.width=1140;c.height=400;const x=c.getContext('2d');x.fillStyle='#fff';x.font='600 26px sans-serif';x.textAlign='center';x.textBaseline='middle';['ё1234567890-=⌫','⇥йцукенгшщзхъ\\','⇪фывапролджэ↵ ','⇧ячсмитьбю.↑⇧ '].forEach((r,j)=>[...r].forEach((k,i)=>x.fillText(k,(i+.5)*1140/14,40+j*80)));const t=new THREE.CanvasTexture(c);t.anisotropy=8;legM.map=t}
const LEG=new THREE.PlaneGeometry(2.28,.8);
const shadowTex=(()=>{const n=64,a=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const e=v=>smooth(clamp((1-Math.abs(v/(n-1)*2-1))/.75));a.fill(255*e(x)*e(y),(y*n+x)*4,(y*n+x)*4+4)}const t=new THREE.DataTexture(a,n,n);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
const loader=new THREE.TextureLoader();
const devices=KIND.map((k,i)=>{
 const root=new THREE.Group(),S=SHARE[k],[W,H,R]=DIM[k],pic=new THREE.MeshBasicMaterial({color:'#0b1020',toneMapped:false});
 let host=root;const dev={k,root,pic,pops:[]};
 if(k==='L'){
  const lid=new THREE.Group();host=new THREE.Group();host.position.set(0,.9,.0);lid.add(host);lid.position.set(0,-.9,-.9);root.add(lid);dev.lid=lid;
  add(host,S.lid,alu);add(host,S.face,black,0,0,.007);
  const base=new THREE.Group();base.rotation.x=-Math.PI/2;base.position.set(0,-.93,.03);root.add(base);
  add(base,S.base,alu);add(base,S.well,black,0,.38,.003);add(base,S.keys,keyM,0,.38,.003);add(base,LEG,legM,0,.39,.0205);add(base,S.pad,titan,0,-.5,.003);add(root,S.hinge,black,0,-.91,-.89);
 }else if(k==='P'){add(root,S.body,titan);add(root,S.face,black,0,0,.006);add(root,S.side,titan);const b=add(root,S.bump,titan,-.25,.75,-.1);b.rotation.y=Math.PI;const e=add(root,S.eyes,lensM,-.25,.75,-.15);e.rotation.y=Math.PI}
 else if(k==='T'||k==='V'){add(root,S.body,titan);add(root,S.face,black,0,0,.005)}
 else if(k==='M'){host=new THREE.Group();host.position.y=.3;root.add(host);add(host,S.body,alu);add(host,S.face,black,0,0,.005);add(root,S.neck,alu,0,-.62,-.1);const f=add(root,S.foot,alu,0,-1.14,-.08);f.rotation.x=-Math.PI/2}
 else{host=new THREE.Group();host.position.set(-.3,.28,0);host.rotation.x=-.2;root.add(host);add(host,S.body,white);add(host,S.face,black,0,0,.005);const n=add(root,S.neck,white,-.3,-.55,-.28);n.rotation.x=-.32;const f=add(root,S.foot,white,-.3,-.9,-.15);f.rotation.x=-Math.PI/2;
  const pr=new THREE.Group();pr.position.set(1.32,-.58,.1);root.add(pr);add(pr,S.printer,white);const s=add(pr,S.slot,black,0,.4,-.28);const pp=add(pr,S.paper,paper,0,.38,-.28);pp.rotation.x=-.12;
  const t=new THREE.Group();t.position.set(.72,-.72,.62);t.rotation.set(-1.0,0,0);root.add(t);add(t,S.term,black);add(t,S.tface,new THREE.MeshBasicMaterial({color:'#8fd0ff'}),0,.2,.008);add(t,S.tkeys,white)}
add(host,cut(W,H,0,0,1,1,R),pic,0,0,.0105);
 if(k==='P')add(host,S.island,black,0,.93,.016);else add(host,DOT,lensM,0,H/2+(k==='T'||k==='V'?.045:.04),.0108);
 add(host,cut(W,H,0,0,1,1,R),gloss,0,0,.0125);
 if('TPV'.includes(k)){const st=new THREE.Group(),y=LOW[k];st.add(new THREE.Mesh(STAND.foot,alu));st.children[0].position.set(0,y+.0225,-.12);const a=add(st,STAND.arm,alu,0,y+.62,-.2);a.rotation.x=-.12;root.add(st);dev.stand=st}
 // тень от устройства на столе
 const [sw,sd]={L:[3.7,3],M:[1.9,1.4],K:[3.3,1.9],T:[1.7,1.5],P:[1.6,1.5],V:[1.7,1.5]}[k];
 dev.shade=new THREE.Mesh(new THREE.PlaneGeometry(sw,sd),new THREE.MeshBasicMaterial({color:'#01030a',alphaMap:shadowTex,transparent:true,opacity:0,depthWrite:false}));dev.shade.rotation.x=-Math.PI/2;dev.shade.renderOrder=-1;scene.add(dev.shade);
 // карточки, которые вылетают из экрана: [центр u, v, ширина, пропорция, скругление, место в картинке]
 const cards=new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false});
 ART.pops[i].forEach(([cu,cv,cw,ar,r,u,v,uw,vh],n)=>{
  const w=cw*W,h=w*ar,rad=Math.max(.02,r*w),g=new THREE.Group();host.add(g);
  const sh=add(g,new THREE.PlaneGeometry(w*1.5+.25,h*1.5+.25),new THREE.MeshBasicMaterial({color:'#030a1e',alphaMap:shadowTex,transparent:true,opacity:0,depthWrite:false}));
  const geo=new THREE.ShapeGeometry(rr(w,h,Math.min(rad,h/2-.001)),10),p=geo.attributes.position,q=geo.attributes.uv;for(let a=0;a<p.count;a++)q.setXY(a,u+(p.getX(a)/w+.5)*uw,1-v-vh+(p.getY(a)/h+.5)*vh);
  const card=new THREE.Group();g.add(card);card.add(new THREE.Mesh(geo,cards),new THREE.Mesh(slab(w,h,.022,Math.min(rad,h/2-.001),.004),white));card.children[0].position.z=.0015;card.children[1].position.z=0;
  dev.pops.push({card,sh,g,x:(cu-.5)*W,y:(.5-cv)*H,z:.24+n*.14,late:n*.18});
 });
 dev.load=()=>{dev.load=0;const get=(src,m)=>loader.load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();m.map=t;m.color.set('#fff');m.needsUpdate=true;ask()});get(ART.screens[i],pic);dev.lang()};
 dev.lang=()=>{const want=ART.cards[lang][i];loader.load(want,t=>{if(want!==ART.cards[lang][i])return t.dispose();t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();cards.map?.dispose();cards.map=t;cards.needsUpdate=true;ask()})};dev.load();
 scene.add(root);return dev;
});

loader.load(ART.room,t=>{t.colorSpace=THREE.SRGBColorSpace;t.mapping=THREE.UVMapping;dome.material.map=t;dome.material.color.setScalar(1.5);dome.material.needsUpdate=true;dome.rotation.y=2.2;lightRoom();ask()});

/* ───────── Место действия: размытая фотография услуги сзади и полированный стол ───────── */
const flat=new THREE.DataTexture(new Uint8Array([9,22,52,255]),1,1);flat.colorSpace=THREE.SRGBColorSpace;flat.needsUpdate=true;
const places=ART.places.map(src=>{const o={t:flat,a:1.5};loader.load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;o.t=t;o.a=t.image.width/t.image.height;ask()});return o});
const backdropM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:flat},b:{value:flat},aa:{value:1.5},ab:{value:1.5},asp:{value:1.5},k:{value:0},o:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D a,b;uniform float aa,ab,asp,k,o;
 vec2 fit(float t){vec2 q=v-.5;if(asp>t)q.y*=t/asp;else q.x*=asp/t;return q*.96+.5;}
 void main(){vec3 c=mix(texture2D(a,fit(aa)).rgb,texture2D(b,fit(ab)).rgb,k);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.92);c=c/(1.+c*.9)*.62;c=mix(c,c*vec3(.55,.75,1.25),.45);
 float e=distance(v,vec2(.5,.52));c*=1.-.55*smoothstep(.2,.75,e);gl_FragColor=vec4(c,o);
 #include <colorspace_fragment>
 }`});
const backdropMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),backdropM);backdropMesh.renderOrder=-5;scene.add(backdropMesh);
const table=new Reflector(new THREE.PlaneGeometry(40,16),{textureWidth:phone()?384:768,textureHeight:phone()?384:512,multisample:0,clipBias:.002,shader:{name:'Table',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},o:{value:0}},
 vertexShader:'uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float o;varying vec4 q;varying vec3 w;
 float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 u=q.xy/q.w;vec3 s=vec3(0.);float t=0.;float r=.006+.004*clamp(1.-w.z,0.,3.);float j=n(gl_FragCoord.xy)*6.28;
 for(int i=0;i<20;i++){float f=float(i);float a=f*2.4+j;float d=sqrt((f+.5)/20.);vec2 p=u+vec2(cos(a),sin(a)*1.8)*d*r;s+=min(texture2D(tDiffuse,p).rgb,vec3(1.));t+=1.;}
 s/=t;vec3 c=vec3(.006,.012,.03)+s*.42;float far=smoothstep(-7.5,-2.2,w.z);gl_FragColor=vec4(c,o*far);
 #include <colorspace_fragment>
 }`}});
table.rotation.x=-Math.PI/2;table.position.set(0,FLOOR,0);table.material.transparent=true;table.material.depthWrite=false;table.renderOrder=-3;scene.add(table);

/* ───────── Портрет ───────── */
const portrait=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,opacity:0,depthWrite:false}));portrait.renderOrder=1;scene.add(portrait);
loader.load(document.getElementById('me').src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;portrait.material.map=t;portrait.material.needsUpdate=true;portrait.userData.ready=1;ask()});

/* ───────── Расстановка ───────── */
// Что показывать на каждом слайде, написано в index.html: data-f="hero | wall | sites | solo:номер | group:номера"
const sections=[...document.querySelectorAll('.film section')],N=20,LAST=sections.length-1;
const frames=sections.map(x=>{const [set,a='']=x.dataset.f.split(':'),ids=a?a.split(',').map(Number):[];return{set,ids,table:set==='solo'||set==='group'}});
const listed=(list,i)=>list.find(a=>a[0]===i+1);
const seen=z=>2*(camera.position.z-z)*Math.tan(camera.fov*Math.PI/360)*camera.aspect; // ширина видимой области на глубине z
function place(fr,i,d=0){
 const m=phone(),k=KIND[i],set=fr.set;
 if(set==='hero'||set==='sites'){const a=listed(set==='sites'?SITES:m?HERO_PHONE:HERO,i);
  if(a){const z=set==='sites'&&m?.8:1,edge=set==='hero'&&!m&&a[1]<0?-.225*2*(8.2-a[3])*Math.tan(.2967)*camera.aspect+.5*a[6]*DIM[k][0]*.95:-99;return{x:Math.max(a[1]*z,edge),y:a[2]*z,z:a[3],ry:a[4],rx:a[5],s:a[6],lid:1,pop:set==='sites'?.45:.55}}
  const t=i*2.4;return{x:Math.sin(t)*9,y:Math.cos(t*1.3)*5,z:-15-(i%4),ry:t,rx:.3,s:.01,lid:1,pop:0}}
 if(set==='wall'){const cols=4,rows=N/cols,c=i%cols-(cols-1)/2,r=(rows-1)/2-Math.floor(i/cols),a=c*(m?.16:.215),R=m?9:11;
  return{x:Math.sin(a)*R,y:r*(m?1.62:1.6),z:R-Math.cos(a)*R,ry:-a,rx:-r*.03,s:{P:.66,V:.56,M:.56,K:.6}[k]||.62,lid:1,pop:0}}
 const turn={P:-.42,V:-.38,K:-.3}[k]||-.36,n=fr.ids.indexOf(i);
 if(n<0)return{x:7,y:FLOOR-LOW[k]*.6,z:-1.5,ry:1.4,rx:0,s:.6,lid:0,pop:0,on:0,hide:true};
 // пять устройств вместе на столе
 if(set==='group'){const g=(m?[[-1.35,-1.1],[.02,-1.3],[1.4,-1.1],[-.68,.8],[.72,.8]]:[[-1.75,-1.2],[.2,-1.5],[2.1,-1.2],[-.85,.95],[1.25,.95]])[n],z=(m?.44:.58)*({P:1.12,V:.9,K:.92}[k]||1);
  return{x:g[0]+d*(d<0?11:8),y:FLOOR-LOW[k]*z,z:g[1],ry:turn*.6-g[0]*.12+d*.9,rx:0,s:z,lid:1,pop:0,on:1}}
 // одно устройство: прошлое уезжает влево, следующее приезжает справа
 const e=Math.abs(d),z=(m?{P:.98,V:.86,K:.8,T:.92,M:.86,L:.94}:{P:1.1,V:.93,K:.98,T:1.04,M:1,L:1.04})[k];
 return{x:d*(m?4.6:d<0?9.4:5.4)+(k==='K'?-.28*z:0),y:FLOOR-LOW[k]*z,z:-e*1.1,ry:turn+d*1.5,rx:0,s:z,lid:smooth(clamp(1.25-e*1.5)),pop:smooth(clamp(1-e*2)),on:1-smooth(clamp(e-.9)*4)};
}
const short=()=>phone()?clamp((800-innerHeight)/130):0; // невысокий телефон: устройства меньше и выше, чтобы текст их не закрывал
const camOf=fr=>{const m=phone();return(fr.set==='solo'||fr.set==='group'||fr.set==='sites'?1+.32*short():1)*{hero:m?10.2:8.2,wall:m?22:16.2*Math.max(1,1.68/camera.aspect),solo:m?11.8:6.9,group:m?13.6:8.3*Math.max(1,1.6/camera.aspect),sites:m?13.4:7.6}[fr.set]};
const head=document.getElementById('head'),about=document.getElementById('about'),topOf=x=>x.getBoundingClientRect().top;
function progress(){
 let i=sections.length-1;while(i>0&&topOf(sections[i])>0)i--;
 const next=sections[i+1];if(!next)return i;
 const a=topOf(sections[i]);return i+smooth(clamp((-a/(topOf(next)-a)-.3)/.7)); // сначала пауза на чтение
}
let now=0,mx=0,my=0,px=0,py=0;
function draw(p){
 const i=clamp(Math.floor(p),0,LAST-1),t=p-i,A=frames[i],B=frames[i+1];
 devices.forEach((v,k)=>{
  let q;
  if(A.table&&B.table){ // по столу устройства едут справа налево
   const a=A.ids.includes(k),b=B.ids.includes(k);
   if(a&&b){const x=place(A,k),y=place(B,k);q={};for(const n in x)q[n]=mix(x[n],y[n],smooth(t))}
   else if(a)q=place(A,k,-t);else if(b)q=place(B,k,1-t);else q=place(A,k);
  }else{const a=place(A,k),b=place(B,k),late=((k*7)%20)/20*.35,u=smooth(clamp((t-late)/.65)),arc=Math.sin(u*Math.PI);q={};for(const n of['x','y','z','ry','rx','s','lid','pop','on'])q[n]=mix(a[n]||0,b[n]||0,u);
   q.z+=arc*(A.set==='hero'?1.2:0);q.ry+=arc*(k%2?.8:-.8);q.hide=(a.hide&&u<.02)||(b.hide&&u>.98)||q.s<.05||(A.set!==B.set&&(a.hide||b.hide)&&q.s*(a.hide?u:1-u)<.2);if(b.hide)q.s*=1-u*.999;if(a.hide)q.s*=u}
  const r=v.root;r.visible=!q.hide;const on=q.hide?0:smooth(clamp(((q.on||0)-.6)/.4));v.shade.visible=on>0;if(q.hide)return;
  r.position.set(q.x,q.y,q.z);r.rotation.set(q.rx-py*.12*(1-on),q.ry+px*.22,0);r.scale.setScalar(q.s);
  v.shade.position.set(q.x,FLOOR+.004,q.z-(v.k==='L'?0:.1)*q.s);v.shade.rotation.z=r.rotation.y;v.shade.scale.setScalar(q.s);v.shade.material.opacity=.85*on;
  if(v.stand)v.stand.visible=(q.on||0)>.5;
  if(v.lid)v.lid.rotation.x=mix(Math.PI/2-.03,-.2,q.lid);
  for(const c of v.pops){const t=clamp((q.pop-c.late)/(1-c.late*1.6)),e=1-(1-t)**3;c.g.visible=t>.01;c.g.position.set(c.x*mix(.55,1,e),c.y*mix(.55,1,e),.014);c.card.position.z=c.z*e;c.card.scale.setScalar(mix(.4,1,e));c.sh.position.set(.03*e,-.08*e,.002);c.sh.scale.setScalar(mix(.4,1,e));c.sh.material.opacity=.62*e}
 });
 // фон услуги и стол появляются только в этой части
 const stage=A.table&&B.table?1:A.table?1-smooth(clamp((t-.15)/.5)):B.table?smooth(clamp((t-.35)/.5)):0,m0=phone(),bz=-9;backdropMesh.visible=table.visible=stage>.002;
 const camZ=mix(camOf(A),camOf(B),smooth(t));camera.position.set(px*.5,py*.25+.62*stage,camZ);camera.lookAt(0,m0?.02*stage-1.15*mix(A.set==='group'?1:0,B.set==='group'?1:0,smooth(t)):0,0);camera.updateMatrixWorld();
 if(backdropMesh.visible){const a=(A.table?A:B).ids[0],b=(B.table?B:A).ids[0],un=backdropM.uniforms,h=2*(camZ-bz)*Math.tan(camera.fov*Math.PI/360),w=h*camera.aspect;un.a.value=places[a].t;un.b.value=places[b].t;un.aa.value=places[a].a;un.ab.value=places[b].a;un.k.value=smooth(clamp((t-.2)/.6));un.o.value=stage;table.material.uniforms.o.value=stage;
  const bw=w*(m0?1.5:1.12),bh=h*(m0?.8:1.2);backdropMesh.scale.set(bw,bh,1);un.asp.value=bw/bh;backdropMesh.position.set(m0?0:-w*.19+px*-.6,m0?h*.13:-h*.02,bz)}
 const g=p<1?smooth(clamp(p*1.7)):1,m=phone();
 portrait.visible=g<1&&!!portrait.userData.ready;portrait.material.opacity=1-g;portrait.scale.setScalar(m?.86:Math.min(1.08,.62*camera.aspect));
 portrait.position.set(px*-.12,(m?-.12:-.42-(1.08-portrait.scale.x)*2)-g*1.1,-.25-g*1.5);
 renderer.render(scene,camera);
}
function backdrop(w,h){ // тот же синий фон с тёплым углом, что и на фотографии
 const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d'),W=512,H=c.height,m=phone(),X=m?.5:.69,Y=m?.33:.5,r=m?H*.5:W*.46;
 x.fillStyle='#081736';x.fillRect(0,0,W,H);let g=x.createRadialGradient(W*X,H*Y,0,W*X,H*Y,r);g.addColorStop(0,'#2467ad');g.addColorStop(.45,'#174684');g.addColorStop(1,'#08173600');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(W,0,0,W,0,W*.3);g.addColorStop(0,'#d9906acc');g.addColorStop(1,'#d9906a00');x.fillStyle=g;x.fillRect(0,0,W,H);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background?.dispose?.();scene.background=t;
}
let size='';
function resize(){
 const w=innerWidth,h=innerHeight,m=phone();
 renderer.setPixelRatio(Math.min(devicePixelRatio,m?2:1.75));renderer.setSize(w,h,false);camera.aspect=w/h;
 camera.setViewOffset(w,h,m?0:-w*.19,m?h*(.2+.1*short()):0,w,h);camera.updateProjectionMatrix();if(size!==w+'x'+h){size=w+'x'+h;backdrop(w,h)}draw(now);
}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let last=0,running=false;
function tick(time){
 const goal=progress(),dt=clamp((time-last)/1000,0,.05),k=1-Math.exp(-dt*7);last=time;
 now=calm.matches||Math.abs(goal-now)>3?goal:mix(now,goal,k);px=mix(px,mx,k);py=mix(py,my,k);
 if(Math.abs(goal-now)+Math.abs(mx-px)+Math.abs(my-py)<.001){now=goal;running=false}else requestAnimationFrame(tick);
 const r=about.getBoundingClientRect(),gap=innerHeight*.2;if(r.top>-gap||r.bottom<innerHeight+gap)draw(now); // под разделом «Обо мне» сцену не видно, не рисуем
}
function ask(){if(!running){running=true;last=performance.now();requestAnimationFrame(tick)}}
// последний слайд перед «Обо мне» и перед подвалом уходит вверх вместе со сценой, иначе текст проезжает по устройствам
const stageBox=renderer.domElement,shadeBox=document.querySelector('.shade'),ends=[document.querySelector('.film'),document.querySelector('.film.last')];
function lift(){const H=innerHeight;let y=0;for(const e of ends){const b=e.getBoundingClientRect().bottom;if(b>0&&b<H)y=b-H}stageBox.style.transform=shadeBox.style.transform=y?`translateY(${y}px)`:''}
lift();
addEventListener('scroll',()=>{lift();{const r=about.getBoundingClientRect();head.classList.toggle('solid',phone()&&r.top<-innerHeight*.35&&r.bottom>innerHeight*.3)};ask()},{passive:true});
addEventListener('resize',()=>{lift();resize()});
if(matchMedia('(hover:hover)').matches&&!calm.matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=.5-e.clientY/innerHeight;ask()});
now=progress();resize();
