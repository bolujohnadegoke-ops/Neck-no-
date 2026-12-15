(() => {
  const canvas = document.getElementById("screen");
  const ctx = canvas.getContext("2d");
  const captionEl = document.getElementById("caption");
  const labelEl = document.getElementById("sceneLabel");
  const progressEl = document.getElementById("progress");
  const playBtn = document.getElementById("playBtn");
  const voiceBtn = document.getElementById("voiceBtn");
  const loadingEl = document.getElementById("loading");
  const W = canvas.width, H = canvas.height;
  const DUR = 6;
  const scenes = [
    {name:"THE RULE", text:"In this strange town, every time someone says “no,” their neck grows longer.", narration:"In this strange town, every time someone says no, their neck grows longer."},
    {name:"THE YES BOY", text:"He has never said no. His neck is perfectly normal… but everyone takes advantage of him.", narration:"He has never said no. His neck is perfectly normal, but everyone takes advantage of him."},
    {name:"EVERYONE WANTS SOMETHING", text:"Classmates steal his homework help. Neighbors make him clean. Even strangers take his lunch.", narration:"Classmates make him do their homework. Neighbors make him clean their houses. Even strangers take his lunch."},
    {name:"THE MYSTERIOUS OFFER", text:"Then one day, a mysterious old man arrives in a limousine with an unusual offer.", narration:"Then one day, a mysterious old man arrives in a limousine with an unusual offer."},
    {name:"THE ABANDONED FACTORY", text:"He is given a bankrupt factory. Inside, he discovers a broken machine.", narration:"He is given a bankrupt factory. Inside, he discovers a broken machine."},
    {name:"THE BIG IDEA", text:"The label reads: NECK SHRINKING MACHINE. He fixes it—and sees an opportunity.", narration:"The label reads, Neck Shrinking Machine. He fixes it, and sees an opportunity."},
    {name:"A MILLION-DOLLAR BUSINESS", text:"He charges $1,000 per treatment. Soon, the whole town is lining up. He becomes a billionaire.", narration:"He charges one thousand dollars per treatment. Soon, the whole town is lining up, and he becomes the richest person in the world."},
    {name:"THE FINAL REQUEST", text:"The same boy who stole his lunch arrives at his mansion and demands a million dollars.", narration:"The same boy who used to steal his lunch arrives at his mansion and demands a million dollars."},
    {name:"THE FIRST NO", text:"He smiles and says: “No.” His neck blasts through the roof. And he has never felt happier.", narration:"He smiles and says, no. His neck shoots straight through the roof. And for the first time, he has never felt happier."}
  ];
  let playing=false, elapsed=0, last=0, voiceOn=true, lastScene=-1, raf=0;

  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  function rounded(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=4;ctx.stroke();}}
  function text(str,x,y,size,color="#fff",align="center",weight="800"){ctx.font=`${weight} ${size}px system-ui, sans-serif`;ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(str,x,y);}
  function line(x1,y1,x2,y2,color="#263044",width=8){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.stroke();}
  function circle(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=4;ctx.stroke();}}
  function gradient(top,bottom){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bottom);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
  function person(x,y,scale=1,shirt="#54b9a9",neck=35,opts={}) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    // legs and body
    line(-22,105, -28,175,"#26354a",14);line(22,105,28,175,"#26354a",14);
    rounded(-48,38,96,94,18,shirt,"#18263b");
    // neck
    rounded(-13,20-neck,26,neck+30,9,"#d99a73");
    circle(0,-5-neck,39,"#eab18a","#754c43");
    // hair
    ctx.beginPath();ctx.arc(0,-17-neck,39,Math.PI,Math.PI*2);ctx.lineTo(39,-8-neck);ctx.quadraticCurveTo(10,-28-neck,-39,-7-neck);ctx.fillStyle=opts.hair||"#332a2a";ctx.fill();
    circle(-13,-7-neck,4,"#24212a");circle(13,-7-neck,4,"#24212a");
    line(-9,10-neck,9,10-neck,"#8d4c45",3);
    ctx.restore();
  }
  function building(x,y,w,h,color,label){rounded(x,y,w,h,7,color);for(let yy=y+24;yy<y+h-18;yy+=48)for(let xx=x+20;xx<x+w-15;xx+=42)rounded(xx,yy,23,27,"#f7d99b");text(label,x+w/2,y+h+27,19,"#dce4f2");}
  function town(){gradient("#6b9ec1","#e6b77c");circle(585,165,75,"#ffe6a2");for(let i=0;i<7;i++)building(i*110-25,520-(i%3)*45,100,270+(i%3)*45,["#7e8ca5","#b46f68","#d39a68"][i%3],"");rounded(0,785,W,495,0,"#52616c");line(0,930,W,930,"#f3dba0",7);person(360,850,1.4,"#55b9a9",35);}
  function sceneDraw(index,t) {
    const bob=Math.sin(t*5)*5;
    if(index===0){
      town();text("ONE TOWN. ONE STRANGE RULE.",360,260,34,"#172a40");
      // long-neck person
      person(145,850,.9,"#d68c53",125,{hair:"#3a2926"});text("SAYS “NO”",145,610,22,"#fff");
      person(560,850,.9,"#55b9a9",35);text("SAYS “YES”",560,610,22,"#fff");
      line(150,610,150,720,"#f6e4ce",3);
    } else if(index===1){
      gradient("#c7d7e9","#f5c98d");building(30,400,210,370,"#9aadc4","SCHOOL");building(480,420,210,350,"#bd9b83","HOME");
      person(360,850,1.5,"#54b9a9",35,{hair:"#2e2525"});text("THE YES BOY",360,300,40,"#25334a");
      for(let i=0;i<3;i++){circle(110+i*250,930,20,"#e5b18d");}
    } else if(index===2){
      gradient("#a6c7dc","#f0c18a");rounded(55,360,610,570,24,"#e9d7bd");text("A VERY BUSY DAY",360,420,34,"#5b4650");
      person(190,780,.8,"#54b9a9",35);person(510,780,.8,"#d98b53",90);
      rounded(90,600,165,95,12,"#fff2d7");text("HOMEWORK",172,655,20,"#604e4b");
      rounded(405,600,220,95,12,"#7c9a75");text("CLEAN THIS!",515,655,20);
      rounded(270,940,180,95,15,"#e2a24e");text("LUNCH",360,1000,25,"#4d3424");
      line(290,950,430,1020,"#fff0cf",5);
    } else if(index===3){
      gradient("#17283d","#b47c62");circle(590,170,58,"#f5d69c");rounded(60,580,600,310,38,"#17202d","#73819a");
      rounded(100,620,520,205,26,"#29384b");rounded(150,650,170,100,15,"#82a9bf");rounded(400,650,170,100,15,"#82a9bf");
      circle(175,900,55,"#10151f");circle(545,900,55,"#10151f");circle(175,900,25,"#a8b6c7");circle(545,900,25,"#a8b6c7");
      person(360,890,1.1,"#54b9a9",35);
      person(555,450,.85,"#b4b6bb",35,{hair:"#e2e0d8"});
      text("A MYSTERIOUS OFFER",360,270,35,"#fff");
    } else if(index===4){
      gradient("#343b4a","#9b806c");building(80,390,560,440,"#59636e","FACTORY");rounded(160,300,400,90,12,"#26313f");text("BANKRUPT FACTORY",360,360,32,"#e8e2d6");
      person(360,900,1.25,"#54b9a9",35);
      for(let i=0;i<3;i++){line(180+i*180,520,180+i*180,740,"#333e4a",15);}
    } else if(index===5){
      gradient("#25384a","#9b7866");rounded(95,430,530,520,25,"#596777","#a7b2be");
      rounded(190,520,340,330,22,"#26384b","#90a3b7");text("NECK",360,600,40,"#d7e4ef");text("SHRINKING",360,660,34,"#d7e4ef");text("MACHINE",360,720,40,"#b7f078");
      circle(360,790,35,"#b7f078");line(360,790,360,760,"#25384a",8);
      person(360,1030,1.05,"#54b9a9",35);
      for(let i=0;i<5;i++)circle(130+i*115,380,7,"#f4d78b");
    } else if(index===6){
      gradient("#7ab6c8","#f5d28b");building(30,520,170,260,"#b2a4a0","CLINIC");building(520,480,170,300,"#c49b70","BANK");
      person(360,860,1.4,"#54b9a9",35);rounded(250,300,220,100,18,"#b7f078");text("$1,000",360,365,42,"#1c2a20");
      for(let i=0;i<5;i++){person(80+i*140,1040,.55,"#d68c53",130+i*18);}
      text("BUSINESS IS BOOMING",360,220,34,"#213a4a");
    } else if(index===7){
      gradient("#24344c","#8c6d72");building(45,420,630,500,"#d6c4ae","MANSION");rounded(100,990,520,100,18,"#18283b");
      person(360,850,1.3,"#54b9a9",35);person(555,980,.72,"#d78d55",35);
      rounded(430,720,220,75,13,"#fff1d8");text("$1,000,000!",540,768,22,"#513d36");
      text("ONE LAST REQUEST…",360,280,36,"#fff");
    } else {
      gradient("#6a94ba","#e9bd86");building(35,460,650,510,"#e4d5bf","HIS MANSION");
      // roof opening
      ctx.fillStyle="#26364b";ctx.fillRect(275,440,170,100);
      person(360,900,1.25,"#54b9a9",clamp(45+t*440,45,490));
      line(360,450,360,90,"#d99a73",30);circle(360,80,35,"#eab18a");
      text("NO!",360,300,75,"#b7f078");text("FINALLY FREE.",360,1120,36,"#fff");
      for(let i=0;i<18;i++){const a=i*Math.PI/9;line(360+Math.cos(a)*90,680+Math.sin(a)*90,360+Math.cos(a)*125,680+Math.sin(a)*125,"#ffe48d",5);}
    }
    // cinematic vignette
    const v=ctx.createRadialGradient(W/2,H/2,260,W/2,H/2,760);v.addColorStop(0,"#0000");v.addColorStop(1,"#07101d66");ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  }
  function sceneAt(time){return Math.min(scenes.length-1,Math.floor(time/DUR));}
  function speakScene(i){
    if(!voiceOn||!window.speechSynthesis)return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(scenes[i].narration);
    utterance.rate=0.94;utterance.pitch=1.02;utterance.volume=1;
    const voices=speechSynthesis.getVoices();
    const preferred=voices.find(v=>/en-US|en-GB/i.test(v.lang));
    if(preferred)utterance.voice=preferred;
    speechSynthesis.speak(utterance);
  }
  function render(){
    const i=sceneAt(elapsed), local=elapsed-i*DUR;
    ctx.clearRect(0,0,W,H);sceneDraw(i,local);
    if(i!==lastScene){lastScene=i;captionEl.textContent=scenes[i].text;labelEl.textContent=`SCENE ${i+1} · ${scenes[i].name}`;if(playing)speakScene(i);}
    const total=scenes.length*DUR;
    progressEl.style.width=`${elapsed/total*100}%`;
    document.getElementById("timeNow").textContent=fmt(elapsed);
    document.getElementById("timeTotal").textContent=fmt(total);
    if(playing&&elapsed<total){raf=requestAnimationFrame(tick);}else if(elapsed>=total){playing=false;playBtn.textContent="↻ Play again";if(window.speechSynthesis)speechSynthesis.cancel();}
  }
  function fmt(s){const n=Math.floor(s);return `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`;}
  function tick(ts){if(!last)last=ts;const dt=Math.min((ts-last)/1000,.05);last=ts;elapsed=Math.min(scenes.length*DUR,elapsed+dt);render();}
  function play(){if(elapsed>=scenes.length*DUR){elapsed=0;lastScene=-1;}playing=true;last=0;playBtn.textContent="Ⅱ Pause";render();}
  function pause(){playing=false;cancelAnimationFrame(raf);playBtn.textContent="▶ Resume";if(window.speechSynthesis)speechSynthesis.pause();}
  playBtn.addEventListener("click",()=>playing?pause():play());
  document.getElementById("restartBtn").addEventListener("click",()=>{playing=false;cancelAnimationFrame(raf);if(window.speechSynthesis)speechSynthesis.cancel();elapsed=0;lastScene=-1;playBtn.textContent="▶ Play story";render();});
  voiceBtn.addEventListener("click",()=>{voiceOn=!voiceOn;voiceBtn.textContent=voiceOn?"🔊 Voice: on":"🔇 Voice: off";voiceBtn.setAttribute("aria-pressed",String(!voiceOn));if(!voiceOn&&window.speechSynthesis)speechSynthesis.cancel();else if(playing)speakScene(sceneAt(elapsed));});
  document.getElementById("fullBtn").addEventListener("click",()=>{const stage=document.querySelector(".stage-wrap");if(stage.requestFullscreen)stage.requestFullscreen();});
  loadingEl.style.display="none";render();
  // Keep the canvas crisp on high-density screens.
  window.addEventListener("resize",()=>render());
})();