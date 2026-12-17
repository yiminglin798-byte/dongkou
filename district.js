(()=>{
const spoken6={"一": "1", "二": "2", "三": "3", "四": "4", "五": "5", "六": "6", "七": "7", "八": "8", "九": "9", "十": "10", "十一": "11", "十二": "12", "十三": "13", "十四": "14", "十五": "15", "十六": "16", "十七": "17", "十八": "18", "十九": "19", "二十": "20", "二十一": "21", "二十二": "22", "二十三": "23", "二十四": "24"};
function normalize6(s){return s.replace(/第?([123一二三])排([一二三四五六七八九十\d]+)号?$/,(_,r,n)=>'第'+(' 一二三'[+r]||r)+'排'+(spoken6[n]||n)+'号')}
document.addEventListener('input',ev=>{
 if(ev.target.id!=='keyword'||ev.isComposing)return;
 const t=ev.target.value;
 if(/排[一二三四五六七八九十]+号$/.test(t))ev.target.value=normalize6(t)
},true);
const el=id=>document.getElementById(id);
document.body.insertAdjacentHTML('beforeend',`
<button id="dkFinder" title="查找地标、核对建筑和高德地图"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7 9 4 15 7 21 4V17L15 20 9 17 3 20Z M9 4V17 M15 7V20"/></svg>查周边</button>
<dialog id="dkBoard" aria-label="街区查询"><header><strong>洞口街区</strong><a href="./lanes.html" style="color:#24685f;font-size:14px">门牌簿</a><a id="backMap" href="./map.html" style="color:#24685f;font-size:14px">返回高德地图</a><button id="dkClose" class="end">关闭 ×</button></header>
<nav><button data-page="0">建筑轮廓</button><button data-page="1">高德周边</button><button data-page="2">地标簿</button><select id="dkSelect" class="end" aria-label="街道和路口"></select></nav>
<section id="dkPane0"><div class="bar"><button data-layer="0">开放轮廓</button><button data-layer="1">三维模型</button><button data-layer="2">叠加核对</button><button class="end" id="dkGo">去这里步行</button></div>
<div class="surface"><canvas id="dkPlot" aria-label="街区俯视图，可拖动和缩放"></canvas><div class="key"><b id="dkLabel"></b><span id="dkCount"></span></div><div class="controls"><button id="dkPlus" aria-label="放大">＋</button><button id="dkMinus" aria-label="缩小">−</button><button id="dkHome">复位</button></div></div>
<footer><span>© OpenStreetMap 贡献者 · Overture Maps · Shi 等。屋顶轮廓可能合并或遗漏，不代表户数。金色线段为桥位，橙点为所选位置。</span><a href="sources.html" target="_blank" rel="noopener">来源与局限</a></footer></section>
<section id="dkPane1" hidden><form class="search" id="dkQuery"><input id="dkWord" type="search" aria-label="高德关键词" placeholder="输入店名或地标" maxlength="56" required><select id="dkRadius" aria-label="搜索半径"><option value="350">350 米</option><option value="800">800 米</option><option value="2000">2 公里</option><option value="0">全县</option></select><button class="current">搜索</button></form>
<div class="bar" id="dkKinds"></div><div class="surface" id="dkFrame"></div>
<footer><span id="dkMapNote"></span><a id="dkExternal" target="_blank" rel="noopener noreferrer">在高德打开 ↗</a></footer></section>
<section id="dkPane2" hidden><div class="search"><input id="dkFilter" type="search" aria-label="筛选地标" placeholder="筛选名称、类别或路名"></div><div id="dkDirectory" class="directory"></div><footer>「三维」可直接漫游。「高德查址」按全县名称搜索，未把地址不明的旧记录钉在楼上。</footer></section></dialog>`);
const board=el('dkBoard'),plot=el('dkPlot'),sel=el('dkSelect'),ctx=plot.getContext('2d'),word=el('dkWord'),rad=el('dkRadius');
let src,pending,point,zoom=1,cx=0,cz=0,mode=0,layer=0,anchor=null,base=1;
const tabs=Array.from(board.querySelectorAll('[data-page]')),layers=Array.from(board.querySelectorAll('[data-layer]'));
let official={},pins=[];const centers=['dk-county','dk-tcm','dk-caie','dk-snack','dk-market','dk-side218','dk-yan-n','dk-yan-m','dk-yan-s','dk-yan-west','dk-yan-east','dk-xinglin'];
const poi=[
 ['洞口县人民医院','医疗'],['洞口县妇幼保健院','医疗'],['洞口县疾病预防控制中心','公共卫生'],['文昌街道社区卫生服务中心','公共卫生'],['雪峰街道社区卫生服务中心','公共卫生'],['花古街道社区卫生服务中心','公共卫生'],['洞口县盛华医院','医疗'],['洞口红十字医院','医疗'],['洞口九洲医院','医疗'],['洞口县图书馆','文化'],['洞口县文化馆','文化'],['洞口县第二芙蓉学校','教育'],['洞口县花古中学','教育'],['洞口县天井小学','教育'],['洞口汽车东站','交通'],['洞口汽车总站','交通'],['中国银行洞口县桔城路支行','金融 · 桔城路226号'],['中国农业发展银行洞口县支行','金融 · 桔城路295号'],['中国邮政储蓄银行洞口县雪峰路支行','金融 · 雪峰中路']
];
function button(parent,name,click){let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=click;parent.append(b);return b}
function draw(){
 if(!board.open||mode!==0||!point)return;
 const w=plot.clientWidth,h=plot.clientHeight;if(!w||!h)return;
 const px=Math.min(devicePixelRatio||1,2);plot.width=w*px;plot.height=h*px;
 base=Math.min(w/220,h/300)*zoom;const sc=base;
 ctx.setTransform(px*sc,0,0,px*sc,px*(w*.5-cx*sc),px*(h*.5-cz*sc));
 ctx.fillStyle='#f0eee4';ctx.fillRect(cx-w/sc,cz-h/sc,w*2/sc,h*2/sc);
 function path(pts,fill,lw,stroke){ctx.beginPath();for(const p of pts)ctx.lineTo(...p);if(fill){ctx.fillStyle=fill;ctx.fill()}if(lw){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
 const inview=(x,z)=>Math.abs(x-cx)<w/(2*sc)&&Math.abs(z-cz)<h/(2*sc);
 ctx.lineJoin='round';ctx.lineCap='round';
 src.water.forEach(p=>path(p,'#acd8df'));
 src.alleys.forEach(p=>path(p,null,2.25,'#ded6c1'));
 for(let v of src.roads)path(v[2],null,v[1]+1.2,'#d8d4c3');
 for(let v of src.roads)path(v[2],null,v[1],v[0]==='砚龙北路'?'#fff6cd':'#fffef9');
 for(const [title,way] of src.spans||[]){
  path(way,null,18,'#786d5b');path(way,null,15.8,'#fff2c3');path(way,null,1.1,'#d2af6f');
 }
 let a=0,b=0;
 for(let poly of src.buildings){
  let xx=0,zz=0;for(const t of poly){xx+=t[0];zz+=t[1]}if(!inview(xx/poly.length,zz/poly.length))continue;
  a++;if(layer!==1)path(poly,layer===2?'#47877996':'#64978b',.55/sc,'#397265');
 }
 for(let [x,z,u,v,angle] of src.models){
  if(!inview(x,z))continue;b++;if(layer===0)continue;
  ctx.save();ctx.translate(x,z);ctx.rotate(angle);ctx.fillStyle=layer===2?'#bf744b35':'#c58a68';ctx.strokeStyle='#9e552c';ctx.lineWidth=1/sc;ctx.fillRect(-u/2,-v/2,u,v);ctx.strokeRect(-u/2,-v/2,u,v);ctx.restore();
 }
 for(const lane of src.lanes6||[])path(lane,null,2.8,'#d1bda3');
 const occupied=[];ctx.font='600 '+12/sc+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3/sc;
 for(const [name,x,z,id] of src.places){
  if(/^dk-c[123]n/.test(id)&&id!==point?.[3])continue;
  if(!inview(x,z)||occupied.some(([a,b])=>Math.abs(x-a)*sc<105&&Math.abs(z-b)*sc<24))continue;
  occupied.push([x,z]);ctx.strokeStyle='#fffdf5';ctx.fillStyle='#354c48';ctx.strokeText(name,x,z-10/sc);ctx.fillText(name,x,z-10/sc)
 }
 ctx.beginPath();ctx.arc(point[1],point[2],6/sc,0,Math.PI*2);ctx.fillStyle='#da582d';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2/sc;ctx.stroke();
 el('dkLabel').textContent=point[0];
 el('dkCount').innerHTML='<i class="dot"></i>轮廓 '+a+'　<i class="dot alt"></i>楼体 '+b+'（中心在视野内）';
}
function reset(){cx=point[1];cz=point[2];zoom=1;draw()}
function scale(k){zoom=Math.min(7,Math.max(.32,zoom*k));draw()}
plot.onpointerdown=e=>{plot.setPointerCapture(e.pointerId);anchor=[e.clientX,e.clientY,cx,cz]};
plot.onpointermove=e=>{if(anchor&&plot.hasPointerCapture(e.pointerId)){cx=anchor[2]-(e.clientX-anchor[0])/base;cz=anchor[3]-(e.clientY-anchor[1])/base;draw()}};
plot.onlostpointercapture=()=>anchor=null;
plot.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.0014))};
el('dkPlus').onclick=()=>scale(1.42);el('dkMinus').onclick=()=>scale(.705);el('dkHome').onclick=reset;
new ResizeObserver(draw).observe(plot);
function coords(x,z){
 let u=Math.min(31.999,Math.max(0,(x+1400)/100)),v=Math.min(21.999,Math.max(0,(z+1500)/100)),i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j,g=src.grid;
 return [0,1].map(n=>((g[j][i][n]*(1-p)+g[j][i+1][n]*p)*(1-q)+(g[j+1][i][n]*(1-p)+g[j+1][i+1][n]*p)*q).toFixed(6))
}
let layerKind='roadmap';
function map(){
 if(mode!==1)return;
 const [lng,lat]=official[point[3]]?.ll||coords(point[1],point[2]),keyword=word.value.trim()||'商铺',radius=rad.value;
 let url=new URL('https://www.amap.com/ssr/embed/search');
 url.search=new URLSearchParams({keyword,lng,lat,city:'430525',...(radius==='0'?{}:{radius,name:point[0]}),platform:'pc',src:'dongkou',zoom:'17'});
 const known=exactPin(pins,keyword);
 const overview=!known&&radius!=='0'&&keyword===point[4];
 if(known)url=new URL(pinUrl(known,layerKind));
 else if(overview)url=new URL('https://www.amap.com/ssr/embed/view?'+new URLSearchParams({lng,lat,zoom:17,platform:'pc',maptype:layerKind,src:'dongkou'}));
 else url.searchParams.set('maptype',layerKind);
 let f=document.createElement('iframe');f.title='高德地图 · '+keyword;f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;f.src=url.href;
 el('dkFrame').replaceChildren(f);
 el('dkMapNote').textContent=overview?'街区概览 · 中心由场景坐标估算，可搜索店名':known?known.name+' · '+known.address:(radius==='0'?'全县查址':point[0]+(official[point[3]]?'附近':'附近 · 中心点为估算'))+'。若地图空白，请在高德打开。';
 el('dkExternal').href=known?.share||'https://uri.amap.com/search?'+new URLSearchParams({keyword:'洞口县 '+(radius==='0'?'':point[4]+' ')+keyword,center:lng+','+lat,city:'430525',view:'map',src:'dongkou'});
}
function walk(id){board.close();if(id)window.dkWalk(id)}
window.dkSearchOption=(node,term,close)=>{
 if(!term||term==='街巷'||['洞口县','洞口县中医医院','蔡锷小区'].includes(term)&&node.querySelector('.item'))return;
 const names=poi.filter(([name,group])=>name.includes(term)||group.includes(term));
 const keys=names.length?names.slice(0,4).map(row=>row[0]):[term];
 const group=document.createElement('div');group.className='dkFindExternal';
 for(const k of keys){
  button(group,'高德查址　'+k+' ↗',async()=>{
   close();await open(window.dkSelected?.(),0);word.value=k;rad.value='0';tab(1)
  })
 }
 if(!node.querySelector('.item')||names.length)node.prepend(group);else node.append(group)
};
function list(){
 const node=el('dkDirectory'),filter=normalize6(el('dkFilter').value.trim().toLowerCase());node.replaceChildren();
 const card=(name,desc,cb)=>{if(!(name+desc).toLowerCase().includes(filter))return;let b=button(node,name,cb),s=document.createElement('small');s.textContent=desc;b.append(s)};
 for(const a of pins)card(a.name,'高德地点 · '+a.address,()=>{set(src.places.find(v=>v[3]==='dk-'+a.id));word.value=a.name;tab(1)});
 src.places.filter(p=>centers.includes(p[3])&&!official[p[3]]).forEach(p=>card(p[0],'三维 · 砚龙北路',()=>walk(p[3])));
 for(const p of src.places.filter(p=>['dk-bridge1','dk-bridge3','dk-shanmen','dk-caiespan','dk-secondbridge','dk-thirds','dk-firsts','dk-ninthgate','dk-southsquare','dk-squarexia'].includes(p[3])))card(p[0],'三维 · 街道与桥梁',()=>walk(p[3]));
 for(const p of src.places)if(!centers.includes(p[3])&&!['selected','dk-bridge1','dk-bridge3','dk-shanmen','dk-caiespan','dk-secondbridge','dk-thirds','dk-firsts','dk-ninthgate','dk-southsquare','dk-squarexia'].includes(p[3]))card(p[0],/^dk-c[123]n/.test(p[3])?'三维 · 门牌':'三维 · 街道路口',()=>walk(p[3]));
 for(const [name,group] of poi)card(name,'高德查址 · '+group,()=>{rad.value='0';word.value=name;tab(1)});
 for(const p of window.dkCore||[])card(p.name,'三维 · 城区地标',()=>walk(p.id));
 if(!node.children.length)button(node,'在高德中查找「'+filter+'」',()=>{rad.value='0';word.value=filter;tab(1)})
}
function tab(n){mode=n;tabs.forEach((btn,i)=>{el('dkPane'+i).hidden=i!==n;btn.classList.toggle('current',i===n)});if(n===1)map();else{el('dkFrame').replaceChildren();if(n===2)list();else draw()}}
function set(p){el('dkGo').hidden=p[3]==='selected'&&!p[5];point=p;sel.value=p[3];el('backMap').href='./map.html#'+(official[p[3]]?.id||'q='+encodeURIComponent(p[4]||p[0]));word.value=official[p[3]]?.name||p[4]||'商铺';reset()}
async function open(spot,n=0){
 if(document.pointerLockElement)document.exitPointerLock();
 if(!src){
  try{[src,pins]=await(pending??=Promise.all([fetch('./district.json').then(r=>r.json()),atlasPins]));for(let a of pins)official['dk-'+a.id]=a}catch{pending=null;window.open('https://uri.amap.com/search?keyword=洞口县砚龙北路&city=430525&view=map&src=dongkou','_blank','noopener');return}
  src.places.sort((a,b)=>(centers.includes(a[3])?centers.indexOf(a[3]):99)-(centers.includes(b[3])?centers.indexOf(b[3]):99));
  for(const p of src.places)sel.add(new Option(p[0],p[3]))
 }
 if(!board.open)board.showModal();
 let p=src.places.find(v=>v[3]===spot?.id);
 if(spot&&!p&&spot.pin){
  p=[spot.name,spot.pin[0],spot.pin[2],'selected',spot.floating?'':spot.name,spot.id||''];
  src.places=src.places.filter(q=>q[3]!=='selected');src.places.push(p);sel.querySelector('[value=selected]')?.remove();sel.add(new Option(spot.name,p[3]),0)
 }
 set(p||src.places[0]);if(spot?.store)word.value=spot.name;rad.value='350';el('dkFilter').value='';tab(n)
}
el('dkQuery').onsubmit=e=>{e.preventDefault();map()};rad.onchange=map;el('dkFilter').oninput=list;
let change=button(el('dkKinds'),'卫星图',()=>{layerKind=layerKind==='roadmap'?'satellite':'roadmap';change.textContent=layerKind==='roadmap'?'卫星图':'标准图';map()});
 for(let k of ['餐饮','便利店','药店','学校','医院','银行','酒店','公交站','停车场','小区'])button(el('dkKinds'),k,()=>{word.value=k;map()});
el('dkClose').onclick=()=>board.close();board.onclose=()=>{el('dkFrame').replaceChildren();el('dkFinder').blur()};
el('dkGo').onclick=()=>walk(point[3]==='selected'?point[5]:point[3]);
sel.onchange=()=>{const p=src.places.find(v=>v[3]===sel.value);if(p){set(p);if(mode===2)tab(0);else if(mode===1){if(rad.value==='0')rad.value='350';map()}}};
tabs.forEach((b,i)=>b.onclick=()=>tab(i));layers.forEach((b,i)=>b.onclick=()=>{layer=i;layers.forEach((btn,k)=>btn.classList.toggle('current',k===i));draw()});layers[0].classList.add('current');
window.dkBoardOpen=open;el('dkFinder').onclick=()=>open(window.dkSelected?.());
for(const ev of ['keydown','keyup','wheel','pointerdown','pointermove','pointerup'])board.addEventListener(ev,e=>e.stopPropagation());
})();
