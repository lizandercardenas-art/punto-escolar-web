const products=[
{id:1,name:"Cuaderno universitario",cat:"Cuadernos",price:18.5,emoji:"📓"},
{id:2,name:"Bolígrafo azul",cat:"Escritura",price:3.5,emoji:"🖊️"},
{id:3,name:"Lápices de colores",cat:"Arte",price:22,emoji:"🖍️"},
{id:4,name:"Notas adhesivas",cat:"Oficina",price:9,emoji:"🗒️"},
{id:5,name:"Marcadores",cat:"Escritura",price:16,emoji:"🖌️"},
{id:6,name:"Cuaderno pequeño",cat:"Cuadernos",price:12,emoji:"📔"},
{id:7,name:"Pinturas escolares",cat:"Arte",price:19.5,emoji:"🎨"},
{id:8,name:"Tijera escolar",cat:"Oficina",price:11,emoji:"✂️"}];
let category="Todos",cart=[];
const $=s=>document.querySelector(s),money=n=>"Bs "+n.toFixed(2);
function renderProducts(){const q=$("#search").value.toLowerCase().trim();const list=products.filter(p=>(category==="Todos"||p.cat===category)&&p.name.toLowerCase().includes(q));$("#products").innerHTML=list.length?list.map(p=>`<article class="card"><div class="product-art">${p.emoji}</div><div class="info"><small>${p.cat}</small><h3>${p.name}</h3><div class="bottom"><b>${money(p.price)}</b><button class="add" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button></div></div></article>`).join(""):'<p>No se encontraron productos.</p>';}
function renderCart(){$("#count").textContent=cart.reduce((s,p)=>s+p.qty,0);$("#items").innerHTML=cart.length?cart.map(p=>`<div class="row"><span>${p.emoji}</span><div class="desc"><b>${p.name}</b><small>${money(p.price)} · Cantidad: ${p.qty}</small></div><button data-minus="${p.id}">−</button><button data-plus="${p.id}">+</button></div>`).join(""):'<p>Tu carrito está vacío.</p>';$("#total").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));}
function toast(t){$("#toast").textContent=t;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2000);}
function openCart(){$("#drawer").classList.add("open");$("#shade").hidden=false;$("#drawer").setAttribute("aria-hidden","false");}
function closeCart(){$("#drawer").classList.remove("open");$("#shade").hidden=true;$("#drawer").setAttribute("aria-hidden","true");}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;category=b.dataset.cat;document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#search").addEventListener("input",renderProducts);
$("#products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===+b.dataset.add),old=cart.find(x=>x.id===p.id);old?old.qty++:cart.push({...p,qty:1});renderCart();toast("Producto agregado al carrito");});
$("#items").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus)cart.find(p=>p.id===+plus.dataset.plus).qty++;if(minus){const id=+minus.dataset.minus,item=cart.find(p=>p.id===id);item.qty--;if(item.qty===0)cart=cart.filter(p=>p.id!==id);}renderCart();});
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#shade").onclick=closeCart;
$("#checkout").onclick=()=>toast(cart.length?"Consulta de demostración preparada":"Agrega productos primero");
$("#menu").onclick=()=>$("#nav").classList.toggle("show");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("show"));
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();
