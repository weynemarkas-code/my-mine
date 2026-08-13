const params=new URLSearchParams(location.search);const id=params.get("id")||"iphone17";const p=PRODUCTS[id]||PRODUCTS.iphone17;
document.title=`${p.name} — iPhoneMall`;
document.getElementById("crumbName").textContent=p.name;
document.getElementById("badge").textContent=p.badge;
document.getElementById("mainImage").src=p.image;document.getElementById("mainImage").alt=p.name;
document.getElementById("name").textContent=p.name;document.getElementById("detailTitle").textContent=`${p.name} details`;
document.getElementById("price").textContent=money(p.price);document.getElementById("old").textContent=money(p.old);document.getElementById("discount").textContent=p.discount;
document.getElementById("color").textContent=p.color;document.getElementById("storage").textContent=p.storage;document.getElementById("description").textContent=p.desc;
document.getElementById("specs").innerHTML=p.specs.map(s=>`<div><span>${s[0]}</span><b>${s[1]}</b></div>`).join("");
let qty=1;document.getElementById("minus").onclick=()=>{qty=Math.max(1,qty-1);document.getElementById("qty").textContent=qty};document.getElementById("plus").onclick=()=>{qty++;document.getElementById("qty").textContent=qty};
function add(){const existing=cart.find(x=>x.id===id);if(existing)existing.qty+=qty;else cart.push({id,name:p.name,price:p.price,image:p.image,color:p.color,storage:p.storage,qty});saveCart();openCart();}
document.getElementById("add").onclick=add;document.getElementById("buy").onclick=()=>{add();};
document.getElementById("detailSearch")?.addEventListener("keydown",e=>{if(e.key==="Enter")location.href=`index.html?search=${encodeURIComponent(e.target.value)}`});
