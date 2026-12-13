'use strict';

// Local pivots let the head, eyes, sleeves and legs move independently of the stool.
function buildChasen({T,scene,ball,group,tube,mesh,sphere}){
  const brown=0x6d3427,toffee=0x9f5131,caramel=0xb9643e,skin=0xffdab9;
  const ink=0x321c31,white=0xfff5ed,rose=0xff628b,mint=0x51e2e5;
  const sparkle=new T.MeshBasicMaterial({color:0xfff9e7});
  const light=new T.MeshBasicMaterial({color:0x73faff});
  const person=group(scene,1.16,0,.89);
  person.rotation.y=.32;
  tube(person,0xad5845,0,.38,0,.49,.69,.42);
  tube(person,rose,0,.71,0,.72,.25);
  const body=group(person,0,.76,0);
  const head=group(body,0,1.64,.05);
  head.rotation.order='YXZ';
  head.rotation.set(-.27,.12,-.08);
  ball(body,white,0,.47,0,.56,.65,.46);
  ball(body,rose,0,.44,.126,.402,.54,.406);
  ball(body,0xe6d6e8,0,.838,-.19,.71,.29,.524);
  const eyes=[],arms=[],feet=[];
  // Sweep each strand along a bent, tapered cross-section.
  function lock(color,x,y,z,w,h,d,slant,bend,lift=0){
    const shape=sphere.clone();
    const vertices=shape.attributes.position;
    for(let i=0;i<vertices.count;i++){
      const v=vertices.getY(i), t=(1-v)/2;
      const taper=1.22-.92*t*t;
      vertices.setXYZ(i,vertices.getX(i)*w*taper+slant*t+bend*t*(1-t)*4,
        -t*h,vertices.getZ(i)*d*taper+lift*t);
    }
    shape.computeVertexNormals();
    mesh(head,shape,color,x,y,z);
  }
  ball(head,brown,0,.035,-.12,1.046,1.011,.9);
  ball(head,skin,0,-.10,.177,.944,.837,.82);
  ball(head,toffee,0,.428,.01,1.011,.707,.889);
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      lock(i===2?toffee:brown,s*(.63+i*.054),.47,-.5+i*.37,.254,1.22+.103*i,.35,s*.19,s*.085);
    }
    lock(caramel,s*.695,.71,.45,.172,1.35,.175,s*.131,s*.042,.156);
    // Curved headphone pads, inset rings, illuminated C insignia.
    const cup=group(head,s*.99,.016,.021);
    cup.rotation.z=-s*.1;
    ball(cup,ink,0,0,0,.239,.463,.428);
    ball(cup,white,s*.128,0,0,.208,.449,.40);
    ball(cup,0x716c89,s*.236,0,0,.131,.363,.334);
    ball(cup,0xb6f2ff,s*.277,0,0,.112,.32,.30);
    ball(cup,white,s*.32,0,0,.084,.268,.246);
    for(const [radius,arc] of [[.305,Math.PI*2],[.147,Math.PI*1.55]]){
      const ring=mesh(cup,new T.TorusGeometry(radius,.026,8,36,arc),light,s*(radius>.2?.302:.404),0,0);
      ring.rotation.y=s*Math.PI/2;
      ring.rotation.x=s*.71;
    }
    // Tilt the eye sockets to sit on the rounded cheeks.
    const eye=group(head,.374*s,-.164,.923);
    eye.rotation.y=s*.367;
    eyes.push(eye);
    ball(eye,ink,0,.013,0,.184,.254,.048);
    ball(eye,white,0,-.009,.012,.175,.225,.054);
    ball(eye,ink,-s*.011,.007,.037,.148,.219,.061);
    ball(eye,0x338b99,-s*.011,-.102,.072,.117,.102,.027);
    ball(eye,ink,-s*.011,.022,.085,.105,.153,.03);
    ball(eye,sparkle,-.051,.095,.115,.058,.067,.021);
    ball(eye,light,.052,-.124,.102,.034);
    ball(eye,sparkle,.079,.038,.107,.021);
    ball(eye,ink,s*.143,.17,.018,.023,.084,.022).rotation.z=-s*.82;
    const blush=group(head,s*.593,-.348,.768);
    blush.rotation.y=s*.65;
    ball(blush,0xff978a,0,0,0,.136,.064,.039);
    for(let j=-1;j<=1;j++) ball(blush,rose,j*.047,0,.039,.008,.023,.007).rotation.z=-.42;
    // Hoodie, cuffs and two articulated mitten hands.
    ball(body,white,s*.36,.459,.254,.156,.461,.197).rotation.z=-s*.17;
    ball(body,mint,s*.242,.59,.505,.021,.223,.022).rotation.z=-s*.16;
    ball(body,white,s*.21,.377,.511,.042);
    const arm=group(body,s*.459,.661,.115);
    arm.rotation.order='ZXY';
    arm.rotation.x=-.71;
    arm.rotation.z=.24*s;
    arms.push(arm);
    ball(arm,white,0,-.28,0,.214,.406,.223);
    tube(arm,0xe1daef,0,-.54,0,.184,.137);
    ball(arm,skin,0,-.707,0,.149,.185,.149);
    ball(arm,skin,-s*.127,-.668,.046,.079,.102,.081);
    const leg=group(person,s*.242,.814,.47);
    feet.push(leg);
    ball(leg,0x534771,0,-.028,.084,.223,.226,.352);
    tube(leg,white,0,-.232,.299,.151,.27);
    tube(leg,mint,0,-.22,.299,.157,.055);
    ball(leg,rose,0,-.399,.434,.217,.161,.313);
    ball(leg,white,0,-.48,.44,.225,.108,.32);
    ball(leg,white,0,-.39,.59,.202,.123,.185);
  }
  // Layer the fringe from back to front with asymmetric curled tips.
  lock(toffee,-.52,.94,.414,.306,1.011,.207,-.343,-.062,.24);
  lock(caramel,.31,1.025,.431,.319,.948,.254,.578,.074,.251);
  lock(0xb85e35,-.19,1.071,.529,.391,1.119,.173,-.438,-.086,.302);
  lock(caramel,-.024,1.088,.538,.326,.973,.212,.554,.013,.319);
  lock(0xc27147,-.032,1.08,.585,.299,1.077,.186,.121,-.128,.438);
  lock(0xf0a571,-.189,.791,.906,.041,.32,.022,-.08,-.018,.067);
  lock(0xf0a571,-.518,.702,.895,.03,.177,.019,-.078,.008,.003);
  const curl=group(head,0,1.019,.286);
  mesh(curl,new T.TorusGeometry(.194,.036,8,32,3.92),toffee,-.078,.097,0).rotation.z=-.58;
  for(const [r,c] of [[1.083,ink],[1.14,white],[1.177,light]]){
    const band=mesh(head,new T.TorusGeometry(r,c===light ? .028 : .064,10,42,Math.PI),c,0,.045,0);
    band.rotation.x=-.14;
  }
  for(const [y,c] of [[.357,rose],[.256,0xffb044]]){
    ball(head,c,.635,y,.864,.19,.043,.056).rotation.z=.38;
  }
  mesh(head,new T.TorusGeometry(.104,.019,8,20,2.54),ink,0,-.292,.955).rotation.z=3.44;
  ball(head,0xffaf8e,0,-.229,.989,.032,.023,.025);

  function pose(seconds,look,wave,dance,blink){
    const sway=Math.sin(seconds*2);
    head.rotation.y=.12+look.x*.39;
    head.rotation.x=-.27+look.y*.23+.026*sway;
    head.rotation.z=-.08+.036*sway+dance*.095;
    body.position.y=.76+.021*sway+Math.abs(dance)*.092;
    body.rotation.z=dance*.056;
    curl.rotation.z=.22*sway;
    eyes.forEach(eye=>eye.scale.y=1-.93*blink);
    arms[0].rotation.z=-.24-wave*(1.68+.36*Math.sin(seconds*13))-dance*.16;
    arms[0].rotation.x=-.71+wave*.19;
    arms[0].position.x=-.459-wave*.12;
    arms[1].rotation.z=.24+dance*.16;
    feet.forEach((leg,i)=>leg.rotation.x=(i===0?1:-1)*(.095*Math.sin(seconds*3.2)+dance*.22));
  }
  return {person,pose};
}
