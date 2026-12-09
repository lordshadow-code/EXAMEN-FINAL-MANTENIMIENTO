(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const toast = $('.toast');
  const cart = new Map();
  let toastTimer;

  const savedTheme = localStorage.getItem('cafeteria-theme');
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : preferredTheme;

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('cafeteria-theme', theme);
    $$('.theme-toggle').forEach(button => {
      const isDark = theme === 'dark';
      button.textContent = isDark ? '☀' : '☾';
      button.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      button.setAttribute('title', isDark ? 'Tema claro' : 'Tema oscuro');
      button.setAttribute('aria-pressed', String(isDark));
    });
  }

  $$('.topbar').forEach(topbar => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
    topbar.append(button);
  });
  applyTheme(initialTheme);

  const money = value => '$' + value.toLocaleString('es-CO');
  const normalize = value => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const notify = message => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  const screens = $$('.phone');
  function showScreen(id, updateLocation=false) {
    const target = document.getElementById(id);
    const screen = target?.classList.contains('phone') ? target : $('#inicio');
    if (updateLocation && location.hash !== `#${screen.id}`) {
      history.pushState({screen:screen.id}, '', `#${screen.id}`);
    }
    screens.forEach(item => {
      const active = item === screen;
      item.hidden = !active;
      item.classList.toggle('active-screen', active);
    });
    $$('.bottom-nav a, .desktop-nav a').forEach(link => {
      const active = link.getAttribute('href') === `#${screen.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    window.scrollTo({top:0, behavior:'smooth'});
  }

  $$('.bottom-nav a, .desktop-nav a, .section-head a, .flavor a, .pickup a').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href')?.slice(1);
      if (id && document.getElementById(id)) {
        event.preventDefault();
        showScreen(id, true);
      }
    });
  });
  window.addEventListener('hashchange', () => showScreen(location.hash.slice(1)));
  showScreen(location.hash.slice(1));

  function replaceWithInput(container, options) {
    const {ariaLabel, ...attributes} = options;
    const input = document.createElement('input');
    Object.assign(input, attributes);
    input.setAttribute('aria-label', ariaLabel);
    container.replaceChildren(input);
    return input;
  }

  const menuSearch = replaceWithInput($('.menu .search'), {
    type:'search',
    maxLength:80,
    ariaLabel:'Buscar productos',
    placeholder:'⌕  Busca un producto o ingrediente'
  });
  const ideaInput = replaceWithInput($('.community .search'), {
    type:'text',
    maxLength:120,
    ariaLabel:'Tu idea de producto',
    placeholder:'Cuéntanos qué te gustaría probar...'
  });
  const customerName = replaceWithInput($('.checkout .search'), {
    type:'text',
    id:'customer-name',
    maxLength:60,
    autoComplete:'name',
    ariaLabel:'Nombre del cliente',
    placeholder:'Escribe tu nombre'
  });

  const products = new Map($$('.menu .product').map(card => {
    const id = card.dataset.productId;
    return [id, {
      id,
      name:$('b', card).textContent.trim(),
      price:Number($('strong', card).textContent.replace(/[^\d]/g, '')),
      image:$('img', card).getAttribute('src')
    }];
  }));
  const feature = $('.home .feature');
  products.set('coffee-combo', {
    id:'coffee-combo',
    name:'Café helado con acompañamiento',
    price:Number($('strong', feature).textContent.replace(/[^\d]/g, '')),
    image:$('img', feature).getAttribute('src')
  });

  const orderItems = $('.checkout .order-items');
  const emptyCart = $('.checkout .empty-cart');
  const cartButton = $('.menu [data-open-checkout]');

  function updateCart() {
    const items = [...cart.values()];
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    $$('.cart-count').forEach(element => { element.textContent = count; });
    $('.menu [data-open-checkout] span:last-child').textContent = `${money(total)} ›`;
    $('.checkout .order-summary').textContent = `${count} ${count === 1 ? 'producto' : 'productos'} · Todo listo para recoger`;
    $('.checkout .totals p:first-child b').textContent = money(total);
    $('.checkout .totals h3 strong').textContent = money(total);
    emptyCart.hidden = count > 0;
    orderItems.replaceChildren();

    items.forEach(item => {
      const row = document.createElement('article');
      row.className = 'order-item';

      const image = document.createElement('img');
      image.src = item.image;
      image.alt = '';

      const details = document.createElement('div');
      const name = document.createElement('b');
      name.textContent = item.name;
      const note = document.createElement('small');
      note.textContent = 'Preparado para recoger';
      const price = document.createElement('strong');
      price.textContent = money(item.price * item.quantity);
      details.append(name, note, price);

      const controls = document.createElement('div');
      controls.className = 'quantity-controls';
      const decrease = document.createElement('button');
      decrease.type = 'button';
      decrease.textContent = '−';
      decrease.setAttribute('aria-label', `Quitar una unidad de ${item.name}`);
      decrease.addEventListener('click', () => changeCart(item.id, -1));
      const quantity = document.createElement('span');
      quantity.textContent = item.quantity;
      quantity.setAttribute('aria-label', `Cantidad: ${item.quantity}`);
      const increase = document.createElement('button');
      increase.type = 'button';
      increase.textContent = '+';
      increase.setAttribute('aria-label', `Añadir una unidad de ${item.name}`);
      increase.addEventListener('click', () => changeCart(item.id, 1));
      controls.append(decrease, quantity, increase);

      row.append(image, details, controls);
      orderItems.append(row);
    });
  }

  function changeCart(id, amount) {
    const product = products.get(id);
    if (!product) return;
    const current = cart.get(id) || {...product, quantity:0};
    current.quantity += amount;
    if (current.quantity <= 0) cart.delete(id);
    else cart.set(id, current);
    updateCart();
  }

  $$('[data-add-product]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.addProduct;
      const product = products.get(id);
      if (!product) return;
      const isBreakfastScreen = button.closest('.breakfast');
      const quantity = isBreakfastScreen ? Number($('.breakfast .qty').textContent) : 1;
      for (let unit=0; unit<quantity; unit++) changeCart(id, 1);
      notify(`Añadido al pedido: ${product.name} × ${quantity}.`);
    });
  });

  cartButton.addEventListener('click', () => showScreen('checkout', true));
  updateCart();

  let activeFilter = 'todo';
  const productCards = $$('.menu .product');
  const resultCount = $('.menu .list-head span');
  const emptyResults = $('.menu .empty-results');
  function filterProducts() {
    const term = normalize(menuSearch.value.trim());
    let visibleCount = 0;
    productCards.forEach(card => {
      const categories = normalize(card.dataset.categories).split(/\s+/);
      const matchesTerm = normalize(card.textContent).includes(term);
      const matchesCategory = activeFilter === 'todo' || categories.includes(activeFilter);
      card.hidden = !(matchesTerm && matchesCategory);
      if (!card.hidden) visibleCount++;
    });
    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'producto' : 'productos'}`;
    emptyResults.hidden = visibleCount > 0;
  }
  menuSearch.addEventListener('input', filterProducts);
  $$('.chips button').forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = normalize(button.textContent.trim());
      $$('.chips button').forEach(chip => {
        const selected = chip === button;
        chip.classList.toggle('chosen', selected);
        chip.setAttribute('aria-pressed', String(selected));
      });
      filterProducts();
    });
  });
  filterProducts();

  function selectChoice(group, selectedButton) {
    $$('button', group).forEach(button => {
      const selected = button === selectedButton;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (group.dataset.pickup) updatePickup();
  }

  function updatePickup() {
    const day = $('.breakfast [data-pickup="day"] .selected')?.textContent.trim() || 'Hoy';
    const time = $('.breakfast [data-pickup="time"] .selected')?.textContent.trim() || '9:30 a. m.';
    $('.checkout .pickup h2').textContent = `${day} · ${time}`;
  }

  $$('.choice').forEach(group => {
    $$('button', group).forEach(button => {
      button.addEventListener('click', () => selectChoice(group, button));
    });
  });
  updatePickup();

  const breakfastQuantity = $('.breakfast .qty');
  const breakfastPrice = products.get('breakfast').price;
  function changeBreakfastQuantity(amount) {
    const quantity = Math.min(10, Math.max(1, Number(breakfastQuantity.textContent) + amount));
    breakfastQuantity.textContent = quantity;
    $('.breakfast [data-add-product="breakfast"] span').textContent = money(breakfastPrice * quantity);
  }
  $('.breakfast .plus').addEventListener('click', () => changeBreakfastQuantity(1));
  $('.breakfast .minus').addEventListener('click', () => changeBreakfastQuantity(-1));

  const votes = $$('.vote');
  const voteCounts = votes.map(vote => Number(vote.dataset.votes));
  let selectedVote = -1;
  function renderVotes() {
    const total = voteCounts.reduce((sum, count) => sum + count, 0);
    let assigned = 0;
    votes.forEach((vote, index) => {
      const percentage = index === votes.length - 1
        ? 100 - assigned
        : Math.round(voteCounts[index] / total * 100);
      assigned += percentage;
      $('b', vote).textContent = `${percentage}%`;
      $('i', vote).style.width = `${percentage}%`;
      vote.setAttribute('aria-pressed', String(index === selectedVote));
    });
  }
  votes.forEach((vote, index) => {
    vote.addEventListener('click', () => {
      if (selectedVote === index) {
        notify('Ya registraste tu voto en esta demostración local.');
        return;
      }
      if (selectedVote >= 0) voteCounts[selectedVote]--;
      voteCounts[index]++;
      selectedVote = index;
      renderVotes();
      notify(`Voto registrado: ${$('span', vote).textContent.trim()} (demostración local)`);
    });
  });

  $('[data-send-idea]').addEventListener('click', () => {
    const idea = ideaInput.value.trim();
    if (!idea) {
      notify('Escribe primero tu idea.');
      ideaInput.focus();
      return;
    }
    ideaInput.value = '';
    notify('¡Gracias por compartir tu idea! (Demostración local; no se envía.)');
  });
  $('[data-team-message]').addEventListener('click', () => {
    notify('¡Gracias por conocer al equipo de la cafetería!');
  });

  $('.checkout .confirm').addEventListener('click', () => {
    if (!cart.size) {
      notify('Tu pedido está vacío. Agrega algo del menú para continuar.');
      return;
    }
    const name = customerName.value.trim();
    if (!name) {
      notify('Escribe tu nombre para continuar.');
      customerName.focus();
      return;
    }
    const payment = $('.checkout [data-payment] .selected').textContent.trim();
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    notify(`Pedido #${orderNumber} registrado para ${name}. Pago: ${payment}. (Demostración local)`);
    cart.clear();
    updateCart();
    customerName.value = '';
  });
})();
