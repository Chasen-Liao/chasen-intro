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
if(window.THREE && document.createElement('canvas').getContext('webgl2')) buildStudio(THREE);

function buildStudio(T){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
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

  const cream=0xffefd2,wood=0xbb6741,honey=0xf9ad63,dark=0x432335,pink=0xff7182,teal=0x509f9a;
  const sphere=new T.SphereGeometry(1,24,16);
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
    m.castShadow=m.receiveShadow=!c.isMaterial;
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
  function plant(g,x,y,z,size){
    const p=group(g,x,y,z);
    p.scale.setScalar(size);
    tube(p,cream,0,.28,0,.38,.56,.28);
    tube(p,wood,0,.56,0,.33,.04);
    for(let i=0;i<10;i++){
      const branch=group(p,0,.55,0);
      branch.rotation.y=i*2.4;
      const h=.5+.3*Math.cos(i*3);
      ball(branch,[0x468664,0x7eb664,0x337c6c][i%3],.28,h*.8,0,.18,h,.1).rotation.z=-.5;
    }
  }
  // Open-front diorama and sunset window
  box(scene,0x823d41,0,-.3,0,8.34,.5,6.36,.12);
  for(let i=0;i<12;i++) box(scene,i%2?0xeb9964:0xf5aa71,0,-.06,-2.75+i*.5,8,.12,.497,.018);
  box(scene,0xf5a177,0,2.32,-3,8.3,4.8,.24,.06);
  box(scene,0xe78567,-4,2.32,0,.24,4.8,6.22,.06);
  for(const y of [.15,4.73]){
    box(scene,wood,0,y,-3,8.38,.19,.36,.04);
    box(scene,wood,-4,y,0,.36,.19,6.25,.04);
  }
  box(scene,wood,-4,2.34,3,.33,4.8,.33,.04);
  box(scene,wood,4,2.34,-3,.33,4.8,.33,.04);
  function skyView(c,night=false){
    const sky=c.createLinearGradient(0,0,0,512);
    const stops=night?['#181448','#423589','#a561a7','#ff9a83']:['#8263c9','#ff83a1','#ffb06e','#fff5a1'];
    stops.forEach((v,i)=>sky.addColorStop(i/3,v));
    c.fillStyle=sky;c.fillRect(0,0,1024,512);
    c.fillStyle='#fff4bc';c.beginPath();c.arc(748,night?184:278,night?54:94,0,7);c.fill();
    if(night) for(let i=0;i<90;i++)c.fillRect(317*i%1024,i*i%314,3,3);
    for(let i=0;i<18;i++){
      c.fillStyle=night?'#9896ff42':'#ffd3ae88';c.beginPath();c.ellipse(i*143%1024,75+i*113%220,35+i*4,4+i%5,0,0,7);c.fill();
    }
    for(let j=0;j<2;j++) for(let i=0;i<40;i++){
      c.fillStyle=night?(j?'#211b48':'#492868'):(j?'#784d88':'#c76a89');
      c.fillRect(i*27,374+j*62+Math.sin(i*91+j)*46,21+i%10,250);
    }
    c.fillStyle='#754579';c.fillRect(548,102,5,320);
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
  box(scene,honey,1,1.6,-2.68,5.64,.16,.54,.04);
  const shelf=group(scene,-3.33,0,-1.24);
  shelf.rotation.y=Math.PI/2;
  const colors=[teal,0xf1523f,cream,0x68588d,0xfbb637,pink];
  for(const x of [-1.33,1.33]) box(shelf,wood,x,1.76,0,.15,3.52,.85,.035);
  for(let i=0;i<5;i++){
    box(shelf,honey,0,.13+i*.84,0,2.7,.12,.87,.025);
    if(i===4) break;
    for(let j=0;j<11;j++){
      if((i===1&&j<5)||(i===3&&j>6))continue;
      const h=.44+.22*Math.abs(Math.sin(i*5+j*3.7));
      box(shelf,colors[(j*5+i*3)%6],-1.14+j*.22,.19+i*.84+h/2,.1,.2,h,.56,.015);
      box(shelf,cream,-1.14+j*.22,.3+i*.84,.39,.14,.035,.014);
    }
  }
  plant(shelf,-.74,3.56,0,.65);
  box(shelf,teal,.68,3.84,0,.92,.56,.48,.09);
  for(const x of [.48,.89]) ball(shelf,dark,x,3.84,.23,.16,.16,.035);
  plant(shelf,.8,2.71,0,.38);
  box(shelf,cream,-.72,1.26,.12,.93,.46,.56,.03);
  box(shelf,wood,-.72,1.28,.41,.3,.055,.03);
  // Desk and its working screen
  const desk=group(scene,.68,0,-1.97);
  box(desk,honey,0,1.34,0,4.86,.19,1.61,.07);
  for(const x of [-2.14,2.14]) box(desk,wood,x,.65,0,.22,1.34,1.39,.04);
  box(desk,wood,1.73,.65,0,.84,1.26,1.34);
  for(let i=0;i<3;i++){
    box(desk,cream,1.73,.25+i*.4,.68,.8,.36,.08,.035);
    ball(desk,wood,1.73,.25+i*.4,.76,.065);
  }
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
  tube(desk,pink,1.83,1.66,.33,.17,.42);
  tube(desk,dark,1.83,1.88,.33,.143,.015);
  mesh(desk,new T.TorusGeometry(.116,.035,8,20),pink,2.01,1.68,.33);
  tube(desk,wood,1.56,1.87,-.34,.045,.88);
  const lamp=tube(desk,cream,1.56,2.36,-.34,.25,.49,.48);
  lamp.material=lamp.material.clone();
  const light=new T.PointLight(0xffad4a,0,6,1.6);
  light.position.set(1.56,2.07,.04);
  desk.add(light);
  const switchLight=document.querySelector('#lamp');
  switchLight.hidden=false;
  switchLight.onclick=()=>{
    const night=document.body.classList.toggle('night');
    switchLight.setAttribute('aria-pressed',night);
    switchLight.textContent=night?'回到日落':'点亮台灯';
    light.intensity=night?6:0;
    lamp.material.emissive.setHex(night?0xffb72d:0);
    keyLight.color.setHex(night?0xada5ff:0xffe1ba);
    keyLight.intensity=night?1.15:2.5;
    ambient.intensity=night ? .61 : 1.85;
    rim.color.setHex(night?0x858aff:0xff8140);
    updateSky(c=>skyView(c,night));
    render();
  };
  plant(scene,3.22,0,-.46,1.19);
  const rug=tube(scene,0x4f989e,0,.035,.93,2.33,.066);
  rug.scale.z=.77;
  const border=mesh(scene,new T.TorusGeometry(2.12,.036,8,64),cream,0,.071,.93);
  border.rotation.x=Math.PI/2;border.scale.y=.77;
  // Headphones, bangs and pink hair clip echo the portfolio avatar.
  const person=group(scene,1.04,0,.6);
  person.rotation.y=.18;
  const hair=0x87462a,skin=0xffcba1;
  tube(person,wood,0,.38,0,.48,.69,.42);
  tube(person,pink,0,.71,0,.67,.25);
  ball(person,cream,0,1.15,0,.5,.62,.4);
  ball(person,pink,0,1.13,.12,.38,.51,.36);
  ball(person,hair,0,2.12,-.1,.91,.92,.8);
  ball(person,skin,0,2.04,.22,.808,.74,.68);
  ball(person,hair,0,2.61,.16,.82,.46,.66);
  for(let i=-1;i<2;i++){
    ball(person,hair,i*.35,2.57,.69,.285,.39,.14).rotation.z=.68;
  }
  const band=mesh(person,new T.TorusGeometry(.93,.079,10,40,Math.PI),cream,0,2.21,0);
  band.rotation.x=-.16;
  for(const s of [-1,1]){
    ball(person,hair,.73*s,2.05,.33,.175,.58,.28);
    ball(person,dark,.311*s,2.015,.83,.095,.145,.057);
    ball(person,cream,.311*s+.024,2.064,.881,.027);
    ball(person,0xf58c80,.5*s,1.856,.738,.093,.04,.04);
    ball(person,dark,.86*s,2.12,.04,.213,.405,.358);
    ball(person,cream,.965*s,2.12,.04,.178,.372,.31);
    ball(person,teal,1.093*s,2.12,.04,.079,.231,.21);
    ball(person,cream,.44*s,1.16,.23,.187,.4,.19).rotation.x=-.47;
    ball(person,skin,.45*s,.91,.433,.144);
    ball(person,0x595080,.231*s,.74,.514,.211,.209,.352);
    ball(person,cream,.231*s,.48,.79,.201,.227,.238);
  }
  box(person,pink,.56,2.46,.76,.29,.09,.08,.04).rotation.z=.42;
  mesh(person,new T.TorusGeometry(.091,.016,8,16,2.58),dark,0,1.868,.891).rotation.z=3.43;
  // Reading nook
  const couch=group(scene,-2.86,0,1.7);
  couch.rotation.y=1.39;
  box(couch,0xc75036,0,.43,0,2.24,.65,1.66,.24);
  box(couch,0xff8153,0,.77,-.59,2.27,1.45,.53,.22);
  box(couch,0xffa555,0,.77,.18,1.74,.29,1.17,.14);
  for(const s of [-1,1]) box(couch,0xf47240,s*.991,.71,0,.36,.92,1.66,.17);
  box(couch,cream,-.37,1.17,-.09,.77,.74,.28,.13).rotation.z=-.25;
  ball(couch,pink,.4,1.19,-.04,.37,.35,.21);
  const table=group(scene,-.95,0,1.36);
  tube(table,wood,0,.32,0,.12,.54,.34);
  tube(table,honey,0,.64,0,.72,.13);
  box(table,teal,0,.74,0,.59,.084,.67,.03).rotation.y=.36;
  box(table,cream,0,.789,0,.36,.025,.21).rotation.y=.36;
  for(let i=0;i<11;i++){
    const y=4.36-.48*Math.sin(i*Math.PI/10);
    ball(scene,new T.MeshBasicMaterial({color:0xffef91}),-3.69,y,-2.5+i*.51,.099);
    if(i<10){
      const y2=4.36-.48*Math.sin((i+1)*Math.PI/10);
      box(scene,dark,-3.69,(y+y2)/2,-2.245+i*.51,.026,.026,.54).rotation.x=Math.atan((y-y2)/.51);
    }
  }

  const objects={work:desk,notes:shelf,about:person};
  const points={work:[.16,2.79,-2],notes:[-2.84,2.4,-1.25],about:[1.94,3.14,.68]};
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
  let angle=.58,zoom=1,width,height,animation,restore=angle;
  const target=center.clone();
  function render(){
    camera.position.set(Math.sin(angle)*17,10.4,Math.cos(angle)*17).add(target);
    camera.lookAt(target);
    camera.zoom=zoom;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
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
  focusRoom=id=>{
    if(id) restore=angle;
    document.querySelector('#pins').hidden=!!id;
    if(points[id]) move(new T.Vector3(...points[id]),{notes:1.1,work:.16,about:.35}[id],1.65);
    else move(center,restore,1);
  };
  reset.hidden=false;
  reset.onclick=()=>move(center,.58,1);
  const ray=new T.Raycaster();
  function pick(e){
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/width*2-1,1-(e.clientY-rect.top)/height*2),camera);
    let hit=ray.intersectObjects(scene.children,true)[0]?.object;
    while(hit){
      if(hit===lamp) return 'lamp';
      if(hit===table) return 'notes';
      for(const [id,object] of Object.entries(objects)) if(hit===object) return id;
      hit=hit.parent;
    }
  }
  let drag=null;
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    target.copy(center);zoom=1;render();
    cancelAnimationFrame(animation);
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,angle,id:e.pointerId};
  };
  canvas.onpointermove=e=>{
    if(!drag){
      canvas.style.cursor=pick(e)?'pointer':'grab';
      return;
    }
    if(e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)<5&&!drag.moved)return;
    drag.moved=true;
    angle=Math.max(.07,Math.min(1.42,drag.angle-dx/width*2.3));
    render();
  };
  canvas.onpointerup=e=>{
    if(e.pointerId!==drag?.id)return;
    const id=!drag.moved&&pick(e);
    drag=null;
    if(id==='lamp') switchLight.click();
    else if(id)openItem(id);
  };
  canvas.onlostpointercapture=()=>drag=null;
}
