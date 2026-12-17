const $=s=>document.querySelector(s);
const groups=['All','Halal Groceries','Restaurants','Shops','Services','Media'];
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M2 9h20l-3 11H5zM6 9l5-6m7 6-5-6M10 13v3m4-3v3',
'M4 3v6q3 4 6 0V3M7 3v18M19 21V3q-5 3-5 11h5',
'M5 7h14l2 14H3zM9 10V6a3 3 0 0 1 6 0v4',
'M2 7h20v13H2zM9 7V4h6v3M2 12q10 5 20 0M12 13v3',
'M3 5h18v14H3zM10 9l5 3-5 3z'];
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>';
const colors=[[],['#24704b','#def2e3'],['#af522a','#ffead8'],['#715098','#f0e8fc'],['#356699','#e3effc'],['#993652','#ffe6ef']];
let rows=[],group=0,onlySaved=false,favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.somalist||'[]'))}catch{}
const city=$('select'),query=$('input'),cards=$('#cards');
function element(parent,tag,label){
 const e=document.createElement(tag);e.textContent=label;parent.append(e);return e;
}
function link(parent,label,url){
 const a=element(parent,'a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';
}
function populate(){
 const previous=city.value;city.length=1;
 for(const c of [...new Set(rows.map(r=>r[2]))].sort())city.add(new Option(c,c));
 city.value=previous;if(city.selectedIndex<0)city.selectedIndex=0;
 render();
}
groups.forEach((label,i)=>{
 const button=element($('#tabs'),'button','');button.innerHTML=icon(i)+label;
 button.onclick=()=>{group=i;render()};
});
function toggle(button,state){
 button.classList.toggle('active',state);button.setAttribute('aria-pressed',String(state));
}
function render(){
 cards.replaceChildren();
 toggle($('#saved'),onlySaved);
 [...$('#tabs').children].forEach((b,i)=>toggle(b,group===i));
 $('#heading').textContent=onlySaved?'Saved businesses':group?groups[group]:'All businesses';
 const words=query.value.toLowerCase().trim().split(/\s+/);
 const results=rows.filter(r=>(!group||r[1]===groups[group])&&(!city.value||r[2]===city.value)&&(!onlySaved||favorites.has(key(r)))&&words.every(w=>r.slice(0,5).join(' ').toLowerCase().includes(w)));
 const order=$('#sort').selectedIndex;
 if(order)results.sort((a,b)=>a[order===2?2:0].localeCompare(b[order===2?2:0]));
 $('output').textContent=results.length;
 if(!rows.length)return; if(!results.length){
 element(cards,'p',onlySaved?'No saved matches. Use the heart to save a business.':'No matches found.');
 element(cards,'button','Show all businesses').onclick=()=>{onlySaved=false;group=0;query.value=city.value='';render()};
 }
 for(const r of results){
 const [name,type,town,address,phone,url]=r,i=groups.indexOf(type);
 const card=element(cards,'article',''),top=element(card,'div','');
 top.className='top';top.style.setProperty('--tone',colors[i][0]);top.style.setProperty('--bg',colors[i][1]);
 top.innerHTML=icon(i)+groups[i];
 const id=key(r),on=favorites.has(id),heart=element(top,'button',on?'♥':'♡');
 toggle(heart,on);heart.setAttribute('aria-label','Save '+name);
 heart.onclick=()=>{on?favorites.delete(id):favorites.add(id);try{localStorage.somalist=JSON.stringify([...favorites])}catch{}render()};
 element(card,'h3',name);element(card,'p',address+' · '+town+', MN');
 const links=element(card,'div','');links.className='links';
 link(links,'Directions ↗','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([name,address,town,'MN'].join(', ')));
 if(phone)link(links,'Call','tel:'+phone.replace(/\D/g,''));
 if(/^https:\/\//i.test(url))link(links,'Source ↗',url);
 }
}
function key(r){return JSON.stringify([r[0],r[2],r[3]])}
$('#saved').onclick=()=>{onlySaved=!onlySaved;render()};
$('#add').onclick=()=>settings.form?window.open(settings.form,'_blank','noopener'):$('dialog').showModal();
$('#close').onclick=()=>$('dialog').close();
query.oninput=city.onchange=$('#sort').onchange=render;
$('form').onsubmit=e=>{e.preventDefault();render();$('#tabs').scrollIntoView({behavior:'smooth'})};
async function loadDirectory(){
 const status=$('#status');
 status.textContent='Loading businesses…';
 cards.setAttribute('aria-busy','true');
 $('output').hidden=true;
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),45000);
 try{
  if(!settings.feed)throw Error('Missing feed URL');
  const response=await fetch(settings.feed,{cache:'no-store',signal:controller.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const data=await response.json();
  if(!Array.isArray(data))throw Error('Invalid directory response');
  rows=data.filter(r=>Array.isArray(r)&&r.length===6&&r.every(v=>typeof v==='string')&&groups.indexOf(r[1])>0&&r[0]&&r[2]&&r[3]);
  populate();
  $('output').hidden=false;
  status.textContent=rows.length?'':data.length?'No complete listings available.':'No businesses published yet.';
 }catch(error){
  console.warn('Directory load failed',error);
  status.textContent='Unable to load the directory. ';
  const retry=element(status,'button','Try again');
  retry.className='primary';
  retry.style.margin='12px auto';
  retry.onclick=loadDirectory;
 }finally{
  clearTimeout(timer);
  cards.setAttribute('aria-busy','false');
 }
}
loadDirectory();
