window.atlasPins=fetch('./anchors.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
window.pinUrl=(p,maptype='roadmap')=>'https://www.amap.com/ssr/embed/place?'+new URLSearchParams({
 id:p.poi,name:p.name,address:p.address,lng:p.ll[0],lat:p.ll[1],zoom:p.id==='county'?14:18,platform:'pc',maptype,src:'dongkou'
});
window.exactPin=(pins,k)=>pins.find(p=>p.name===k||({snack:['零食很忙','零食很忙人民大会场店','零食很忙(邵阳洞口人民大会场店)','零食很忙（邵阳洞口人民大会场店）'],county:['洞口','县城','dongkou'],caie:['蔡鄂小区','洞口县蔡锷小区','蔡锷住宅区'],tcm:['中医院','县中医院','县中医医院','洞口中医院','洞口县中医院','中医医院','洞口中医医院']})[p.id].includes(k.toLowerCase()));

window.dkStreetView='https://map.baidu.com/@12311467.75,3112792.06,21z#panoid=09032200122007241325245996P&panotype=street&heading=12&pitch=0&l=21&tn=B_NORMAL_MAP&sc=0&newmap=1&shareurl=1&pid=09032200122007241325245996P';
