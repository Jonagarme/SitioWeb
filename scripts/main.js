// Mobile drawer menu
const menuToggle = document.querySelector('.menu-toggle');
const drawer = document.getElementById('drawer');
if (menuToggle && drawer) {
  const closeDrawer = () => {
    drawer.setAttribute('hidden', '');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = !drawer.hasAttribute('hidden');
    if (isOpen) {
      closeDrawer();
    } else {
      drawer.removeAttribute('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

// Theme toggle (light-first with persistence)
(function () {
  const KEY = 'logify-theme';
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const apply = (mode) => {
    const isDark = mode === 'dark';
    root.classList.toggle('theme-dark', isDark);
    if (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.innerHTML = isDark
        ? '<i class="fa-regular fa-sun"></i>'
        : '<i class="fa-regular fa-moon"></i>';
    }
  };

  const stored = localStorage.getItem(KEY);
  apply(stored || 'light');

  if (btn) {
    btn.addEventListener('click', () => {
      const next = root.classList.contains('theme-dark') ? 'light' : 'dark';
      localStorage.setItem(KEY, next);
      apply(next);
    });
  }
})();

// Hero Showcase Tabs
const showcaseTabs = document.querySelectorAll('.showcase-tab');
const showcaseShots = document.querySelectorAll('.shot');
const showcaseUrl = document.getElementById('showcase-url');

if (showcaseTabs.length && showcaseShots.length) {
  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      showcaseTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const targetId = tab.getAttribute('data-target');
      showcaseShots.forEach((shot) => {
        const isTarget = shot.id === targetId;
        shot.classList.toggle('active', isTarget);
        if (isTarget && showcaseUrl) {
          showcaseUrl.textContent = shot.getAttribute('data-url') || 'app.logify.com';
        }
      });
    });
  });
}

// Developer Code Tabs & Copy Button
const codeTabs = document.querySelectorAll('.code-tab');
const codeBlocks = document.querySelectorAll('.code-block');
const copyBtn = document.getElementById('copy-code');

if (codeTabs.length && codeBlocks.length) {
  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      codeTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const lang = tab.getAttribute('data-lang');
      codeBlocks.forEach((block) => {
        block.classList.toggle('active', block.id === `code-${lang}`);
      });
    });
  });
}

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const activeBlock = document.querySelector('.code-block.active');
    if (!activeBlock) return;
    try {
      await navigator.clipboard.writeText(activeBlock.textContent.trim());
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i><span>Copiado</span>';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i><span>Copiar</span>';
      }, 1800);
    } catch {
      copyBtn.textContent = 'Error';
    }
  });
}

// Producto dropdown click support
const navDropdown = document.getElementById('nav-producto');
if (navDropdown) {
  const trigger = navDropdown.querySelector('.nav-dropdown-trigger');
  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = navDropdown.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
    navDropdown.querySelectorAll('.dropdown-panel a').forEach((a) => {
      a.addEventListener('click', () => {
        navDropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (!navDropdown.contains(e.target)) {
        navDropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// Branch pricing calculator ($36 matriz + $25 per extra branch; 10% off extras when > 3 branches)
const branchCountEl = document.getElementById('branch-count');
const branchTotalEl = document.getElementById('branch-total');
const branchBreakdownEl = document.getElementById('branch-breakdown');
const branchDiscountEl = document.getElementById('branch-discount');
const branchDec = document.getElementById('branch-dec');
const branchInc = document.getElementById('branch-inc');

if (branchCountEl && branchTotalEl && branchBreakdownEl && branchDec && branchInc) {
  let branches = 1;
  const BASE = 36;
  const EXTRA = 25;
  const DISCOUNT_RATE = 0.10;

  const fmt = (val) => (Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2)}`);

  const renderCalc = () => {
    const extras = branches - 1;
    const hasDiscount = branches > 3;
    const regularTotal = BASE + extras * EXTRA;
    const extraPrice = hasDiscount ? EXTRA * (1 - DISCOUNT_RATE) : EXTRA;
    const total = BASE + extras * extraPrice;
    const saved = hasDiscount ? regularTotal - total : 0;

    branchCountEl.textContent = String(branches);
    branchTotalEl.innerHTML = hasDiscount
      ? `<span class="calc-old">${fmt(regularTotal)}</span>${fmt(total)}<span>/mes</span>`
      : `${fmt(total)}<span>/mes</span>`;
    branchBreakdownEl.textContent =
      extras === 0
        ? `$${BASE} matriz`
        : hasDiscount
          ? `$${BASE} matriz + ${extras} × ${fmt(extraPrice)} (−10%)`
          : `$${BASE} matriz + ${extras} × $${EXTRA}`;

    if (branchDiscountEl) {
      if (hasDiscount) {
        branchDiscountEl.textContent = `10% desc. en adicionales · ahorras ${fmt(saved)}/mes`;
        branchDiscountEl.hidden = false;
      } else {
        branchDiscountEl.hidden = true;
      }
    }
  };

  branchDec.addEventListener('click', () => {
    if (branches > 1) {
      branches -= 1;
      renderCalc();
    }
  });
  branchInc.addEventListener('click', () => {
    if (branches < 20) {
      branches += 1;
      renderCalc();
    }
  });
}

// Pricing comparison table toggle
const compareBtn = document.getElementById('toggle-compare');
const comparePanel = document.getElementById('compare-table-panel');
if (compareBtn && comparePanel) {
  compareBtn.addEventListener('click', () => {
    const isHidden = comparePanel.hasAttribute('hidden');
    if (isHidden) {
      comparePanel.removeAttribute('hidden');
      compareBtn.setAttribute('aria-expanded', 'true');
      compareBtn.innerHTML = 'Ocultar ejemplo por sucursales <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';
    } else {
      comparePanel.setAttribute('hidden', '');
      compareBtn.setAttribute('aria-expanded', 'false');
      compareBtn.innerHTML = 'Ver ejemplo de costos por sucursales <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
    }
  });
}

// Contact form & WhatsApp handlers
const PHONE_WA = '593987285191';
const buildWhatsAppMessage = (data = {}) => (
  `Hola Logify, soy ${data.name || '—'}%0A` +
  `Contacto: ${data.contact || '—'}%0A` +
  `Empresa: ${data.company || '—'}%0A` +
  `Consulta: ${data.message || 'Quisiera información sobre sus planes y demo.'}%0A`
);

const form = document.getElementById('contact-form');
const waBtn = document.getElementById('whatsapp-btn');
const floatWA = document.getElementById('float-wa');

if (waBtn && form) {
  waBtn.addEventListener('click', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    window.open(`https://wa.me/${PHONE_WA}?text=${buildWhatsAppMessage(data)}`, '_blank', 'noopener');
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const subject = encodeURIComponent('Nueva consulta — Logify');
    const body = buildWhatsAppMessage(data);
    window.location.href = `mailto:logify@nexusfact.com?subject=${subject}&body=${body}`;
  });
}

if (floatWA) {
  floatWA.addEventListener('click', (e) => {
    e.preventDefault();
    const data = form ? Object.fromEntries(new FormData(form).entries()) : {};
    window.open(`https://wa.me/${PHONE_WA}?text=${buildWhatsAppMessage(data)}`, '_blank', 'noopener');
  });
}

// ============================================================
// Dedicated Module View (opens when clicking Producto menu items)
// ============================================================
const LOGIFY_MODULES = {
  pos: {
    label: 'Punto de venta',
    icon: 'fa-cash-register',
    iconTone: 'green',
    title: 'Sistema de punto de venta para Ecuador',
    desc: 'Vende rápido desde tu celular, tablet o computadora. Busca clientes por cédula o RUC, elige la forma de pago y emite la factura autorizada por el SRI al instante.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-bolt', title: 'Emisión instantánea', text: 'Genera la factura autorizada por el SRI sin salir de la pantalla de venta.' },
      { icon: 'fa-credit-card', title: 'Múltiples pagos', text: 'Efectivo con cálculo de vuelto, tarjeta, transferencia o pago dividido.' },
      { icon: 'fa-receipt', title: 'XML y RIDE al cliente', text: 'Cuando el SRI autoriza la venta, el cliente recibe su factura en PDF y XML.' },
    ],
    stepsTitle: 'Cómo funciona en caja',
    steps: [
      { title: 'Busca por cédula o RUC', text: 'Selecciona Consumidor final o ingresa la cédula o RUC. Confirma el nombre del comprador y agrega su correo electrónico para recibir la factura.', tags: ['Cédula o RUC', 'Nombre del comprador', 'Correo de entrega'] },
      { title: 'Vende desde celular, tablet o PC', text: 'Escanea el código de barras, busca por nombre o toca el producto. En Emitir factura elige la forma de pago y mira el vuelto al instante.', tags: ['Efectivo y tarjeta', 'Transferencia', 'Pago dividido'] },
      { title: 'Emite notas de crédito por devolución', text: 'Abre la factura autorizada y selecciona Nota de crédito. Indica cuántas unidades te devuelven y elige el motivo.', tags: ['Factura original', 'Motivo', 'Cantidades devueltas'] },
      { title: 'Envío automático al cliente', text: 'Una vez autorizada por el SRI, tu cliente recibe por correo el XML y la representación impresa (RIDE PDF). También puedes imprimir ticket en caja.', tags: ['Autorización SRI', 'XML + PDF', 'Ticket en caja'] },
    ],
    extra: {
      title: 'Cómo trabaja tu equipo',
      desc: 'Asigna roles y usuarios ilimitados dentro de Logify para que cada persona vea exactamente lo que necesita.',
      items: [
        { title: 'Cajero', text: 'Registra el fondo inicial, factura en caja y revisa la diferencia al cerrar el turno.' },
        { title: 'Encargado de sucursal', text: 'Consulta las existencias y confirma la mercadería que llega de otro local.' },
        { title: 'Contador', text: 'Revisa los comprobantes emitidos y recibidos y prepara el ATS del período.' },
      ],
    },
    faqs: [
      { q: '¿Puedo vender desde mi celular o tablet?', a: 'Sí. Abre Logify en el navegador de tu celular, toca un producto o escanea el código de barras. Para dar el vuelto, elige Efectivo e ingresa cuánto te entregaron.' },
      { q: '¿Puedo usar lector de código de barras?', a: 'Sí. Puedes conectar cualquier lector USB o Bluetooth que funcione como teclado directamente en tu caja.' },
      { q: '¿Qué pasa con el stock cuando vendo?', a: 'Cada venta descuenta automáticamente las unidades de esa sucursal sin afectar el inventario de tus otros locales.' },
      { q: '¿Se puede emitir nota de crédito a Consumidor Final?', a: 'No. Por normativa del SRI, las facturas a Consumidor Final no se pueden anular ni admiten nota de crédito. A clientes identificados con cédula o RUC sí puedes emitirla.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-shot-frame">
        <img src="./assets/img/ventas.png" alt="Punto de venta Logify" />
      </div>
      <div class="mv-shot-caption">Factura en segundos desde tu caja</div>
    `,
  },
  catalogo: {
    label: 'Catálogo',
    icon: 'fa-barcode',
    iconTone: 'green',
    title: 'Catálogo con código de barras',
    desc: 'Escanea el empaque. Si hay una coincidencia, revisa el nombre e imagen sugeridos, agrega el precio y guarda el producto.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-barcode', title: 'Escáner integrado', text: 'Agrega y vende productos más rápido usando lectores de código de barras.' },
      { icon: 'fa-tags', title: 'Precios e impuestos', text: 'Configura costos, precios sin IVA, categorías e impuestos sin errores.' },
      { icon: 'fa-file-import', title: 'Carga masiva', text: 'Importa todo tu catálogo desde un archivo CSV y empieza a facturar hoy.' },
    ],
    stepsTitle: 'Mantén tu catálogo ordenado',
    steps: [
      { title: 'Escanea o registra productos', text: 'Ingresa el código de barras, nombre, foto, costo, precio de venta y tarifa de IVA correspondiente.', tags: ['Código de barras', 'Nombre y foto', 'Precio sin IVA'] },
      { title: 'Organiza por categorías y favoritos', text: 'Agrupa tus productos para encontrarlos rápido en caja y marca los que más vendes como favoritos.', tags: ['Categorías', 'Favoritos', 'Búsqueda rápida'] },
      { title: 'Importación masiva por CSV', text: 'Si vienes de Excel u otro sistema, te ayudamos a importar todos tus productos con códigos y precios.', tags: ['Excel / CSV', 'Revisión previa', 'Conteo inicial'] },
      { title: 'Stock inicial por sucursal', text: 'Define cuántas unidades existen en cada local para activar el control automático con cada venta y compra.', tags: ['Inventario', 'Kardex', 'Por sucursal'] },
    ],
    extra: {
      title: 'El mismo catálogo en cada caja',
      desc: 'Actualiza un precio o tarifa una sola vez y todas tus cajas y sucursales trabajarán con la información al día.',
      items: [
        { title: 'Precios unificados', text: 'Sin errores de cobro entre una caja y otra.' },
        { title: 'IVA configurable', text: 'Aplica tarifas 15%, 0% o exentas según cada producto.' },
        { title: 'Listo para reponer', text: 'Define stock mínimo para saber qué pedir a tus proveedores.' },
      ],
    },
    faqs: [
      { q: '¿Me ayudan a cargar mis productos desde Excel?', a: 'Sí. Preparamos el archivo CSV con nombres, códigos, precios e impuestos para que lo importes revisando cada fila antes de guardar.' },
      { q: '¿Puedo manejar el mismo catálogo en varias sucursales?', a: 'Sí. El catálogo se comparte entre todos tus locales mientras cada sucursal lleva su propio stock.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="scanner-scene">
        <div class="phone-mock">
          <div class="phone-notch"></div>
          <div class="scan-product">
            <div class="scan-tag">FARMACIA</div>
            <div class="scan-brand">VITAMINA C</div>
            <div class="scan-sub">1000 mg · 30 tabletas</div>
            <div class="barcode-overlay">
              <div class="bars" aria-hidden="true"></div>
              <span>2 000000 730011</span>
            </div>
          </div>
          <div class="phone-hint">Escanea cada producto de tu percha</div>
          <div class="phone-btn-mock"><i class="fa-solid fa-keyboard"></i> Escribir código</div>
        </div>
        <div class="scanner-caption">
          <strong>Escanea el código</strong>
          <div class="dots-indicator" aria-hidden="true">
            <span class="active"></span><span></span><span></span><span></span>
          </div>
        </div>
      </div>
    `,
  },
  inventario: {
    label: 'Inventario',
    icon: 'fa-box',
    iconTone: 'green',
    title: 'Control de inventario por sucursal',
    desc: 'Consulta cuántas unidades quedan en cada local. Registra conteos, ventas y traslados desde el mismo catálogo.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-clipboard-list', title: 'Kardex automático', text: 'Cada venta, compra o ajuste queda registrado con trazabilidad completa.' },
      { icon: 'fa-truck', title: 'Traslados entre locales', text: 'Mueve mercadería entre sucursales manteniendo el stock exacto.' },
      { icon: 'fa-triangle-exclamation', title: 'Alertas de stock mínimo', text: 'Identifica a tiempo qué productos necesitan reposición.' },
    ],
    stepsTitle: 'Cómo controlar tus existencias',
    steps: [
      { title: 'Cuenta lo que hay en cada local', text: 'Registra las unidades disponibles en cada sucursal desde el catálogo o importa un archivo con código, sucursal y cantidad.', tags: ['Por sucursal', 'Carga inicial', 'Kardex'] },
      { title: 'Revisa qué productos reponer', text: 'Cada venta descuenta automáticamente del stock. Filtra los artículos «Por reponer» cuando bajen de tu cantidad mínima.', tags: ['Stock mínimo', 'Descuento automático', 'Alertas'] },
      { title: 'Registra ajustes de inventario', text: 'Si un producto se daña, caduca o hay una diferencia de conteo, realiza un ajuste indicando el motivo en esa sucursal.', tags: ['Daños', 'Conteos', 'Historial'] },
      { title: 'Mueve productos entre sucursales', text: 'Elige el destino en Trasladar y emite la guía de remisión. El local que recibe confirma cuántas unidades llegaron.', tags: ['Traslados', 'Guía de remisión', 'Confirmación'] },
    ],
    extra: {
      title: 'Kardex en tiempo real en cada local',
      desc: 'Lleva el registro exacto de entradas, salidas y movimientos de mercadería en todos tus establecimientos.',
      items: [
        { title: 'Entradas', text: 'Compras a proveedores, devoluciones y recepciones de traslados.' },
        { title: 'Salidas', text: 'Ventas POS, facturación y ajustes por merma o daño.' },
        { title: 'Control por local', text: 'Cada sucursal refleja únicamente su propio stock disponible.' },
      ],
    },
    faqs: [
      { q: '¿Qué pasa si vendo un producto sin stock?', a: 'Puedes configurar si deseas bloquear la venta sin existencias o permitir vender igual (dejando el ajuste pendiente).' },
      { q: '¿Puedo ver el historial de movimientos (Kardex)?', a: 'Sí. En cada producto puedes revisar todas las entradas y salidas por sucursal con fecha, motivo y usuario.' },
      { q: '¿Los traslados entre sucursales actualizan el stock automáticamente?', a: 'Sí. Al emitir el traslado y confirmar la recepción en destino, se descuentan las unidades del origen y se suman en el destino.' },
    ],
    art: `
      <span class="geo-arc" aria-hidden="true"></span>
      <span class="geo-wave" aria-hidden="true"></span>
      <span class="geo-star" aria-hidden="true">✦</span>
      <div class="flow-diagram">
        <div class="flow-card-top">
          <div class="flow-title"><i class="fa-solid fa-pills"></i><strong>Paracetamol 500mg</strong></div>
          <small>24 cajas en total</small>
        </div>
        <div class="flow-line-v" aria-hidden="true"></div>
        <div class="flow-pill-lime"><i class="fa-solid fa-truck"></i><span>Traslado de 6</span></div>
        <div class="flow-branches">
          <div class="branch-box">
            <div class="store-svg" aria-hidden="true">
              <div class="awning purple"></div>
              <div class="store-body"><span class="win"></span><span class="door"></span></div>
            </div>
            <div class="branch-label"><strong>Sucursal Norte</strong><span>18 a 12 cajas</span></div>
          </div>
          <div class="branch-box">
            <div class="store-svg" aria-hidden="true">
              <div class="awning lime"></div>
              <div class="store-body"><span class="win"></span><span class="door"></span></div>
            </div>
            <div class="branch-label"><strong>Sucursal Sur</strong><span>6 a 12 cajas</span></div>
          </div>
        </div>
      </div>
    `,
  },
  compras: {
    label: 'Compras',
    icon: 'fa-cart-shopping',
    iconTone: 'green',
    title: 'Control de compras y proveedores',
    desc: 'Registra tus facturas de compra, actualiza automáticamente las existencias en bodega y lleva el historial de precios y costos por proveedor.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-truck-field', title: 'Directorio de proveedores', text: 'Guarda RUC, contactos y todo el historial de compras realizadas.' },
      { icon: 'fa-boxes-stacked', title: 'Ingreso automático', text: 'Al guardar una compra, tu inventario y Kardex se actualizan al instante.' },
      { icon: 'fa-coins', title: 'Control de costos', text: 'Conoce tus costos reales para mantener márgenes saludables.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-cart-shopping"></i> Compra registrada</strong>
          <span class="mv-status-pill">Stock actualizado</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Proveedor</span><strong>Distribuidora Pacífico</strong></div>
          <div class="mv-ui-row"><span>Items ingresados</span><strong>48 unidades</strong></div>
          <div class="mv-ui-row"><span>Bodega destino</span><strong>Matriz Guayaquil</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Total compra</span><strong>$1,240.00</strong></div>
      </div>
    `,
  },
  sucursales: {
    label: 'Sucursales',
    icon: 'fa-store',
    iconTone: 'blue',
    title: 'Facturación y control multisucursal',
    desc: 'Separa las cajas, los permisos y la numeración de cada local. Tu matriz cuesta $36/mes y cada sucursal adicional $25/mes con usuarios y comprobantes ilimitados.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-users', title: 'Usuarios ilimitados', text: 'Asigna cajeros, bodegueros y administradores sin pagar extra.' },
      { icon: 'fa-shop', title: 'Control independiente', text: 'Cada local tiene su propia caja, inventario y punto de emisión.' },
      { icon: 'fa-chart-pie', title: 'Vista consolidada', text: 'Compara el rendimiento de todos tus locales desde un solo panel.' },
    ],
    stepsTitle: 'Cómo organizar varias sucursales',
    steps: [
      { title: 'Asigna cajas a cada sucursal', text: 'En la factura 002-001-000000429, el 002 identifica la sucursal y el 001 el punto de emisión. Decide qué cajas comparten serie y cuáles llevan numeración propia.', tags: ['Establecimiento', 'Punto de emisión', 'Secuencial'] },
      { title: 'Mueve productos entre sucursales', text: 'Elige el destino en Trasladar y emite la guía de remisión. Una vez autorizada, el equipo de destino confirma cuánto recibió.', tags: ['Traslados', 'Guía de remisión', 'Recepción'] },
    ],
    extra: {
      title: 'Una marca por sucursal',
      desc: 'Conserva un solo RUC y elige el logo y el nombre comercial que recibe el cliente en la factura de cada local.',
      items: [
        { title: 'Matriz — $36/mes', text: 'Incluye todos los módulos, usuarios ilimitados y comprobantes SRI ilimitados.' },
        { title: 'Sucursal adicional — +$25/mes', text: 'Añade tantos locales o puntos de venta como necesite tu negocio.' },
      ],
      cols: 2,
    },
    faqs: [
      { q: '¿Cuánto cuesta cada sucursal adicional?', a: 'Tu sucursal principal (matriz) cuesta $36/mes. Cada sucursal adicional suma $25/mes e incluye los mismos módulos. Si tienes más de 3 sucursales, aplicamos un 10% de descuento en cada adicional ($22.50/mes c/u).' },
      { q: '¿Puedo invitar a mi contador?', a: 'Sí. Logify incluye usuarios ilimitados sin costo extra, así puedes crear accesos para tu contador, cajeros y administradores.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-building"></i> Tus locales</strong>
          <span class="mv-status-pill">Usuarios ilimitados</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Matriz (principal)</span><strong>$36 / mes</strong></div>
          <div class="mv-ui-row"><span>Sucursal Norte</span><strong>+$25 / mes</strong></div>
          <div class="mv-ui-row"><span>Sucursal Centro</span><strong>+$25 / mes</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Comprobantes SRI</span><strong>Ilimitados ✓</strong></div>
      </div>
    `,
  },
  cierre: {
    label: 'Cierre de caja',
    icon: 'fa-vault',
    iconTone: 'green',
    title: 'Apertura y cierre de caja por turno',
    desc: 'Registra el fondo inicial y cuenta el efectivo al cerrar. Revisa la diferencia con el saldo esperado y separa tarjetas o transferencias.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-clock', title: 'Turnos claros', text: 'Apertura y cierre por cajero con registro de fecha y hora exacta.' },
      { icon: 'fa-scale-balanced', title: 'Arqueo automático', text: 'Detecta diferencias entre lo esperado y lo contado en segundos.' },
      { icon: 'fa-file-pdf', title: 'Reporte de cierre', text: 'Obtén el resumen detallado de cada forma de pago al cerrar.' },
    ],
    stepsTitle: 'Cómo llevar tu caja diaria',
    steps: [
      { title: 'Abre turno con fondo inicial', text: 'Selecciona tu caja y registra el efectivo inicial para dar vuelto durante el día.', tags: ['Caja', 'Fondo inicial'] },
      { title: 'Cobra en efectivo y calcula el vuelto', text: 'Ingresa el monto que entrega el cliente y Logify calcula exactamente cuánto debes devolver.', tags: ['Fotos del catálogo', 'Pago en efectivo', 'Vuelto'] },
      { title: 'Registra retiros y devoluciones', text: 'Anota el importe y motivo de cada ingreso o salida de efectivo, incluidas devoluciones de notas de crédito.', tags: ['Ingresos', 'Retiros', 'Devoluciones'] },
      { title: 'Compara lo contado con lo esperado', text: 'Al terminar el turno cuenta billetes y monedas, revisa diferencias y separa tarjetas o transferencias.', tags: ['Efectivo esperado', 'Conteo final', 'Diferencia'] },
    ],
    extra: {
      title: 'Historial de turnos por caja',
      desc: 'Cada caja tiene su propio cierre. Al revisar el turno distingues el efectivo recibido de los pagos electrónicos.',
      items: [
        { title: 'Efectivo', text: 'Solo las ventas en efectivo afectan el saldo físico esperado en caja.' },
        { title: 'Tarjetas y transferencias', text: 'Aparecen desglosadas aparte para facilitar tu conciliación bancaria.' },
        { title: 'Por cajero', text: 'Auditoría clara de quién abrió y cerró cada turno.' },
      ],
    },
    faqs: [
      { q: '¿Una venta con tarjeta suma al efectivo en caja?', a: 'No. Suma al total facturado del turno, pero solo la parte pagada en efectivo afecta el dinero que esperas encontrar en caja.' },
      { q: '¿Puedo tener varias cajas en la misma sucursal?', a: 'Sí. Asigna un nombre a cada caja y sus cajeros; cada una llevará su propio cierre de turno.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-vault"></i> Cierre de turno #18</strong>
          <span class="mv-status-pill">Cuadrada</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Efectivo</span><strong>$482.50</strong></div>
          <div class="mv-ui-row"><span>Transferencias</span><strong>$315.00</strong></div>
          <div class="mv-ui-row"><span>Tarjetas</span><strong>$290.20</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Total del día</span><strong>$1,087.70</strong></div>
      </div>
    `,
  },
  proformas: {
    label: 'Proformas y cobros',
    icon: 'fa-file-signature',
    iconTone: 'blue',
    title: 'Proformas y cuentas por cobrar',
    desc: 'Prepara una proforma, conviértela en factura y registra los abonos hasta completar el saldo pendiente.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-paper-plane', title: 'Cotizaciones al instante', text: 'Genera PDFs ordenados listos para enviar por WhatsApp o correo.' },
      { icon: 'fa-rotate', title: 'Conversión en 1 clic', text: 'Pasa de proforma aprobada a factura autorizada sin volver a digitar.' },
      { icon: 'fa-hand-holding-dollar', title: 'Seguimiento de cobros', text: 'Visualiza abonos y saldos por cobrar de cada cliente.' },
    ],
    stepsTitle: 'De la cotización al cobro total',
    steps: [
      { title: 'Prepara la proforma', text: 'Agrega los productos o servicios, define la fecha de validez y envíala a tu cliente.', tags: ['Detalle del pedido', 'Fecha de validez'] },
      { title: 'Revisa el borrador y emite', text: 'Confirma datos del cliente, precios e IVA. Al aprobar, Logify firma el XML y lo envía al SRI.', tags: ['Precio del servicio', 'Total con IVA', 'Firma electrónica'] },
      { title: 'Registra cada abono', text: 'Abre Por cobrar, busca al cliente y registra el pago recibido para ver cuánto queda pendiente y cuándo vence.', tags: ['Monto original', 'Abonos', 'Saldo pendiente'] },
    ],
    extra: {
      title: 'Saldos y fechas de vencimiento',
      desc: 'Revisa qué facturas siguen pendientes y cuánto tiempo llevan vencidas para mantener tu flujo de caja al día.',
      items: [
        { title: 'Por cobrar', text: 'Lista ordenada de clientes con saldo pendiente y vencimientos.' },
        { title: 'Abonos parciales', text: 'Registra múltiples pagos hasta cancelar el total de la factura.' },
        { title: 'Reportes claros', text: 'Descarga el estado de cuentas por cobrar cuando lo necesites.' },
      ],
    },
    faqs: [
      { q: '¿Una proforma se envía al SRI?', a: 'No. Usa su propia numeración comercial. El documento tributario es la factura electrónica que emites cuando el cliente aprueba.' },
      { q: '¿Una proforma puede facturarse dos veces por error?', a: 'No. Cada proforma se convierte en factura una sola vez y queda vinculada a la venta generada.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-file-signature"></i> Proforma #0042</strong>
          <span class="mv-status-pill">Aprobada</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Cliente</span><strong>Comercial Andina S.A.</strong></div>
          <div class="mv-ui-row"><span>Estado de pago</span><strong>Abono $250 / $500</strong></div>
          <div class="mv-ui-row"><span>Vigencia</span><strong>15 días</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Acción rápida</span><strong>Facturar ahora →</strong></div>
      </div>
    `,
  },
  dashboard: {
    label: 'Dashboard administrativo',
    icon: 'fa-chart-line',
    iconTone: 'blue',
    title: 'Tu negocio en tiempo real',
    desc: 'Visualiza cuánto vendió cada sucursal hoy, revisa tus compras, comprobantes emitidos y productos más vendidos desde un solo panel.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-gauge-high', title: 'Indicadores al instante', text: 'Ventas del día, del mes y comparativos claros sin hojas de cálculo.' },
      { icon: 'fa-trophy', title: 'Top productos', text: 'Identifica rápidamente qué artículos generan más ingresos.' },
      { icon: 'fa-mobile-screen', title: 'Acceso en la nube', text: 'Supervisa tu negocio desde tu laptop, tablet o celular.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-shot-frame">
        <img src="./assets/img/dashboard.png" alt="Dashboard administrativo Logify" />
      </div>
      <div class="mv-shot-caption">Todas tus métricas en un solo lugar</div>
    `,
  },
  facturacion: {
    label: 'Facturación electrónica',
    icon: 'fa-bolt',
    iconTone: 'blue',
    title: 'Sistema de facturación electrónica para Ecuador',
    desc: 'Factura desde el celular o la computadora con tu RUC y firma electrónica. Logify envía el XML y el PDF (RIDE) a tu cliente apenas el SRI autoriza el comprobante.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-shield-halved', title: 'Firma XAdES-BES', text: 'Certificado digital seguro y listo para emitir desde el primer día.' },
      { icon: 'fa-infinity', title: 'Ilimitada', text: 'Emite todas las facturas que tu negocio necesite sin costos extra ($36/mes matriz).' },
      { icon: 'fa-envelope-circle-check', title: 'Envío automático', text: 'Tu cliente recibe el XML y PDF (RIDE) apenas se autoriza en el SRI.' },
    ],
    stepsTitle: 'De la venta a la autorización SRI',
    steps: [
      { title: 'Revisa el borrador y emite', text: 'Verifica los datos del cliente, precios e IVA. Al confirmar, Logify genera y firma el XML y lo envía directo al SRI.', tags: ['Datos cliente', 'Firma XML', 'Envío SRI'] },
      { title: 'Sigue vendiendo si el SRI tarda', text: 'Consulta el estado en Comprobantes. Si el SRI tarda en responder, la factura queda en cola y sigues atendiendo sin detener tu caja.', tags: ['Cola automática', 'Estados claros', 'Sin bloqueos'] },
      { title: 'Comprueba el envío por correo', text: 'Revisa la hora exacta de autorización SRI y confirma a qué dirección de correo se envió el PDF y el XML.', tags: ['Eventos', 'Correo', 'XML + RIDE'] },
      { title: 'Conserva tu respaldo por 7 años', text: 'Busca cualquier factura por fecha o cliente y descarga el XML autorizado y el PDF para entregarlos a tu contador.', tags: ['7 años', 'Búsqueda rápida', 'Respaldo nube'] },
    ],
    extra: {
      title: 'API de facturación electrónica para Ecuador',
      desc: '¿Tienes tu propio ERP o tienda online? Conéctate a la API REST de NexusFact documentada en Swagger.',
      items: [
        { title: 'REST / JSON', text: 'Envía pedidos en JSON y recibe clave de acceso, XML y RIDE.' },
        { title: 'Sin colisiones', text: 'Control de secuenciales y firma electrónica centralizada.' },
        { title: 'Swagger público', text: 'Consulta los endpoints en api.nexusfact.com/swagger/.' },
      ],
    },
    faqs: [
      { q: '¿Cómo sé si una factura ya fue autorizada y enviada?', a: 'Ábrela en Comprobantes. Cuando el estado indique Autorizada, podrás ver la hora de autorización y el registro de envío al correo del cliente.' },
      { q: '¿Puedo facturar desde el celular o tablet?', a: 'Sí. Logify funciona desde el navegador de tu celular, tablet o computadora sin instalar programas adicionales.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-file-invoice"></i> Factura 001-001-000142</strong>
          <span class="mv-status-pill">AUTORIZADO SRI</span>
        </div>
        <div class="mv-ui-kpis">
          <div class="mv-kpi"><small>Subtotal</small><strong>$120.00</strong></div>
          <div class="mv-kpi"><small>Total con IVA</small><strong>$138.00</strong></div>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Firma electrónica</span><strong>XAdES-BES ✓</strong></div>
          <div class="mv-ui-row"><span>Envío al cliente</span><strong>XML + RIDE enviado</strong></div>
        </div>
      </div>
    `,
  },
  comprobantes: {
    label: 'Comprobantes',
    icon: 'fa-file-invoice',
    iconTone: 'blue',
    title: 'Comprobantes electrónicos del SRI',
    desc: 'Consulta cada PDF y guarda tus archivos XML de todos tus documentos tributarios. Conserva tus comprobantes autorizados durante 7 años desde su emisión.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-layer-group', title: '6 tipos SRI', text: 'Todos los comprobantes tributarios exigidos en Ecuador en un solo sistema.' },
      { icon: 'fa-magnifying-glass', title: 'Búsqueda rápida', text: 'Filtra por cliente, fecha, estado o número de autorización.' },
      { icon: 'fa-rotate-right', title: 'Reenvío en 1 clic', text: 'Vuelve a enviar XML y PDF cuando tu cliente lo necesite.' },
    ],
    stepsTitle: 'Los 6 comprobantes tributarios incluidos',
    steps: [
      { title: 'Facturas (bienes o servicios)', text: 'Emite ventas a clientes identificados o Consumidor Final con cálculo automático de IVA y envío por correo.', tags: ['Venta', 'IVA', 'Envío correo'] },
      { title: 'Notas de crédito y débito', text: 'Registra devoluciones de productos, descuentos posteriores o intereses y recargos vinculados a la factura original.', tags: ['Devoluciones', 'Intereses', 'Recargos'] },
      { title: 'Comprobantes de retención', text: 'Emite retenciones de renta e IVA de forma ordenada para cumplir con tus obligaciones tributarias.', tags: ['Renta', 'IVA', 'SRI'] },
      { title: 'Guías de remisión y liquidaciones', text: 'Respalda traslados de mercadería entre locales y emite liquidaciones de compra cuando corresponda.', tags: ['Traslados', 'Liquidaciones'] },
    ],
    extra: {
      title: '¿Tu cliente aún no confirma el pedido?',
      desc: 'Envíale una proforma con los precios y cantidades. Cuando acepte, conviértela en factura en un clic; la proforma no cuenta como comprobante tributario.',
      items: [
        { title: 'Ilimitados', text: 'Todos los comprobantes vienen ilimitados en tu plan de $36/mes.' },
        { title: 'Portal de clientes', text: 'Incluye consulta en línea para que tus clientes bajen sus XML y PDF.' },
      ],
      cols: 2,
    },
    faqs: [
      { q: '¿Cuánto tiempo se guardan mis comprobantes?', a: 'Todos los comprobantes autorizados se conservan en la nube durante 7 años desde la fecha de emisión.' },
      { q: '¿Hay límite mensual de emisión?', a: 'No. Logify incluye comprobantes electrónicos ilimitados en todos los planes.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-files"></i> Documentos SRI</strong>
          <span class="mv-status-pill">Ilimitados</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Facturas electrónicas</span><strong>✓ Activo</strong></div>
          <div class="mv-ui-row"><span>Notas de crédito / débito</span><strong>✓ Activo</strong></div>
          <div class="mv-ui-row"><span>Retenciones</span><strong>✓ Activo</strong></div>
          <div class="mv-ui-row"><span>Guías y liquidaciones</span><strong>✓ Activo</strong></div>
        </div>
      </div>
    `,
  },
  portal: {
    label: 'Portal de clientes',
    icon: 'fa-globe',
    iconTone: 'blue',
    title: 'Portal de facturas electrónicas',
    desc: 'Dale a tus compradores un lugar seguro donde consultar sus comprobantes autorizados, ver saldos pendientes y volver a descargar el PDF o el XML.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-clock', title: 'Disponible 24/7', text: 'Tus clientes acceden a sus comprobantes en cualquier momento.' },
      { icon: 'fa-file-zipper', title: 'PDF, XML o ZIP', text: 'Descarga individual o agrupada en ZIP para su contabilidad.' },
      { icon: 'fa-headset', title: 'Menos soporte manual', text: 'Reduce solicitudes repetidas de reenvío de facturas.' },
    ],
    stepsTitle: 'Cómo accede tu cliente',
    steps: [
      { title: 'Enlace directo en el correo', text: 'Confirma el correo antes de emitir. El cliente puede abrir su factura autorizada directamente desde el enlace recibido.', tags: ['Enlace seguro', 'Sin clave'] },
      { title: 'Acceso con cédula o RUC', text: 'Para consultar compras anteriores, ingresa su cédula o RUC y verifica su identidad mediante un código enviado a su correo.', tags: ['Cédula / RUC', 'Código 6 dígitos'] },
      { title: 'Descarga de copias en PDF, XML o ZIP', text: 'Si necesita varias facturas para su contabilidad mensual, puede guardarlas todas juntas en un solo archivo ZIP.', tags: ['RIDE PDF', 'XML', 'Descarga ZIP'] },
      { title: 'Visualización de saldos pendientes', text: 'En ventas a crédito, el cliente puede ver cuánto falta por pagar y la fecha de vencimiento junto a sus abonos.', tags: ['Crédito', 'Abonos', 'Vencimiento'] },
    ],
    faqs: [
      { q: '¿Qué documentos aparecen en el portal?', a: 'Únicamente los comprobantes autorizados emitidos a nombre del cliente en Producción. Las proformas llegan aparte y quedan fuera.' },
      { q: '¿A qué correo se envía el código de acceso?', a: 'Al correo electrónico registrado en los comprobantes del cliente.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-globe"></i> Portal de consulta</strong>
          <span class="mv-status-pill">En línea</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>FAC 001-001-000142</span><strong>PDF · XML</strong></div>
          <div class="mv-ui-row"><span>FAC 001-001-000129</span><strong>PDF · XML</strong></div>
          <div class="mv-ui-row"><span>NC 001-001-000014</span><strong>PDF · XML</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Acceso cliente</span><strong>Cédula / RUC</strong></div>
      </div>
    `,
  },
  ats: {
    label: 'Recibidos y ATS',
    icon: 'fa-folder-open',
    iconTone: 'blue',
    title: 'Comprobantes recibidos, retenciones y ATS',
    desc: 'Reúne las facturas y retenciones de tus proveedores y revisa junto con tu contador toda la información lista para el Anexo Transaccional Simplificado.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-inbox', title: 'Todo centralizado', text: 'Reúne compras y gastos electrónicos en un solo historial.' },
      { icon: 'fa-calendar-check', title: 'Cierres mensuales ágiles', text: 'Facilita el trabajo de tu contador cada fin de mes.' },
      { icon: 'fa-file-export', title: 'Datos listos para ATS', text: 'Reduce errores de digitación en tus anexos tributarios.' },
    ],
    stepsTitle: 'Cómo organizar las compras del mes',
    steps: [
      { title: 'Reúne las facturas de tus proveedores', text: 'Centraliza facturas, notas de crédito, débito, retenciones y liquidaciones recibidas para tu RUC.', tags: ['Proveedores', 'Retenciones', 'Compras'] },
      { title: 'Importa los XML que necesites', text: 'Sube el reporte TXT de SRI en línea, archivos XML individuales o un ZIP recibido por correo.', tags: ['Reporte SRI', 'XML / ZIP'] },
      { title: 'Revisa y exporta para tu contador', text: 'Filtra por período y descarga la información organizada para validar tus declaraciones y preparar el ATS.', tags: ['Filtros por mes', 'Listo ATS'] },
    ],
    faqs: [
      { q: '¿Qué tipos de comprobantes recibidos puedo revisar?', a: 'Facturas, retenciones, notas de crédito, notas de débito y liquidaciones de compra emitidas a tu RUC.' },
      { q: '¿Puedo darle acceso a mi contador?', a: 'Sí. Logify incluye usuarios ilimitados sin costo extra para que tu contador revise todo directamente.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-folder-open"></i> Resumen mensual</strong>
          <span class="mv-status-pill">Listo ATS</span>
        </div>
        <div class="mv-ui-kpis">
          <div class="mv-kpi"><small>Emitidos</small><strong>248</strong></div>
          <div class="mv-kpi"><small>Recibidos</small><strong>94</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Exportar para contador</span><strong>Descargar →</strong></div>
      </div>
    `,
  },
  descarga: {
    label: 'Descarga masiva',
    icon: 'fa-cloud-arrow-down',
    iconTone: 'blue',
    title: 'Descarga masiva de comprobantes SRI',
    desc: 'Reúne y exporta tus comprobantes emitidos y recibidos por fecha, proveedor o tipo de documento en XML y PDF en una sola operación.',
    ctaPrimary: 'Probar sistema',
    ctaPrimaryHref: 'https://logify.nexusfact.com/login.php',
    highlights: [
      { icon: 'fa-filter', title: 'Por rango de fechas', text: 'Elige el mes o periodo exacto que necesitas respaldar.' },
      { icon: 'fa-file-zipper', title: 'En lote y sin demoras', text: 'Descarga XML y RIDE agrupados en un archivo ZIP.' },
      { icon: 'fa-cloud', title: 'Respaldo seguro', text: 'Tus comprobantes siempre disponibles en la nube.' },
    ],
    stepsTitle: 'Cómo reunir y exportar tus comprobantes',
    steps: [
      { title: 'Filtra el período que necesitas', text: 'Selecciona el rango de fechas, proveedor o tipo de comprobante (facturas, retenciones, notas).', tags: ['Fecha', 'Proveedor', 'Tipo'] },
      { title: 'Importa los XML faltantes', text: 'Si tienes un reporte TXT de SRI en línea o un ZIP de tu correo, súbelo para completar tu respaldo.', tags: ['TXT SRI', 'XML / ZIP'] },
      { title: 'Identifica compras sin XML', text: 'Detecta rápidamente qué registros aún no tienen archivo XML adjunto para solicitarlo a tu proveedor.', tags: ['Auditoría', 'Control'] },
      { title: 'Exporta en CSV o ZIP', text: 'Descarga la lista en CSV o un ZIP con todos los XML y PDF disponibles listos para tu contabilidad.', tags: ['CSV', 'ZIP con XML'] },
    ],
    faqs: [
      { q: '¿Puedo importar mi reporte de SRI en línea?', a: 'Sí. Puedes subir el archivo TXT del SRI o un ZIP con los XML para reunir todos los comprobantes del período.' },
      { q: '¿Evita duplicados si importo el mismo comprobante?', a: 'Sí. Si ya existe una factura con la misma clave de acceso, solo se conserva una copia.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-cloud-arrow-down"></i> Exportación masiva</strong>
          <span class="mv-status-pill">Completado</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Periodo</span><strong>01/12 — 28/12/2026</strong></div>
          <div class="mv-ui-row"><span>Comprobantes XML</span><strong>248 archivos</strong></div>
          <div class="mv-ui-row"><span>Representaciones PDF</span><strong>248 archivos</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Archivo generado</span><strong>Logify_Dic.zip</strong></div>
      </div>
    `,
  },
  contable: {
    label: 'Sistema Contable',
    icon: 'fa-calculator',
    iconTone: 'blue',
    title: 'Sistema Contable integrado',
    desc: 'Muy pronto podrás conectar tus ventas, compras e inventario directamente con asientos contables automáticos, balance general y estado de resultados.',
    ctaPrimary: 'Avísame cuando salga',
    ctaPrimaryHref: '#contacto',
    isSoon: true,
    highlights: [
      { icon: 'fa-book', title: 'Plan de cuentas', text: 'Estructura contable adaptada a la normativa ecuatoriana.' },
      { icon: 'fa-wand-magic-sparkles', title: 'Asientos automáticos', text: 'Contabilización directa desde tus facturas y compras.' },
      { icon: 'fa-chart-column', title: 'Estados financieros', text: 'Balance general y estado de resultados en tiempo real.' },
    ],
    art: `
      <div class="mv-bg-pattern" aria-hidden="true"></div>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-calculator"></i> Módulo contable</strong>
          <span class="mv-status-pill amber">Próximamente</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Asientos automáticos</span><strong>En desarrollo</strong></div>
          <div class="mv-ui-row"><span>Balance general</span><strong>En desarrollo</strong></div>
          <div class="mv-ui-row"><span>Estado de resultados</span><strong>En desarrollo</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Acceso anticipado</span><strong>Regístrate</strong></div>
      </div>
    `,
  },
  migracion: {
    label: 'Migrar a NexusFact',
    icon: 'fa-arrow-right-arrow-left',
    iconTone: 'blue',
    theme: 'blue',
    title: 'Cambia de facturador sin perder tu historial',
    desc: 'Un experto de NexusFact te ayuda a extraer tus facturas, clientes, productos y existencias del sistema actual. Recibe los archivos listos para importar o hazlo con nosotros en una llamada.',
    ctaPrimary: 'Pedir ayuda',
    ctaPrimaryHref: '#contacto',
    highlights: [
      { icon: 'fa-file-code', title: 'Importación de XML', text: 'Conserva tu historial de facturas y comprobantes anteriores sin reenviarlos al SRI.' },
      { icon: 'fa-users', title: 'Clientes y productos', text: 'Trae tu catálogo, precios y contactos sin empezar de cero.' },
      { icon: 'fa-headset', title: 'Acompañamiento real', text: 'Te guiamos paso a paso en una llamada hasta dejar todo operando.' },
    ],
    stepsTitle: 'Prepara tu primera venta en NexusFact / Logify',
    steps: [
      { title: 'Extraemos tus datos actuales', text: 'Te ayudamos a exportar tus comprobantes XML, lista de clientes y catálogo de productos desde tu facturador anterior.', tags: ['XML históricos', 'Clientes', 'Catálogo'] },
      { title: 'Importamos existencias por sucursal', text: 'Con tu último conteo preparamos las cantidades por producto y sucursal para que coincidan exactamente con tus locales.', tags: ['Por sucursal', 'Conteo real', 'Kardex'] },
      { title: 'Revisamos tu secuencia de facturación', text: 'Verificamos contigo la última factura de cada punto de emisión para que sepas exactamente con qué número continuar sin duplicar.', tags: ['Establecimiento', 'Punto emisión', 'Secuencial'] },
    ],
    faqs: [
      { q: '¿Los comprobantes importados se vuelven a enviar al SRI?', a: 'No. Se guardan únicamente como respaldo en tu historial dentro de NexusFact / Logify y no se envían de nuevo al SRI.' },
      { q: '¿Cómo evito duplicar números si migro en medio del mes?', a: 'Asignamos un punto de emisión distinto o configuramos el secuencial exacto siguiente al último emitido en tu sistema anterior.' },
    ],
    art: `
      <span class="geo-arc" aria-hidden="true"></span>
      <span class="geo-wave" aria-hidden="true"></span>
      <span class="geo-star" aria-hidden="true">✦</span>
      <div class="migration-diagram">
        <div class="mig-sources">
          <div class="mig-chip"><i class="fa-solid fa-file-code"></i> XML</div>
          <div class="mig-chip"><i class="fa-solid fa-users"></i> Clientes</div>
          <div class="mig-chip"><i class="fa-solid fa-barcode"></i> Catálogo</div>
        </div>
        <div class="mig-connector" aria-hidden="true"></div>
        <div class="mig-hub"><img src="./assets/img/logo.jpeg" alt="NexusFact" /></div>
        <div class="mig-connector" aria-hidden="true"></div>
        <div class="mig-result">
          <div class="mig-res-title"><i class="fa-solid fa-box-archive"></i> Historial</div>
          <ul>
            <li><i class="fa-regular fa-circle-check"></i> Facturas</li>
            <li><i class="fa-regular fa-circle-check"></i> Contactos</li>
            <li><i class="fa-regular fa-circle-check"></i> Productos</li>
          </ul>
          <div class="mig-done">Importado</div>
        </div>
      </div>
    `,
  },
  escritorio: {
    label: 'Sistema de escritorio',
    icon: 'fa-desktop',
    iconTone: 'blue',
    theme: 'blue',
    title: 'Sistema de escritorio: un solo pago, sin mensualidad',
    desc: 'Instalación local en una sola máquina con todos los módulos incluidos. Sin cuotas mensuales y sin pagos de mantenimiento.',
    ctaPrimary: 'Cotizar licencia',
    ctaPrimaryHref: '#contacto',
    highlights: [
      { icon: 'fa-wallet', title: 'Un solo pago', text: 'Adquiere la licencia una sola vez sin mensualidades ni cargos recurrentes.' },
      { icon: 'fa-wrench', title: 'Sin mantenimientos', text: 'Olvídate de pagos periódicos por mantenimiento del sistema.' },
      { icon: 'fa-computer', title: 'Solo 1 máquina', text: 'Instalación dedicada y lista para operar en un único equipo.' },
    ],
    stepsTitle: 'Todos los módulos incluidos en tu PC',
    steps: [
      { title: 'Ventas (POS), caja y clientes', text: 'Cobra rápido desde tu equipo, busca clientes por cédula o RUC, aplica descuentos y realiza tu cierre de caja diario.', tags: ['POS', 'Cierre de caja', 'Proformas'] },
      { title: 'Inventario, Kardex y catálogo', text: 'Controla existencias, entradas, salidas, precios, códigos de barra y alertas de stock mínimo.', tags: ['Inventario', 'Kardex', 'Catálogo'] },
      { title: 'Compras y proveedores', text: 'Registra facturas de compra, gestiona proveedores y actualiza tu inventario y costos automáticamente.', tags: ['Compras', 'Proveedores', 'Costos'] },
      { title: 'Dashboard y facturación electrónica SRI', text: 'Visualiza métricas administrativas y emite facturas, notas, retenciones y guías autorizadas por el SRI.', tags: ['Dashboard', 'SRI', 'XML + RIDE'] },
    ],
    faqs: [
      { q: '¿Debo pagar mensualidad o mantenimiento después?', a: 'No. La licencia de escritorio es de un solo pago, sin mensualidad y sin mantenimientos.' },
      { q: '¿En cuántas computadoras se puede instalar?', a: 'La licencia aplica para una sola máquina (equipo). Si necesitas operar múltiples sucursales o acceso desde cualquier lugar, te recomendamos el plan en la nube ($36/mes matriz + $25 por sucursal adicional).' },
    ],
    art: `
      <span class="geo-arc" aria-hidden="true"></span>
      <span class="geo-wave" aria-hidden="true"></span>
      <span class="geo-star" aria-hidden="true">✦</span>
      <div class="mv-ui-card">
        <div class="mv-ui-header">
          <strong><i class="fa-solid fa-desktop"></i> Logify Escritorio</strong>
          <span class="mv-status-pill">Pago único</span>
        </div>
        <div class="mv-ui-rows">
          <div class="mv-ui-row"><span>Mensualidad</span><strong>Ninguna ($0)</strong></div>
          <div class="mv-ui-row"><span>Mantenimientos</span><strong>Ninguno ($0)</strong></div>
          <div class="mv-ui-row"><span>Equipos permitidos</span><strong>1 sola máquina</strong></div>
          <div class="mv-ui-row"><span>Módulos</span><strong>Todos incluidos</strong></div>
        </div>
        <div class="mv-ui-footer"><span>Facturación SRI</span><strong>Activa ✓</strong></div>
      </div>
    `,
  },
  pagos: {
    label: 'API de pagos',
    icon: 'fa-credit-card',
    iconTone: 'purple',
    theme: 'blue',
    title: 'API de pagos con facturación automática',
    desc: 'Unifica cobros en Ecuador con Payphone y Pagomedios, confirma pagos al instante con webhooks HMAC-SHA256, factura automáticamente en NexusFact (SRI) y administra comercios.',
    ctaPrimary: 'Solicitar credenciales',
    ctaPrimaryHref: '#contacto',
    highlights: [
      { icon: 'fa-plug', title: 'Una sola conexión', text: 'Genera links de pago en Payphone o Pagomedios con idempotencia (Idempotency-Key).' },
      { icon: 'fa-rotate', title: 'Webhooks resilientes', text: 'Firma HMAC-SHA256 y reintentos automáticos con backoff exponencial (1m a 6h).' },
      { icon: 'fa-file-invoice', title: 'Factura SRI automática', text: 'Emite vía NexusFact con bloqueo atómico, JWT automático y formaPago "20".' },
    ],
    stepsTitle: 'Los 4 pilares de la API de Pagos',
    steps: [
      { title: '1. Cobros para comercios', text: 'POST /v1/payments/orders crea la orden y genera el link en Payphone o Pagomedios con Idempotency-Key. Consulta con GET /{order_id} o cancela en PENDING.', tags: ['POST /orders', 'GET /{order_id}', 'POST /cancel'] },
      { title: '2. Webhooks entrantes y salientes', text: 'Verifica cada evento contra la pasarela y envía order.paid, order.invoice.issued y order.invoice.failed firmados con HMAC-SHA256 (hasta 5 reintentos).', tags: ['HMAC-SHA256', 'Backoff', '5 reintentos'] },
      { title: '3. Facturación asíncrona (NexusFact)', text: 'Toma órdenes PAID con auto_invoice = 1 y bloqueo atómico, renueva el JWT vía POST /?login=1 y emite la factura SRI guardando la clave de acceso.', tags: ['JWT auto', 'formaPago: 20', 'SRI'] },
      { title: '4. Administración y Jobs', text: 'Alta de comercios, cifrado AES-256-GCM de credenciales y jobs para facturación, reintentos de webhooks y expiración de órdenes. Incluye /health, /swagger/ y CLI.', tags: ['AES-256-GCM', 'Jobs', 'CLI'] },
    ],
    faqs: [
      { q: '¿Qué pasarelas soporta actualmente?', a: 'Payphone y Pagomedios bajo una misma API REST, lista para incorporar nuevas pasarelas después.' },
      { q: '¿Qué ocurre si mi servidor no responde al recibir un webhook?', a: 'El evento se almacena en outbound_webhook_deliveries y se reintenta con backoff exponencial (1m, 5m, 15m, 1h, 6h; hasta 5 intentos).' },
      { q: '¿Cómo se protegen las credenciales de pago?', a: 'Todas las credenciales de pasarelas se cifran con AES-256-GCM y los endpoints administrativos requieren ADMIN_API_KEY.' },
    ],
    art: `
      <span class="geo-arc" aria-hidden="true"></span>
      <span class="geo-wave" aria-hidden="true"></span>
      <span class="geo-star" aria-hidden="true">✦</span>
      <div class="api-flow">
        <div class="api-node-top"><i class="fa-solid fa-credit-card"></i> Payphone / Pagomedios</div>
        <div class="api-node-endpoint"><span>&lt;/&gt;</span> POST /v1/payments/orders</div>
        <div class="api-node-result">
          <strong><i class="fa-solid fa-file-invoice"></i> Pago + Factura SRI</strong>
          <small>order.paid · order.invoice.issued</small>
          <div class="ok-line"><i class="fa-solid fa-circle-check"></i> Facturado en NexusFact</div>
        </div>
      </div>
    `,
  },
  api: {
    label: 'API e integraciones',
    icon: 'fa-code',
    iconTone: 'purple',
    theme: 'blue',
    title: 'API de facturación electrónica para Ecuador',
    desc: 'Conecta tu tienda o ERP por REST. Envía el pedido en JSON y NexusFact genera y firma el XML con XAdES-BES. Documentación pública en Swagger.',
    ctaPrimary: 'Abrir Swagger API',
    ctaPrimaryHref: 'https://api.nexusfact.com/swagger/',
    highlights: [
      { icon: 'fa-layer-group', title: 'Dos cajas, una sola secuencia', text: 'Asignación segura de secuenciales por punto de emisión sin duplicar números.' },
      { icon: 'fa-book-open', title: 'Swagger público', text: 'Revisa endpoints, esquemas JSON y ejemplos reales en api.nexusfact.com/swagger/.' },
      { icon: 'fa-building', title: 'Multi-RUC nativo', text: 'Integra una o varias razones sociales desde una misma conexión REST.' },
    ],
    art: `
      <span class="geo-arc" aria-hidden="true"></span>
      <span class="geo-wave" aria-hidden="true"></span>
      <span class="geo-star" aria-hidden="true">✦</span>
      <div class="api-flow">
        <div class="api-node-top"><i class="fa-solid fa-display"></i> Tu sistema</div>
        <div class="api-node-endpoint"><span>&lt;/&gt;</span> POST /v1/facturas</div>
        <div class="api-node-result">
          <strong><i class="fa-solid fa-file-invoice"></i> Factura electrónica</strong>
          <small>001-001-000001234</small>
          <div class="ok-line"><i class="fa-solid fa-circle-check"></i> Autorizada por el SRI</div>
        </div>
      </div>
    `,
  },
};

const moduleView = document.getElementById('module-view');
const landingMain = document.getElementById('landing-main');
const mvBackBtn = document.getElementById('mv-back-btn');
const mvBadgeIcon = document.getElementById('mv-badge-icon');
const mvBadgeLabel = document.getElementById('mv-badge-label');
const mvTitle = document.getElementById('mv-title');
const mvDesc = document.getElementById('mv-desc');
const mvPrimaryCta = document.getElementById('mv-primary-cta');
const mvSecondaryCta = document.getElementById('mv-secondary-cta');
const mvArtPanel = document.getElementById('mv-art-panel');
const mvHighlights = document.getElementById('mv-highlights');
const mvStepsWrap = document.getElementById('mv-steps-wrap');
const mvStepsTitle = document.getElementById('mv-steps-title');
const mvStepsGrid = document.getElementById('mv-steps-grid');
const mvExtraBand = document.getElementById('mv-extra-band');
const mvExtraTitle = document.getElementById('mv-extra-title');
const mvExtraDesc = document.getElementById('mv-extra-desc');
const mvExtraItems = document.getElementById('mv-extra-items');
const mvFaqWrap = document.getElementById('mv-faq-wrap');
const mvFaqList = document.getElementById('mv-faq-list');
const mvPills = document.getElementById('mv-pills');

const openModuleView = (slug, pushHash = true) => {
  const mod = LOGIFY_MODULES[slug];
  if (!mod || !moduleView || !landingMain) return;

  mvBadgeIcon.className = `eb-icon ${mod.iconTone || 'green'}`;
  mvBadgeIcon.innerHTML = `<i class="fa-solid ${mod.icon}"></i>`;
  mvBadgeLabel.innerHTML = mod.isSoon
    ? `${mod.label} <span class="badge-soon">próximamente</span>`
    : mod.label;
  mvTitle.textContent = mod.title;
  mvDesc.textContent = mod.desc;
  mvPrimaryCta.textContent = mod.ctaPrimary || 'Probar sistema';
  mvPrimaryCta.setAttribute('href', mod.ctaPrimaryHref || 'https://logify.nexusfact.com/login.php');
  if ((mod.ctaPrimaryHref || '').startsWith('#')) {
    mvPrimaryCta.removeAttribute('target');
    mvPrimaryCta.removeAttribute('rel');
  } else {
    mvPrimaryCta.setAttribute('target', '_blank');
    mvPrimaryCta.setAttribute('rel', 'noopener');
  }

  mvArtPanel.className = `mv-right${mod.theme === 'blue' ? ' theme-blue' : ''}`;
  mvArtPanel.innerHTML = mod.art;

  // Highlight active item in quick-nav strip
  document.querySelectorAll('.mv-strip-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.strip === slug);
  });
  mvHighlights.innerHTML = mod.highlights
    .map(
      (h) => `
      <div class="mv-hl-card">
        <i class="fa-solid ${h.icon}"></i>
        <h4>${h.title}</h4>
        <p>${h.text}</p>
      </div>`
    )
    .join('');

  // Render optional steps
  if (mvStepsWrap && mvStepsGrid && mod.steps && mod.steps.length) {
    mvStepsTitle.textContent = mod.stepsTitle || 'Paso a paso en Logify';
    mvStepsGrid.innerHTML = mod.steps
      .map(
        (s, i) => `
        <div class="mv-step-card">
          <div class="mv-step-num">${i + 1}</div>
          <h4>${s.title}</h4>
          <p>${s.text}</p>
          ${s.tags ? `<div class="mv-step-tags">${s.tags.map((t) => `<span>${t}</span>`).join('')}</div>` : ''}
        </div>`
      )
      .join('');
    mvStepsWrap.hidden = false;
  } else if (mvStepsWrap) {
    mvStepsWrap.hidden = true;
  }

  // Render optional extra highlight band
  if (mvExtraBand && mvExtraItems && mod.extra) {
    mvExtraTitle.textContent = mod.extra.title;
    mvExtraDesc.textContent = mod.extra.desc;
    mvExtraItems.className = `mv-extra-items${mod.extra.cols === 2 ? ' cols-2' : ''}`;
    mvExtraItems.innerHTML = mod.extra.items
      .map((it) => `<div class="mv-extra-tile"><strong>${it.title}</strong><span>${it.text}</span></div>`)
      .join('');
    mvExtraBand.hidden = false;
  } else if (mvExtraBand) {
    mvExtraBand.hidden = true;
  }

  // Render optional module FAQ
  if (mvFaqWrap && mvFaqList && mod.faqs && mod.faqs.length) {
    mvFaqList.innerHTML = mod.faqs
      .map(
        (f, i) => `
        <details class="faq-item"${i === 0 ? ' open' : ''}>
          <summary>${f.q}</summary>
          <p>${f.a}</p>
        </details>`
      )
      .join('');
    mvFaqWrap.hidden = false;
  } else if (mvFaqWrap) {
    mvFaqWrap.hidden = true;
  }

  mvPills.innerHTML = Object.entries(LOGIFY_MODULES)
    .map(
      ([key, m]) =>
        `<button type="button" class="mv-pill ${key === slug ? 'active' : ''}" data-switch="${key}">${m.label}</button>`
    )
    .join('');

  mvPills.querySelectorAll('.mv-pill').forEach((btn) => {
    btn.addEventListener('click', () => openModuleView(btn.dataset.switch));
  });

  landingMain.hidden = true;
  moduleView.hidden = false;

  if (pushHash) {
    history.pushState({ module: slug }, '', `#modulo/${slug}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const closeModuleView = (scrollTargetId) => {
  if (!moduleView || !landingMain) return;
  moduleView.hidden = true;
  landingMain.hidden = false;
  if (scrollTargetId) {
    const el = document.getElementById(scrollTargetId);
    if (el) {
      history.replaceState(null, '', `#${scrollTargetId}`);
      requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
      return;
    }
  }
  history.replaceState(null, '', '#home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Wire all [data-module] links in dropdown and drawer
document.querySelectorAll('[data-module]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const slug = el.getAttribute('data-module');
    openModuleView(slug);
  });
});

// Wire module directory cards (#mod-*)
const CARD_TO_MODULE = {
  'mod-pos': 'pos',
  'mod-compras': 'compras',
  'mod-sucursales': 'sucursales',
  'mod-cierre': 'cierre',
  'mod-proformas': 'proformas',
  'mod-dashboard': 'dashboard',
  'mod-facturacion': 'facturacion',
  'mod-comprobantes': 'comprobantes',
  'mod-portal': 'portal',
  'mod-ats': 'ats',
  'mod-descarga': 'descarga',
  'mod-contable': 'contable',
};
Object.entries(CARD_TO_MODULE).forEach(([id, slug]) => {
  const card = document.getElementById(id);
  if (card) {
    card.addEventListener('click', () => openModuleView(slug));
  }
});

// API de Pagos mode tabs (Business vs Developer)
const payModeTabs = document.querySelectorAll('.pay-mode-tab');
const payPanelBusiness = document.getElementById('pay-panel-business');
const payPanelTech = document.getElementById('pay-panel-tech');

if (payModeTabs.length && payPanelBusiness && payPanelTech) {
  payModeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-pay-tab');
      payModeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      if (target === 'business') {
        payPanelBusiness.hidden = false;
        payPanelBusiness.classList.add('active');
        payPanelTech.hidden = true;
        payPanelTech.classList.remove('active');
      } else {
        payPanelTech.hidden = false;
        payPanelTech.classList.add('active');
        payPanelBusiness.hidden = true;
        payPanelBusiness.classList.remove('active');
      }
    });
  });
}

const openPayModuleBtn = document.getElementById('open-pay-module');
if (openPayModuleBtn) {
  openPayModuleBtn.addEventListener('click', () => openModuleView('pagos'));
}

// Wire "Ver detalles" button on Desktop pricing card
document.querySelectorAll('[data-open-desktop]').forEach((btn) => {
  btn.addEventListener('click', () => openModuleView('escritorio'));
});

if (mvBackBtn) {
  mvBackBtn.addEventListener('click', () => closeModuleView('home'));
}
// Quick-nav icon strip inside framed module view
document.querySelectorAll('.mv-strip-item').forEach((btn) => {
  btn.addEventListener('click', () => openModuleView(btn.dataset.strip));
});
if (mvSecondaryCta) {
  mvSecondaryCta.addEventListener('click', (e) => {
    e.preventDefault();
    closeModuleView('planes');
  });
}
if (mvPrimaryCta) {
  mvPrimaryCta.addEventListener('click', (e) => {
    const href = mvPrimaryCta.getAttribute('href') || '';
    if (href.startsWith('#')) {
      e.preventDefault();
      closeModuleView(href.slice(1));
    }
  });
}

// Return to landing when clicking logo or standard nav links while viewing a module
document.querySelectorAll('.brand, .menu > a[href^="#"], .drawer > a[href^="#"]:not([data-module]), .site-footer a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (moduleView && !moduleView.hidden) {
      e.preventDefault();
      const target = link.getAttribute('href').slice(1);
      closeModuleView(target);
    }
  });
});

// Handle direct URL hash / browser back-forward
const handleHashRoute = () => {
  const m = window.location.hash.match(/^#modulo\/([a-z0-9-]+)$/);
  if (m && LOGIFY_MODULES[m[1]]) {
    openModuleView(m[1], false);
  } else if (moduleView && !moduleView.hidden) {
    moduleView.hidden = true;
    landingMain.hidden = false;
  }
};
window.addEventListener('hashchange', handleHashRoute);
handleHashRoute();

// Floating Scroll to Top button
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
  const toggleScrollTop = () => {
    const show = window.scrollY > 360;
    scrollTopBtn.hidden = !show;
  };
  window.addEventListener('scroll', toggleScrollTop, { passive: true });
  toggleScrollTop();
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
if (reveals.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}
