/* Configuración de la tienda: completa WhatsApp con indicativo de país, solo números. */
const STORE = {
  name: 'Esencia de Fe',
  whatsapp: '573245925682',
  currency: 'COP'
};

/* Catálogo basado en los nombres y descripciones de las fotografías recibidas.
   Los precios no aparecen en los archivos, por eso se consultan por WhatsApp. */
const products = [
  { id: 1, image: 'Biblia de margen amplio NTV con Filament (símil piel café, diseño de león), una edición en español de la Nueva Traducción Viviente.jpeg', name: 'Biblia de margen amplio NTV Filament · León', description: 'Biblia en español Nueva Traducción Viviente, con márgenes amplios, símil piel café y diseño de león.', category: 'biblia' },
  { id: 2, image: 'Biblia de Promesas Virtuosa (versión Reina-Valera 1960, letra gigante) con cubierta crema en símil piel y un diseño floral de tulipán..jpeg', name: 'Biblia de Promesas Virtuosa · Tulipán', description: 'Reina-Valera 1960 de letra gigante, cubierta crema en símil piel y diseño floral de tulipán.', category: 'biblia' },
  { id: 3, image: 'Biblia Inspira en edición Acuarela Rosa (Nueva Traducción Viviente, NTV) es una Biblia creativa de una sola columna con márgenes amplios para notas y más de 400 ilustraciones para colorear.jpeg', name: 'Biblia Inspira NTV · Acuarela Rosa', description: 'Edición creativa de una sola columna, con amplios márgenes para notas y más de 400 ilustraciones para colorear.', category: 'biblia' },
  { id: 4, image: 'Biblia Inspira NTV (Nueva Traducción Viviente) de Tyndale, en su edición de tapa dura lavandamorada con detalles florales..jpeg', name: 'Biblia Inspira NTV · Lavanda floral', description: 'Nueva Traducción Viviente de Tyndale, con tapa dura color lavanda y detalles florales.', category: 'biblia' },
  { id: 5, image: 'Biblia Inspira NTV (Nueva Traducción Viviente) en edición Paraíso Floral.jpeg', name: 'Biblia Inspira NTV · Paraíso Floral', description: 'Edición Paraíso Floral de la Biblia Inspira en Nueva Traducción Viviente.', category: 'biblia' },
  { id: 6, image: 'Biblia Inspira NTV (Nueva Traducción Viviente) en su edición doradasimilpiel (SentiPiel Oro).jpeg', name: 'Biblia Inspira NTV · SentiPiel Oro', description: 'Biblia Inspira en Nueva Traducción Viviente, edición dorada con cubierta SentiPiel.', category: 'biblia' },
  { id: 7, image: 'Biblia Inspira NTV- Nueva Traducción Viviente en tono moradolavanda con ilustraciones florales, acompañada de un set de pestañas adhesivas para los libros bíblicos y un resaltador en gel morado.jpeg', name: 'Biblia Inspira NTV · Lavanda con accesorios', description: 'Biblia lavanda con ilustraciones florales; incluye pestañas adhesivas para los libros bíblicos y resaltador en gel morado.', category: 'biblia' },
  { id: 8, image: 'Biblia Letra Grande Edición Especial RVR 1960 (Multicolor Floral).jpeg', name: 'Biblia Letra Grande RVR 1960 · Multicolor Floral', description: 'Edición especial Reina-Valera 1960 de letra grande y cubierta multicolor con diseño floral.', category: 'biblia' },
  { id: 9, image: 'Biblia manual NTV letra grande con Filament de Tyndale (en español), con cubierta azul oscuro floral y detalles dorados.jpeg', name: 'Biblia manual NTV Filament · Azul floral', description: 'Biblia manual de letra grande en español, con Filament de Tyndale, cubierta azul oscuro floral y detalles dorados.', category: 'biblia' },
  { id: 10, image: 'Biblia Reina-Valera 1960 (modelo RVR60cz Morado con flores) de la línea Obsequios & Premios de Mundo Biblia, con cubierta morada de imitación piel, detalles florales dorados.jpeg', name: 'Biblia RVR 1960 · Morado con flores', description: 'Modelo RVR60cz de Obsequios & Premios, con cubierta morada de imitación piel y detalles florales dorados.', category: 'biblia' },
  { id: 11, image: 'Biblia Reina-Valera 1960 (RVR60) Letra Grande — León de Judá, en tapa dura negra con banda elástica.jpeg', name: 'Biblia RVR 1960 Letra Grande · León de Judá', description: 'Edición de letra grande con tapa dura negra, diseño León de Judá y banda elástica.', category: 'biblia' },
  { id: 12, image: 'Biblia Reina-Valera 1960 de Mundo Biblia en formato tapa dura a todo color (diseño «León de Judá»  «León Victoria» con cruz y banda elástica).jpeg', name: 'Biblia RVR 1960 · León de Judá a todo color', description: 'Biblia de Mundo Biblia en tapa dura a todo color, con diseño de león, cruz y banda elástica.', category: 'biblia' },
  { id: 13, image: 'Biblia Reina-Valera 1960 estampado floral.jpeg', name: 'Biblia Reina-Valera 1960 · Estampado floral', description: 'Biblia Reina-Valera 1960 con cubierta de estampado floral.', category: 'biblia' },
  { id: 14, image: 'Biblia RVR 1960 letra grande, tamaño manual, edición especial verde floreado, símil piel.jpeg', name: 'Biblia RVR 1960 Letra Grande · Verde floreado', description: 'Edición especial de tamaño manual, letra grande, cubierta verde floreada en símil piel.', category: 'biblia' },
  { id: 15, image: 'Santa Biblia compacta NTV (Nueva Traducción Viviente) de letra gigante con Filament en cubierta beigecrema con flor rosa y cierre de cremallera.jpeg', name: 'Biblia compacta NTV Filament · Flor rosa', description: 'Nueva Traducción Viviente compacta de letra gigante, con Filament, cubierta beige crema, flor rosa y cierre de cremallera.', category: 'biblia' },
  { id: 16, image: 'Santa Biblia con cubierta morada o lila floral y detalles de mariposas.jpeg', name: 'Santa Biblia · Lila floral con mariposas', description: 'Santa Biblia con cubierta morada o lila, diseño floral y detalles de mariposas.', category: 'biblia' },
  { id: 17, image: 'Santa Biblia decorativa con estampado floral y lomo morado.jpeg', name: 'Santa Biblia decorativa · Floral y lomo morado', description: 'Biblia decorativa con estampado floral y lomo morado.', category: 'biblia' },
  { id: 18, image: 'Santa Biblia Nueva Traducción Viviente (NTV) en edición compacta con letra gigante, cubierta de SentiPiel beige con diseño floral y cierre de cremallera.jpeg', name: 'Santa Biblia NTV compacta · SentiPiel beige', description: 'Nueva Traducción Viviente compacta de letra gigante, con cubierta beige SentiPiel, diseño floral y cierre de cremallera.', category: 'biblia' },
  { id: 19, image: 'Santa Biblia Reina-Valera 1960 (RVR60) Letra Grande – Lila Primor (edición Obsequios & Premios de Mundo Biblia, modelo RVR60cz).jpeg', name: 'Biblia RVR 1960 Letra Grande · Lila Primor', description: 'Edición Obsequios & Premios de Mundo Biblia, modelo RVR60cz, en color lila y letra grande.', category: 'biblia' },
  { id: 20, image: 'Santa Biblia Reina-Valera 1960 de letra grande (12 puntos) con cubierta café.jpeg', name: 'Santa Biblia RVR 1960 · Letra grande café', description: 'Reina-Valera 1960 de letra grande, 12 puntos, con cubierta café.', category: 'biblia' },
  { id: 21, image: 'Santa Biblia Reina-Valera 1960 de letra grande (12 puntos), edición Primavera Rosa de tapa dura con elástico y flor fucsiarosada.jpeg', name: 'Santa Biblia RVR 1960 · Primavera Rosa', description: 'Edición de letra grande (12 puntos), tapa dura con elástico y diseño de flor fucsia rosada.', category: 'biblia' },
  { id: 22, image: 'Santa Biblia Reina-Valera 1960 de letra grande con cubierta tricolor en imitación piel (gris, negro y gris claro) y el relieve de un león.jpeg', name: 'Santa Biblia RVR 1960 · León tricolor', description: 'Edición de letra grande con cubierta tricolor en imitación piel y relieve de un león.', category: 'biblia' },
  { id: 23, image: 'Santa Biblia Reina-Valera 1960 de letra grande en cubierta bitono (tonos rojizosmarrones con franja oscura) y acabado tipo piel.jpeg', name: 'Santa Biblia RVR 1960 · Bitono rojizo', description: 'Edición de letra grande con cubierta bitono en tonos rojizos y marrones, franja oscura y acabado tipo piel.', category: 'biblia' },
  { id: 24, image: 'Santa Biblia Reina-Valera 1960 Letra Grande (modelo RVR60cz Rosa Floral, línea Obsequios & Premios de Mundo Biblia).jpeg', name: 'Santa Biblia RVR 1960 Letra Grande · Rosa Floral', description: 'Modelo RVR60cz Rosa Floral de la línea Obsequios & Premios de Mundo Biblia.', category: 'biblia' },
  { id: 25, image: 'Santa Biblia Reina-Valera 1960 Letra Grande de la línea Obsequios & Premios de Mundo Biblia, modelo RVR60cz Turquesa Mariposas.jpeg', name: 'Santa Biblia RVR 1960 Letra Grande · Turquesa Mariposas', description: 'Modelo RVR60cz de Obsequios & Premios de Mundo Biblia, con cubierta turquesa y mariposas.', category: 'biblia' },
  { id: 26, image: 'Santa Biblia Reina-Valera 1960 Letra Grande en edición bitono (café oscuro y café clarocanela), con cubierta de imitación piel y cierre.jpeg', name: 'Santa Biblia RVR 1960 Letra Grande · Bitono canela', description: 'Edición bitono café oscuro y canela, cubierta de imitación piel y cierre.', category: 'biblia' },
  { id: 27, image: 'set de regalo Agenda 2027 Tesoros de Sabiduría en imitación piel marróncafé que incluye agenda, bolígrafo y llavero.jpeg', name: 'Set Agenda 2027 · Tesoros de Sabiduría café', description: 'Set de regalo en imitación piel marrón café; incluye agenda, bolígrafo y llavero.', category: 'regalo' },
  { id: 28, image: 'set de regalo Agenda Tesoros de Sabiduría 2027 en acabado tipo piel negrogris con bolígrafo y llavero a juego.jpeg', name: 'Set Agenda 2027 · Tesoros de Sabiduría negro', description: 'Set de regalo en acabado tipo piel negro y gris, con bolígrafo y llavero a juego.', category: 'regalo' },
  { id: 29, image: 'set de regalo Agenda Tesoros de Sabiduría 2027 en tono lilamorado, de imitación piel que incluye la agenda un bolígrafo y un llavero a juego.jpeg', name: 'Set Agenda 2027 · Tesoros de Sabiduría lila', description: 'Set de regalo lila en imitación piel; incluye agenda, bolígrafo y llavero a juego.', category: 'regalo' },
  { id: 30, image: 'set de regalo Agenda Tesoros de Sabiduría 2027 en tono rosalila imitación piel, que incluye la agenda, un bolígrafo y un llavero a juego.jpeg', name: 'Set Agenda 2027 · Tesoros de Sabiduría rosa lila', description: 'Set de regalo rosa lila en imitación piel, con agenda, bolígrafo y llavero a juego.', category: 'regalo' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const app = $('#app');
let cart = loadCart();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('esencia-de-fe-cart') || '[]');
    return Array.isArray(saved) ? saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem('esencia-de-fe-cart', JSON.stringify(cart)); } catch { /* El catálogo sigue disponible si el almacenamiento está bloqueado. */ }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function imagePath(product) {
  return `images/${encodeURIComponent(product.image)}`;
}

function heroIllustration() {
  return `<svg class="hero-art" viewBox="0 0 400 380" role="img" aria-label="Biblias de colores y una cruz bajo una estrella">
    <g fill="#fff"><ellipse cx="70" cy="60" rx="46" ry="16"/><ellipse cx="100" cy="48" rx="28" ry="16"/><ellipse cx="330" cy="110" rx="40" ry="14"/><ellipse cx="350" cy="100" rx="22" ry="13"/></g>
    <path d="M300 40l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#ffe03d"/>
    <ellipse cx="200" cy="354" rx="190" ry="14" fill="#174d61" opacity=".35"/>
    <g><rect x="24" y="290" width="330" height="52" rx="8" fill="#ff3b30"/><rect x="44" y="238" width="300" height="52" rx="8" fill="#ffe03d"/><rect x="18" y="186" width="320" height="52" rx="8" fill="#1fc28b"/><rect x="56" y="134" width="270" height="52" rx="8" fill="#6c3fc5"/></g>
    <g fill="#fff6dd"><rect x="96" y="300" width="238" height="32" rx="4"/><rect x="110" y="248" width="216" height="32" rx="4"/><rect x="88" y="196" width="236" height="32" rx="4"/><rect x="116" y="144" width="194" height="32" rx="4"/></g>
    <g fill="#22252f"><rect x="86" y="76" width="220" height="58" rx="8"/><rect x="156" y="86" width="140" height="38" rx="4" fill="#fff6dd"/></g>
    <path d="M118 84h8v12h12v8h-12v18h-8v-18h-12v-8h12z" fill="#ffc21a"/>
    <path d="M96 76Q104 22 160 28Q140 48 148 76Z" fill="#ff3b30"/><rect x="90" y="68" width="66" height="14" rx="7" fill="#fff"/><circle cx="160" cy="28" r="9" fill="#fff"/>
    <circle cx="352" cy="322" r="24" fill="#ff3b30"/><path d="M352 298c0-8 4-12 10-14" stroke="#1fc28b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="338" r="20" fill="#ff9f1a"/>
  </svg>`;
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

function productCard(product) {
  const category = product.category === 'biblia' ? 'Biblia' : 'Regalo';
  return `<article class="product-card">
    <a class="product-photo" href="#p-${product.id}" aria-label="Ver ${escapeHtml(product.name)}">
      <img src="${imagePath(product)}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">
    </a>
    <div class="product-info">
      <p class="product-kind">${category}</p>
      <h3>${escapeHtml(product.name)}</h3>
      <p>${escapeHtml(product.description)}</p>
      <div class="price">Consultar precio</div>
      <div class="product-actions">
        <button class="button small" type="button" data-add="${product.id}">Agregar</button>
        <a class="button light small" href="#p-${product.id}">Detalles</a>
      </div>
    </div>
  </article>`;
}

function renderHome() {
  const featured = products.slice(0, 8);
  return `<section class="hero"><div class="wrap hero-inner">
    <div><h1>Una palabra <em>que transforma vidas.</em></h1>
      <p class="hero-copy">Encuentra la Biblia perfecta para acompañar tu camino de fe, fortalecer tu corazón y compartir el amor de Dios.</p>
      <div class="hero-actions"><a class="button" href="#biblias">Explorar Biblias</a><a class="button secondary" href="#regalos">Encuentra un regalo especial</a></div>
    </div>
    ${heroIllustration()}
  </div></section>
  <section class="benefits-section"><div class="wrap benefits-grid">
    <article class="benefit"><span class="benefit-icon">📖</span><div><strong>Biblias para cada etapa</strong><span>Opciones para distintas edades y momentos de vida.</span></div></article>
    <article class="benefit"><span class="benefit-icon">🎁</span><div><strong>Regalos con significado</strong><span>Detalles especiales para compartir la Palabra.</span></div></article>
    <article class="benefit"><span class="benefit-icon">🌟</span><div><strong>Diseños para elegir</strong><span>Colores, cubiertas y ediciones para distintos gustos.</span></div></article>
    <article class="benefit"><span class="benefit-icon">💬</span><div><strong>Atención personalizada</strong><span>Consulta los detalles antes de hacer tu pedido.</span></div></article>
  </div></section>
  <section class="section"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Encuentra lo que buscas</p><h2>Compra por categoría</h2></div></div>
    <div class="category-grid"><a class="category-tile" href="#biblias"><strong>Biblias</strong><span>Ediciones, traducciones y diseños para cada persona</span></a><a class="category-tile" href="#regalos"><strong>Regalos bíblicos</strong><span>Agendas y sets para regalar</span></a></div>
  </div></section>
  <section class="section section-tint"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Selección de la tienda</p><h2>Biblias destacadas</h2><p>Explora las ediciones disponibles. Consulta el precio y la disponibilidad antes de hacer tu pedido.</p></div><a class="button light" href="#biblias">Ver todas</a></div>
    <div class="product-grid">${featured.map(productCard).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap"><div class="story"><p class="eyebrow">Un detalle con significado</p><h2>Regala palabras de fe, esperanza y compañía.</h2><p>Encuentra Biblias y sets de agenda para compartir con quienes más quieres.</p><a class="button" href="#regalos">Descubrir regalos</a></div></div></section>`;
}

function renderCatalog(category) {
  const isBible = category === 'biblia';
  const title = isBible ? 'Biblias' : 'Regalos bíblicos';
  const items = products.filter(product => product.category === category);
  return `<section class="wrap"><header class="catalog-head"><p class="eyebrow">Catálogo</p><h1>${title}</h1><p>${items.length} productos · Precio y disponibilidad por confirmar.</p></header>
    <div class="catalog-tools"><label>Buscar por nombre o descripción<input id="search-products" type="search" placeholder="Ej. letra grande, floral, agenda"></label>
      ${isBible ? '<label>Versión<select id="version-filter"><option value="">Todas las versiones</option><option value="NTV">Nueva Traducción Viviente</option><option value="RVR">Reina-Valera 1960</option></select></label>' : ''}
      <label>Ordenar<select id="sort-products"><option value="default">Recomendados</option><option value="az">Nombre: A–Z</option><option value="za">Nombre: Z–A</option></select></label>
    </div><div class="product-grid" id="catalog-grid">${items.map(productCard).join('')}</div>
  </section>`;
}

function renderDetail(id) {
  const product = getProduct(id);
  if (!product) return '<section class="wrap section"><h1>No encontramos ese producto</h1><a class="button" href="#biblias">Volver al catálogo</a></section>';
  const back = product.category === 'biblia' ? 'biblias' : 'regalos';
  return `<section class="wrap section"><a class="back-link" href="#${back}">← Volver al catálogo</a><div class="detail-layout">
    <img class="detail-image" src="${imagePath(product)}" alt="${escapeHtml(product.name)}">
    <div class="detail-content"><p class="detail-kind">${product.category === 'biblia' ? 'Biblia cristiana' : 'Set de regalo'}</p><h1>${escapeHtml(product.name)}</h1>
      <p>${escapeHtml(product.description)}</p><p><strong>Precio:</strong> consultar por WhatsApp.</p><p><strong>Disponibilidad:</strong> confirmar con la tienda.</p>
      <div class="detail-actions"><button class="button" type="button" data-add="${product.id}">Agregar al carrito</button><button class="button light" type="button" data-contact-product="${product.id}">Consultar este producto</button></div>
    </div></div></section>`;
}

function updateSeo(route) {
  const product = route.startsWith('p-') ? getProduct(route.slice(2)) : null;
  const pageInfo = product
    ? {
        title: `${product.name} | ${STORE.name}`,
        description: `${product.description} Consulta precio, disponibilidad y envío por WhatsApp en ${STORE.name}.`
      }
    : {
        inicio: {
          title: 'Biblias cristianas en español y regalos | Esencia de Fe',
          description: 'Encuentra Biblias cristianas en español y regalos con propósito. Explora ediciones Reina-Valera 1960, NTV, letra grande y diseños especiales.'
        },
        biblias: {
          title: 'Comprar Biblias cristianas en español | Esencia de Fe',
          description: 'Explora Biblias Reina-Valera 1960 y Nueva Traducción Viviente (NTV), letra grande, ediciones para mujer y diseños florales. Consulta disponibilidad por WhatsApp.'
        },
        regalos: {
          title: 'Agendas y regalos cristianos | Esencia de Fe',
          description: 'Descubre sets de regalo cristianos con agenda, bolígrafo y llavero. Consulta precio y disponibilidad con Esencia de Fe.'
        },
        nosotros: {
          title: 'Sobre Esencia de Fe | Biblias y regalos cristianos',
          description: 'Conoce Esencia de Fe, una tienda con una selección de Biblias cristianas y regalos especiales para compartir la Palabra.'
        },
        contacto: {
          title: 'Contacto y pedidos por WhatsApp | Esencia de Fe',
          description: 'Contacta a Esencia de Fe por WhatsApp para consultar precios, disponibilidad de Biblias, regalos y opciones de envío.'
        },
        politicas: {
          title: 'Información de pedidos y envíos | Esencia de Fe',
          description: 'Consulta cómo confirmar precios, disponibilidad, costos y tiempos de envío de tu pedido con Esencia de Fe.'
        }
      }[route] || {
        title: 'Esencia de Fe | Biblias cristianas y regalos',
        description: 'Encuentra Biblias cristianas en español y regalos con propósito en Esencia de Fe.'
      };

  document.title = pageInfo.title;
  document.querySelector('meta[name="description"]').content = pageInfo.description;
  document.querySelector('meta[property="og:title"]').content = pageInfo.title;
  document.querySelector('meta[property="og:description"]').content = pageInfo.description;
  document.querySelector('meta[name="twitter:title"]').content = pageInfo.title;
  document.querySelector('meta[name="twitter:description"]').content = pageInfo.description;

  if (!['http:', 'https:'].includes(location.protocol)) return;

  const baseUrl = new URL('./', location.href).href;
  const pageUrl = product ? `${baseUrl}#p-${product.id}` : `${baseUrl}${route === 'inicio' ? '' : `#${route}`}`;
  const imageUrl = new URL(imagePath(product || products[2]), baseUrl).href;
  const imageAlt = product ? product.name : 'Biblias cristianas y regalos de Esencia de Fe';
  const canonical = document.querySelector('#canonical-url');
  canonical.href = baseUrl;
  document.querySelector('meta[property="og:url"]').content = pageUrl;
  document.querySelector('meta[property="og:image"]').content = imageUrl;
  document.querySelector('meta[property="og:image:alt"]').content = imageAlt;
  document.querySelector('meta[name="twitter:image"]').content = imageUrl;
  document.querySelector('meta[name="twitter:image:alt"]').content = imageAlt;

  const schemaElement = document.querySelector('#site-schema');
  const schema = JSON.parse(schemaElement.textContent);
  schema['@graph'].forEach(entry => { entry.url = baseUrl; });
  schemaElement.textContent = JSON.stringify(schema);
}

function renderPage() {
  const route = (location.hash || '#inicio').slice(1);
  if (route === 'biblias' || route === 'regalos') app.innerHTML = renderCatalog(route === 'biblias' ? 'biblia' : 'regalo');
  else if (route.startsWith('p-')) app.innerHTML = renderDetail(route.slice(2));
  else if (route === 'contacto') app.innerHTML = '<section class="wrap section"><p class="eyebrow">Estamos para ayudarte</p><h1>Contacto</h1><p>Escríbenos para consultar precios, disponibilidad y opciones de envío.</p><button class="button" type="button" data-contact>Contactar por WhatsApp</button></section>';
  else if (route === 'nosotros') app.innerHTML = '<section class="wrap section"><p class="eyebrow">Esencia de Fe</p><h1>Biblias y regalos con propósito</h1><p>Una selección de Biblias y detalles especiales para acompañar el crecimiento espiritual y compartir la Palabra.</p></section>';
  else if (route === 'politicas') app.innerHTML = '<section class="wrap section"><p class="eyebrow">Información</p><h1>Pedidos y envíos</h1><p>Los precios, la disponibilidad, los costos y los tiempos de envío se confirman directamente con la tienda antes de cerrar cada pedido.</p><p class="notice">Enviar una consulta no constituye un pago ni confirma una compra.</p></section>';
  else app.innerHTML = renderHome();

  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkRoute = link.getAttribute('href').slice(1);
    const detailProduct = route.startsWith('p-') ? getProduct(route.slice(2)) : null;
    const isCurrent = linkRoute === route || (detailProduct && linkRoute === (detailProduct.category === 'biblia' ? 'biblias' : 'regalos'));
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('#nav-links').classList.remove('open');
  updateSeo(route);
  if (route === 'biblias' || route === 'regalos') setupCatalog();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function setupCatalog() {
  const search = $('#search-products');
  const version = $('#version-filter');
  const sort = $('#sort-products');
  const grid = $('#catalog-grid');
  const category = location.hash === '#biblias' ? 'biblia' : 'regalo';
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase('es');
    let visible = products.filter(product => product.category === category && `${product.name} ${product.description}`.toLocaleLowerCase('es').includes(query));
    if (version && version.value) visible = visible.filter(product => product.name.includes(version.value) || product.description.includes(version.value));
    if (sort.value === 'az') visible.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (sort.value === 'za') visible.sort((a, b) => b.name.localeCompare(a.name, 'es'));
    grid.innerHTML = visible.length ? visible.map(productCard).join('') : '<p class="empty-state">No encontramos productos. Prueba con otra búsqueda.</p>';
  };
  search.addEventListener('input', update);
  version?.addEventListener('change', update);
  sort.addEventListener('change', update);
}

function renderCart() {
  const drawer = $('#cart-drawer');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  $('#cart-count').textContent = count;
  $('#cart-count').hidden = count === 0;
  if (!cart.length) {
    drawer.innerHTML = '<div class="cart-heading"><h2>Tu carrito</h2><button class="icon-button" type="button" data-close aria-label="Cerrar carrito">×</button></div><p class="empty-state">Todavía no agregas productos.</p><a class="button" href="#biblias" data-close>Explorar Biblias</a>';
    return;
  }
  drawer.innerHTML = `<div class="cart-heading"><h2>Tu carrito</h2><button class="icon-button" type="button" data-close aria-label="Cerrar carrito">×</button></div>
    <div class="cart-items">${cart.map(item => { const product = getProduct(item.id); return `<div class="cart-item"><img src="${imagePath(product)}" alt=""><div><strong>${escapeHtml(product.name)}</strong><br><small>${item.quantity} · consultar precio</small></div><button type="button" data-remove="${product.id}" aria-label="Quitar ${escapeHtml(product.name)}">Quitar</button></div>`; }).join('')}</div>
    <div class="cart-total">Total: consultar precio</div><button class="button cart-checkout" type="button" data-checkout>Consultar pedido por WhatsApp</button>`;
}

function updateCart() {
  saveCart();
  renderCart();
}

function contactWhatsApp(message) {
  const number = STORE.whatsapp.replace(/\D/g, '');
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

function productWhatsAppMessage(product) {
  return [
    `Hola, quisiera consultar este producto de ${STORE.name}:`,
    '',
    `Producto: ${product.name}`,
    `Descripción: ${product.description}`,
    `Código: ${product.id}`,
    `Enlace: ${location.href.split('#')[0]}#p-${product.id}`,
    '',
    '¿Me confirman el precio, la disponibilidad y el envío?'
  ].join('\n');
}

function openCart(open) {
  $('#cart-drawer').classList.toggle('open', open);
  $('#cart-overlay').classList.toggle('open', open);
  $('#cart-drawer').setAttribute('aria-hidden', String(!open));
}

function setupChristmasEffects() {
  const canvas = $('#snow');
  const context = canvas.getContext('2d');
  const toggle = $('#sn');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colors = ['#8fd3f4', '#b9e6fa', '#ffd166', '#ffffff'];
  let flakes = [];
  let frame = 0;
  let width = 0;
  let height = 0;
  let active = !reducedMotion;

  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    flakes = Array.from({ length: width < 640 ? 45 : 90 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3 + 1.2,
      speed: Math.random() * 0.9 + 0.5,
      drift: Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.shadowColor = 'rgb(30 100 150 / 45%)';
    context.shadowBlur = 4;
    flakes.forEach(flake => {
      flake.y += flake.speed;
      flake.drift += 0.02;
      flake.x += Math.sin(flake.drift) * 0.5;
      if (flake.y > height + 5) {
        flake.y = -5;
        flake.x = Math.random() * width;
      }
      context.fillStyle = flake.color;
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    });
    frame = window.requestAnimationFrame(draw);
  };

  const setActive = enabled => {
    active = enabled;
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.style.opacity = enabled ? '1' : '.55';
    window.cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
    if (enabled) draw();
  };

  window.addEventListener('resize', resize);
  toggle.addEventListener('click', () => setActive(!active));
  resize();
  setActive(active);
}

document.addEventListener('click', event => {
  const addButton = event.target.closest('[data-add]');
  const removeButton = event.target.closest('[data-remove]');
  const contactButton = event.target.closest('[data-contact-product]');
  if (addButton) {
    const id = Number(addButton.dataset.add);
    const item = cart.find(entry => entry.id === id);
    if (item) item.quantity += 1;
    else cart.push({ id, quantity: 1 });
    updateCart();
    showToast('Producto agregado al carrito.');
  } else if (removeButton) {
    cart = cart.filter(item => item.id !== Number(removeButton.dataset.remove));
    updateCart();
  } else if (event.target.closest('#cart-open')) {
    openCart(true);
  } else if (event.target.closest('[data-close]') || event.target.id === 'cart-overlay') {
    openCart(false);
  } else if (event.target.closest('#menu-toggle')) {
    const isOpen = $('#nav-links').classList.toggle('open');
    $('#menu-toggle').setAttribute('aria-expanded', String(isOpen));
  } else if (event.target.closest('#search-open')) {
    if (location.hash !== '#biblias') location.hash = 'biblias';
    setTimeout(() => $('#search-products')?.focus(), 0);
  } else if (event.target.closest('[data-contact]')) {
    contactWhatsApp('Hola, quisiera información sobre Biblias y regalos disponibles.');
  } else if (contactButton) {
    const product = getProduct(contactButton.dataset.contactProduct);
    contactWhatsApp(productWhatsAppMessage(product));
  } else if (event.target.closest('[data-checkout]')) {
    const lines = cart.map(item => {
      const product = getProduct(item.id);
      return `• ${item.quantity} × ${product.name}\n  Código: ${product.id}\n  ${location.href.split('#')[0]}#p-${product.id}`;
    }).join('\n\n');
    contactWhatsApp(`Hola, quisiera hacer este pedido en ${STORE.name}:\n\n${lines}\n\n¿Me confirman el precio total, la disponibilidad y el envío?`);
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') openCart(false);
});
window.addEventListener('hashchange', renderPage);

$('#brand-name').textContent = STORE.name;
$('#footer-name').textContent = STORE.name;
$('#year').textContent = new Date().getFullYear();
$('#lt').innerHTML = '<i></i>'.repeat(34);
$('#whatsapp-float').href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Hola, quisiera información sobre los productos de ${STORE.name}.`)}`;
renderCart();
renderPage();
setupChristmasEffects();
