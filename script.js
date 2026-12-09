
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const toast = $('.toast');
  let toastTimer;
  const cart = new Map();
  const money = value => '$' + value.toLocaleString('es-CO');
  const notify = message => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };

  // Navegación: cada sección funciona como una pantalla de la app.
  const screens = $$('.phone');
  function showScreen(id) {
    const target = document.getElementById(id) || $('#inicio');
    screens.forEach(screen => screen.classList.toggle('active-screen', screen === target));
    $$('.bottom-nav a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${target.id}`));
    window.scrollTo({top:0, behavior:'smooth'});
  }
  $$('.bottom-nav a, .section-head a, .flavor a').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href')?.slice(1);
      if (id && document.getElementById(id)) { event.preventDefault(); showScreen(id); }
    });
  });
  showScreen(location.hash.slice(1) || 'inicio');
  window.addEventListener('hashchange', () => showScreen(location.hash.slice(1)));

  // Convierte los buscadores de muestra en campos reales.
  const menuSearch = $('.menu .search');
  menuSearch.innerHTML = '<input type="search" aria-label="Buscar productos" placeholder="⌕  Busca un producto o ingrediente">';
  const ideaSearch = $('.community .search');
  ideaSearch.innerHTML = '<input type="text" maxlength="120" aria-label="Tu idea" placeholder="Cuéntanos qué te gustaría probar...">';
  const nameSearch = $('.checkout .search');
  nameSearch.innerHTML = '<input id="customer-name" type="text" maxlength="60" aria-label="Nombre del cliente" placeholder="Escribe tu nombre">';

  // Datos de productos tomados de las tarjetas del menú.
  const productData = $$('.menu .product').map((card, index) => ({
    id: `p${index}`, name: $('b', card).textContent.trim(),
    price: Number($('strong', card).textContent.replace(/[^0-9]/g,'')),
    image: $('img', card).getAttribute('src'), card
  }));
  const breakfast = {id:'breakfast',name:'Desayuno de la casa',price:8000,image:'assets/product_breakfast.jpg'};
  const coffee = {id:'coffee',name:'Café helado',price:6500,image:'assets/product_coffee.jpg'};
  const findProduct = card => {
    if (card.classList.contains('product')) return productData.find(p => p.card === card);
    if (card.classList.contains('breakfast-hero') || card.closest('.breakfast')) return breakfast;
    if (card.classList.contains('feature')) return coffee;
    const title = $('b', card)?.textContent?.trim();
    return productData.find(p => p.name === title) || coffee;
  };
  function addProduct(product, amount=1) {
    if (!product) return;
    const current = cart.get(product.id) || {...product, quantity:0};
    current.quantity += amount;
    if (current.quantity <= 0) cart.delete(product.id); else cart.set(product.id,current);
    updateCart();
    notify(`${product.name} añadido al pedido`);
  }
  function updateCart() {
    const items = [...cart.values()];
    const count = items.reduce((sum,item)=>sum+item.quantity,0);
    const total = items.reduce((sum,item)=>sum+item.price*item.quantity,0);
    $$('.cart-count').forEach(el=>el.textContent=count);
    const cartButton = $('.menu .wide.dark');
    if (cartButton) cartButton.innerHTML = `<span class="cart-count">${count}</span> · Ver mi pedido <span>${money(total)} ›</span>`;
    const checkout = $('.checkout .screen-content');
    $$('.checkout .order-item').forEach(el=>el.remove());
    const pickup = $('.checkout .pickup');
    items.forEach(item=>{
      const row=document.createElement('article'); row.className='order-item';
      row.innerHTML=`<img alt="" src="${item.image}"><div><b>${item.name}</b><small>Preparado para recoger</small><strong>${money(item.price*item.quantity)}</strong></div><span></span>`;
      const controls=$('span',row); controls.textContent=`− ${item.quantity} +`; controls.title='Pulsa para quitar una unidad';
      controls.style.cursor='pointer'; controls.addEventListener('click',()=>addProduct(item,-1));
      checkout.insertBefore(row,pickup);
    });
    $('.checkout .sub').textContent=`${count} ${count===1?'producto':'productos'} · Todo listo para recoger`;
    const totalBox=$('.totals');
    totalBox.innerHTML=`<p>Subtotal <b>${money(total)}</b></p><p>Recogida en cafetería <b>Sin costo</b></p><hr><h3>Total a pagar <strong>${money(total)}</strong></h3>`;
  }
  $$('.add').forEach(button=>button.addEventListener('click',()=>{
    const card=button.closest('.product, .feature, .breakfast');
    if (button.closest('.breakfast')) addProduct(breakfast);
    else addProduct(findProduct(card));
  }));
  $('.menu .wide.dark')?.addEventListener('click',()=>showScreen('checkout'));

  // Búsqueda y filtros del menú.
  const searchInput=$('.menu .search input');
  let activeFilter='Todo';
  function filterProducts(){
    const term=searchInput.value.toLocaleLowerCase('es');
    $$('.menu .product').forEach(card=>{
      const text=card.textContent.toLocaleLowerCase('es');
      const category=activeFilter==='Todo' ||
        (activeFilter==='Comidas' && /sandwich|desayuno/.test(text)) ||
        (activeFilter==='Bebidas' && /café|soda/.test(text)) ||
        (activeFilter==='Calientes' && /desayuno/.test(text)) ||
        (activeFilter==='Frías' && /frío|café helado|soda/.test(text)) ||
        (activeFilter==='Tostas' && /sandwich/.test(text));
      card.hidden=!(text.includes(term)&&category);
    });
  }
  searchInput.addEventListener('input',filterProducts);
  $$('.chips span').forEach(chip=>chip.addEventListener('click',()=>{
    activeFilter=chip.textContent.trim();
    $$('.chips span').forEach(item=>item.classList.toggle('chosen',item===chip));
    filterProducts();
  }));

  // Opciones de día, hora y método de pago.
  $$('.choice').forEach(group=>group.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    group.querySelectorAll('button').forEach(item=>item.classList.remove('selected'));
    button.classList.add('selected');
  })));
  const qty=$('.qty');
  $('.plus')?.addEventListener('click',()=>qty.textContent=Number(qty.textContent)+1);
  $('.minus')?.addEventListener('click',()=>qty.textContent=Math.max(0,Number(qty.textContent)-1));

  // Votación local de demostración y envío de ideas.
  $$('.vote').forEach(vote=>{
    vote.tabIndex=0; vote.style.cursor='pointer';
    vote.addEventListener('click',()=>{
      $$('.vote').forEach(item=>item.style.outline='none');
      vote.style.outline='2px solid var(--red)';
      notify(`Voto registrado: ${$('span',vote).textContent.trim()}`);
    });
  });
  $$('.community .confirm').forEach(button=>button.addEventListener('click',()=>{
    if(button.textContent.includes('Enviar')){
      const idea=$('.community .search input').value.trim();
      if(!idea){notify('Escribe primero tu idea');return;}
      $('.community .search input').value=''; notify('¡Gracias! Tu idea fue registrada.');
    } else notify('¡Gracias por conocer nuestro equipo!');
  }));

  // Confirmación del pedido (demo: no procesa pagos reales).
  $('.checkout .confirm')?.addEventListener('click',()=>{
    const name=$('#customer-name').value.trim();
    if(!cart.size){notify('Tu pedido está vacío');return;}
    if(!name){notify('Escribe tu nombre para continuar');$('#customer-name').focus();return;}
    const orderNumber=Math.floor(1000+Math.random()*9000);
    notify(`¡Pedido #${orderNumber} registrado, ${name}!`);
    cart.clear(); updateCart(); $('#customer-name').value='';
    setTimeout(()=>showScreen('inicio'),1800);
  });
})();
