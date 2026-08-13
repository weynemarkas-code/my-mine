const money=n=>"KSh "+Number(n).toLocaleString("en-KE");
let cart=JSON.parse(localStorage.getItem("iphoneMallCart")||"[]");
function saveCart(){localStorage.setItem("iphoneMallCart",JSON.stringify(cart));updateCart();}
function updateCart(){
 const count=document.getElementById("cartCount"); if(count) count.textContent=cart.reduce((s,x)=>s+x.qty,0);
 const box=document.getElementById("cartItems"); if(!box)return;
 box.innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-item"><img src="${x.image}" alt=""><div><b>${x.name}</b><small>${x.storage} • ${x.color}</small><span>${money(x.price)} × ${x.qty}</span></div><button onclick="removeCart(${i})">×</button></div>`).join(""):"<div class='empty'>Your cart is empty.</div>";
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0); const t=document.getElementById("cartTotal");if(t)t.textContent=money(total);
}
function removeCart(i){cart.splice(i,1);saveCart();}
function openCart(){document.getElementById("cart").classList.add("open");document.getElementById("shade").classList.add("show")}
function closeCart(){document.getElementById("cart").classList.remove("open");document.getElementById("shade").classList.remove("show")}
document.getElementById("cartBtn")?.addEventListener("click",openCart);document.getElementById("closeCart")?.addEventListener("click",closeCart);document.getElementById("shade")?.addEventListener("click",closeCart);
document.getElementById("checkout")?.addEventListener("click",()=>{
 if(!cart.length){alert("Your cart is empty.");return}
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 alert(`M-Pesa checkout\n\nSend ${money(total)} to 0725358095.\n\nAfter payment, contact the shop with your M-Pesa confirmation message.`);
});
if(document.getElementById("productGrid")){
 const grid=document.getElementById("productGrid");
 function render(filter="all",query=""){
   const q=query.toLowerCase();
   grid.innerHTML=Object.entries(PRODUCTS).filter(([id,p])=>(filter==="all"||p.badge.toLowerCase()==="deal"||p.badge.toLowerCase()==="new")&&(!q||p.name.toLowerCase().includes(q))).map(([id,p])=>`
   <a class="card" href="product.html?id=${id}">
     <div class="card-img"><span>${p.badge}</span><img src="${p.image}" alt="${p.name}"></div>
     <h3>${p.name}</h3><p>${p.storage} • ${p.color} • With box option</p>
     <div class="stars">★★★★★ <small>(2,742)</small></div>
     <strong>${money(p.price)}</strong> <del>${money(p.old)}</del><em>${p.discount}</em>
     <div class="seller">✓ Quality checked</div>
   </a>`).join("");
 }
 render();
 document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)});
 document.getElementById("search")?.addEventListener("input",e=>render("all",e.target.value));
}
updateCart();
