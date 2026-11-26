/* YOUR BRAND STORE — edit the settings and product list below. */
const STORE = {
  // Replace this with your WhatsApp number in international format, digits only.
  // Example for Egypt: 201001234567 (do not include + or spaces).
  whatsappNumber: '201000000000',
  currency: 'EGP',
  locale: 'en-EG'
};

// Replace the demo products with your own products, photos, sizes and prices.
const products = [
  {id:1,name:'Everyday Linen Shirt',category:'Women',price:890,oldPrice:1150,badge:'Special price',image:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=80'},
  {id:2,name:'Classic Weekend Jacket',category:'Men',price:1450,oldPrice:null,badge:'New find',image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'},
  {id:3,name:'Mini Day-Out Set',category:'Kids',price:620,oldPrice:790,badge:'Special price',image:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80'},
  {id:4,name:'City Leather-look Bag',category:'Bags',price:990,oldPrice:null,badge:'Bestseller',image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'},
  {id:5,name:'Minimal White Sneakers',category:'Shoes',price:1250,oldPrice:1490,badge:'Special price',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'},
  {id:6,name:'Soft Knit Everyday Top',category:'Women',price:750,oldPrice:null,badge:'New find',image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80'},
  {id:7,name:'Essential Cotton Tee',category:'Men',price:490,oldPrice:590,badge:'Great deal',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'},
  {id:8,name:'Kids Casual Trainers',category:'Kids',price:680,oldPrice:null,badge:'New find',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'}
];

let activeCategory = 'All';
let cart = JSON.parse(localStorage.getItem('yourBrandCart') || '[]');
const grid = document.getElementById('product-grid');
const money = value => new Intl.NumberFormat(STORE.locale,{style:'currency',currency:STORE.currency,maximumFractionDigits:0}).format(value);

function renderProducts(){
  const term = document.getElementById('search').value.trim().toLowerCase();
  let list = products.filter(p => (activeCategory==='All' || p.category===activeCategory) && `${p.name} ${p.category}`.toLowerCase().includes(term));
  const sort = document.getElementById('sort').value;
  if(sort==='low') list.sort((a,b)=>a.price-b.price);
  if(sort==='high') list.sort((a,b)=>b.price-a.price);
  grid.innerHTML = list.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="badge">${p.badge||p.category}</span><button class="add-button" data-add="${p.id}">Add to bag +</button></div><div class="product-info"><div class="product-category">${p.category}</div><div class="product-name">${p.name}</div><div class="product-price">${money(p.price)} ${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:''}</div></div></article>`).join('');
  document.getElementById('empty-state').hidden = list.length>0;
}
function saveCart(){localStorage.setItem('yourBrandCart',JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  document.getElementById('cart-count').textContent=cart.reduce((n,x)=>n+x.qty,0);
  const items=cart.map(x=>({...products.find(p=>p.id===x.id),qty:x.qty})).filter(x=>x.id);
  document.getElementById('cart-items').innerHTML=items.length?items.map(p=>`<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${p.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}">Remove</button></div>`).join(''):'<p class="cart-empty">Your bag is waiting for something lovely.</p>';
  document.getElementById('cart-total').textContent=money(items.reduce((sum,p)=>sum+p.price*p.qty,0));
}
function openCart(){document.getElementById('cart-drawer').classList.add('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','false');document.getElementById('overlay').classList.add('visible');}
function closeCart(){document.getElementById('cart-drawer').classList.remove('open');document.getElementById('cart-drawer').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('visible');}
function whatsappLink(message){return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;}

grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){addToCart(Number(b.dataset.add));b.textContent='Added ✓';setTimeout(()=>b.textContent='Add to bag +',900);}});
document.getElementById('category-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));renderProducts();});
document.querySelectorAll('[data-nav-category]').forEach(a=>a.addEventListener('click',()=>{activeCategory=a.dataset.navCategory;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.category===activeCategory));renderProducts();}));
document.getElementById('search').addEventListener('input',renderProducts);
document.getElementById('sort').addEventListener('change',renderProducts);
document.getElementById('open-cart').addEventListener('click',openCart);
document.getElementById('close-cart').addEventListener('click',closeCart);
document.getElementById('overlay').addEventListener('click',closeCart);
document.getElementById('cart-items').addEventListener('click',e=>{const q=e.target.closest('[data-qty]');const r=e.target.closest('[data-remove]');if(q)changeQty(Number(q.dataset.qty),Number(q.dataset.delta));if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart();}});
document.getElementById('checkout').addEventListener('click',()=>{if(!cart.length){alert('Your bag is empty. Add a product first.');return;}const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `${p.name} x ${x.qty} — ${money(p.price*x.qty)}`;});const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const msg=`Hello! I'd like to order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, sizes and delivery details.`;window.open(whatsappLink(msg),'_blank','noopener');});
document.getElementById('about-whatsapp').href=whatsappLink('Hello! I have a question about your products.');
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();renderCart();
