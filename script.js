// Volt Supply storefront interactions — saved bag lives only in this visitor's browser.
const SOCIALS={instagram:"https://www.instagram.com/voltsupply7/",tiktok:"https://www.tiktok.com/@adam8193810?lang=en"};
document.querySelectorAll("[data-social]").forEach(link=>{const platform=link.dataset.social;if(SOCIALS[platform])link.href=SOCIALS[platform];else{link.removeAttribute("href");link.addEventListener("click",e=>e.preventDefault())}link.target="_blank";link.rel="noopener noreferrer"});
const list=Array.isArray(window.VOLT_PRODUCTS)?window.VOLT_PRODUCTS:[],BAG_KEY="volt_supply_saved_bag_v1";let bag=[];try{bag=JSON.parse(localStorage.getItem(BAG_KEY)||"[]");if(!Array.isArray(bag))bag=[]}catch(e){bag=[]}
const bagPanel=document.getElementById("bag-panel"),bagItems=document.getElementById("bag-items"),bagCount=document.getElementById("bag-count"),bagBackdrop=document.getElementById("bag-backdrop");
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}function saveBag(){try{localStorage.setItem(BAG_KEY,JSON.stringify(bag))}catch(e){}renderBag()}function renderBag(){bagCount.textContent=bag.length;bagItems.innerHTML=bag.length?bag.map((item,i)=>'<div class="bag-item"><div><strong>'+esc(item.name)+'</strong><small>'+esc(item.price||"DM for price")+'</small></div><button type="button" data-remove-bag="'+i+'">Remove</button></div>').join(""):'<p class="bag-empty">Nothing saved yet. Add a pick from the collection.</p>'}
function openBag(open){bagPanel.classList.toggle("open",open);bagBackdrop.classList.toggle("open",open);bagPanel.setAttribute("aria-hidden",String(!open));document.body.classList.toggle("bag-open",open)}document.getElementById("bag-toggle").addEventListener("click",()=>openBag(true));document.getElementById("bag-close").addEventListener("click",()=>openBag(false));bagBackdrop.addEventListener("click",()=>openBag(false));bagItems.addEventListener("click",e=>{const b=e.target.closest("[data-remove-bag]");if(b){bag.splice(Number(b.dataset.removeBag),1);saveBag()}});document.getElementById("bag-clear").addEventListener("click",()=>{bag=[];saveBag()});renderBag();
const products=document.getElementById("products"),search=document.getElementById("product-search"),count=document.getElementById("shop-count");
function renderProducts(query=""){const filtered=list.filter(item=>(item.name+" "+(item.description||"")+" "+(item.price||"")).toLowerCase().includes(query.toLowerCase().trim()));count.innerHTML='THE DROP <b>'+String(filtered.length).padStart(2,"0")+'</b>';products.innerHTML="";if(!filtered.length){products.innerHTML='<div class="product no-results"><div class="product-info"><h3>'+(list.length?'No matches found':'New arrivals coming soon')+'</h3><p>'+(list.length?'Try another search term.':'We’re getting the collection ready. Check back soon or message us on social.')+'</p>'+(list.length?'<button class="ask" type="button" id="clear-search">CLEAR SEARCH ↺</button>':'<a class="ask" href="#contact">CONNECT WITH US ↗</a>')+'</div></div>';return}
filtered.forEach(item=>{const index=list.indexOf(item),card=document.createElement("article");card.className="product";const image=item.image?'<img src="'+esc(item.image)+'" alt="'+esc(item.name)+'" loading="lazy">':'<span aria-hidden="true">⚡</span>';card.innerHTML='<div class="product-image">'+image+'</div><div class="product-info"><h3>'+esc(item.name)+'</h3><p>'+esc(item.description||"Message us for details and availability.")+'</p><div class="price">'+esc(item.price||"DM for price")+'</div><button class="ask add-to-bag" type="button" data-add-bag="'+index+'">SAVE TO BAG +</button><button class="ask" type="button" data-item="'+index+'">ASK ABOUT IT ↗</button></div>';products.appendChild(card)})}
renderProducts();search.addEventListener("input",()=>renderProducts(search.value));products.addEventListener("click",e=>{if(e.target.closest("#clear-search")){search.value="";renderProducts();return}const add=e.target.closest("[data-add-bag]");if(add){const item=list[Number(add.dataset.addBag)];bag.push({name:item.name,price:item.price||"DM for price"});saveBag();add.textContent="SAVED ✓";setTimeout(()=>{if(add.isConnected)add.textContent="SAVE TO BAG +"},1300);return}const btn=e.target.closest("[data-item]");if(!btn)return;const item=list[Number(btn.dataset.item)];title.textContent="Ask about: "+item.name;modal.classList.add("open");modal.setAttribute("aria-hidden","false")});
const modal=document.getElementById("modal"),title=document.getElementById("modal-title");function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}document.querySelector(".close").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
const menu=document.querySelector(".menu"),nav=document.querySelector(".nav nav");menu.addEventListener("click",()=>{const shown=nav.classList.toggle("show");menu.setAttribute("aria-expanded",String(shown))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("show")));document.addEventListener("keydown",e=>{if(e.key==="Escape"){openBag(false);closeModal();nav.classList.remove("show")}});document.getElementById("year").textContent=new Date().getFullYear();

/* EXTRA STORE INTERACTIVITY: scroll progress, reveal-on-scroll, and About carousel controls */
document.addEventListener("DOMContentLoaded",()=>{
  const progress=document.createElement("div");progress.className="reading-progress";progress.setAttribute("aria-hidden","true");document.body.appendChild(progress);
  const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+"%"};addEventListener("scroll",updateProgress,{passive:true});addEventListener("resize",updateProgress);updateProgress();
  const revealTargets=document.querySelectorAll(".section-head,.product,.about-intro,.about-slide,.reviews-feature,.contact h2,.contact .socials");
  revealTargets.forEach(el=>el.classList.add("volt-reveal"));
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el))}else revealTargets.forEach(el=>el.classList.add("is-visible"));
  const track=document.querySelector(".about-track");
  if(track){const controls=document.createElement("div");controls.className="about-controls";controls.innerHTML='<button type="button" aria-label="Previous About panel">←</button><span class="about-position" aria-live="polite">01 / 03</span><button type="button" aria-label="Next About panel">→</button>';track.before(controls);const slides=[...track.querySelectorAll(".about-slide")],prev=controls.querySelector("button:first-child"),next=controls.querySelector("button:last-child"),label=controls.querySelector(".about-position");const active=()=>Math.max(0,slides.findIndex(s=>s.offsetLeft-track.offsetLeft-track.scrollLeft<track.clientWidth*.45&&s.offsetLeft-track.offsetLeft-track.scrollLeft>-s.offsetWidth*.5));const sync=()=>{const i=Math.min(slides.length-1,active());label.textContent=String(i+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");prev.disabled=i===0;next.disabled=i===slides.length-1};prev.addEventListener("click",()=>track.scrollBy({left:-track.clientWidth*.85,behavior:"smooth"}));next.addEventListener("click",()=>track.scrollBy({left:track.clientWidth*.85,behavior:"smooth"}));track.addEventListener("scroll",sync,{passive:true});sync()}
});

/* Scroll-triggered reveal animation that replays in either direction */
document.addEventListener("DOMContentLoaded",()=>{
  const targets=document.querySelectorAll(".section-head,.product,.about-intro,.about-slide,.reviews-head,.reviews-feature,.reviews-foot,.contact .eyebrow,.contact h2,.contact>p,.contact .socials");
  targets.forEach(el=>{el.classList.add("scroll-pop");});
  if(!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("scroll-pop-in"));return;}
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    entry.target.classList.toggle("scroll-pop-in",entry.isIntersecting);
  }),{threshold:.14,rootMargin:"0px 0px -35px 0px"});
  targets.forEach(el=>io.observe(el));
});


/* FIXED SCROLL REVEAL: initialize once, support dynamically filtered products, replay both directions. */
(()=>{
  const selector=".section-head,.product,.about-intro,.about-slide,.reviews-head,.reviews-feature,.reviews-foot,.contact .eyebrow,.contact h2,.contact>p,.contact .socials";
  document.querySelectorAll(".volt-reveal").forEach(el=>el.classList.remove("volt-reveal","is-visible"));
  if(!("IntersectionObserver" in window)){document.querySelectorAll(selector).forEach(el=>el.classList.add("scroll-pop-in"));return;}
  const popObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>entry.target.classList.toggle("scroll-pop-in",entry.isIntersecting));
  },{threshold:0.08,rootMargin:"0px 0px -10px 0px"});
  const watch=el=>{if(!el.classList.contains("scroll-pop"))el.classList.add("scroll-pop");popObserver.observe(el)};
  document.querySelectorAll(selector).forEach(watch);
  const productGrid=document.getElementById("products");
  if(productGrid)new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1){if(node.matches(selector))watch(node);node.querySelectorAll(selector).forEach(watch)}}))).observe(productGrid,{childList:true});
})();
