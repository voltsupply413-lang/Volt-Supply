// Add your social profile URLs below. Keep the https://
const SOCIALS = {
  instagram: "https://www.instagram.com/YOUR_USERNAME/",
  tiktok: "https://www.tiktok.com/@YOUR_USERNAME",
  facebook: "https://www.facebook.com/YOUR_PAGE"
};
document.querySelectorAll("[data-social]").forEach(link=>{
  const platform=link.dataset.social;
  link.href=SOCIALS[platform];
  link.addEventListener("click",e=>{
    if(SOCIALS[platform].includes("YOUR_")){e.preventDefault();alert("Add your "+platform+" profile URL in script.js first.");}
  });
});
const list=Array.isArray(window.VOLT_PRODUCTS)?window.VOLT_PRODUCTS:[];
const products=document.getElementById("products");
list.forEach((item,index)=>{
  const card=document.createElement("article");card.className="product";
  const img=item.image?`<img src="${item.image}" alt="${item.name}">`:"⚡";
  card.innerHTML=`<div class="product-image">${img}</div><div class="product-info"><h3>${item.name}</h3><p>${item.description||"Message us for details and availability."}</p><div class="price">${item.price||"DM for price"}</div><a class="ask" href="#" data-item="${index}">Ask about it ↗</a></div>`;
  products.appendChild(card);
});
if(!list.length) products.innerHTML='<div class="product"><div class="product-image">⚡</div><div class="product-info"><h3>New arrivals coming soon</h3><p>We’re getting the collection ready. Check back soon or message us on social.</p><a class="ask" href="#contact">Connect with us ↗</a></div></div>';
const modal=document.getElementById("modal"),title=document.getElementById("modal-title");
products.addEventListener("click",e=>{const btn=e.target.closest("[data-item]");if(!btn)return;e.preventDefault();title.textContent="Ask about: "+list[Number(btn.dataset.item)].name;modal.classList.add("open");modal.setAttribute("aria-hidden","false");});
document.querySelector(".close").addEventListener("click",()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true")});
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
document.querySelector(".menu").addEventListener("click",()=>document.querySelector(".nav nav").classList.toggle("show"));
document.getElementById("year").textContent=new Date().getFullYear();