'use strict';

// Local pivots let the head, eyes, sleeves and legs move independently of the stool.
function buildChasen({T,scene,ball,group,tube,mesh,sphere}){
  const brown=0x744936,toffee=0x9f7053,caramel=0xba8865,skin=0xffe2c5;
  const ink=0x34202a,white=0xfff7fc,rose=0xff83a3,mint=0x7edce3;
  const sparkle=new T.MeshBasicMaterial({color:0xfff9e7});
  const light=new T.MeshBasicMaterial({color:0x73faff});
  const person=group(scene,1.16,0,.89);
  person.rotation.y=.32;
  for(const x of [-.38,.38])for(const z of [-.36,.36]){
    const leg=tube(person,0xcf9162,x,.348,z,.096,.675,.081);
    leg.rotation.z=x*.42;
    leg.rotation.x=-z*.42;
  }
  tube(person,rose,0,.71,0,.72,.224);
  for(const y of [.605,.81]){
    mesh(person,new T.TorusGeometry(.68,.046,8,52),rose,0,y,0).rotation.x=Math.PI/2;
  }
  const body=group(person,0,.76,0);
  const head=group(body,0,1.64,.05);
  head.rotation.order='YXZ';
  head.rotation.set(-.43,-.09,.24);
  ball(body,white,0,.47,0,.56,.65,.46);
  ball(body,rose,0,.44,.126,.402,.54,.406);
  ball(body,0xe6d6e8,0,.838,-.19,.71,.29,.524);
  const eyes=[],arms=[],feet=[];
  // Sweep each strand along a bent, tapered cross-section.
  const hairFinish=new T.MeshStandardMaterial({vertexColors:true,roughness:.47});
  function lock(color,x,y,z,w,h,d,slant,bend,lift=0,tip=0){
    const shape=sphere.clone();
    const vertices=shape.attributes.position;
    const shades=vertices.clone();
    const tone=hairFinish.color.clone().setHex(color);
    for(let i=0;i<vertices.count;i++){
      const v=vertices.getY(i), t=(1-v)/2;
      const taper=1.15-.98*t*t;
      const reflection=.26*Math.exp(-((t-.27)**2)/.004);
      const value=.9+reflection+.18*t-.11*Math.abs(vertices.getX(i));
      shades.setXYZ(i,tone.r*value,tone.g*value,tone.b*value);
      vertices.setXYZ(i,vertices.getX(i)*w*taper+slant*t+bend*t*(1-t)*4,
        -t*h+tip*t**4,vertices.getZ(i)*d*taper+lift*t);
    }
    shape.setAttribute('color',shades);
    shape.computeVertexNormals();
    mesh(head,shape,hairFinish,x,y,z);
  }
  ball(head,brown,0,.035,-.12,1.046,1.011,.9);
  ball(head,skin,0,-.086,.177,.971,.857,.82);
  ball(head,toffee,0,.504,-.032,1.011,.651,.889);
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      lock(i%2?0x996645:brown,s*(.6+i*.06),.48,-.58+i*.241,.317,1.435-.058*i,.341,-s*.19,s*.239,.09);
    }
    lock(toffee,s*.63,.82,.345,.24,1.58,.271,s*.015,s*.195,.067);
    lock(caramel,s*.639,.787,.464,.171,1.38,.153,s*.014,s*.247,.237);
    lock(0xb47b58,s*.24,1.03,.285,.219,1.019,.20,s*1.132,-s*.021,.093,.284);
    lock(caramel,s*.68,.45,.083,.18,.99,.21,s*.471,s*.128,.036,.27);
    lock(0xae7c58,s*.88,.19,-.064,.178,1.155,.252,-s*.38,s*.123,.346);
    lock(0xa76e50,s*.893,.11,-.186,.178,1.046,.206,-s*.134,s*.161,.382,.117);
    // Curved headphone pads, inset rings, illuminated C insignia.
    const cup=group(head,s*.97,-.087,.215);
    cup.rotation.y=-s*.18;
    cup.rotation.z=-s*.1;
    ball(cup,ink,0,0,0,.239,.463,.428);
    ball(cup,white,s*.128,0,0,.208,.449,.40);
    ball(cup,0x716c89,s*.236,0,0,.131,.363,.334);
    ball(cup,0xd4f4ff,s*.277,0,0,.112,.32,.30);
    ball(cup,white,s*.32,0,0,.084,.268,.246);
    for(const [radius,arc] of [[.305,Math.PI*2],[.147,Math.PI*1.55]]){
      const ring=mesh(cup,new T.TorusGeometry(radius,.026,8,36,arc),light,s*(radius>.2 ? .302 : .404),0,0);
      ring.rotation.y=s*Math.PI/2;
      ring.rotation.x=s*.71;
    }
    // Tilt the eye sockets to sit on the rounded cheeks.
    const eye=group(head,.378*s,-.173,.928);
    eye.rotation.y=s*.355;
    eyes.push(eye);
    ball(eye,ink,0,.018,0,.205,.285,.044);
    ball(eye,white,0,-.009,.011,.201,.262,.054);
    ball(eye,0x371d20,-s*.014,-.009,.038,.153,.239,.055);
    ball(eye,0x6e3927,-s*.014,-.083,.063,.138,.152,.031);
    ball(eye,0x391d1c,-s*.014,.014,.085,.082,.158,.021);
    ball(eye,0x2dabae,.019,-.181,.076,.066,.055,.02);
    ball(eye,light,.019,-.182,.09,.041,.034,.012);
    ball(eye,sparkle,-.032,.127,.105,.055,.06,.017);
    ball(eye,sparkle,-.068,-.111,.107,.017);
    ball(eye,sparkle,.031,-.188,.101,.012);
    ball(eye,ink,s*.131,.222,.019,.019,.087,.023).rotation.z=-s*1.064;
    ball(eye,ink,s*.179,.17,.021,.018,.076,.026).rotation.z=-s*.844;
    ball(head,brown,s*.397,.214,.868,.125,.016,.019).rotation.z=-s*.074;
    const blush=group(head,s*.598,-.38,.759);
    blush.rotation.y=s*.668;
    ball(blush,0xffac9c,0,0,0,.124,.061,.029);
    for(let j=-1;j<=1;j++) ball(blush,0xfa8b7c,j*.052,0,.027,.006,.032,.008).rotation.z=-.42;
    // Hoodie, cuffs and two articulated mitten hands.
    ball(body,white,s*.36,.459,.254,.156,.461,.197).rotation.z=-s*.17;
    ball(body,0xe8dfec,s*.239,.451,.494,.034,.385,.025).rotation.z=-s*.14;
    ball(body,white,s*.235,.563,.522,.021,.214,.019).rotation.z=-s*.16;
    ball(body,rose,s*.21,.355,.53,.024,.055,.024);
    const arm=group(body,s*.459,.661,.115);
    arm.rotation.order='ZXY';
    arm.rotation.x=-.71;
    arm.rotation.z=.24*s;
    arms.push(arm);
    ball(arm,white,0,-.28,0,.214,.406,.223);
    tube(arm,0xe1daef,0,-.54,0,.184,.137);
    for(let i=0;i<3;i++)tube(arm,white,0,-.486-i*.046,0,.187,.018);
    ball(arm,skin,0,-.707,0,.149,.185,.149);
    ball(arm,skin,-s*.127,-.668,.046,.079,.102,.081);
    for(let i=-1;i<=1;i++)ball(arm,skin,i*.068,-.785,.049,.048,.104,.081);
    const leg=group(person,s*.242,.814,.47);
    feet.push(leg);
    ball(leg,0x534771,0,-.028,.084,.223,.226,.352);
    tube(leg,white,0,-.232,.299,.151,.27);
    tube(leg,mint,0,-.22,.299,.157,.055);
    ball(leg,rose,0,-.399,.434,.217,.161,.313);
    ball(leg,white,0,-.48,.44,.225,.108,.32);
    ball(leg,white,0,-.39,.59,.202,.123,.185);
    for(let i=0;i<3;i++)ball(leg,rose,0,-.266-.014*i,.475+.054*i,.144,.024,.019);
    const logo=mesh(leg,new T.TorusGeometry(.058,.016,8,22,Math.PI*1.52),mint,.217*s,-.4,.427);
    logo.rotation.y=Math.PI/2;
    logo.rotation.x=.77;
  }
  // Layer the fringe from back to front with asymmetric curled tips.
  lock(toffee,-.52,.94,.414,.306,1.011,.207,-.343,-.062,.24);
  lock(0xb88661,.027,1.089,.446,.334,.95,.236,.82,.133,.251);
  lock(0xac7757,-.17,1.029,.477,.338,1.171,.203,-.432,-.204,.318);
  lock(caramel,-.148,1.11,.514,.303,1.025,.202,.851,-.013,.302);
  lock(0xb98258,-.07,1.085,.566,.27,.84,.195,.537,-.134,.431);
  lock(0xba8460,-.16,1.079,.552,.292,1.156,.175,.352,-.206,.479);
  lock(0xcf976d,-.062,1.127,.587,.155,.603,.113,-.098,-.146,.385);
  lock(0xc78c64,-.486,.842,.727,.119,.749,.08,.009,-.11,.193);
  lock(0xd1956a,.023,1.039,.595,.077,.684,.084,.498,-.06,.327);
  for(const [r,c] of [[1.083,ink],[1.14,white],[1.177,light]]){
    const band=mesh(head,new T.TorusGeometry(r,c===light ? .028 : .064,10,42,Math.PI),c,0,.045,0);
    band.rotation.x=-.14;
  }
  // Rounded triangular barrette and a small embroidered C on the jacket.
  const clip=group(head,.61,.351,.912);
  clip.rotation.z=-.59;
  clip.rotation.y=.42;
  const pin=mesh(clip,new T.CylinderGeometry(.164,.164,.056,3),rose,0,0,0);
  pin.rotation.x=Math.PI/2;
  pin.rotation.y=Math.PI/2;
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3;
    ball(clip,rose,.16*Math.cos(a),.16*Math.sin(a),0,.033);
    ball(clip,rose,-.08*Math.cos(a),-.08*Math.sin(a),0,.032,.158,.034).rotation.z=a;
  }
  const initial=mesh(body,new T.TorusGeometry(.064,.013,8,24,Math.PI*1.52),mint,.373,.477,.455);
  initial.rotation.z=.75;
  mesh(head,new T.TorusGeometry(.092,.012,8,20,1.98),0x74372a,0,-.358,.91).rotation.z=3.82;

  function pose(seconds,look,wave,dance,blink){
    const sway=Math.sin(seconds*2);
    head.rotation.y=-.09+look.x*.33;
    head.rotation.x=-.43+look.y*.19+.026*sway;
    head.rotation.z=.24+.036*sway+dance*.095;
    body.position.y=.76+.021*sway+Math.abs(dance)*.092;
    body.rotation.z=dance*.056;
    eyes.forEach(eye=>eye.scale.y=1-.93*blink);
    arms[0].rotation.z=-.43-wave*(1.76+.27*Math.sin(seconds*13))-dance*.16;
    arms[0].rotation.x=-.71+wave*.33;
    arms[0].position.x=-.459-wave*.19;
    arms[1].rotation.z=-.245+dance*.13;
    arms[1].rotation.x=-.912;
    feet.forEach((leg,i)=>leg.rotation.x=(i===0?-.57:.035)+(i===0?1:-1)*(.095*Math.sin(seconds*3.2)+dance*.22));
  }
  return {person,pose};
}
