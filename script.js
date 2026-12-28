// Add your social profile URLs below. Keep the https://
const SOCIALS = {
  instagram: "https://www.instagram.com/voltsupply7/",
  tiktok: "https://www.tiktok.com/@adam8193810?lang=en",
};
document.querySelectorAll("[data-social]").forEach(link=>{
  const platform=link.dataset.social;
  if(SOCIALS[platform]) link.href=SOCIALS[platform];
  else { link.removeAttribute("href"); link.addEventListener("click",e=>e.preventDefault()); }
  link.target="_blank";
  link.rel="noopener noreferrer";
});
const list=Array.isArray(window.VOLT_PRODUCTS)?window.VOLT_PRODUCTS:[];
const BAG_KEY="volt_supply_saved_bag_v1";
let bag=[];
try{bag=JSON.parse(localStorage.getItem(BAG_KEY)||"[]");if(!Array.isArray(bag))bag=[];}catch(e){bag=[];}
const bagPanel=document.getElementById("bag-panel"),bagItems=document.getElementById("bag-items"),bagCount=document.getElementById("bag-count"),bagBackdrop=document.getElementById("bag-backdrop");
function saveBag(){localStorage.setItem(BAG_KEY,JSON.stringify(bag));renderBag();}
function renderBag(){
 bagCount.textContent=bag.length;
 bagItems.innerHTML=bag.length?bag.map((item,i)=>'<div class="bag-item"><div><strong>'+escapeBag(item.name)+'</strong><small>'+escapeBag(item.price||"DM for price")+'</small></div><button type="button" data-remove-bag="'+i+'">Remove</button></div>').join(""):'<p class="bag-empty">Nothing saved yet. Add a pick from the collection.</p>';
}
function escapeBag(v){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function openBag(open){bagPanel.classList.toggle("open",open);bagBackdrop.classList.toggle("open",open);bagPanel.setAttribute("aria-hidden",String(!open));}
document.getElementById("bag-toggle").addEventListener("click",()=>openBag(true));
document.getElementById("bag-close").addEventListener("click",()=>openBag(false));
bagBackdrop.addEventListener("click",()=>openBag(false));
bagItems.addEventListener("click",e=>{const b=e.target.closest("[data-remove-bag]");if(b){bag.splice(Number(b.dataset.removeBag),1);saveBag();}});
document.getElementById("bag-clear").addEventListener("click",()=>{bag=[];saveBag();});
renderBag();
const products=document.getElementById("products");
list.forEach((item,index)=>{
  const card=document.createElement("article");card.className="product";
  const img=item.image?`<img src="${item.image}" alt="${item.name}">`:"⚡";
  card.innerHTML=`<div class="product-image">${img}</div><div class="product-info"><h3>${item.name}</h3><p>${item.description||"Message us for details and availability."}</p><div class="price">${item.price||"DM for price"}</div><button class="ask add-to-bag" type="button" data-add-bag="${index}">Save to bag +</button><a class="ask" href="#" data-item="${index}">Ask about it ↗</a></div>`;
  products.appendChild(card);
});
if(!list.length) products.innerHTML='<div class="product"><div class="product-image">⚡</div><div class="product-info"><h3>New arrivals coming soon</h3><p>We’re getting the collection ready. Check back soon or message us on social.</p><a class="ask" href="#contact">Connect with us ↗</a></div></div>';
const modal=document.getElementById("modal"),title=document.getElementById("modal-title");
products.addEventListener("click",e=>{const add=e.target.closest("[data-add-bag]");if(add){const item=list[Number(add.dataset.addBag)];bag.push({name:item.name,price:item.price||"DM for price"});saveBag();add.textContent="Saved ✓";setTimeout(()=>{if(add.isConnected)add.textContent="Save to bag +";},1200);return;}const btn=e.target.closest("[data-item]");if(!btn)return;e.preventDefault();title.textContent="Ask about: "+list[Number(btn.dataset.item)].name;modal.classList.add("open");modal.setAttribute("aria-hidden","false");});
document.querySelector(".close").addEventListener("click",()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true")});
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
document.querySelector(".menu").addEventListener("click",()=>document.querySelector(".nav nav").classList.toggle("show"));
document.getElementById("year").textContent=new Date().getFullYear();