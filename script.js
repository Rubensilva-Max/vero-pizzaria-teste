// VERO NAPOLI — personalize o número abaixo antes de publicar.
const WHATSAPP_NUMBER = "5500000000000"; // Exemplo: 5511999999999

const products = [
 {id:1,name:"Margherita",category:"classicas",tag:"LA CLASSICA",price:42,desc:"Pomodoro italiano, fior di latte, manjericão fresco e azeite.",image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Marinara",category:"classicas",tag:"TRADIZIONE",price:39,desc:"Tomate San Marzano, alho, orégano selvagem e azeite extravirgem.",image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Diavola",category:"especiais",tag:"PICcante",price:54,desc:"Salame picante, fior di latte, mel apimentado e manjericão.",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Quattro Formaggi",category:"especiais",tag:"LA CREMOSA",price:56,desc:"Mussarela, gorgonzola, parmesão e provolone em perfeita harmonia.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Prosciutto",category:"especiais",tag:"DELLA CASA",price:59,desc:"Presunto tipo parma, rúcula fresca, parmesão e toque cítrico.",image:"https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Nutella & Fragola",category:"doces",tag:"DOLCI",price:38,desc:"Creme de avelã, morangos frescos e açúcar delicado.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"}
];
let cart=[];
const grid=document.getElementById('menu-grid');
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function renderProducts(category='todas'){
 const list=products.filter(p=>category==='todas'||p.category===category);
 grid.innerHTML=list.map(p=>`<article class="dish-card"><div class="dish-image"><img src="${p.image}" alt="Pizza ${p.name}" loading="lazy"><span class="dish-tag">${p.tag}</span></div><div class="dish-info"><div class="dish-title-row"><span class="dish-title">${p.name}</span><span class="dish-price">${money(p.price)}</span></div><p class="dish-desc">${p.desc}</p><button class="add-btn" data-add="${p.id}">+ ADICIONAR À SACOLA</button></div></article>`).join('');
}
function openCart(){document.getElementById('cart-drawer').classList.add('open');document.getElementById('cart-backdrop').classList.add('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('cart-drawer').classList.remove('open');document.getElementById('cart-backdrop').classList.remove('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','true');document.body.style.overflow=''}
function updateCart(){
 const area=document.getElementById('cart-items');
 if(!cart.length) area.innerHTML='<div class="empty-cart">Sua sacola está vazia.<br><span>Escolha uma pizza para começar.</span></div>';
 else area.innerHTML=cart.map(item=>`<div class="cart-row"><div><strong>${item.name}</strong><small>${money(item.price)} cada</small></div><div class="qty"><button data-minus="${item.id}" aria-label="Diminuir">−</button><span>${item.qty}</span><button data-plus="${item.id}" aria-label="Aumentar">+</button></div></div>`).join('');
 document.getElementById('cart-total').textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
}
function toast(){const el=document.getElementById('toast');el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1700)}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const found=cart.find(x=>x.id===p.id);if(found)found.qty++;else cart.push({...p,qty:1});updateCart();toast()});
document.getElementById('cart-items').addEventListener('click',e=>{const plus=e.target.closest('[data-plus]'),minus=e.target.closest('[data-minus]');if(plus){cart.find(x=>x.id===Number(plus.dataset.plus)).qty++}if(minus){const item=cart.find(x=>x.id===Number(minus.dataset.minus));item.qty--;if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id)}updateCart()});
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');renderProducts(tab.dataset.category)}));
document.getElementById('open-cart').addEventListener('click',openCart);document.querySelector('.close-cart').addEventListener('click',closeCart);document.getElementById('cart-backdrop').addEventListener('click',closeCart);
document.getElementById('checkout').addEventListener('click',()=>{if(!cart.length){alert('Adicione pelo menos uma pizza à sua sacola.');return}const lines=cart.map(i=>`${i.qty}x ${i.name} — ${money(i.price*i.qty)}`);const total=cart.reduce((s,i)=>s+i.price*i.qty,0);const msg=`Olá! Gostaria de fazer um pedido na Vero Napoli:\\n\\n${lines.join('\\n')}\\n\\nTotal: ${money(total)}`;if(WHATSAPP_NUMBER==='5500000000000'){alert('Demonstração: configure o número de WhatsApp no início do arquivo script.js.');return}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank')});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
renderProducts();updateCart();
