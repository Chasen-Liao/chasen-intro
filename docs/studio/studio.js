'use strict';
const room = document.querySelector('#room');
const dialog = document.querySelector('dialog');
const reset = document.querySelector('#reset');
const titles = {work:'电脑里的项目',notes:'书架上的文章',about:'你好，我是 Chasen',contact:'联系我'};
let focusRoom = () => {};
function openItem(key){
  document.querySelector('#title').textContent=titles[key];
  document.querySelector('#content').replaceChildren(document.getElementById(key).content.cloneNode(true));
  dialog.showModal();
  dialog.scrollTop=0;
  focusRoom(key);
}
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>openItem(el.dataset.open));
document.querySelector('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
};
dialog.onclose=()=>focusRoom(null);
// Reuse a single context. Keep the poster and HTML navigation on unsupported devices.
const surface=document.createElement('canvas');
const context=window.THREE && surface.getContext('webgl2',{antialias:true,alpha:true});
if(context) buildStudio(THREE);

function buildStudio(T){
  const renderer=new T.WebGLRenderer({canvas:surface,context,antialias:true,alpha:true});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-6,6,5,-5,.1,80);
  const keyLight=new T.DirectionalLight(0xffe1ba,2.5);
  keyLight.position.set(5,9,4);
  keyLight.castShadow=true;
  keyLight.shadow.mapSize.set(1536,1536);
  Object.assign(keyLight.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:30});
  keyLight.shadow.normalBias=.012;
  const ambient=new T.HemisphereLight(0xfff3ff,0xffabca,1.85);
  scene.add(keyLight,ambient);
  const rim=new T.DirectionalLight(0xff8140,2);
  rim.position.set(1,4,-6);
  scene.add(rim);

  const cream=0xffefd9,dark=0x473044,pink=0xff8694,teal=0x79afa0;
  // Generate the miniature's oak and woven finishes once, sharing the maps
  // between furniture pieces. A fixed seed keeps the grain stable on reload.
  let seed=42;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  function finishMap(grain){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=512;
    const c=canvas.getContext('2d');
    const data=c.createImageData(512,512);
    for(let y=0;y<512;y++){
      const row=grain?random()*12:0;
      for(let x=0;x<512;x++){
        const i=(y*512+x)*4;
        const wave=y*.63+Math.sin(x*.022+y*.08)*.85+Math.sin(x*.007+y*.017)*1.8;
        const v=grain ? 231+row+8*Math.cos(wave)+random()*12 : 200+random()*56;
        data.data[i]=data.data[i+1]=data.data[i+2]=v;
        data.data[i+3]=255;
      }
    }
    c.putImageData(data,0,0);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    return map;
  }
  const oak=finishMap(true),linen=finishMap(false);
  const timber=color=>new T.MeshStandardMaterial({map:oak,color,roughness:.62});
  const fabric=color=>new T.MeshStandardMaterial({map:linen,color,roughness:1});
  const wood=timber(0xcc8652),honey=timber(0xffc78b);
  const gold=new T.MeshStandardMaterial({color:0xf4b65d,metalness:.35,roughness:.28});
  const porcelain=new T.MeshStandardMaterial({color:0xfff5de,roughness:.33});
  const sphere=new T.SphereGeometry(1,32,24);
  const materials=new Map();
  const cube=new T.BoxGeometry();
  function group(parent,x,y,z){
    const g=new T.Group();
    g.position.set(x,y,z);
    parent.add(g);
    return g;
  }
  function mesh(parent,geometry,c,x,y,z){
    if(!materials.has(c)) materials.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));
    const m=new T.Mesh(geometry,materials.get(c));
    m.position.set(x,y,z);
    m.castShadow=m.receiveShadow=m.material.isMeshStandardMaterial;
    parent.add(m);
    return m;
  }
  function box(g,c,x,y,z,w,h,d,r=0){
    if(r) return mesh(g,new T.RoundedBoxGeometry(w,h,d,2,r),c,x,y,z);
    const m=mesh(g,cube,c,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  function ball(g,c,x,y,z,w,h=w,d=w){
    const m=mesh(g,sphere,c,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  function tube(g,c,x,y,z,r,h,b=r){
    return mesh(g,new T.CylinderGeometry(r,b,h,32),c,x,y,z);
  }
  function picture(g,x,y,z,w,h,paint){
    const canvas=document.createElement('canvas');
    canvas.width=1024;canvas.height=512;
    paint(canvas.getContext('2d'));
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z);
    return draw=>{draw(canvas.getContext('2d'));map.needsUpdate=true};
  }
  // Soft pools of light and contact shadows use a shared radial texture.
  const brush=document.createElement('canvas');
  brush.width=brush.height=128;
  const ink=brush.getContext('2d');
  const gradient=ink.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'white');
  gradient.addColorStop(.46,'rgba(255,255,255,.52)');
  gradient.addColorStop(1,'rgba(255,255,255,0)');
  ink.fillStyle=gradient;
  ink.fillRect(0,0,128,128);
  const fade=new T.CanvasTexture(brush);
  const plane=new T.PlaneGeometry();
  const shade=new T.MeshBasicMaterial({map:fade,color:0x4f1830,transparent:true,opacity:.43,depthWrite:false});
  const glow=new T.MeshBasicMaterial({map:fade,color:0xffbc44,transparent:true,opacity:.36,depthWrite:false});
  function patch(g,x,y,z,w,d,material=shade){
    const m=mesh(g,plane,material,x,y,z);
    m.scale.set(w,d,1);
    m.rotation.x=-Math.PI/2;
    m.raycast=()=>{};
    return m;
  }
  function leafBlade(outer){
    const shape=sphere.clone();
    const v=shape.attributes.position;
    for(let i=0;i<v.count;i++){
      const t=(v.getY(i)+1)/2;
      const lateral=v.getZ(i)*.17*(1.2-.51*t);
      const arc=outer?1.76*t-1.29*t*t:1.54*t-.36*t*t;
      v.setXYZ(i,(outer ? .71 : .38)*t-.075*v.getX(i),arc-.32*Math.abs(lateral),lateral);
    }
    shape.computeVertexNormals();
    return shape;
  }
  const innerLeaf=leafBlade(false),outerLeaf=leafBlade(true);
  function plant(g,x,y,z,size){
    const p=group(g,x,y,z);
    p.scale.setScalar(size);
    patch(p,0,.014,0,1.2,1.05);
    tube(p,porcelain,0,.28,0,.38,.56,.28);
    mesh(p,new T.TorusGeometry(.375,.024,8,42),gold,0,.56,0).rotation.x=Math.PI/2;
    for(let j=0;j<7;j++){
      const sprig=group(p,0,.282,0);
      sprig.rotation.y=j*2*Math.PI/7;
      for(const side of [-1,1]){
        const leaf=ball(sprig,0x78a26b,.057*side,.035*side,.331+.007*side,.039,.091,.011);
        leaf.rotation.x=-.17;
        leaf.rotation.z=-side*.61;
      }
    }
    tube(p,wood,0,.56,0,.33,.04);
    for(let i=0;i<10;i++){
      const branch=group(p,0,.55,0);
      branch.rotation.y=i*2.4;
      const h=.65+.13*(i%3);
      const blade=i<6?outerLeaf:innerLeaf;
      mesh(branch,blade,[0x5e985a,0x87b65f,0x437e55][i%3],0,0,0).scale.set(1,h,1);
    }
  }
  // Open-front diorama and sunset window
  box(scene,0x823d41,0,-.3,0,8.34,.5,6.36,.12);
  const boards=[timber(0xf2bb86),timber(0xfbc48f)];
  box(scene,gold,0,-.085,0,8.31,.065,6.34,.03);
  for(let i=0;i<12;i++) box(scene,boards[i%2],0,-.06,-2.75+i*.5,8.25,.12,.499,.01);
  box(scene,0xffc8a0,0,2.32,-3,8.3,4.8,.24,.06);
  box(scene,0xf5ac8a,-4,2.32,0,.24,4.8,6.22,.06);
  for(const y of [.15,4.73]){
    box(scene,gold,0,y-.086,-3,8.39,.052,.38,.025);
    box(scene,gold,-4,y-.086,0,.38,.052,6.26,.025);
    box(scene,wood,0,y,-3,8.38,.19,.36,.04);
    box(scene,wood,-4,y,0,.36,.19,6.25,.04);
  }
  box(scene,wood,-4,2.34,3,.33,4.8,.33,.04);
  box(scene,wood,4,2.34,-3,.33,4.8,.33,.04);
  // A miniature print of the orbital project browser hangs over the reading nook.
  const print=group(scene,-3.86,2.67,1.53);
  print.rotation.y=Math.PI/2;
  box(print,gold,0,0,0,1.57,1.77,.11,.04);
  box(print,cream,0,0,.06,1.47,1.67,.04);
  picture(print,0,0,.09,1.28,1.48,c=>{
    c.scale(2.31,1);
    c.fillStyle='#302146'; c.fillRect(0,0,450,512);
    c.fillStyle='#ffe7c0';
    for(let i=1;i<74;i++)c.fillRect(i*187%444,i*i*23%512,3,3);
    c.save();
    c.translate(218,225);
    c.rotate(-.46);
    const planet=c.createLinearGradient(-80,-110,34,112);
    planet.addColorStop(0,'#ffda76');planet.addColorStop(.6,'#ff6437');planet.addColorStop(1,'#7a2352');
    c.fillStyle=planet;
    c.beginPath();c.arc(0,0,115,0,2*Math.PI);c.fill();
    c.strokeStyle='#ffe0af';c.lineWidth=9;
    c.beginPath();c.ellipse(0,0,188,43,0,-.89,Math.PI+.89);c.stroke();
    c.restore();
    c.font='bold 46px sans-serif';c.textAlign='center';
    c.fillText('O R B I T',222,453);
  });
  function skyView(c,night=false){
    const sky=c.createLinearGradient(0,0,0,512);
    const stops=night?['#181448','#423589','#a561a7','#ff9a83']:['#8263c9','#ff83a1','#ffb06e','#fff5a1'];
    stops.forEach((v,i)=>sky.addColorStop(i/3,v));
    c.fillStyle=sky;c.fillRect(0,0,1024,512);
    const halo=c.createRadialGradient(748,night?184:278,32,748,night?184:278,night?130:255);
    halo.addColorStop(0,'#fff3bfaa');halo.addColorStop(1,'#ffcf8600');
    c.fillStyle=halo;c.fillRect(0,0,1024,512);
    c.fillStyle='#fff4bc';c.beginPath();c.arc(748,night?184:278,night?54:94,0,7);c.fill();
    if(night) for(let i=0;i<90;i++)c.fillRect(317*i%1024,i*i%314,3,3);
    for(let i=0;i<18;i++){
      c.fillStyle=night?'#9896ff42':'#ffd3ae88';c.beginPath();c.ellipse(i*143%1024,75+i*113%220,35+i*4,4+i%5,0,0,7);c.fill();
    }
    for(let j=0;j<2;j++) for(let i=0;i<40;i++){
      c.fillStyle=night?(j?'#211b48':'#492868'):(j?'#784d88':'#c76a89');
      c.fillRect(i*27,374+j*62+Math.sin(i*91+j)*46,21+i%10,250);
    }
    c.fillStyle=night?'#241c4d':'#754579';c.fillRect(548,102,5,320);
    c.beginPath();c.moveTo(522,415);c.quadraticCurveTo(564,228,530,182);
    c.lineTo(573,182);c.quadraticCurveTo(541,240,583,415);c.fill();
    if(night){
      c.fillStyle='#ffce78';
      for(let i=0;i<86;i++)c.fillRect((i*137)%1024,436+i*i%77,6,9);
    }
  }
  const updateSky=picture(scene,1,3.04,-2.85,5.3,2.68,skyView);
  for(const x of [-1.65,.1,1.86,3.65]) box(scene,cream,x,3.04,-2.77,.11,2.78,.14);
  for(const y of [1.68,3.93,4.4]) box(scene,cream,1,y,-2.76,5.42,.12,.15);
  box(scene,cream,1,1.6,-2.68,5.64,.16,.54,.04);
  box(scene,gold,1,1.51,-2.68,5.54,.045,.51,.02);
  const shelf=group(scene,-3.33,0,-1.24);
  shelf.rotation.y=Math.PI/2;
  const colors=[teal,0xdb7361,cream,0xa794bd,0xf8bb71,pink];
  for(const x of [-1.33,1.33]) box(shelf,wood,x,1.76,0,.15,3.52,.85,.035);
  box(shelf,wood,0,1.79,-.423,2.64,3.46,.07);
  for(let i=0;i<5;i++){
    box(shelf,honey,0,.13+i*.84,0,2.86,.13,.93,.046);
    if(i===4) break;
    for(let j=0;j<11;j++){
      if((i===1&&j<5)||(i===3&&j>6))continue;
      const h=.44+.22*Math.abs(Math.sin(i*5+j*3.7));
      box(shelf,colors[(j*5+i*3)%6],-1.14+j*.22,.19+i*.84+h/2,.1,.208,h,.56,.036);
      box(shelf,gold,-1.14+j*.22,.3+i*.84,.381,.169,.024,.012);
    }
  }
  plant(shelf,-.74,3.56,0,.65);
  const radio=group(shelf,.68,3.84,0);
  box(radio,teal,0,0,0,.92,.56,.48,.09);
  for(const x of [-.21,.21]){
    ball(radio,dark,x,0,.23,.16,.16,.035);
    ball(radio,gold,x,0,.265,.063,.063,.016);
  }
  const aerial=group(radio,-.23,.24,0);
  aerial.rotation.z=-.63;
  tube(aerial,gold,0,.29,0,.021,.58);
  ball(aerial,gold,0,.58,0,.051);
  plant(shelf,.8,2.71,0,.38);
  box(shelf,cream,-.72,1.26,.12,.93,.46,.56,.03);
  ball(shelf,gold,-.72,1.28,.432,.076);
  // Desk and its working screen
  const desk=group(scene,.68,0,-1.97);
  box(desk,honey,0,1.34,0,4.86,.19,1.61,.07);
  for(const x of [-2.14,2.14]) box(desk,wood,x,.65,0,.22,1.34,1.39,.04);
  box(desk,wood,1.73,.65,0,.84,1.26,1.34);
  for(let i=0;i<3;i++){
    box(desk,cream,1.73,.25+i*.4,.68,.8,.36,.08,.035);
    ball(desk,gold,1.73,.25+i*.4,.76,.065);
  }
  patch(desk,-.52,1.443,-.24,1.96,.86);
  patch(desk,1.83,1.445,.33,.77,.58);
  box(desk,0x776087,-.22,1.446,.458,2.23,.019,.628,.01);
  const pc=group(desk,-.52,1.44,-.24);
  box(pc,dark,0,.04,0,.86,.08,.52,.03);
  box(pc,dark,0,.27,0,.17,.48,.11);
  box(pc,dark,0,.98,0,2.38,1.36,.16,.07);
  picture(pc,0,.98,.081,2.23,1.19,c=>{
    c.fillStyle='#251a42';c.fillRect(0,0,1024,512);
    c.fillStyle='#493569';c.fillRect(0,0,1024,48);
    for(let i=0;i<3;i++){c.fillStyle=['#ff8370','#ffd874','#60b99e'][i];c.beginPath();c.arc(30+33*i,24,11,0,7);c.fill()}
    c.fillStyle='#a5f9e9';c.font='bold 120px sans-serif';c.fillText('> Pi _',82,244);
    for(let i=0;i<4;i++){c.fillStyle=['#ff856e','#9aa7ff','#ffe597','#ff856e'][i];c.fillRect(90+i%2*50,306+37*i,250+(i*170)%520,18)}
  });
  for(let i=0;i<3;i++)for(let j=0;j<12;j++)box(desk,j===0?pink:cream,-1.18+j*.118,1.48,.33+i*.124,.106,.08,.11);
  ball(desk,cream,.59,1.49,.45,.125,.075,.18);
  plant(desk,-1.96,1.44,-.2,.52);
  const journals=group(desk,1.14,1.438,.268);
  journals.rotation.y=-.125;
  [teal,cream,pink].forEach((color,i)=>{
    box(journals,color,0,.056+.112*i,0,.597,.108,.71,.026);
    box(journals,cream,0,.056+.112*i,.35,.524,.058,.018);
  });
  box(journals,gold,0,.339,0,.198,.009,.148);
  tube(desk,pink,1.83,1.66,.33,.17,.42);
  mesh(desk,new T.TorusGeometry(.159,.017,8,36),pink,1.83,1.88,.33).rotation.x=Math.PI/2;
  tube(desk,dark,1.83,1.88,.33,.143,.015);
  mesh(desk,new T.TorusGeometry(.116,.035,8,20),gold,2.01,1.68,.33);
  tube(desk,gold,1.56,1.87,-.34,.045,.88);
  tube(desk,gold,1.56,1.47,-.34,.24,.065);
  tube(desk,gold,1.56,2.62,-.34,.059,.068);
  const lamp=tube(desk,cream,1.56,2.36,-.34,.25,.49,.48);
  mesh(desk,new T.TorusGeometry(.248,.018,8,40),gold,1.56,2.605,-.34).rotation.x=Math.PI/2;
  lamp.material=lamp.material.clone();
  const light=new T.PointLight(0xffad4a,0,6,1.6);
  light.position.set(1.56,2.07,.04);
  desk.add(light);
  const rimLight=new T.PointLight(0xff9342,0,4,2);
  rimLight.position.set(-3.14,3.43,1.43);
  scene.add(rimLight);
  const switchLight=document.querySelector('#lamp');
  switchLight.hidden=false;
  switchLight.onclick=()=>{
    const night=document.body.classList.toggle('night');
    switchLight.setAttribute('aria-pressed',night);
    switchLight.textContent=night?'回到日落':'点亮台灯';
    light.intensity=night?6:0;
    glow.opacity=night ? .85 : .36;
    rimLight.intensity=night?2.85:0;
    lamp.material.emissive.setHex(night?0xffb72d:0);
    keyLight.color.setHex(night?0xada5ff:0xffe1ba);
    keyLight.intensity=night?1.15:2.5;
    ambient.intensity=night ? .61 : 1.85;
    rim.color.setHex(night?0x858aff:0xff8140);
    updateSky(c=>skyView(c,night));
    render();
  };
  plant(scene,3.22,0,-.46,1.19);
  const rug=tube(scene,fabric(0x92c4b1),0,.035,.93,2.33,.066);
  rug.scale.z=.77;
  const border=mesh(scene,new T.TorusGeometry(2.12,.036,8,64),cream,0,.071,.93);
  border.rotation.x=Math.PI/2;border.scale.y=.77;
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    const star=group(scene,1.865*Math.cos(a),.072,.93+1.41*Math.sin(a));
    if(i%2) ball(star,cream,0,0,0,.047,.018,.047);
    else for(let j=0;j<4;j++){
      const stitch=ball(star,cream,0,0,0,.025,.016,j%2 ? .083 : .142);
      stitch.rotation.y=j*Math.PI/4;
    }
  }
  patch(scene,1.04,.079,.6,2.67,2.16);
  patch(scene,-.95,.08,1.36,1.91,1.62);
  patch(scene,-2.83,.007,1.6,2.5,3.15);
  patch(scene,0,.005,.93,5.6,4.65);
  const {person,pose}=buildChasen({T,scene,ball,group,tube,mesh,sphere});
  // Reading nook
  const couch=group(scene,-2.86,0,1.7);
  couch.rotation.y=1.39;
  const velvet=fabric(0xff9685);
  box(couch,velvet,0,.46,0,2.24,.53,1.66,.19);
  box(couch,velvet,0,.86,-.59,2.27,1.33,.53,.22);
  box(couch,fabric(0xffae94),0,.762,.18,1.74,.316,1.17,.14);
  box(couch,cream,0,.697,.754,1.63,.024,.026,.012);
  for(const s of [-1,1]){
    box(couch,velvet,s*.991,.71,0,.36,.92,1.66,.17);
    for(const z of [-.55,.55])tube(couch,wood,s*.895,.139,z,.122,.26,.098);
    box(couch,cream,s*.991,.78,.825,.026,.515,.024,.012);
  }
  const flower=group(couch,-.49,1.266,.075);
  flower.rotation.y=-.3;
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    ball(flower,cream,.228*Math.sin(a),.228*Math.cos(a),0,.143,.165,.151).rotation.z=-a;
  }
  ball(flower,0xffb13d,0,0,.115,.149,.149,.092);
  // Curled-up ginger cat on the armchair.
  const cat=group(couch,.23,.92,.38);
  cat.rotation.y=-.66;
  const ginger=0xe47627;
  ball(cat,ginger,.12,.189,0,.43,.25,.31);
  ball(cat,cream,-.16,.134,.16,.293,.126,.21);
  ball(cat,honey,-.18,.342,.146,.295,.256,.239);
  for(const s of [-1,1]){
    tube(cat,ginger,-.18+s*.178,.557,.117,.014,.214,.122).rotation.z=-s*.28;
    ball(cat,cream,-.18+s*.052,.291,.366,.088,.059,.019);
    mesh(cat,new T.TorusGeometry(.047,.011,6,12,2.25),dark,-.18+s*.114,.384,.364).rotation.z=3.58;
  }
  ball(cat,dark,-.18,.332,.387,.023,.016,.012);
  ball(cat,honey,.243,.086,.261,.323,.092,.09);
  for(let i=0;i<3;i++) ball(cat,ginger,.12+.11*i,.09,.261,.032,.093,.094);
  const table=group(scene,-.95,0,1.36);
  tube(table,wood,0,.32,0,.12,.54,.34);
  tube(table,honey,0,.64,0,.72,.13);
  const journal=group(table,0,.706,0);
  journal.rotation.y=.316;
  box(journal,cream,0,.073,0,.57,.092,.645,.02);
  for(const y of [.014,.133])box(journal,teal,0,y,0,.61,.034,.698,.016);
  box(journal,teal,-.29,.077,0,.06,.139,.695,.025);
  box(journal,gold,.152,.067,.348,.064,.098,.014);
  box(journal,cream,0,.154,0,.296,.012,.167);
  const bulb=new T.MeshBasicMaterial({color:0xffef91});
  for(let i=0;i<11;i++){
    const y=4.36-.48*Math.sin(i*Math.PI/10);
    const halo=patch(scene,-3.72,y,-2.5+i*.51,.87,.87,glow);
    halo.rotation.set(0,Math.PI/2,0);
    ball(scene,bulb,-3.69,y,-2.5+i*.51,.072);
    if(i<10){
      const y2=4.36-.48*Math.sin((i+1)*Math.PI/10);
      box(scene,dark,-3.69,(y+y2)/2,-2.245+i*.51,.026,.026,.54).rotation.x=Math.atan((y-y2)/.51);
    }
  }

  // Moving meshes must not receive their own baked shadows.
  for(const moving of [cat,person,radio]) moving.traverse(part=>{part.receiveShadow=false});
  // The window is behind the frame. Keep the meteor in the same depth plane.
  const streak=new T.MeshBasicMaterial({color:0xfffccc,transparent:true,depthWrite:false});
  const meteor=group(scene,0,0,-2.846);
  meteor.visible=false;
  meteor.rotation.z=.43;
  ball(meteor,streak,0,0,0,.036);
  ball(meteor,streak,.31,0,0,.34,.012,.001);
  const steam=Array.from({length:7},()=>{
    const vapor=new T.MeshBasicMaterial({map:fade,color:0xfff5e5,transparent:true,depthWrite:false});
    const puff=patch(desk,1.83,1.89,.33,.16,.26,vapor);
    puff.visible=false;
    return puff;
  });
  function atmosphere(t){
    const phase=t%8;
    meteor.visible=phase<1.3&&light.intensity>0;
    if(meteor.visible){
      meteor.position.set(2.54-phase*2.73,4.24-phase*1.15,-2.846);
      streak.opacity=Math.sin(Math.PI*phase/1.3);
    }
    steam.forEach((puff,i)=>{
      const fraction=(t*.57+i/steam.length)%1;
      puff.visible=t>0;
      puff.quaternion.copy(camera.quaternion);
      puff.position.set(1.83+Math.sin(fraction*7+t)*.078,1.89+fraction*.83,.33);
      puff.material.opacity=Math.sin(fraction*Math.PI)*.42;
    });
  }
  const objects={work:desk,notes:shelf,about:person};
  const points={work:[.16,2.79,-2],notes:[-2.84,2.4,-1.25],about:[2.58,3.31,.66]};
  const pins={};
  for(const [id,pos] of Object.entries(points)){
    const pin=document.createElement('button');
    const link=document.querySelector('[data-open='+id+']');
    pin.textContent=link.firstChild.textContent;
    pin.setAttribute('aria-label',titles[id]);
    pin.className='pin';
    pin.onclick=()=>openItem(id);
    link.onmouseenter=()=>pin.classList.add('active');
    link.onmouseleave=()=>pin.classList.remove('active');
    pin.onmouseenter=()=>link.classList.add('active');
    pin.onmouseleave=()=>link.classList.remove('active');
    document.querySelector('#pins').append(pin);
    pins[id]={pin,point:new T.Vector3(...pos)};
  }
  const canvas=renderer.domElement;
  const center=new T.Vector3(0,2,0);
  let angle=person.rotation.y,zoom=1,width,height,animation,restore=angle;
  const target=center.clone();
  function render(viewChanged=true){
    camera.position.set(Math.sin(angle)*17,10.4,Math.cos(angle)*17).add(target);
    camera.lookAt(target);
    camera.zoom=zoom;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    if(!viewChanged)return;
    for(const {pin,point} of Object.values(pins)){
      const p=point.clone().project(camera);
      pin.style.left=(p.x+1)*50+'%';
      pin.style.top=(1-p.y)*50+'%';
    }
  }
  function resize(){
    width=room.clientWidth;height=room.clientHeight;
    const scale=Math.min(width/11.2,height/9.6);
    Object.assign(camera,{left:-width/2/scale,right:width/2/scale,top:height/2/scale,bottom:-height/2/scale});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
    renderer.setSize(width,height,false);
    render();
  }
  resize();
  document.querySelector('#fallback').replaceWith(canvas);
  new ResizeObserver(resize).observe(room);
  function move(to,rotation,magnification){
    cancelAnimationFrame(animation);
    const start=performance.now(),origin=target.clone(),a=angle,z=zoom;
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function tick(now){
      const t=reduce?1:1-(1-Math.min(1,(now-start)/480))**3;
      angle=a+(rotation-a)*t;
      zoom=z+(magnification-z)*t;
      target.lerpVectors(origin,to,t);
      render();
      if(t<1) animation=requestAnimationFrame(tick);
    }
    animation=requestAnimationFrame(tick);
  }
  const motions=animateStudio({T,room,pose,cat,radio,atmosphere,render,camera,dialog});
  focusRoom=id=>{
    motions.focus(id);
    if(id) restore=angle;
    document.querySelector('#pins').hidden=!!id;
    if(points[id]) move(id==='about'?new T.Vector3(1.16,2.11,.89):new T.Vector3(...points[id]),{notes:1.1,work:.16,about:person.rotation.y}[id],1.65);
    else move(center,restore,1);
  };
  document.querySelector('#controls').hidden=false;
  reset.onclick=()=>move(center,person.rotation.y,1);
  const ray=new T.Raycaster();
  function pick(e){
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/width*2-1,1-(e.clientY-rect.top)/height*2),camera);
    let hit=ray.intersectObjects(scene.children,true)[0]?.object;
    while(hit){
      if(hit===cat||hit===couch) return 'pet';
      if(hit===radio&&!document.querySelector('#music').hidden) return 'music';
      if(hit===lamp) return 'lamp';
      if(hit===print) return 'orbit';
      if(hit===table) return 'notes';
      for(const [id,object] of Object.entries(objects)) if(hit===object) return id;
      hit=hit.parent;
    }
  }
  let drag=null;
  room.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    if(zoom!==1){target.copy(center);zoom=1;render();}
    cancelAnimationFrame(animation);
    e.target.setPointerCapture(e.pointerId);
    drag={x:e.clientX,angle,id:e.pointerId};
  };
  room.onpointermove=e=>{
    if(!drag){
      if(e.target!==canvas) return;
      const hovered=pick(e);
      motions.hover(hovered);
      canvas.style.cursor=hovered?'pointer':'grab';
      for(const [id,{pin}] of Object.entries(pins)) pin.classList.toggle('active',id===hovered);
      canvas.title=titles[hovered]||({lamp:switchLight.textContent,orbit:'探索项目轨道',pet:'摸摸猫',music:document.querySelector('#music span').textContent})[hovered]||'';
      return;
    }
    if(e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)<5&&!drag.moved)return;
    // Capture on the shared parent once a drag starts, so a swipe starting
    // on a numbered button rotates the room without triggering its click.
    if(!drag.moved) room.setPointerCapture(e.pointerId);
    drag.moved=true;
    angle=Math.max(.07,Math.min(1.42,drag.angle-dx/width*2.3));
    render();
  };
  canvas.onpointerleave=()=>Object.values(pins).forEach(({pin})=>pin.classList.remove('active'));
  room.onpointerup=e=>{
    if(e.pointerId!==drag?.id)return;
    const id=!drag.moved&&e.target===canvas&&pick(e);
    drag=null;
    if(['lamp','music','pet'].includes(id)) document.getElementById(id).click();
    else if(id==='orbit') document.querySelector('.orbit').click();
    else if(id)openItem(id);
  };
  room.onpointercancel=e=>{ if(e.pointerId===drag?.id) drag=null; };
}
