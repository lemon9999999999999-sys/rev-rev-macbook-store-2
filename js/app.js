(function () {
  'use strict';

  var KEY = 'mac-store-bag-v3';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  };

  var AIR_MEM = [{ v: '16GB', add: 0 }, { v: '24GB', add: 200 }, { v: '32GB', add: 400 }];
  var AIR_STO = [{ v: '256GB', add: 0 }, { v: '512GB', add: 200 }, { v: '1TB', add: 400 }, { v: '2TB', add: 800 }];

  var PRODUCTS = [
    {
      id: 'air13', fam: 'air', name: 'MacBook Air 13\u2033', chip: 'Apple M4 chip', tag: 'Strikingly thin. Incredibly fast.',
      desc: 'The thinnest, lightest MacBook, with a silent design and all-day battery. Perfect for school, work and everything between.',
      base: 999, isNew: true,
      colors: [
        { id: 'midnight', name: 'Midnight', hex: '#2e3642', img: 'img/air13-midnight.jpg' },
        { id: 'skyblue', name: 'Sky Blue', hex: '#a5c3dd', img: 'img/air13-skyblue.jpg' },
        { id: 'starlight', name: 'Starlight', hex: '#f0e5d3', img: 'img/air13-starlight.jpg' },
        { id: 'silver', name: 'Silver', hex: '#e3e4e6', img: 'img/air13-silver.jpg' }
      ],
      memory: AIR_MEM, storage: AIR_STO,
      specs: [['Display', '13.6\u2033 Liquid Retina'], ['Battery', 'Up to 18 hours'], ['Weight', '1.24 kg'], ['Ports', 'MagSafe, 2 Thunderbolt, headphone']]
    },
    {
      id: 'air15', fam: 'air', name: 'MacBook Air 15\u2033', chip: 'Apple M4 chip', tag: 'Impressively big. Impossibly thin.',
      desc: 'A roomy 15-inch display and a six-speaker sound system in a body that is still remarkably light.',
      base: 1199, isNew: true,
      colors: [{ id: 'midnight', name: 'Midnight', hex: '#2e3642', img: 'img/air15-midnight.jpg' }],
      memory: AIR_MEM, storage: AIR_STO,
      specs: [['Display', '15.3\u2033 Liquid Retina'], ['Battery', 'Up to 18 hours'], ['Weight', '1.51 kg'], ['Ports', 'MagSafe, 2 Thunderbolt, headphone']]
    },
    {
      id: 'pro14', fam: 'pro', name: 'MacBook Pro 14\u2033', chip: 'Apple M4 chip', tag: 'Mind-blowing. Head-turning.',
      desc: 'A Liquid Retina XDR display, a wide range of ports and battery life that lasts all day, in a compact pro machine.',
      base: 1599, isNew: false,
      colors: [
        { id: 'spaceblack', name: 'Space Black', hex: '#4a4a4c', img: 'img/pro14-spaceblack.jpg' },
        { id: 'silver', name: 'Silver', hex: '#e3e4e6', img: 'img/pro14-silver.jpg' }
      ],
      memory: [{ v: '16GB', add: 0 }, { v: '24GB', add: 200 }, { v: '32GB', add: 400 }],
      storage: [{ v: '512GB', add: 0 }, { v: '1TB', add: 200 }, { v: '2TB', add: 600 }],
      specs: [['Display', '14.2\u2033 Liquid Retina XDR'], ['Battery', 'Up to 24 hours'], ['Weight', '1.55 kg'], ['Ports', 'HDMI, SD card, MagSafe, Thunderbolt']]
    },
    {
      id: 'pro16', fam: 'pro', name: 'MacBook Pro 16\u2033', chip: 'Apple M4 Pro chip', tag: 'The most powerful MacBook Pro.',
      desc: 'Our biggest display and our most capable chip, built for editors, developers and artists who never slow down.',
      base: 2499, isNew: false,
      colors: [
        { id: 'spaceblack', name: 'Space Black', hex: '#4a4a4c', img: 'img/pro16-spaceblack.jpg' },
        { id: 'silver', name: 'Silver', hex: '#e3e4e6', img: 'img/pro16-silver.jpg' }
      ],
      memory: [{ v: '24GB', add: 0 }, { v: '48GB', add: 400 }],
      storage: [{ v: '512GB', add: 0 }, { v: '1TB', add: 200 }, { v: '2TB', add: 600 }, { v: '4TB', add: 1200 }],
      specs: [['Display', '16.2\u2033 Liquid Retina XDR'], ['Battery', 'Up to 24 hours'], ['Weight', '2.14 kg'], ['Ports', 'HDMI, SD card, MagSafe, Thunderbolt']]
    }
  ];

  var COMPARE = [
    ['Chip', 'Apple M4', 'Apple M4', 'Apple M4', 'Apple M4 Pro'],
    ['Display', '13.6\u2033 Liquid Retina', '15.3\u2033 Liquid Retina', '14.2\u2033 Liquid Retina XDR', '16.2\u2033 Liquid Retina XDR'],
    ['Memory', 'Up to 32GB', 'Up to 32GB', 'Up to 32GB', 'Up to 48GB'],
    ['Storage', 'Up to 2TB', 'Up to 2TB', 'Up to 2TB', 'Up to 4TB'],
    ['Battery', 'Up to 18 hrs', 'Up to 18 hrs', 'Up to 24 hrs', 'Up to 24 hrs'],
    ['Weight', '1.24 kg', '1.51 kg', '1.55 kg', '2.14 kg'],
    ['Finishes', '4 colours', 'Midnight', '2 colours', '2 colours'],
    ['Starting at', 'p:air13', 'p:air15', 'p:pro14', 'p:pro16']
  ];

  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function opt(list, v) { return list.filter(function (o) { return o.v === v; })[0] || list[0]; }
  function colorOf(p, id) { return p.colors.filter(function (c) { return c.id === id; })[0] || p.colors[0]; }
  function priceOf(p, mem, sto) { return p.base + opt(p.memory, mem).add + opt(p.storage, sto).add; }

  /* ---------- bag state ---------- */
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(bag)) bag = []; } catch (e) { bag = []; }
  bag = bag.filter(function (l) { return l && byId(l.id); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} }
  function count() { return bag.reduce(function (n, l) { return n + l.qty; }, 0); }
  function subtotal() { return bag.reduce(function (n, l) { var p = byId(l.id); return n + priceOf(p, l.mem, l.sto) * l.qty; }, 0); }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- panels ---------- */
  var overlay = $('#overlay'), modal = $('#modal'), drawer = $('#drawer'), checkout = $('#checkout');
  var panels = [modal, drawer, checkout];
  function openPanel(el) {
    panels.forEach(function (p) { if (p !== el) closePanel(p, true); });
    el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
    overlay.classList.add('on'); document.body.classList.add('lock');
  }
  function closePanel(el, keepOverlay) {
    el.classList.remove('on'); el.setAttribute('aria-hidden', 'true');
    if (!keepOverlay) { overlay.classList.remove('on'); document.body.classList.remove('lock'); }
  }
  function closeAll() { panels.forEach(function (p) { closePanel(p); }); }

  /* ---------- shop grid ---------- */
  var cardColor = {};
  var filter = 'all';
  function renderGrid() {
    var html = PRODUCTS.filter(function (p) { return filter === 'all' || p.fam === filter; }).map(function (p) {
      var cid = cardColor[p.id] || p.colors[0].id;
      var c = colorOf(p, cid);
      var sw = p.colors.length > 1
        ? '<div class="sws">' + p.colors.map(function (k) {
            return '<button class="sw' + (k.id === cid ? ' on' : '') + '" data-card="' + p.id + '" data-color="' + k.id + '" style="--c:' + k.hex + '" aria-label="' + k.name + '"></button>';
          }).join('') + '</div>'
        : '<div class="sws"><span class="sw on" style="--c:' + p.colors[0].hex + '"></span></div>';
      return '<article class="card rv" data-pid="' + p.id + '">' +
        (p.isNew ? '<p class="new">New</p>' : '') +
        '<h3>' + p.name + '</h3><p class="tag">' + p.tag + '</p>' +
        '<img class="pimg" src="' + c.img + '" width="1200" height="1000" loading="lazy" alt="' + p.name + ' in ' + c.name + '">' +
        sw + '<p class="cname">' + c.name + '</p>' +
        '<p class="price"><small>From</small> ' + money(p.base) + '</p>' +
        '<div class="cta"><button class="btn sm" data-open="' + p.id + '">Buy</button><button class="link-btn" data-open="' + p.id + '">Customise &rsaquo;</button></div>' +
        '</article>';
    }).join('');
    $('#grid').innerHTML = html;
    reveal();
  }

  function renderCompare() {
    $('#cmpBody').innerHTML = COMPARE.map(function (row) {
      return '<tr><th scope="row">' + row[0] + '</th>' + row.slice(1).map(function (c) {
        if (c.indexOf('p:') === 0) return '<td>' + money(byId(c.slice(2)).base) + '</td>';
        return '<td>' + c + '</td>';
      }).join('') + '</tr>';
    }).join('');
    $('#airFrom').textContent = money(byId('air13').base);
    $('#proFrom').textContent = money(byId('pro14').base);
  }

  /* ---------- product modal ---------- */
  var sel = null;
  function swapImg(img, src, alt) {
    if (img.getAttribute('src') === src) return;
    img.classList.add('swap');
    var done = function () { img.classList.remove('swap'); };
    img.onload = done; img.onerror = done;
    setTimeout(function () { img.src = src; img.alt = alt; }, 140);
  }
  function openProduct(id) {
    var p = byId(id); if (!p) return;
    sel = { id: id, color: cardColor[id] || p.colors[0].id, mem: p.memory[0].v, sto: p.storage[0].v };
    var c = colorOf(p, sel.color);
    $('#mBody').innerHTML =
      '<div class="m-media"><img id="mImg" src="' + c.img + '" width="1200" height="1000" alt="' + p.name + ' in ' + c.name + '"></div>' +
      '<div class="m-info">' +
        '<p class="eyebrow">' + p.chip + '</p><h2>' + p.name + '</h2><p class="lead">' + p.desc + '</p>' +
        '<div class="opt"><h4>Finish <span id="mCol"></span></h4><div class="sws">' +
          p.colors.map(function (k) { return '<button class="sw" data-mc="' + k.id + '" style="--c:' + k.hex + '" aria-label="' + k.name + '"></button>'; }).join('') +
        '</div></div>' +
        '<div class="opt"><h4>Memory</h4><div class="pills">' +
          p.memory.map(function (m) { return '<button class="pill" data-mm="' + m.v + '"><b>' + m.v + '</b><small>' + (m.add ? '+' + money(m.add) : 'Included') + '</small></button>'; }).join('') +
        '</div></div>' +
        '<div class="opt"><h4>Storage</h4><div class="pills">' +
          p.storage.map(function (m) { return '<button class="pill" data-ms="' + m.v + '"><b>' + m.v + '</b><small>' + (m.add ? '+' + money(m.add) : 'Included') + '</small></button>'; }).join('') +
        '</div></div>' +
        '<ul class="specs">' + p.specs.map(function (s) { return '<li><span>' + s[0] + '</span><b>' + s[1] + '</b></li>'; }).join('') + '</ul>' +
        '<div class="buy"><div><small>Your price</small><strong id="mPrice"></strong></div><button class="btn" id="mAdd">Add to Bag</button></div>' +
      '</div>';
    refreshModal(true);
    openPanel(modal);
    modal.scrollTop = 0;
  }
  function refreshModal(first) {
    var p = byId(sel.id), c = colorOf(p, sel.color);
    $$('[data-mc]', modal).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mc') === sel.color); });
    $$('[data-mm]', modal).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mm') === sel.mem); });
    $$('[data-ms]', modal).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ms') === sel.sto); });
    $('#mCol').textContent = '\u2014 ' + c.name;
    $('#mPrice').textContent = money(priceOf(p, sel.mem, sel.sto));
    if (!first) swapImg($('#mImg'), c.img, p.name + ' in ' + c.name);
  }

  function addToBag(cfg) {
    var found = bag.filter(function (l) { return l.id === cfg.id && l.color === cfg.color && l.mem === cfg.mem && l.sto === cfg.sto; })[0];
    if (found) found.qty += 1; else bag.push({ id: cfg.id, color: cfg.color, mem: cfg.mem, sto: cfg.sto, qty: 1 });
    save(); renderBag(true);
  }

  /* ---------- bag ---------- */
  function renderBag(bump) {
    var n = count(), b = $('#bagCount');
    b.textContent = n; b.hidden = n === 0;
    if (bump) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    var items = $('#dItems'), foot = $('#dFoot');
    if (!bag.length) {
      items.innerHTML = '<div class="d-empty"><h3>Your bag is empty.</h3><p>Pick a MacBook and it will show up here.</p><button class="btn" data-go="shop">Shop MacBook</button></div>';
      foot.innerHTML = ''; foot.style.display = 'none';
      return;
    }
    foot.style.display = '';
    items.innerHTML = bag.map(function (l, i) {
      var p = byId(l.id), c = colorOf(p, l.color);
      return '<div class="line"><img src="' + c.img + '" alt="' + p.name + '" width="84" height="70">' +
        '<div><p class="l-name">' + p.name + '</p><p class="l-cfg">' + c.name + ' \u00b7 ' + l.mem + ' \u00b7 ' + l.sto + '</p>' +
        '<div class="l-row"><div class="qty"><button data-dec="' + i + '" aria-label="Decrease">\u2212</button><span>' + l.qty + '</span><button data-inc="' + i + '" aria-label="Increase">+</button></div>' +
        '<span class="l-price">' + money(priceOf(p, l.mem, l.sto) * l.qty) + '</span></div>' +
        '<button class="rm" data-rm="' + i + '">Remove</button></div></div>';
    }).join('');
    foot.innerHTML = '<div class="row"><span>Subtotal</span><span>' + money(subtotal()) + '</span></div>' +
      '<div class="row"><span>Delivery</span><span>Free</span></div>' +
      '<div class="row total"><span>Total</span><span>' + money(subtotal()) + '</span></div>' +
      '<button class="btn full" data-checkout>Check Out</button>';
  }

  /* ---------- checkout ---------- */
  function openCheckout() {
    if (!bag.length) return;
    $('#coBody').innerHTML =
      '<h2 class="co-title">Checkout</h2><p class="co-sub">Delivery details. This is a demo, so no payment is taken.</p>' +
      '<form class="form" id="coForm" autocomplete="on">' +
        '<input class="full" name="name" placeholder="Full name" required autocomplete="name">' +
        '<input class="full" name="email" type="email" placeholder="Email" required autocomplete="email">' +
        '<input class="full" name="address" placeholder="Street address" required autocomplete="street-address">' +
        '<input name="city" placeholder="City" required autocomplete="address-level2">' +
        '<input name="zip" placeholder="Postal code" required autocomplete="postal-code">' +
        '<select class="full" name="pay" aria-label="Payment option"><option>Pay in full</option><option>12 monthly payments at 0%</option></select>' +
        '<div class="co-sum full">' +
          bag.map(function (l) { var p = byId(l.id); return '<div class="row"><span>' + l.qty + ' \u00d7 ' + p.name + '</span><span>' + money(priceOf(p, l.mem, l.sto) * l.qty) + '</span></div>'; }).join('') +
          '<div class="row"><span>Delivery</span><span>Free</span></div>' +
          '<div class="row total" style="margin-bottom:0"><span>Total</span><span>' + money(subtotal()) + '</span></div>' +
        '</div>' +
        '<button class="btn full" type="submit">Place Order</button>' +
      '</form><p class="note">Demo store. No real order is placed.</p>';
    openPanel(checkout);
    checkout.scrollTop = 0;
  }
  function placeOrder(form) {
    var name = form.elements.name.value.trim().split(' ')[0] || 'there';
    var email = form.elements.email.value.trim();
    var total = subtotal();
    var num = 'MS-' + Math.floor(100000 + Math.random() * 900000);
    bag = []; save(); renderBag();
    var body = $('#coBody');
    body.innerHTML = '<div class="done"><div class="check"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      '<h2></h2><p class="m1"></p><span class="ord"></span><p>Total: ' + money(total) + '</p><p>Estimated delivery in 2\u20134 days.</p><br><button class="btn" data-close>Continue Shopping</button></div>';
    $('h2', body).textContent = 'Thank you, ' + name + '.';
    $('.m1', body).textContent = 'We sent a confirmation to ' + email + '.';
    $('.ord', body).textContent = 'Order ' + num;
    checkout.scrollTop = 0;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a, [data-open]');
    if (!t) return;

    if (t.hasAttribute('data-open')) { openProduct(t.getAttribute('data-open')); return; }
    if (t.hasAttribute('data-close')) { closeAll(); return; }
    if (t.id === 'bagBtn') { openPanel(drawer); return; }
    if (t.hasAttribute('data-go')) { closeAll(); var tg = document.getElementById(t.getAttribute('data-go')); if (tg) tg.scrollIntoView({ behavior: 'smooth' }); return; }
    if (t.hasAttribute('data-checkout')) { openCheckout(); return; }

    if (t.hasAttribute('data-filter')) {
      filter = t.getAttribute('data-filter');
      $$('.chip').forEach(function (c) { c.classList.toggle('on', c === t); });
      renderGrid(); return;
    }
    if (t.hasAttribute('data-card')) {
      var pid = t.getAttribute('data-card'), cid = t.getAttribute('data-color');
      cardColor[pid] = cid;
      var card = t.closest('.card'), p = byId(pid), c = colorOf(p, cid);
      $$('.sw', card).forEach(function (s) { s.classList.toggle('on', s === t); });
      $('.cname', card).textContent = c.name;
      swapImg($('.pimg', card), c.img, p.name + ' in ' + c.name);
      return;
    }
    if (sel && modal.classList.contains('on')) {
      if (t.hasAttribute('data-mc')) { sel.color = t.getAttribute('data-mc'); cardColor[sel.id] = sel.color; refreshModal(); return; }
      if (t.hasAttribute('data-mm')) { sel.mem = t.getAttribute('data-mm'); refreshModal(); return; }
      if (t.hasAttribute('data-ms')) { sel.sto = t.getAttribute('data-ms'); refreshModal(); return; }
      if (t.id === 'mAdd') {
        addToBag(sel);
        var p2 = byId(sel.id);
        closeAll();
        toast(p2.name + ' added to your bag');
        setTimeout(function () { openPanel(drawer); }, 260);
        return;
      }
    }
    if (t.hasAttribute('data-inc')) { bag[+t.getAttribute('data-inc')].qty += 1; save(); renderBag(); return; }
    if (t.hasAttribute('data-dec')) {
      var i = +t.getAttribute('data-dec');
      if (bag[i].qty > 1) bag[i].qty -= 1; else bag.splice(i, 1);
      save(); renderBag(); return;
    }
    if (t.hasAttribute('data-rm')) { bag.splice(+t.getAttribute('data-rm'), 1); save(); renderBag(); return; }
  });
  overlay.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'coForm') { e.preventDefault(); placeOrder(e.target); }
  });

  /* ---------- reveal on scroll ---------- */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  function reveal() {
    $$('.rv:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  }

  /* ---------- init ---------- */
  renderCompare();
  renderGrid();
  renderBag();
  reveal();
})();
