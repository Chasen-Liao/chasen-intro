'use strict';

// A short original music-box loop, scheduled one bar at a time. No audio on load.
function createRadio(button,onChange){
  const Audio=window.AudioContext || window.webkitAudioContext;
  if(!Audio) return;
  let audio,volume,timer;
  const lines=[
    [60,64,67,71,76,74,71,67], [57,64,67,72,76,79,76,72],
    [53,60,64,69,72,71,69,64], [55,62,65,69,74,72,71,62]
  ];
  function note(key,start,level){
    const bell=audio.createOscillator();
    const envelope=audio.createGain();
    bell.frequency.value=440*2**((key-69)/12);
    envelope.gain.setValueAtTime(0,start);
    envelope.gain.linearRampToValueAtTime(level,start+.018);
    envelope.gain.exponentialRampToValueAtTime(.0001,start+1.75);
    bell.connect(envelope).connect(volume);
    bell.start(start);
    bell.stop(start+1.8);
  }
  function play(){
    audio ||= new Audio();
    audio.resume();
    volume=audio.createGain();
    volume.connect(audio.destination);
    let next=audio.currentTime+.045,index=0;
    function schedule(){
      next=Math.max(next,audio.currentTime);
      const line=lines[index++%lines.length];
      note(line[0]-12,next,.047);
      line.forEach((key,i)=>note(key,next+.34*i,i%2 ? .032 : .057));
      next+=2.72;
      timer=setTimeout(schedule,Math.max(20,(next-audio.currentTime-.23)*1000));
    }
    schedule();
    button.setAttribute('aria-pressed','true');
    onChange(true);
  }
  function stop(){
    if(!volume) return;
    clearTimeout(timer);
    const old=volume;
    old.gain.setTargetAtTime(0,audio.currentTime,.025);
    setTimeout(()=>old.disconnect(),200);
    volume=null;
    button.setAttribute('aria-pressed','false');
    onChange(false);
  }
  button.hidden=false;
  button.onclick=()=>volume?stop():play();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
}

function animateStudio({T,room,pose,cat,radio,atmosphere,render,camera,dialog}){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const pet=document.querySelector('#pet');
  const music=document.querySelector('#music');
  const look={x:0,y:0},aim={x:0,y:0};
  const start=performance.now();
  let greeting=start+350,petTime=-Infinity;
  let previous=0,frame,playing=false,hovered=false;
  const worldPoint=new T.Vector3();
  const symbols=document.querySelector('#symbols');
  function pop(subject,glyph,count){
    if(dialog.open)return;
    subject.getWorldPosition(worldPoint);
    worldPoint.y+=subject===cat ? .76 : .42;
    worldPoint.project(camera);
    for(let i=0;i<count;i++){
      const icon=document.createElement('span');
      icon.textContent=glyph;
      icon.style.left=(worldPoint.x+1)*50+'%';
      icon.style.top=(1-worldPoint.y)*50+'%';
      icon.style.setProperty('--drift',(i-count/2+.5)*32+'px');
      icon.style.animationDelay=i*.12+'s';
      symbols.append(icon);
      setTimeout(()=>icon.remove(),1750);
    }
  }
  pet.hidden=false;
  pet.onclick=()=>{
    petTime=performance.now();
    pop(cat,'♥',reduce.matches?1:3);
  };
  let beat=0;
  createRadio(music,on=>{
    playing=on;
    if(on) pop(radio,'♫',2);
    music.querySelector('span').textContent=on?'暂停音乐':'播放音乐';
    beat=performance.now();
  });
  function tick(now){
    frame=requestAnimationFrame(tick);
    const elapsed=now-previous;
    const active=playing || now-petTime<1000 || now-greeting<2100;
    if(elapsed<1000/(active?30:20)-1)return;
    previous=now;
    const time=(now-start)/1000;
    const amount=1-Math.exp(-elapsed/180);
    look.x+=(aim.x-look.x)*amount;
    look.y+=(aim.y-look.y)*amount;
    const greetingTime=(now-greeting)/1000;
    const wave=Math.max(0,Math.min(1,greetingTime*4,(1.95-greetingTime)*4));
    const blink=Math.max(0,1-Math.abs(time%4.6-3.4)*10);
    const dance=playing?Math.sin((now-beat)*Math.PI/340):0;
    pose(time,look,wave,dance,blink);
    const hop=Math.min(1,(now-petTime)/950);
    const rise=hop===1?0:Math.sin(hop*Math.PI);
    cat.position.y=.92+.29*rise;
    cat.rotation.z=.21*rise*Math.sin(hop*Math.PI*2);
    cat.scale.y=1+.022*Math.sin(time*2.2)+rise*.23;
    radio.scale.y=1+.105*Math.abs(dance);
    if(playing&&now-beat>=1360){
      beat+=1360*Math.floor((now-beat)/1360);
      pop(radio,'♪',1);
    }
    atmosphere(time);
    render(false);
  }
  function resume(){
    cancelAnimationFrame(frame);
    if(document.hidden || reduce.matches){
      atmosphere(0);
      pose(0,{x:0,y:0},0,0,0);
      cat.position.y=.92;cat.scale.y=radio.scale.y=1;cat.rotation.z=0;
      render();
    }else frame=requestAnimationFrame(tick);
  }
  reduce.addEventListener('change',resume);
  document.addEventListener('visibilitychange',resume);
  room.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||e.buttons||reduce.matches)return;
    const bounds=room.getBoundingClientRect();
    const x=(e.clientX-bounds.left)/bounds.width,y=(e.clientY-bounds.top)/bounds.height;
    aim.x=Math.max(-1,Math.min(1,(x-.52)*2.3));
    aim.y=Math.max(-1,Math.min(1,(y-.56)*2.2));
  });
  room.addEventListener('pointerleave',()=>{aim.x=aim.y=0;hovered=false});
  function greet(){
    if(performance.now()-greeting>2100)greeting=performance.now();
  }
  document.querySelectorAll('[data-open="about"],.pin:last-child').forEach(el=>el.addEventListener('pointerenter',greet));
  resume();
  return {
    hover(id){
      if(id==='about'&&!hovered)greet();
      hovered=id==='about';
    },
    focus(id){
      aim.x=aim.y=0;
      if(id==='about')greeting=performance.now();
    }
  };
}
