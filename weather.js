(()=>{
 const states={spring:['晴春',0,.085,0],mist:['薄雾',.44,.18,.007],shower:['阵雨',.87,.98,.004],clearing:['雨后初晴',.19,.8,.0013]};
 const weather=window.dkClimate={sky:{value:0},wet:{value:.085},fog:0,mode:'spring',time:{value:0}};
 let buttons='',canvas,ctx,particles=[],last=0,frame=0;
 for(const [id,[name]] of Object.entries(states))buttons+='<button data-season="'+id+'">'+name+'</button>';
 document.body.insertAdjacentHTML('beforeend','<div id="dkWeather"><button id="dkSeason" aria-expanded="false" title="切换天气">晴春</button><div hidden id="dkChoices">'+buttons+'</div></div><canvas id="showers" aria-hidden="true"></canvas>');
 const wrap=document.getElementById('dkWeather'),select=document.getElementById('dkSeason'),options=document.getElementById('dkChoices');
 canvas=document.getElementById("showers");ctx=canvas.getContext('2d');
 function size(){
  canvas.width=innerWidth;canvas.height=innerHeight;
  particles=Array.from({length:Math.min(1050,Math.floor(innerWidth*innerHeight/1220))},()=>[Math.random()*innerWidth,Math.random()*innerHeight,.38+Math.random()*.85])
 }
 function draw(t){
  if(weather.mode!=='shower')return;
  const dt=Math.min(.05,(t-last)*.001);last=t;let w=innerWidth,h=innerHeight;
  ctx.clearRect(0,0,w,h);
  for(let p of particles){
   const speed=p[2],len=speed*17;
   p[0]-=(74+18*Math.sin(t*.00067))*dt*speed;p[1]+=720*dt*speed;
   if(p[1]>h+30){p[1]=-28;p[0]=Math.random()*(w+25)}
   if(p[0]<-5)p[0]=w+5;
   ctx.strokeStyle='rgba(217,236,248,'+(.14*speed)+')';ctx.lineWidth=.88*speed;
   ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-len*.12,p[1]+len);ctx.stroke()
  }
  frame=requestAnimationFrame(draw)
 }
 function menu(show){options.hidden=!show;select.setAttribute('aria-expanded',String(show))}
 function change(id){
  if(!Object.hasOwn(states,id))return;
  let [txt,gray,wet,haze]=states[id];
  select.textContent=txt+'  ⌄';weather.mode=id;weather.sky.value=gray;weather.wet.value=wet;weather.fog=haze;
  for(const b of options.children)b.setAttribute('aria-pressed',String(b.dataset.season===id));
  cancelAnimationFrame(frame);ctx.clearRect(0,0,canvas.width,canvas.height);
  if(id==='shower'){size();frame=requestAnimationFrame(draw)}
  menu(false);select.blur();
 }
 select.onclick=()=>menu(options.hidden);
 options.onclick=e=>change(e.target.dataset.season);
 wrap.onpointerdown=e=>e.stopPropagation();
 document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))menu(false)});
 window.addEventListener('resize',()=>{if(weather.mode==='shower')size()});
 const q=new URLSearchParams(location.search).get('weather');
 change(Object.hasOwn(states,q)?q:'spring');
})();
