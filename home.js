(async()=>{
 const $=q=>document.querySelector(q);
 let pins;
 try{pins=await atlasPins}catch{$('#map p').textContent='地点加载失败，请刷新或在高德打开';$('#retry').onclick=()=>location.reload();return}
 const routes=new Map([["雪峰西路","dk-west0"],["雪峰中路","dk-east1"],["雪峰东路","dk-east2"],["城西大道","dk-third3"],["双洲路","dk-shuang4"],["文昌路","dk-first5"],["文昌北路","dk-north6"],["文昌南路","dk-south7"],["洞口大道","dk-av8"],["桔城西路","dk-jucheng9"],["桔城东路","dk-jucheng10"],["峡口路","dk-xia11"],["蔡锷北路","dk-caie12"],["蔡锷南路","dk-caie13"],["沿江大道","dk-riversouth14"],["双洲路西段","dk-westout15"],["双龙西路","dk-side016"],["双龙路","dk-side117"],["砚龙北路","dk-side218"],["新华路","dk-side319"],["新村路","dk-side420"],["凤凰路","dk-side521"],["祥云路","dk-side622"],["健民路","dk-side723"],["健民路北段","dk-side1024"],["金坪路","dk-side2725"],["新城北路","dk-side2926"],["宝源路","dk-hx27"],["滨河路","dk-d328"],["雪峰广场北街","dk-xfN29"],["雪峰广场南街","dk-xfS30"],["广场东巷","dk-xfB31"],["文昌二小北侧巷","dk-cg32"],["桔城路支巷","dk-countyLane33"],["沿江路","dk-bank34"],["沿坝小路","dk-toPark35"],["三桥下单行道","dk-underpass36"],["雪峰西路与城西大道交叉口","dk-west-third"],["雪峰西路与健民路交叉口","dk-west-side7"],["雪峰西路与宝源路交叉口","dk-west-hx"],["洞口大道与文昌北路交叉口","dk-av-north"],["洞口大道与新村路交叉口","dk-av-side4"],["洞口大道与金坪路交叉口","dk-av-side27"],["雪峰中路与峡口路交叉口","dk-east-xia"],["雪峰东路与蔡锷北路交叉口","dk-east-caie"],["雪峰中路与新村路交叉口","dk-east-side4"],["桔城西路与文昌路交叉口","dk-jucheng-first"],["桔城东路与新村路交叉口","dk-jucheng-side4"],["凤凰路与文昌南路交叉口","dk-side5-south"],["双龙路与峡口路交叉口","dk-side1-xia"],["双龙西路与文昌路交叉口","dk-side0-first"],["雪峰西路北侧小巷","dk-west-lane"],["新华路东侧小巷","dk-side3-lane"],["沿江大道南侧小巷","dk-riversouth-lane"],["双龙西路南侧小巷","dk-side0-lane"],["健民路东侧小巷","dk-side7-lane"],["凤凰路北侧小巷","dk-side5-lane"],["双龙路南侧小巷","dk-side1-lane"],["砚龙北路北口","dk-yan-n"],["砚龙北路与祥云路口","dk-yan-m"],["砚龙北路南口","dk-yan-s"],["双龙西路与新村路口","dk-slx"],["峡口路与桔城路口","dk-xia-j"],["蔡锷北路与洞口大道口","dk-cai"],["健民路与洞口大道口","dk-jm-n"],["新华路与蔡锷路口","dk-xh"],["雪峰广场北口","dk-xf-n"],["健民路与双龙西路口","dk-jmx"],["双龙路与蔡锷北路口","dk-slc"],["人民广场南口","dk-rm"],["桔城西路西口","dk-westfork"],["桔城东路东口","dk-eastfork"],["城西大道与桔城西路口","dk-thirdjc"],["洞口九中门前路口","dk-ninthgate"],["新华路与桔城东路口","dk-xhj"],["新华路与双龙路口","dk-xhs"],["峡口路与洞口大道口","dk-xiaav"],["蔡锷路与桔城东路口","dk-caiej"],["滨河路与桔城西路口","dk-bankjc"],["雪峰广场南出口","dk-southsquare"],["三桥南端","dk-thirds"],["洞口大桥南端","dk-firsts"],["凤凰路西口","dk-phoenix"],["凤凰路东口","dk-phoenix2"],["蔡锷南路与沿江大道口","dk-rivercaie"],["雪峰广场西侧路口","dk-squarexia"],["松坡大桥 · 二桥","dk-secondbridge"],["洞口杏林医院（附近）","dk-xinglin"],["砚龙北路西侧","dk-yan-west"],["砚龙北路东侧","dk-yan-east"],["洞口县","dk-county"],["洞口县中医医院","dk-tcm"],["蔡锷小区","dk-caie"],["零食很忙(邵阳洞口人民大会场店)","dk-snack"],["砚龙北路 · 临街店面","dk-market"],["山门桥","dk-shanmen"],["蔡锷路南段桥位","dk-caiespan"],["洞口雪峰大桥 · 三桥","dk-bridge3"],["文昌大桥 · 一桥","dk-bridge1"],["蔡锷小区第一排1号","dk-c1n1"],["蔡锷小区第一排2号","dk-c1n2"],["蔡锷小区第一排3号","dk-c1n3"],["蔡锷小区第一排5号","dk-c1n5"],["蔡锷小区第一排6号","dk-c1n6"],["蔡锷小区第一排7号","dk-c1n7"],["蔡锷小区第一排8号","dk-c1n8"],["蔡锷小区第一排9号","dk-c1n9"],["蔡锷小区第一排10号","dk-c1n10"],["蔡锷小区第一排11号","dk-c1n11"],["蔡锷小区第一排12号","dk-c1n12"],["蔡锷小区第二排1号","dk-c2n1"],["蔡锷小区第二排2号","dk-c2n2"],["蔡锷小区第二排3号","dk-c2n3"],["蔡锷小区第二排5号","dk-c2n5"],["蔡锷小区第二排6号","dk-c2n6"],["蔡锷小区第二排7号","dk-c2n7"],["蔡锷小区第二排8号","dk-c2n8"],["蔡锷小区第二排9号","dk-c2n9"],["蔡锷小区第二排12号","dk-c2n12"],["蔡锷小区第二排13号","dk-c2n13"],["蔡锷小区第二排15号","dk-c2n15"],["蔡锷小区第二排16号","dk-c2n16"],["蔡锷小区第二排17号","dk-c2n17"],["蔡锷小区第二排18号","dk-c2n18"],["蔡锷小区第二排19号","dk-c2n19"],["蔡锷小区第二排20号","dk-c2n20"],["蔡锷小区第二排21号","dk-c2n21"],["蔡锷小区第三排1号","dk-c3n1"],["蔡锷小区第三排2号","dk-c3n2"],["蔡锷小区第三排3号","dk-c3n3"],["蔡锷小区第三排5号","dk-c3n5"],["蔡锷小区第三排6号","dk-c3n6"],["蔡锷小区第三排7号","dk-c3n7"],["蔡锷小区第三排8号","dk-c3n8"],["蔡锷小区第三排9号","dk-c3n9"],["蔡锷小区第三排10号","dk-c3n10"],["蔡锷小区第三排11号","dk-c3n11"],["蔡锷小区第三排12号","dk-c3n12"],["蔡锷小区第三排13号","dk-c3n13"],["蔡锷小区第三排16号","dk-c3n16"],["蔡锷小区第三排17号","dk-c3n17"],["蔡锷小区第三排18号","dk-c3n18"],["蔡锷小区第三排19号","dk-c3n19"],["文昌大桥","dk-bridge1"],["洞口大桥","dk-bridge1"],["一桥","dk-bridge1"],["洞口一桥","dk-bridge1"],["松坡大桥","dk-secondbridge"],["洞口二桥","dk-secondbridge"],["二桥","dk-secondbridge"],["洞口雪峰大桥","dk-bridge3"],["雪峰大桥","dk-bridge3"],["洞口三桥","dk-bridge3"],["三桥","dk-bridge3"]]);
 const cn6={"一": "1", "二": "2", "三": "3", "四": "4", "五": "5", "六": "6", "七": "7", "八": "8", "九": "9", "十": "10", "十一": "11", "十二": "12", "十三": "13", "十四": "14", "十五": "15", "十六": "16", "十七": "17", "十八": "18", "十九": "19", "二十": "20", "二十一": "21", "二十二": "22", "二十三": "23", "二十四": "24"};
 const doorNumber=s=>s.replace(/(蔡锷小区|第|\s+)/g,'').replace(/[一二三](?=排)/g,a=>' 一二三'.indexOf(a)).replace(/号$/,'').replace(/排([一二三四五六七八九十]+)$/,(_,num)=>'排'+(cn6[num]||num));
 const doors=new Map([...routes].filter(([t,id])=>/^dk-c[123]n/.test(id)).map(([t,id])=>[doorNumber(t),id]));
 const dl=document.createElement('datalist');dl.id='streets';
 for(const name of routes.keys())dl.append(new Option(name,name));
 document.body.append(dl);$('input').setAttribute('list','streets');
 const icons={snack:'M4 6h16l-1 5H5L4 6ZM6 12v8h12v-8m-8 8v-5h4v5M5 3h14',
 county:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 tcm:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
 caie:'M2 21h20M4 21V5l10-3v19m0-13h6v13M8 8h2m-2 4h2m-2 4h2m7-4h.5m-.5 4h.5'
 };
 for(const p of pins){
  let a=document.createElement('a');a.href='#'+p.id;a.className=p.id;a.title=p.name+' · '+p.address;
  a.innerHTML='<i><svg viewBox="0 0 24 24"><path d="'+icons[p.id]+'"/></svg></i><div><b>'+(p.id==='snack'?'零食很忙':p.name)+'</b><small>'+p.address+'</small></div><span>›</span>';
  $('nav').append(a);
 }
 let maptype='roadmap';
 function search(s){
  let term=s.trim();if(!term)return;
  const door=doors.get(doorNumber(term));if(door){location.assign('./roam.html#'+door+'/walk/day');return}
  const p=exactPin(pins,term),hash=p?p.id:'q='+encodeURIComponent(term);
  if(location.hash==='#'+hash)render();else location.hash=hash;
  $('input').blur();
 }
 for(const name of ['砚龙北路','雪峰东路','新华路','学校','医院','菜市场','便利店','餐饮','公交站','商场']){
  let b=document.createElement('button');b.textContent=name;b.onclick=()=>search(name);$('#tags').append(b);
 }
 $('form').onsubmit=e=>{e.preventDefault();search($('input').value)};
 for(let b of document.querySelectorAll('[data-type]'))b.onclick=()=>{if(maptype!==b.dataset.type){maptype=b.dataset.type;render()}};
 function render(){
  let hash=location.hash.slice(1),q='';
  if(hash==='yan')q='砚龙北路';
  if(hash.startsWith('q='))try{q=decodeURIComponent(hash.slice(2)).trim().slice(0,55)}catch{}
  const p=pins.find(a=>a.id===hash)||exactPin(pins,q)||(!q?pins[0]:null);
  const title=p?.name||q,[lng,lat]=pins[0].ll,keyword=q.replace(/^洞口县\s*/,'')||q;
  const yan=['砚龙路','砚龙北路','砚龙北路南口','砚龙北路北口','砚龙北路与祥云路口'].includes(keyword);
  const [cx,cy]=keyword.endsWith('北口')?[110.58857,27.06993]:keyword.endsWith('南口')?[110.58763,27.06474]:keyword.includes('祥云')?[110.58824,27.06666]:[110.58824,27.06665];
  const url=p?pinUrl(p,maptype):yan?'https://www.amap.com/ssr/embed/view?'+new URLSearchParams({lng:cx,lat:cy,zoom:keyword.endsWith('口')?18:17,platform:'pc',src:'dongkou',maptype}):'https://www.amap.com/ssr/embed/search?'+new URLSearchParams({keyword,city:'430525',lng,lat,platform:'pc',maptype,src:'dongkou'});
  const dest=p?'dk-'+p.id:(routes.get(keyword==='砚龙路'?'砚龙北路':keyword)||'dk-county');
  $('#pano').hidden=!(yan||p?.id==='caie');
  $('#pano').href=window.dkStreetView;
  $('#pano').title='百度全景 · 砚龙路附近路口 · 2020 年 7 月，非实时';
  $('#roam').lastChild.textContent=q&&dest==='dk-county'?'县城漫游':'三维漫游';
  $('#roam').href='./roam.html#'+dest+'/sky/day';
  $('#roam').title=dest==='dk-county'?'进入县城三维示意场景':'查看'+title+'附近的三维示意场景';
  $('#out').href=p?.share||'https://uri.amap.com/search?'+new URLSearchParams({keyword:'洞口县 '+keyword,city:'430525',view:'map',src:'dongkou'});
  document.title=title+' · 洞口漫游';
  $('#where').textContent=p?p.address:yan?'砚龙北路一带 · 街区概览':'洞口县内搜索 · '+q;
  $('strong').textContent=title;$('input').value=p?'':q;
  for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',String(a.className===p?.id));
  for(const b of document.querySelectorAll('#tags button'))b.setAttribute('aria-pressed',String(!p&&b.textContent===q));
  for(const b of document.querySelectorAll('[data-type]'))b.setAttribute('aria-pressed',String(maptype===b.dataset.type));
  const f=document.createElement('iframe');f.title='高德地图 · '+title;f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.src=url;
  $('#map').replaceChildren(f);
  for(let b of document.querySelectorAll('#layers button,form button'))b.disabled=false;
 }
 $('#retry').onclick=render;window.addEventListener('hashchange',render);render()
})();
