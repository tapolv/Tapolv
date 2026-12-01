
// TAPOLV V11 cinematic entrance: the visitor enters only after pressing GO.
(function(){
 const intro=document.getElementById('tapolvIntro');if(!intro)return;
 const enter=document.getElementById('enterTapolv'),sound=document.getElementById('introSound');
 let enabled=false,started=false,timers=[],audio=[];
 const base='assets/sfx/';
 function play(file,delay=0,volume=.75){
   const timer=setTimeout(()=>{if(!enabled)return;const a=new Audio(base+file);a.volume=volume;audio.push(a);a.play().catch(()=>{});},delay);timers.push(timer);
 }
 function startSfx(){
   if(started)return;started=true;enabled=true;
   sound.textContent='♫ SOUND ON';sound.setAttribute('aria-pressed','true');
   play('whoosh_fall.wav',0,.8);play('cartoon_boing.wav',1650,.85);
   play('star_twinkles.wav',2050,.8);play('letter_ticks.wav',2280,.65);play('logo_shimmer.wav',3450,.8);
 }
 function enterSite(){
   if(intro.classList.contains('is-leaving'))return;
   intro.classList.add('is-leaving');document.body.classList.remove('intro-locked');
   try{sessionStorage.setItem('tapolv-entered','1')}catch(e){}
   timers.forEach(clearTimeout);
   setTimeout(()=>{intro.remove();window.scrollTo(0,0)},850);
 }
 sound.addEventListener('click',startSfx);
 intro.addEventListener('pointerdown',function unlock(){if(!started)startSfx();},{once:true});
 enter.addEventListener('click',enterSite);
 // Let the cinematic logo animation finish before revealing the GO control.
 setTimeout(()=>intro.classList.add('intro-ready'),4300);
})();
const $=s=>document.querySelector(s);
const savedTheme=localStorage.getItem('tapolv-theme');
if(savedTheme==='dark'){document.body.classList.remove('light');$('#themeIcon').textContent='☼'}
else {document.body.classList.add('light');$('#themeIcon').textContent='☾';localStorage.setItem('tapolv-theme','light')}
$('#themeToggle').addEventListener('click',()=>{
  document.body.classList.toggle('light');
  const isLight=document.body.classList.contains('light');
  $('#themeIcon').textContent=isLight?'☾':'☼';
  localStorage.setItem('tapolv-theme',isLight?'light':'dark');
});
$('#menuToggle').addEventListener('click',()=>$('#mobileNav').classList.toggle('open'));
document.querySelectorAll('#mobileNav a').forEach(a=>a.addEventListener('click',()=>$('#mobileNav').classList.remove('open')));
const toast=$('#toast');let toastTimer;function surprise(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
$('#mascotSecret').addEventListener('click',()=>surprise('You found the curious one. Stay tuned for the first drop. 🦝'));
let demoDone=false;$('#tapCard').addEventListener('click',()=>{demoDone=!demoDone;$('#demoProfile').classList.toggle('hidden',!demoDone);$('#demoName').textContent=demoDone?'Connection made!':'Your next connection.';$('#demoSub').textContent=demoDone?'This is a sample Tapolv destination.':'Tap the card to see a sample profile.';$('#demoCaption').textContent=demoDone?'Demo complete — imagine this opening from a real tap.':'Press the card to simulate a tap.';$('#tapCard').querySelector('.tap-hint').textContent=demoDone?'Tap again to reset':'Tap here to try';});

// Tab navigation: separate in-site views, without long page scrolling.
function showTab(tab){
  const valid=['home','products','how','order','about','contact'];
  if(!valid.includes(tab))tab='home';
  document.querySelectorAll('.tab-page').forEach(page=>page.classList.toggle('active',page.dataset.page===tab));
  document.querySelectorAll('[data-tab]').forEach(link=>{
    const active=link.dataset.tab===tab;
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  if(location.hash!=='#'+tab)history.replaceState(null,'','#'+tab);
  window.scrollTo(0,0);
  const nav=document.getElementById('mobileNav');if(nav)nav.classList.remove('open');
}
document.querySelectorAll('[data-tab]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();showTab(link.dataset.tab)}));
document.querySelectorAll('a[href^="#"]:not([data-tab])').forEach(a=>a.addEventListener('click',e=>{
  const tab=a.getAttribute('href').slice(1);
  if(['home','products','how','order','about','contact'].includes(tab)){e.preventDefault();showTab(tab);}
}));
showTab(location.hash?location.hash.slice(1):'home');
// Multi-product cart with confirmed displayed retail prices.
const productCatalog={
 dot:{name:'TAPOLV DOT',price:349},
 card:{name:'TAPOLV CARD',price:389},
 keychain:{name:'TAPOLV KEYCHAIN',price:299},
 stand:{name:'TAPOLV STAND',price:329}
};
let quantities={dot:0,card:0,keychain:0,stand:0};
const selectedFinishes={dot:'white',card:'white',keychain:'white',stand:'white'};
const finishLabels={white:'White',black:'Black',charcoal:'Charcoal'};
let dotQuantity=1;
const qtyOutput=document.getElementById('dotQty');
const cartItems=document.getElementById('cartItems');
const cartTotal=document.getElementById('cartTotal');
const cartCount=document.getElementById('cartCount');
const cartSummaryCount=document.getElementById('cartSummaryCount');
function totalItems(){return Object.values(quantities).reduce((a,b)=>a+b,0)}
function cartSubtotal(){
 return Object.entries(quantities).reduce((sum,[key,q])=>sum+productCatalog[key].price*q,0);
}
function updateQty(){if(qtyOutput)qtyOutput.textContent=String(dotQuantity)}
function renderCart(){
 const count=totalItems();
 if(cartCount)cartCount.textContent=String(count);
 if(cartSummaryCount)cartSummaryCount.textContent=`${count} ${count===1?'item':'items'}`;
 if(cartTotal)cartTotal.textContent=`₹${cartSubtotal().toLocaleString('en-IN')}`;
 if(!cartItems)return;
 const active=Object.entries(quantities).filter(([key,q])=>q>0);
 if(!active.length){cartItems.innerHTML='<p class="empty-cart">Your cart is waiting for its first tap. 🦝</p>';return}
 cartItems.innerHTML=active.map(([key,q])=>{
   const p=productCatalog[key];
   return `<div class="cart-line"><div><strong>${p.name}</strong><small>${finishLabels[selectedFinishes[key]]} finish · ₹${p.price} each · ₹${(p.price*q).toLocaleString('en-IN')}</small></div><div class="cart-line-actions"><button type="button" data-minus="${key}" aria-label="Remove one ${p.name}">−</button><b>${q}</b><button type="button" data-plus="${key}" aria-label="Add one ${p.name}">+</button><button type="button" class="remove-item" data-remove="${key}">Remove</button></div></div>`;
 }).join('');
 cartItems.querySelectorAll('[data-minus]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.minus;quantities[k]=Math.max(0,quantities[k]-1);renderCart()}));
 cartItems.querySelectorAll('[data-plus]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.plus;quantities[k]=Math.min(99,quantities[k]+1);renderCart()}));
 cartItems.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{quantities[b.dataset.remove]=0;renderCart()}));
}
const minusBtn=document.getElementById('qtyMinus'),plusBtn=document.getElementById('qtyPlus'),addBtn=document.getElementById('addToCart');
if(minusBtn)minusBtn.addEventListener('click',()=>{dotQuantity=Math.max(1,dotQuantity-1);updateQty()});
if(plusBtn)plusBtn.addEventListener('click',()=>{dotQuantity=Math.min(99,dotQuantity+1);updateQty()});
if(addBtn)addBtn.addEventListener('click',()=>{quantities.dot=Math.min(99,quantities.dot+dotQuantity);renderCart();surprise(`${dotQuantity} ${finishLabels[selectedFinishes.dot]} TAPOLV DOT ${dotQuantity===1?'added':'items added'} to your order. 🦝`);});
document.querySelectorAll('.collection-add[data-product]').forEach(btn=>btn.addEventListener('click',()=>{
 const key=btn.dataset.product;
 if(!productCatalog[key])return;
 quantities[key]=Math.min(99,quantities[key]+1);
 renderCart();
 surprise(`${finishLabels[selectedFinishes[key]]} ${productCatalog[key].name} added to your order. 🦝`);
}));
const orderForm=document.getElementById('orderForm');
if(orderForm)orderForm.addEventListener('submit',e=>{
 e.preventDefault();
 if(totalItems()<1){surprise('Choose a TAPOLV product first. 🦝');return}
 if(!orderForm.reportValidity())return;
 const data=new FormData(orderForm);
 const selected=Object.entries(quantities).filter(([k,q])=>q>0);
 const lines=[
  'Hello TAPOLV! I would like to place an order request.',
  '',
  ...selected.map(([k,q])=>`${productCatalog[k].name} (${finishLabels[selectedFinishes[k]]}): ${q} × ₹${productCatalog[k].price} = ₹${(productCatalog[k].price*q).toLocaleString('en-IN')}`),
  '',
  `Subtotal: ₹${cartSubtotal().toLocaleString('en-IN')}`,
  'Shipping, availability and final details to be confirmed.',
  '',
  `Name: ${data.get('name')}`,
  `Phone: ${data.get('phone')}`,
  `Business: ${data.get('business')||'Not provided'}`,
  `City / delivery location: ${data.get('city')}`,
  `Customization / notes: ${data.get('notes')||'None'}`,
  '',
  'Please confirm availability, delivery charges and payment details.'
 ];
 const waUrl='https://wa.me/918847374712?text='+encodeURIComponent(lines.join('\n'));
 window.open(waUrl,'_blank','noopener,noreferrer');
});
renderCart();

// Product finish selector: white, black and charcoal; supports swatches and horizontal swipes.
const finishOrder=['white','black','charcoal'];
function setFinish(key,color){if(!finishOrder.includes(color))return;selectedFinishes[key]=color;const stage=document.querySelector(`[data-product-visual="${key}"]`);if(stage)stage.dataset.color=color;const picker=document.querySelector(`[data-variant="${key}"]`);if(picker){picker.querySelectorAll('.variant-swatch').forEach(b=>b.classList.toggle('active',b.dataset.color===color));const label=picker.querySelector('.variant-name');if(label)label.textContent=finishLabels[color].toUpperCase();}}
document.querySelectorAll('.variant-picker').forEach(picker=>{const key=picker.dataset.variant;picker.querySelectorAll('.variant-swatch').forEach(btn=>btn.addEventListener('click',()=>setFinish(key,btn.dataset.color)));});
document.querySelectorAll('[data-product-visual]').forEach(stage=>{let startX=0,startY=0;stage.addEventListener('touchstart',e=>{const t=e.changedTouches[0];startX=t.clientX;startY=t.clientY;},{passive:true});stage.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-startX,dy=t.clientY-startY;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.25){const key=stage.dataset.productVisual,current=finishOrder.indexOf(selectedFinishes[key]);setFinish(key,finishOrder[(current+(dx<0?1:2))%3]);}},{passive:true});});
// Product-only interactive showroom: cursor/touch-follow movement with mirrored water reflection.
document.querySelectorAll('.product-visual, .collection-art').forEach(stage => {
  const visual = stage.querySelector('.dot-product, .business-card, .keyring, .review-stand');
  if (!visual) return;

  const water = document.createElement('div');
  water.className = 'tapolv-water';
  water.setAttribute('aria-hidden','true');

  const reflection = document.createElement('div');
  reflection.className = 'tapolv-reflection';
  const reflectionInner = document.createElement('div');
  reflectionInner.className = 'tapolv-reflection-inner';
  const mirror = visual.cloneNode(true);
  mirror.removeAttribute('id');
  mirror.setAttribute('aria-hidden','true');
  reflectionInner.appendChild(mirror);
  reflection.appendChild(reflectionInner);
  stage.appendChild(reflection);
  stage.appendChild(water);

  let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
  const animate = () => {
    x += (tx - x) * .16;
    y += (ty - y) * .16;
    stage.style.setProperty('--tap-x', x.toFixed(3));
    stage.style.setProperty('--tap-y', y.toFixed(3));
    if (Math.abs(tx-x) > .002 || Math.abs(ty-y) > .002) raf = requestAnimationFrame(animate);
    else raf = 0;
  };
  const move = ev => {
    const p = ev.touches ? ev.touches[0] : ev;
    const r = stage.getBoundingClientRect();
    tx = Math.max(-1,Math.min(1,((p.clientX-r.left)/r.width-.5)*2));
    ty = Math.max(-1,Math.min(1,((p.clientY-r.top)/r.height-.5)*2));
    stage.classList.add('is-pointing');
    if (!raf) raf = requestAnimationFrame(animate);
  };
  const reset = () => {
    tx = 0; ty = 0;
    stage.classList.remove('is-pointing');
    if (!raf) raf = requestAnimationFrame(animate);
  };
  stage.addEventListener('pointermove',move,{passive:true});
  stage.addEventListener('pointerleave',reset,{passive:true});
  stage.addEventListener('touchmove',move,{passive:true});
  stage.addEventListener('touchend',reset,{passive:true});
});


// Glass UI motion: reveal sections as they enter view and add subtle tap feedback.
(function(){
  const revealTargets = document.querySelectorAll(
    '.section-heading, .product-feature, .collection-card, .home-feature-row article, .how-card, .order-layout, .founder-intro, .contact-panel'
  );
  revealTargets.forEach(el=>el.classList.add('reveal-on-scroll'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(el=>observer.observe(el));
  } else {
    revealTargets.forEach(el=>el.classList.add('is-visible'));
  }

  document.addEventListener('pointerdown',ev=>{
    const target=ev.target.closest('.button, .glass-button, .collection-add, .quantity-control button');
    if(!target)return;
    const rect=target.getBoundingClientRect();
    const ripple=document.createElement('span');
    ripple.className='tapolv-ripple';
    ripple.style.left=(ev.clientX-rect.left)+'px';
    ripple.style.top=(ev.clientY-rect.top)+'px';
    if(getComputedStyle(target).position==='static')target.style.position='relative';
    target.style.overflow='hidden';
    target.appendChild(ripple);
    setTimeout(()=>ripple.remove(),700);
  },{passive:true});
})();

// Custom NFC card: orient the camera to either face; free drag remains enabled for 360-degree rotation.
(()=>{const viewer=document.getElementById('tapolvCardModel');if(!viewer)return;const buttons=[...document.querySelectorAll('[data-card-side]')];buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(x=>x.classList.toggle('active',x===btn));viewer.cameraOrbit=btn.dataset.cardSide==='front'?'0deg 68deg 120mm':'180deg 112deg 120mm';viewer.jumpCameraToGoal()}));const reset=document.getElementById('cardReset');if(reset)reset.addEventListener('click',()=>{viewer.cameraOrbit='0deg 68deg 120mm';viewer.fieldOfView='30deg';viewer.jumpCameraToGoal()});})();

// Custom NFC card: orient the camera to either face; free drag remains enabled for 360-degree rotation.
(()=>{const viewer=document.getElementById('tapolvCardModel');if(!viewer)return;const buttons=[...document.querySelectorAll('[data-card-side]')];buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(x=>x.classList.toggle('active',x===btn));viewer.cameraOrbit=btn.dataset.cardSide==='front'?'0deg 68deg 120mm':'180deg 112deg 120mm';viewer.jumpCameraToGoal()}));const reset=document.getElementById('cardReset');if(reset)reset.addEventListener('click',()=>{viewer.cameraOrbit='0deg 68deg 120mm';viewer.fieldOfView='30deg';viewer.jumpCameraToGoal()});})();
