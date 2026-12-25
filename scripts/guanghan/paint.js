// Runs in the browser. Every motif is drawn here; nothing is sampled from the concept art.
async function paint(cells,seals){
  const el=document.querySelector('canvas'),S=el.width=el.height=cells.size
  const c=el.getContext('2d'),pi=Math.PI
  let seed=7;const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
  const jobs=[]
  // Clip and translate to a cell, bleeding the edge so mip levels stay clean.
  function cell(name,fn){const [x,y,w,h]=cells[name];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);const r=fn(w,h);c.restore();return r}
  const fill=(s,w,h)=>{c.fillStyle=s;c.fillRect(0,0,w,h)}
  const lin=(x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
  const rad=(x,y,r,...st)=>{const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
  const path=(d,s,lw,f)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke(p)}}
  function strokes(w,h,n,cols,len,lw,ang=pi/2,spread=.2){for(let i=0;i<n;i++){const x=R()*w,y=R()*h,a=ang+(R()-.5)*spread,l=len*(.4+R());c.strokeStyle=cols[R()*cols.length|0];c.lineWidth=lw*(.4+R());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(R()-.5)*len*.1,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}}
  function spiral(x,y,r,dir=1,start=0,turns=1.4){c.beginPath();for(let i=0;i<=40;i++){const t=i/40,a=start+dir*t*turns*2*pi,q=r*(1-t*.86);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.stroke()}
  function cloud(x,y,s,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';spiral(x-s*.5,y,s*.34,1,-pi/2);spiral(x+s*.5,y,s*.34,-1,-pi/2);spiral(x,y-s*.36,s*.4,1,pi*.5);c.beginPath();c.moveTo(x-s*1.25,y+s*.42);c.quadraticCurveTo(x-s*.5,y+s*.2,x,y+s*.36);c.quadraticCurveTo(x+s*.6,y+s*.55,x+s*1.3,y+s*.3);c.stroke()}
  function vine(w,h,col,lw,n){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();for(let i=0;i<=n*24;i++){const t=i/24;c.lineTo(t*w/n,h/2+Math.sin(t*2*pi)*h*.17)}c.stroke();for(let k=0;k<n*2;k++){const x=(k+.5)*w/n/2,up=k%2?1:-1;spiral(x,h/2+up*h*.09,h*.24,up,-up*pi/2,1.25);for(const d of [-1,1]){c.beginPath();c.ellipse(x+d*w/n*.2,h/2-up*h*.2,h*.11,h*.05,d*up*.7,0,2*pi);c.fillStyle=col;c.fill()}}}
  function lotus(x,y,s,f,st,lw){for(const [a,k] of [[-1.15,.8],[1.15,.8],[-.62,.95],[.62,.95],[0,1.08]]){c.save();c.translate(x,y);c.rotate(a);path('M0 0 C'+(-.34*s)+' '+(-.3*s)+' '+(-.26*s)+' '+(-.75*s*k)+' 0 '+(-s*k)+' C'+.26*s+' '+(-.75*s*k)+' '+.34*s+' '+(-.3*s)+' 0 0',st,lw,f);c.restore()}}
  c.fillStyle='#fff';c.fillRect(0,0,S,S)

  // ---- faces: 512px = 0.22 m, drawn straight on; the bottom edge is 20 mm under the chin
  function eye(cx,cy,s,o){ // s=+1 for the eye on the image right
    const W=o.w,H=o.h
    c.save();c.translate(cx,cy);c.scale(s,1)
    c.fillStyle=rad(W*.22,-H*.3,W*.72,o.shadow,o.shadow.slice(0,7)+'00');c.fillRect(-W*2,-H*3,W*4,H*5)
    const lid='M'+(-W*.52)+' '+H*.16+' C'+(-W*.36)+' '+(-H*.5)+' '+W*.14+' '+(-H*.74)+' '+W*.52+' '+(-H*.16)
    const low=' C'+W*.42+' '+H*.36+' '+(-W*.2)+' '+H*.56+' '+(-W*.52)+' '+H*.16
    const white=new Path2D(lid+low+'Z');c.fillStyle=lin(0,-H*.5,0,H*.5,'#cfc3c0','#fffaf6','#fffdfa');c.fill(white)
    c.save();c.clip(white);const ix=o.look*s,ir=H*.5
    c.fillStyle=lin(0,-ir,0,ir,...o.iris);c.beginPath();c.ellipse(ix,-H*.05,ir*.84,ir*1.02,0,0,2*pi);c.fill()
    c.strokeStyle=o.iris[0];c.lineWidth=H*.06;c.stroke()
    c.fillStyle='#120c0c';c.beginPath();c.ellipse(ix,-H*.07,ir*.36,ir*.48,0,0,2*pi);c.fill()
    c.fillStyle='#2a161466';c.fillRect(-W,-H*.8,2*W,H*.42)
    c.fillStyle='#fff';c.beginPath();c.ellipse(ix-s*ir*.3,-H*.26,ir*.2,ir*.23,0,0,2*pi);c.fill()
    c.beginPath();c.ellipse(ix+s*ir*.34,H*.17,ir*.1,ir*.1,0,0,2*pi);c.fill();c.restore()
    // tapered upper lash with an outward flick, crease and faint lower lash
    path('M'+(-W*.56)+' '+H*.2+' C'+(-W*.38)+' '+(-H*.52)+' '+W*.14+' '+(-H*.76)+' '+W*.62+' '+(-H*.27)+' C'+W*.55+' '+(-H*.22)+' '+W*.52+' '+(-H*.14)+' '+W*.51+' '+(-H*.08)+' C'+W*.2+' '+(-H*.6)+' '+(-W*.3)+' '+(-H*.4)+' '+(-W*.56)+' '+H*.2,null,0,o.lash)
    if(o.flick)for(const [a,b,l] of [[.5,-.3,.15]])path('M'+a*W+' '+b*H+' q'+l*W*.6+' '+(-H*.05)+' '+l*W+' '+(-H*.24),o.lash,W*.035)
    path('M'+(-W*.34)+' '+(-H*.62)+' C'+(-W*.05)+' '+(-H*.93)+' '+W*.3+' '+(-H*.86)+' '+W*.55+' '+(-H*.6),o.crease,W*.024)
    path('M'+(-W*.12)+' '+H*.47+' C'+W*.2+' '+H*.46+' '+W*.4+' '+H*.2+' '+W*.5+' '+(-H*.02),o.crease,W*.026)
    c.restore()
  }
  cell('faceC',(w,h)=>{
    fill('#fbe4d3',w,h);const m=w/2
    for(const s of [-1,1]){c.fillStyle=rad(m+s*108,322,56,'#f6908080','#f8a89846','#f8b0a000');c.fillRect(0,200,w,200)}
    for(const s of [-1,1])eye(m+s*82,242,s,{w:78,h:52,look:-3,iris:['#1f1614','#3f2e29','#8a6450'],lash:'#2a1a1a',crease:'#a4675a',shadow:'#d9806c44',flick:true})
    for(const s of [-1,1])path(`M${m+s*42} 192 C${m+s*70} 169 ${m+s*106} 164 ${m+s*136} 183 C${m+s*106} 173 ${m+s*74} 178 ${m+s*42} 192Z`,null,0,'#3a2826')
    path(`M${m-5} 326 q5 5 11 1`,'#d58b78',3);path(`M${m+7} 268 q4 26 6 44`,'#efc4ad',3)
    // lips
    path(`M${m-33} 368 C${m-18} 366 ${m-8} 361 ${m} 366 C${m+8} 361 ${m+18} 366 ${m+33} 368 C${m+16} 390 ${m-16} 390 ${m-33} 368Z`,null,0,'#e58272')
    path(`M${m-36} 366 C${m-17} 377 ${m+17} 377 ${m+36} 366`,'#b2504a',2);path(`M${m-9} 381 q9 4 18 0`,'#f9b5a6',3.4)
    // forehead huadian
    for(const a of [-.62,0,.62]){c.save();c.translate(m+a*7,124);c.rotate(a);path('M0 0 C-7 -8 -6 -19 0 -26 C6 -19 7 -8 0 0',null,0,'#c43f4b');c.restore()}
    path(`M${m} 130 l4 6 l-4 7 l-4 -7Z`,null,0,'#c43f4b')
  })
  cell('faceW',(w,h)=>{
    fill('#eab68e',w,h);const m=w/2
    for(const s of [-1,1]){c.fillStyle=rad(m+s*108,326,60,'#cf7c5538','#cf7c5500');c.fillRect(0,200,w,240)}
    for(const s of [-1,1])eye(m+s*80,244,s,{w:88,h:44,look:0,iris:['#1c1413','#3c2820','#7a4f34'],lash:'#1c1312',crease:'#8a4a34',shadow:'#b3623f55'})
    for(const s of [-1,1])path(`M${m+s*30} 208 C${m+s*62} 188 ${m+s*104} 178 ${m+s*140} 194 C${m+s*110} 195 ${m+s*70} 203 ${m+s*32} 220Z`,null,0,'#231917')

    path(`M${m+13} 292 C${m+17} 306 ${m+19} 314 ${m+14} 324 q-12 7 -26 2`,'#b9744f',3)
    path(`M${m-36} 380 C${m-14} 377 ${m+14} 377 ${m+37} 381`,'#7d3a2c',6);path(`M${m-18} 401 q18 5 36 0`,'#bd7455',4)
    for(const s of [-1,1])path(`M${m+s*62} 346 q${s*3} 24 ${-s*7} 42`,'#c4835f',3)
  })

  // ---- calligraphy
  const zh='"Kaiti SC","STKaiti","Songti SC",serif'
  jobs.push(async()=>{
    const im={};for(const k in seals)im[k]=await img(seals[k])
    cell('plaque',(w,h)=>{
      fill(lin(0,0,0,h,'#eac26a','#a9742a','#e0b257'),w,h)
      for(let i=0;i<14;i++){cloud(20+i*37,17,13,'#6f4715',5);cloud(20+i*37,h-15,13,'#6f4715',5);cloud(20+i*37,16,13,'#ffe7a4',2);cloud(20+i*37,h-16,13,'#ffe7a4',2)}
      for(let i=0;i<7;i++)for(const x of [18,w-18]){cloud(x,42+i*35,12,'#6f4715',5);cloud(x,41+i*35,12,'#ffe7a4',2)}
      c.fillStyle='#5b3a12';c.fillRect(35,31,w-70,h-62)
      c.fillStyle=lin(0,40,0,h-40,'#1d2450','#141a3c','#1a2148');c.fillRect(40,36,w-80,h-72)
      c.strokeStyle='#d8ab55';c.lineWidth=2.5;c.strokeRect(49,45,w-98,h-90)
      // Right to left: 廣 on the right, 寒 in the centre, 宮 on the left.
      const tint=document.createElement('canvas');tint.width=tint.height=300;const t=tint.getContext('2d')
      ;['gong','han','guang'].forEach((k,i)=>{
        t.globalCompositeOperation='source-over';t.clearRect(0,0,300,300);t.drawImage(im[k],0,0,300,300)
        const d=t.getImageData(0,0,300,300);let x0=300,x1=0,y0=300,y1=0
        for(let y=0;y<300;y++)for(let x=0;x<300;x++)if(d.data[(y*300+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
        t.globalCompositeOperation='source-in';const g=t.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#fff1bd');g.addColorStop(.5,'#f0c763');g.addColorStop(1,'#ffe39a');t.fillStyle=g;t.fillRect(0,0,300,300)
        const H=184,W=Math.min(122,(x1-x0)*H/(y1-y0)*1.06),cx=w/2+(i-1)*137
        c.shadowColor='#000a';c.shadowBlur=5;c.shadowOffsetY=3;c.drawImage(tint,x0,y0,x1-x0,y1-y0,cx-W/2,h/2-H/2,W,H);c.shadowColor='transparent'
      })
    })
  })
  cell('welcome',(w,h)=>{
    fill('#f4e6c4',w,h);strokes(w,h,260,['#e2cb9a55','#fff7e066','#d8bd8644'],60,1.4,0,.3)
    c.strokeStyle='#b98a35';c.lineWidth=5;c.strokeRect(10,10,w-20,h-20);c.lineWidth=1.8;c.strokeRect(19,19,w-38,h-38)
    for(const [x,y] of [[62,46],[w-62,h-42]])cloud(x,y,22,'#6fa594',3)
    c.fillStyle='#17383d';c.font='bold 76px '+zh;c.textAlign='center';c.textBaseline='middle';c.fillText('广寒宫欢迎你',w/2,h/2+3,w-54)
  })
  cell('stele',(w,h)=>{
    fill('#22333a',w,h);strokes(w,h,500,['#2c424a66','#1a282e66'],50,3,.4,3)
    c.strokeStyle='#c9a052';c.lineWidth=5;c.strokeRect(14,14,w-28,h-28);c.lineWidth=1.6;c.strokeRect(23,23,w-46,h-46)
    c.fillStyle='#ffe2a0';c.textAlign='center';c.font='bold 43px '+zh;c.fillText('玉兔之名 · 广寒传说',w/2,78,w-70)
    for(const x of [150,w-150])cloud(x,112,15,'#c9a052',2.4);c.fillStyle='#c9a052';c.fillRect(190,108,w-380,2)
    c.fillStyle='#f3ecd8';c.font='27px '+zh;c.textAlign='left'
    ;['古时传说，嫦娥奔月，居于','广寒宫；白玉兔伴其左右，','日夜捣制长生灵药；吴刚于','月桂树下挥斧，树随砍随合，','金桂清香，千年不散。','','二〇一三年，中国探月工程','面向全球征名，中国首辆月','球车定名“玉兔号”，随嫦娥','三号落月雨海。神话与航天，','自此在月上相逢。'].forEach((l,i)=>{if(l)c.fillText(l,52,164+i*41-(i>5?16:0),w-100)})
  })

  // ---- architecture
  cell('lattice',(w,h)=>{
    fill('#7a2c23',w,h);c.fillStyle='#56190f';c.fillRect(12,12,w-24,h-24)
    c.fillStyle=lin(0,20,0,340,'#cf7f36','#f7bd68','#c4722e');c.fillRect(20,20,w-40,318)
    c.strokeStyle='#86301f';c.lineWidth=6
    for(let i=0;i<=6;i++){const x=20+i*(w-40)/6;c.beginPath();c.moveTo(x,20);c.lineTo(x,338);c.stroke()}
    for(let j=0;j<=9;j++){const y=20+j*318/9;c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke()}
    c.lineWidth=4;for(let i=0;i<6;i++)for(let j=0;j<9;j++)if((i+j)%2){const x=20+(i+.5)*(w-40)/6,y=20+(j+.5)*318/9;c.beginPath();c.moveTo(x,y-17);c.lineTo(x+18,y);c.lineTo(x,y+17);c.lineTo(x-18,y);c.closePath();c.stroke()}
    for(const [y,k] of [[352,40],[404,92]]){c.fillStyle='#93402f';c.fillRect(20,y,w-40,k);c.strokeStyle='#d2a14c';c.lineWidth=3;c.strokeRect(27,y+7,w-54,k-14)}
    cloud(w/2,372,15,'#e0b45c',3);cloud(w/2,452,30,'#e0b45c',4)
  })
  cell('scroll',(w,h)=>{fill('#5e3520',w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++)cloud(32+i*64+(j%2?14:-6),36+j*62,23,'#3a1d0f',7),cloud(32+i*64+(j%2?14:-6),34+j*62,25,'#e2b45a',6)})
  cell('beam',(w,h)=>{
    fill('#2d6d70',w,h);c.fillStyle='#c79a47';c.fillRect(0,0,w,9);c.fillRect(0,h-9,w,9)
    path(`M96 ${h/2} L134 18 L${w-134} 18 L${w-96} ${h/2} L${w-134} ${h-18} L134 ${h-18}Z`,'#e6c98a',5,'#2a5a78')
    lotus(w/2,h*.68,36,'#f2d9a0','#a2543a',2);for(const x of [180,w-180])cloud(x,h/2+4,22,'#e8c572',3.4)
    // xuanzi whirl flowers at both ends of each bay
    for(const x of [46,w-46]){for(const [r,f] of [[44,'#e9d6a4'],[39,'#2f6480'],[28,'#e9d6a4'],[24,'#3f8f82'],[12,'#d7663c'],[6,'#ffe0a0']]){c.fillStyle=f;c.beginPath();c.arc(x,h/2,r,0,2*pi);c.fill()}for(let i=0;i<8;i++){c.strokeStyle='#e9d6a4';c.lineWidth=2.5;c.beginPath();c.arc(x+33*Math.cos(i*pi/4),h/2+33*Math.sin(i*pi/4),8,i,i+4);c.stroke()}}
  })
  cell('gong',(w,h)=>{fill('#a9502f',w,h);path(`M0 ${h} L${w/2} 8 L${w} ${h}Z`,'#e2bc6a',6,'#bf6238');lotus(w/2,h-14,58,'#e8c06a','#7c2f1c',2.5);for(const x of [36,w-36])cloud(x,36,17,'#e2bc6a',3)})
  const jade=(w,h)=>{fill('#dedccf',w,h);strokes(w,h,40,['#c3c8bd55','#f7f4e966'],120,7,.7,1.4)}
  cell('baluster',(w,h)=>{
    jade(w,h);c.fillStyle='#68706a';for(let i=0;i<3;i++){const x=48+i*80;c.beginPath();c.roundRect(x-31,34,62,62,16);c.fill();path(`M${x} 32 v66`,'#eae7da',15);path(`M${x-15} 66 h30`,'#eae7da',15)}
    c.strokeStyle='#8d938b';c.lineWidth=5;c.strokeRect(17,122,w-34,112);c.strokeStyle='#fbf9ef';c.lineWidth=2.5;c.strokeRect(20,125,w-40,112)
    cloud(w/2+1,185,39,'#8f968d',8);cloud(w/2,182,39,'#f8f6eb',3.5)
  })
  cell('terrace',(w,h)=>{
    jade(w,h);const line=(y,k,a,b)=>{c.fillStyle=a;c.fillRect(0,y,w,k);c.fillStyle=b;c.fillRect(0,y+k,w,5)}
    line(0,20,'#f0eee3','#9ba097');line(h-24,19,'#f0eee3','#9ba097')
    for(let i=0;i<4;i++){lotus(32+i*64,68,36,'#ebe8dc','#b3b8ac',3);c.save();c.translate(32+i*64,190);c.scale(1,-1);lotus(0,0,38,'#ebe8dc','#b3b8ac',3);c.restore()}
    c.fillStyle='#cfd0c4';c.fillRect(0,80,w,74);vineBox();function vineBox(){c.save();c.translate(0,80);vine(w,76,'#a0a69b',6,2);c.translate(0,-2);vine(w,76,'#f3f0e5',3.4,2);c.restore()}
  })
  cell('stone',(w,h)=>{jade(w,h);c.strokeStyle='#a9aca1';c.lineWidth=3;c.strokeRect(1,1,w-2,h-2)})
  cell('tile',(w,h)=>{fill('#ffffff',w,h);c.fillStyle=lin(0,0,0,h,'#b9d8c8','#ffffff','#a9cbbb');c.fillRect(0,0,w,h);for(let j=0;j<8;j++){c.fillStyle='#48695f88';c.fillRect(0,j*32,w,4);c.fillStyle='#ffffff99';c.fillRect(0,j*32+4,w,5)}strokes(w,h,120,['#6fa08c44','#ffffff66'],50,5)})
  cell('gold',(w,h)=>{fill('#dba845',w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){cloud(32+i*64,36+j*64,24,'#8a5b1a',7);cloud(31+i*64,34+j*64,24,'#ffe39a',3)}})
  cell('lantern',(w,h)=>{fill('#8f231d',w,h);c.fillStyle=lin(0,22,0,h-22,'#f0622c','#ffc56e','#ea5426');c.fillRect(20,22,w-40,h-44);c.strokeStyle='#a32a20';c.lineWidth=7;for(const x of [74,w-74]){c.beginPath();c.moveTo(x,22);c.lineTo(x,h-22);c.stroke()}c.strokeRect(20,22,w-40,h-44);cloud(w/2,h/2+4,28,'#b5301f',6)})

  // ---- cloth, hair and natural materials
  const cloth=(w,h,base,cols)=>{fill(base,w,h);strokes(w,h,240,cols,110,7,pi/2,.35)}
  cell('robe',(w,h)=>{cloth(w,h,'#c6e8de',['#b6ddd144','#d2eee433','#b0d8cc33']);for(const [x,y,s] of [[110,110,32],[360,190,38],[180,330,36],[420,420,30],[70,450,26]])cloud(x,y,s,'#d9bd72',3)})
  cell('hem',(w,h)=>{
    cloth(w,h,'#bfe4da',['#b0dacf44','#cdebe233'])
    c.strokeStyle='#dcb863';c.lineWidth=4;c.fillStyle='#e7c876';c.beginPath();c.arc(330,190,62,.5,5.2);c.arc(352,170,50,4.9,.9,true);c.fill()
    for(const [x,y,s] of [[130,160,40],[230,290,42],[430,300,32],[90,320,30]])cloud(x,y,s,'#d9b765',4)
    for(let r=0;r<4;r++)for(let i=-1;i<8;i++){const x=i*74+(r%2?37:0),y=404+r*32;c.fillStyle=['#8fc0b4','#a2cfc4'][r%2];c.beginPath();c.arc(x+37,y+36,42,pi,0);c.fill();for(const q of [40,28,16]){c.strokeStyle='#dcb863';c.lineWidth=2.6;c.beginPath();c.arc(x+37,y+36,q,pi,0);c.stroke()}}
  })
  cell('border',(w,h)=>{fill('#8fbfaf',w,h);c.fillStyle='#d6b05c';c.fillRect(0,0,w,6);c.fillRect(0,h-6,w,6);c.save();vine(w,h,'#ecd08a',4.4,8);c.restore()})
  cell('band',(w,h)=>{fill('#86b3a1',w,h);c.fillStyle='#d6b05c';c.fillRect(0,0,w,7);c.fillRect(0,h-7,w,7);vine(w,h,'#efd58f',4.5,2)})
  cell('skirt',(w,h)=>{fill(lin(0,0,0,h,'#cfe6da','#e6f2e6','#f6f3e4'),w,h);for(let i=0;i<8;i++){const x=i*32;c.fillStyle=lin(x,0,x+32,0,'#8fc0b277','#ffffff00','#ffffff88');c.fillRect(x,0,32,h)}strokes(w,h,60,['#a9d0c455','#ffffff66'],220,3,pi/2,.03);c.globalAlpha=.8;for(let i=0;i<4;i++)cloud(32+i*64,h-34,15,'#d9bd72',2.6);c.globalAlpha=1})
  cell('hair',(w,h)=>{fill('#2a2224',w,h);strokes(w,h,520,['#3d3336aa','#181214aa','#54474a88','#6c5b5c55'],260,2.6,pi/2,.05);c.fillStyle=lin(0,h*.1,0,h*.5,'#8a767200','#a08a863c','#8a767200');c.fillRect(0,0,w,h)})
  cell('indigo',(w,h)=>{cloth(w,h,'#4b678c',['#3b547655','#5f7ca055','#33496a55']);strokes(w,h,200,['#6d88a833'],20,1.6,0,.1)})
  cell('weave',(w,h)=>{fill('#e8e8e8',w,h);strokes(w,h,180,['#ffffff77','#c4c4c855'],50,3,pi/2,.4)})
  cell('sash',(w,h)=>{cloth(w,h,'#cf9f3f',['#a9782a66','#eac56c77']);})
  cell('ribbon',(w,h)=>{fill(lin(0,0,0,h,'#ffe9a8','#fff4d2','#f7cdb4'),w,h);strokes(w,h,40,['#ffffff44','#f3c98a2c'],220,5,0,.03);c.fillStyle='#e8bd58';c.fillRect(0,0,w,6);c.fillRect(0,h-6,w,6)})
  cell('fur',(w,h)=>{fill('#fbf6ee',w,h);strokes(w,h,900,['#ffffffaa','#eadccf77','#e3d1c255','#fffdf8aa'],20,1.8,pi/2,.7)})
  cell('bark',(w,h)=>{
    fill('#6d4f36',w,h);strokes(w,h,700,['#7f6044aa','#57402caa','#94724faa'],150,7,pi/2,.16)
    for(let k=0;k<46;k++){let x=R()*w,y=-40;const lw=3+R()*8;c.beginPath();c.moveTo(x,y);while(y<h+40){y+=22;x+=(R()-.5)*20;c.lineTo(x,y)}c.strokeStyle='#2f1f16';c.lineWidth=lw;c.stroke();c.save();c.translate(lw*.7,0);c.strokeStyle='#b08b61';c.lineWidth=2;c.stroke();c.restore()}
    for(let k=0;k<60;k++){c.strokeStyle='#33221899';c.lineWidth=2.5;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+20+R()*18,y+(R()-.5)*14);c.stroke()}
  })
  cell('wood',(w,h)=>{fill('#8a5f3c',w,h);strokes(w,h,260,['#6d4729aa','#a87a50aa'],240,3,pi/2,.03)})
  cell('axe',(w,h)=>{ // u: poll to edge, v: height
    fill(lin(0,0,w,0,'#3c5552','#58756e','#7f9a92'),w,h);strokes(w,h,120,['#ffffff1f','#0002'],60,3,0,.2)
    c.fillStyle=lin(w*.74,0,w,0,'#a9bbb3','#f4fbf6','#ffffff');c.beginPath();c.moveTo(w*.8,0);c.quadraticCurveTo(w*.7,h/2,w*.8,h);c.lineTo(w,h);c.lineTo(w,0);c.fill()
    c.strokeStyle='#d8b55e';c.lineWidth=5;c.beginPath();c.moveTo(w*.76,6);c.quadraticCurveTo(w*.66,h/2,w*.76,h-6);c.stroke();cloud(w*.42,h*.52,42,'#d8b55e',6)
  })
  cell('eye',(w,h)=>{ // glossy ruby iris, painted gradients only: no emission
    fill('#3a0a12',w,h);c.fillStyle=lin(0,16,0,h-10,'#6a0d1b','#c2243c','#f0566a','#ffb3b0');c.beginPath();c.ellipse(w/2,h/2+4,110,118,0,0,2*pi);c.fill()
    c.fillStyle='#240409';c.beginPath();c.ellipse(w/2,h/2-6,42,54,0,0,2*pi);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(90,76,31,37,-.3,0,2*pi);c.fill();c.beginPath();c.arc(168,170,13,0,2*pi);c.fill();c.beginPath();c.arc(148,196,7,0,2*pi);c.fill()
  })
  cell('mortar',(w,h)=>{
    fill('#8fc3a9',w,h);strokes(w,h,50,['#a8d6be33','#7db39a33'],140,14,.1,.3)
    c.fillStyle='#d2aa50';c.fillRect(0,0,w,7);c.fillRect(0,36,w,5);c.save();c.translate(0,8);vine(w,28,'#e8c872',3,16);c.restore()
    for(let i=0;i<8;i++){const x=64+i*128;if(i%2){lotus(x,136,56,'#c4e6d2','#4f8671',4)}else{cloud(x+2,102,33,'#477a67',9);cloud(x,99,33,'#d3efdf',4)}}
    for(let i=0;i<24;i++)path(`M${i*w/24} ${h} C${i*w/24} 160 ${(i+.5)*w/24} 150 ${(i+.5)*w/24} 146 C${(i+.5)*w/24} 150 ${(i+1)*w/24} 160 ${(i+1)*w/24} ${h}`,'#4f8671',3.4,'#aad8c0')
  })
  cell('leaf',(w,h)=>{fill(lin(0,0,0,h,'#dcecc0','#ffffff','#b9d6b4'),w,h);path(`M${w/2} 0 V${h}`,'#f4ffd8',8);for(let i=0;i<8;i++)path(`M${w/2} ${i*32} L8 ${i*32-34} M${w/2} ${i*32} L${w-8} ${i*32-34}`,'#7fa57a88',3)})
  cell('flower',(w,h)=>{fill('#ffc93f',w,h);c.fillStyle=lin(0,0,0,h,'#fff0a0','#ffcf4a','#ee9420');c.fillRect(0,0,w,h)})
  cell('elixir',(w,h)=>{fill('#ffcf5c',w,h);c.fillStyle=rad(w/2,h/2,w*.6,'#fffbe0','#ffe08a','#f0a030');c.fillRect(0,0,w,h);c.strokeStyle='#fff6cf';c.lineWidth=9;spiral(w/2,h/2,92,1,0,2.4);c.lineWidth=5;spiral(w/2,h/2,92,1,pi,2.4)})
  cell('notch',(w,h)=>{fill('#5a2a0c',w,h);c.fillStyle=rad(w/2,h/2,w*.52,'#fbe3b0','#f0c079','#c07f3c','#4a2a16');c.fillRect(0,0,w,h);strokes(w,h,60,['#fff0c877','#8a542877'],70,4,pi/2,.2)})
  cell('white',(w,h)=>fill('#fff',w,h))
  for(const j of jobs)await j()
  return el.toDataURL('image/png')
}
