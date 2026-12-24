{
const $=i=>document.getElementById(i);
// Menu copied from djolibarestaurant.net: id, name, price, photo, badge
const S=[
 {tab:'Main course',cols:5,secs:[{t:'Main course',s:'One side is free with every main',k:[
  [1,'Dibi Lamb Cubes',28,'dibi-lamb-cubes'],[2,'Dibi Lamb Steak',28,'dibi-lamb-steak'],[3,'Lamb Shank (Gigot)',28,'lamb-shank-gigot'],[4,'Snapper, Grilled or Fried',38,'snapper'],[5,'Grilled Tilapia',23,'grilled-tilapia'],[6,'Fried Tilapia',23,'fried-tilapia'],[7,'Grilled Chicken Pieces',23,'grilled-chicken'],[8,'Kebab, Chicken or Beef',23,'kebab'],[9,'Scotch Egg (Beef)',23,'scotch-egg']]}],
  sides:[[7,'White Rice, Parboiled Rice, French Fries, Plantains (Aloko)'],[10,'Jolof Rice, Atieke, Couscous, Salad, Sweet Peas, Black Beans']]},
 {tab:'Specials & seafood',cols:5,secs:[{t:'Special meals',s:'Guinean favorites',k:[
  [10,'Tchiep & King Fish',23,'tchiep-king-fish'],[12,'Lafidi & Fried Tilapia',23,'lafidi-fried-tilapia'],[13,'Maninka To',23,'maninka-to'],[14,'Goat Pepper Soup',23,'goat-pepper-soup'],[15,'Poulet Mayo',25,'poulet-mayo','New'],[16,'Dibi Mayo',30,'dibi-mayo','New'],[11,'Toguè, Beans & Beef',23,'']]},
  {t:'From the sea',s:'Served with rice',k:[[17,'Seafood Potato Greens',23,'seafood-potato-greens'],[18,'Seafood Peanut Butter Sauce',23,'seafood-peanut-butter-sauce'],[19,'Seafood Palava Sauce',23,'seafood-palava-sauce'],[20,'Seafood Pepper Soup',35,'seafood-pepper-soup']]}]},
 {tab:'Sauces',cols:5,secs:[{t:'Sauces',s:'All served with rice',k:[
  [21,'Cassava Leaves (Tadai)',18,'cassava-leaves'],[22,'Potato Leaves',18,'potato-leaves'],[23,'Peanut Butter Soup',18,'tomato-sauce-fish'],[24,'Maganyi (Onion Sauce)',18,'menu-maganyi'],[25,'Tobogui',18,'tobogui'],[26,'Tomato Sauce, Mixed Meat',18,'food04'],[27,'Tomato Sauce, Fish',18,'peanut-butter-soup'],[28,'Tomato Sauce, Fish Balls',18,'tomato-sauce-fish-balls'],[29,'Palava Sauce',18,'food11'],[30,'Fried Okra Sauce',18,'food08'],[31,'Palm Butter Sauce',18,'palm-butter-sauce'],[32,'Konkoye (Smoked Fish)',23,'konkoye'],[33,'Light Okra Soup',23,'']]}]},
 {tab:'Drinks & desserts',cols:6,secs:[{t:'Drinks',s:'Bissap and ginger made in house',k:[
  [37,'Bissap',4,'bissap'],[38,'Ginger',5,'ginger'],[39,'Bissap Slushy',6,''],[40,'Ginger Slushy',7,''],[41,'½ Gallon Bissap',12,''],[42,'½ Gallon Ginger',14,''],[43,'Arizona',3,''],[44,'Fruit Juice',3,''],[45,'Canned Soda',2,''],[46,'Water',1,'']]},
  {t:'Desserts',s:'',k:[[34,'Dégué',7,'degue'],[36,'Monin',5,'monin'],[35,'Yahourt',7,'']]}]}
];
const edit=!!$('panel');
let ch={},set={seconds:14,note:''},ready=false,cur=0,timer;
try{const c=JSON.parse(localStorage.getItem('board')||'{}');ch=c.ch||{};set={...set,...c.set}}catch{}
const keep=()=>{try{localStorage.setItem('board',JSON.stringify({ch,set}))}catch{}};
const item=k=>({name:k[1],price:k[2],sold:false,hide:false,...ch['i'+k[0]]});
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const money=p=>'$'+(p%1?Number(p).toFixed(2):p);

function tile(k){const d=item(k),t=el('div','tile'+(k[3]?'':' plain')+(d.sold?' sold':''));
 if(k[3]){const i=el('img');i.src='/tv/img/'+k[3]+'.jpg';i.alt='';t.append(i)}
 if(k[4]&&!d.sold)t.append(el('div','new',k[4]));
 const c=el('div','cap');c.append(el('div','nm',d.name),el('div','pr',d.sold?'Sold out':money(d.price)));t.append(c);return t}
function draw(){const P=$('pages');P.replaceChildren();$('tabs').replaceChildren();
 S.forEach((s,n)=>{$('tabs').append(el('div','',s.tab));const p=el('div','page');
  s.secs.forEach(q=>{const ks=q.k.filter(k=>!item(k).hide);if(!ks.length)return;
   const span=s.cols-ks.length%s.cols,rows=(ks.length+span)/s.cols,g=el('div','grid');
   g.style.cssText=`flex:${rows} 1 0;grid-template-columns:repeat(${s.cols},minmax(0,1fr))`;
   const h=el('div','head');h.style.gridColumn='span '+span;h.append(el('b','',q.t));if(q.s)h.append(el('span','',q.s));
   g.append(h,...ks.map(tile));p.append(g)});
  if(s.sides){const b=el('div','sides');b.append(el('b','','Sides'));s.sides.forEach(([a,x])=>{const d=el('div');d.append(el('b','',money(a)),el('span','',x));b.append(d)});p.append(b)}
  P.append(p)});
 $('note').textContent=set.note||'';show(cur,true)}
function show(n,still){cur=(n+S.length)%S.length;[...$('pages').children].forEach((p,i)=>p.classList.toggle('on',i===cur));
 [...$('tabs').children].forEach((p,i)=>p.classList.toggle('on',i===cur));if(!still)go()}
function go(){clearTimeout(timer);timer=setTimeout(()=>show(cur+1),Math.max(5,Number(set.seconds)||14)*1000)}
function fit(){const f=$('frame'),w=f.clientWidth,h=f.clientHeight,s=Math.min(w/1920,h/1080);
 $('stage').style.transform=`translate(${(w-1920*s)/2}px,${(h-1080*s)/2}px) scale(${s})`}

// Editor
const say=x=>$('state').textContent=x;let q=Promise.resolve();
function write(body){draw();say('Saving…');
 q=q.then(async()=>{const r=await fetch('/api/board',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  if(r.status===401){gate(false,true);say('Please sign in again. That last change was not saved.');return}
  if(!r.ok)throw 0;keep();say('Saved. The TV updates within a minute.')}).catch(()=>say('Not saved. Check your connection and try again.'))}
function change(k,part){const id='i'+k[0],{name,price,sold,hide}={...item(k),...part};ch[id]={name,price,sold,hide};write({id:k[0],item:ch[id]})}
function panel(){const L=$('list');L.replaceChildren();S.forEach(s=>s.secs.forEach(q=>{L.append(el('h2','',q.t));q.k.forEach(k=>{
  const r=el('div','row'),d=item(k),n=el('input'),p=el('input'),a=el('div','acts');
  n.id='n'+k[0];n.value=d.name;n.ariaLabel='Name';p.id='p'+k[0];p.type='number';p.min=0;p.step='0.01';p.inputMode='decimal';p.value=d.price;p.ariaLabel='Price of '+d.name;
  n.onchange=()=>{const v=n.value.trim();v?change(k,{name:v}):n.value=item(k).name};
  p.onchange=()=>{const v=parseFloat(p.value);v>=0?change(k,{price:v}):p.value=item(k).price};
  [['sold','Sold out'],['hide','Hide']].forEach(([f,x])=>{const b=el('button','',x);b.id=f+k[0];b.setAttribute('aria-pressed',!!d[f]);
   b.onclick=()=>{change(k,{[f]:!item(k)[f]});b.setAttribute('aria-pressed',item(k)[f])};a.append(b)});
  r.append(n,p,a);L.append(r)})}))}
function sync(){const f=document.activeElement,put=(i,v)=>{const e=$(i);if(e&&e!==f)e.value=v};
 put('msg',set.note||'');put('secs',set.seconds);
 S.forEach(s=>s.secs.forEach(q=>q.k.forEach(k=>{const d=item(k);put('n'+k[0],d.name);put('p'+k[0],d.price);['sold','hide'].forEach(x=>$(x+k[0]).setAttribute('aria-pressed',!!d[x]))})))}
function wire(){
$('msg').onchange=e=>{set.note=e.target.value.trim();write({settings:{...set}})};
$('secs').onchange=e=>{set.seconds=Math.min(60,Math.max(5,parseInt(e.target.value)||14));e.target.value=set.seconds;write({settings:{...set}});go()};
$('next').onclick=()=>show(cur+1);
$('login').onsubmit=async e=>{e.preventDefault();const p=$('pw');$('why').textContent='Checking…';
 const r=await fetch('/api/board/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({password:p.value})}).catch(()=>null);
 p.value='';$('why').textContent=!r?'No connection. Try again.':r.ok?'':r.status===401?'Wrong password.':r.status===429?'Too many tries. Wait a minute.':'The editor has no password yet. Set BOARD_PASSWORD in Netlify.';
 if(r?.ok)load()};
panel()}
function gate(on,setUp){$('tools').hidden=!on;$('login').hidden=on;if(!on&&!setUp)$('why').textContent='The editor has no password yet. Set BOARD_PASSWORD in Netlify, then redeploy.'}

// Latest changes from the server. If the internet drops, the last menu stays up.
async function load(){try{const r=await fetch('/api/board',{cache:'no-store'});if(!r.ok)throw 0;const d=await r.json();
  const was=JSON.stringify([ch,set]);ch=d.items||{};set={seconds:14,note:'',...d.settings};keep();
  if(!ready||was!==JSON.stringify([ch,set]))draw();ready=true;
  if(edit){gate(d.signedIn,d.setUp);sync()}return true}catch{if(edit&&!ready)$('why').textContent='Could not reach the menu. Check your connection.';return false}}
const awake=()=>navigator.wakeLock?.request('screen').catch(()=>{});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
if(window.ResizeObserver)new ResizeObserver(fit).observe($('frame'));addEventListener('resize',fit);
draw();fit();go();if(edit)wire();load();
if(!edit){const t0=Date.now();awake();document.addEventListener('visibilitychange',()=>{if(!document.hidden)awake()});
 // Check every minute; reload a few times a day to pick up new versions of the page.
 setInterval(async()=>{if(await load()&&Date.now()-t0>6*36e5)location.reload()},60000)}
}
