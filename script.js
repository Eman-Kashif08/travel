document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     DATA: 27 destinations across Europe, Turkey, Japan, Korea…
     ========================================================= */
  const destinations = [
    { country:'France', city:'Paris', region:'Europe', price:1290, rating:4.9, img:'images/paris.jpg', desc:'Seine walks, hidden bistros, and the tower everyone still gasps at.' },
    { country:'Italy', city:'Rome', region:'Europe', price:1190, rating:4.8, img:'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=75', desc:'Ancient ruins, espresso bars, and pasta worth the flight alone.' },
    { country:'Switzerland', city:'Interlaken', region:'Europe', price:1590, rating:4.9, img:'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=75', desc:'Glacier trains, lakeside villages, and peaks that look painted on.' },
    { country:'Spain', city:'Barcelona', region:'Europe', price:1090, rating:4.7, img:'images/country.jpg', desc:'Gaudí architecture, tapas bars, and Mediterranean beaches in one city.' },
    { country:'Greece', city:'Santorini', region:'Europe', price:1340, rating:4.9, img:'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=75', desc:'Whitewashed cliffs, blue domes, and the best sunset in the Aegean.' },
    { country:'Portugal', city:'Lisbon', region:'Europe', price:990, rating:4.6, img:'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=800&q=75', desc:'Tiled streets, tram rides, and pastel de nata at every corner.' },
    { country:'Germany', city:'Berlin', region:'Europe', price:1050, rating:4.6, img:'https://images.unsplash.com/photo-1560930950-5cc20e80e392?auto=format&fit=crop&w=800&q=75', desc:'History-rich streets by day, unmatched nightlife after dark.' },
    { country:'Austria', city:'Vienna', region:'Europe', price:1120, rating:4.7, img:'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=800&q=75', desc:'Imperial palaces, coffeehouse culture, and classical music everywhere.' },
    { country:'Netherlands', city:'Amsterdam', region:'Europe', price:1080, rating:4.7, img:'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=75', desc:'Canal boats, tulip fields nearby, and world-class museums.' },
    { country:'Iceland', city:'Reykjavik', region:'Europe', price:1490, rating:4.8, img:'images/fin;land.jpg', desc:'Northern lights, geothermal lagoons, and dramatic waterfalls.' },
    { country:'Norway', city:'Bergen', region:'Europe', price:1420, rating:4.8, img:'images/denmark.jpg', desc:'Fjords, midnight sun, and colorful wooden harbor houses.' },
    { country:'Croatia', city:'Dubrovnik', region:'Europe', price:1150, rating:4.8, img:' images/sw.jpg', desc:'Medieval walls, island hopping, and clear Adriatic water.' },
    { country:'Czech Republic', city:'Prague', region:'Europe', price:980, rating:4.7, img:'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=75', desc:'Gothic spires, cobbled lanes, and the cheapest great beer in Europe.' },
    { country:'Hungary', city:'Budapest', region:'Europe', price:940, rating:4.6, img:'images/hungry.jpg', desc:'Thermal baths, riverside views, and grand 19th-century architecture.' },
    { country:'Ireland', city:'Dublin', region:'Europe', price:1160, rating:4.6, img:'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=800&q=75', desc:'Cliffside drives, cozy pubs, and green countryside every direction.' },
    { country:'United Kingdom', city:'Edinburgh', region:'Europe', price:1220, rating:4.7, img:'images/uk.jpg', desc:'Castle views, medieval closes, and highland day trips.' },
    { country:'Sweden', city:'Stockholm', region:'Europe', price:1230, rating:4.7, img:'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=800&q=75', desc:'Archipelago ferries, design museums, and a walkable old town.' },
    { country:'Finland', city:'Helsinki', region:'Europe', price:1280, rating:4.6, img:'images/fin.jpg', desc:'Sauna culture, island ferries, and forest right at the city edge.' },
    { country:'Denmark', city:'Copenhagen', region:'Europe', price:1240, rating:4.7, img:'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=800&q=75', desc:'Colorful harbors, world-class dining, and effortless cycling.' },
    { country:'Poland', city:'Krakow', region:'Europe', price:890, rating:4.6, img:'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=800&q=75', desc:'Medieval squares, hearty food, and a history that stays with you.' },
    { country:'Turkey', city:'Cappadocia', region:'Europe', price:780, rating:4.6, img:'images/turkey.jpg', desc:'Balloons over Cappadocia at sunrise, bazaars and coastline by lunch.' },
    { country:'Japan', city:'Tokyo', region:'Asia', price:1690, rating:4.9, img:'    images/japan.jpg', desc:'Neon streets, ancient shrines, and bullet trains that run on time.' },
    { country:'South Korea', city:'Seoul', region:'Asia', price:1450, rating:4.8, img:'images/korea.jpg', desc:'Palace grounds, street food alleys, and a skyline that never sleeps.' },
    { country:'Thailand', city:'Phuket', region:'Asia', price:850, rating:4.7, img:'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=75', desc:'Limestone cliffs, island-hopping boats, and unbeatable street food.' },
    { country:'Indonesia', city:'Bali', region:'Asia', price:899, rating:4.8, img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=75', desc:'Terraced rice paddies, cliffside temples, and the best sunset in the Indian Ocean.' },
    { country:'UAE', city:'Dubai', region:'Middle East', price:1050, rating:4.7, img:'images/dubai.jpg', desc:'Desert dunes by morning, record-breaking skylines by night.' },
    { country:'Maldives', city:'Malé', region:'Asia', price:1790, rating:5.0, img:'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=75', desc:'Overwater villas, house reefs, and water so clear it looks retouched.' },
  ];

  /* =========================================================
     DATA: Featured packages
     ========================================================= */
  const packages = [
    { name:'Bali Highlights & Uluwatu', duration:'7 Days / 6 Nights', price:1149, img:'images/eduardo-rodriguez-7GWTKyvUjag-unsplash.jpg', incl:['Flights & airport transfers','4★ boutique villa','Private guide, 3 excursions'] },
    { name:'Paris City Explorer', duration:'5 Days / 4 Nights', price:1490, img:'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=75', incl:['Central hotel stay','Seine river cruise','Skip-the-line Louvre & Eiffel'] },
    { name:'Alpine Rail Grand Tour', duration:'8 Days / 7 Nights', price:2390, img:'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=75', incl:['Glacier Express seat','Lucerne, Zermatt, Interlaken','All rail passes included'] },
    { name:'Dubai Skyline & Desert Safari', duration:'4 Days / 3 Nights', price:1240, img:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=75', incl:['5★ Downtown hotel','Evening desert safari & BBQ','Burj Khalifa fast-track'] },
    { name:'Maldives Island Escape', duration:'6 Days / 5 Nights', price:2590, img:'images/pic.jpg', incl:['Overwater villa, breakfast daily','Sunset cruise & snorkel trip','Seaplane transfers'] },
    { name:'Turkey: Istanbul to Cappadocia', duration:'6 Days / 5 Nights', price:990, img:'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=75', incl:['Domestic flight included','Sunrise balloon ride','Bosphorus cruise'] },
    { name:'Tokyo & Kyoto Discovery', duration:'8 Days / 7 Nights', price:2190, img:'images/bali.jpg', incl:['Bullet train pass','Shrine & temple tours','Local guide throughout'] },
    { name:'Seoul City Highlights', duration:'5 Days / 4 Nights', price:1390, img:'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=75', incl:['4★ Myeongdong hotel','Palace & market tour','Airport transfers included'] },
    { name:'Greek Islands Sailing', duration:'7 Days / 6 Nights', price:1990, img:'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=75', incl:['Santorini & Mykonos stays','Ferry transfers included','Sunset catamaran cruise'] },
  ];

  const symbols = { USD:'$', EUR:'€', GBP:'£', PKR:'₨' };
  let currentRate = 1, currentSym = '$';

  function fmtPrice(usd){
    return `${currentSym}${Math.round(usd * currentRate).toLocaleString()}`;
  }

  /* ---------- Render Destinations ---------- */
  const destGrid = document.getElementById('destGrid');
  const destList = document.getElementById('destList');

  function renderDestinations(list){
    destGrid.innerHTML = list.map(d => `
      <article class="dest-card" data-price="${d.price}" data-rating="${d.rating}" data-region="${d.region}">
        <div class="dest-img"><img src="${d.img}" alt="${d.city}, ${d.country}" loading="lazy"></div>
        <span class="tag-price">from <b class="price-val" data-usd="${d.price}">${fmtPrice(d.price)}</b></span>
        <div class="dest-body">
          <div class="dest-top"><h3>${d.country}</h3><span class="rating">★ ${d.rating}</span></div>
          <p>${d.desc}</p>
          <button class="link-arrow book-link" data-trip="${d.country} Trip — ${d.city}" data-price="${d.price}">Book ${d.city} →</button>
        </div>
      </article>
    `).join('');
    destGrid.querySelectorAll('.book-link').forEach(btn => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.trip, btn.dataset.price));
    });
  }
  renderDestinations(destinations);
  destList.innerHTML = destinations.map(d => `<option value="${d.country} (${d.city})">`).join('');

  /* ---------- Render Packages ---------- */
  const pkgGrid = document.getElementById('pkgGrid');
  function renderPackages(){
    pkgGrid.innerHTML = packages.map(p => `
      <article class="pkg-card">
        <div class="pkg-img"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="pkg-duration">${p.duration}</span></div>
        <div class="pkg-body">
          <h3>${p.name}</h3>
          <ul class="pkg-incl">${p.incl.map(i => `<li>${i}</li>`).join('')}</ul>
          <div class="pkg-foot">
            <span class="pkg-price"><b class="price-val" data-usd="${p.price}">${fmtPrice(p.price)}</b><small>/person</small></span>
            <button class="btn btn-coral btn-small book-btn" data-trip="${p.name}" data-price="${p.price}">Book Now</button>
          </div>
        </div>
      </article>
    `).join('');
    pkgGrid.querySelectorAll('.book-btn').forEach(btn => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.trip, btn.dataset.price));
    });
  }
  renderPackages();

  /* ---------- Render Partner logos ---------- */
  const partners = ['AeroVista','Nimbus Air','Solmar Hotels','Meridian Cruises','Harbor&Peak Resorts','GlobeTrust Insurance','SkyBridge Airlines','Continental Rail'];
  document.getElementById('partnersRow').innerHTML = [...partners, ...partners].map(p => `<span class="partner-logo">${p}</span>`).join('');

  /* ---------- Page Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 400));

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Scroll progress + sticky header + back to top ---------- */
  const progress = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  function onScroll(){
    const h = document.documentElement;
    progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    header.classList.toggle('scrolled', h.scrollTop > 40);
    backToTop.classList.toggle('show', h.scrollTop > 500);
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  /* ---------- Dark / Light mode ---------- */
  const themeToggle = document.getElementById('themeToggle');
  let currentTheme = 'light';
  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme === 'dark' ? 'dark' : '');
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open'); menuToggle.classList.remove('open');
  }));

  /* ---------- Currency Converter ---------- */
  const currencySwitch = document.getElementById('currencySwitch');
  currencySwitch.addEventListener('change', () => {
    currentRate = parseFloat(currencySwitch.selectedOptions[0].dataset.rate);
    currentSym = symbols[currencySwitch.value];
    document.querySelectorAll('.price-val').forEach(el => {
      const usd = parseFloat(el.dataset.usd);
      el.textContent = fmtPrice(usd);
    });
  });

  /* ---------- Language Switcher (cosmetic demo) ---------- */
  const langSwitch = document.getElementById('langSwitch');
  const langStrings = {
    en:{ explore:'Explore Tours', book:'Book a Ticket' },
    ur:{ explore:'ٹورز دیکھیں', book:'ٹکٹ بک کریں' },
    fr:{ explore:'Découvrir', book:'Réserver' },
    es:{ explore:'Explorar Tours', book:'Reservar' }
  };
  langSwitch.addEventListener('change', () => {
    const s = langStrings[langSwitch.value] || langStrings.en;
    document.querySelectorAll('.hero-actions .btn-outline-light').forEach(b => b.textContent = s.explore);
    document.querySelectorAll('.hero-actions .btn-coral').forEach(b => b.textContent = s.book);
  });

  /* ---------- Hero Carousel ---------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dotsWrap = document.querySelector('.hero-dots');
  let current = 0;
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('span');
  function goToSlide(i){
    slides[current].classList.remove('active'); dots[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active'); dots[current].classList.add('active');
  }
  document.querySelector('.hero-arrow-next').addEventListener('click', () => goToSlide(current + 1));
  document.querySelector('.hero-arrow-prev').addEventListener('click', () => goToSlide(current - 1));
  setInterval(() => goToSlide(current + 1), 6000);

  /* ---------- Hero Search -> opens booking modal (ticket booking flow) ---------- */
  document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = document.getElementById('destInput').value || 'Your Destination';
    const date = document.getElementById('dateInput').value;
    const guests = document.getElementById('guestsInput').value;
    openBookingModal(`Ticket Search — ${dest}`, null, { date, guests });
  });

  /* ---------- Destination filter + sort ---------- */
  const destFilter = document.getElementById('destFilter');
  const regionFilter = document.getElementById('regionFilter');
  const destSort = document.getElementById('destSort');

  function applyDestControls(){
    let list = destinations.filter(d => {
      const term = destFilter.value.trim().toLowerCase();
      const matchesTerm = (d.country + ' ' + d.city).toLowerCase().includes(term);
      const matchesRegion = regionFilter.value === 'all' || d.region === regionFilter.value;
      return matchesTerm && matchesRegion;
    });
    const sortVal = destSort.value;
    if (sortVal === 'price-asc') list = [...list].sort((a,b) => a.price - b.price);
    if (sortVal === 'price-desc') list = [...list].sort((a,b) => b.price - a.price);
    if (sortVal === 'rating') list = [...list].sort((a,b) => b.rating - a.rating);
    renderDestinations(list);
  }
  destFilter.addEventListener('input', applyDestControls);
  regionFilter.addEventListener('change', applyDestControls);
  destSort.addEventListener('change', applyDestControls);

  /* ---------- Animated Counters ---------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 80));
        const tick = () => { cur = Math.min(target, cur + step); el.textContent = cur.toLocaleString(); if (cur < target) requestAnimationFrame(tick); };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold:0.4 });
  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll('.section, .why-card, .service-card, .pkg-card, .blog-card').forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); } });
  }, { threshold:0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Countdown Timer ---------- */
  const countdownTarget = new Date();
  countdownTarget.setDate(countdownTarget.getDate() + 3);
  countdownTarget.setHours(23, 59, 59, 0);
  function updateCountdown(){
    const diff = countdownTarget - new Date();
    if (diff <= 0) return;
    document.getElementById('cd-days').textContent = String(Math.floor(diff / 86400000)).padStart(2,'0');
    document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
    document.getElementById('cd-mins').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
    document.getElementById('cd-secs').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
  document.getElementById('claimOfferBtn').addEventListener('click', () => openBookingModal('20% Off European Ticket Offer', null));

  /* ---------- Testimonials slider ---------- */
  const testiTrack = document.getElementById('testiTrack');
  const testiCards = testiTrack.children;
  const testiDotsWrap = document.getElementById('testiDots');
  Array.from(testiCards).forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => testiTrack.scrollTo({ left: testiCards[i].offsetLeft - testiTrack.offsetLeft, behavior:'smooth' }));
    testiDotsWrap.appendChild(dot);
  });
  const testiDots = testiDotsWrap.querySelectorAll('span');
  testiTrack.addEventListener('scroll', () => {
    const index = Math.round(testiTrack.scrollLeft / testiTrack.clientWidth);
    testiDots.forEach((d,i) => d.classList.toggle('active', i === index));
  }, { passive:true });

  /* ---------- Gallery Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  document.querySelectorAll('.masonry img, .social-tile img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src.replace('w=500','w=1400').replace('w=400','w=1400');
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  /* ---------- Pakistan Offices Map ---------- */
  const mapInfo = document.getElementById('mapInfo');
  document.querySelectorAll('.map-pin').forEach(pin => {
    pin.addEventListener('click', () => { mapInfo.textContent = pin.dataset.info; });
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.acc-item').forEach(item => {
    const trigger = item.querySelector('.acc-trigger');
    const panel = item.querySelector('.acc-panel');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(open => { open.classList.remove('open'); open.querySelector('.acc-panel').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); panel.style.maxHeight = panel.scrollHeight + 'px'; }
    });
  });

  /* ---------- Contact Form ---------- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('contactNote').textContent = "Thanks! Your message has been sent — we'll reply within one business day.";
    e.target.reset();
  });

  /* ---------- Newsletter Form ---------- */
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletterNote').textContent = "You're subscribed! Watch your inbox for fresh fares.";
    e.target.reset();
  });

  /* ---------- Booking Form Modal ---------- */
  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const modalPkgName = document.getElementById('modalPkgName');
  const modalPkgPrice = document.getElementById('modalPkgPrice');

  window.openBookingModal = function(tripName, price, prefill = {}){
    bookingForm.classList.remove('hide');
    bookingSuccess.classList.remove('show');
    bookingForm.reset();
    modalPkgName.textContent = tripName || 'Book Your Trip';
    modalPkgPrice.textContent = price ? `Estimated from ${fmtPrice(price)} per person` : '';
    if (prefill.date) document.getElementById('bDate').value = prefill.date;
    if (prefill.guests) {
      const num = parseInt(prefill.guests, 10) || 1;
      const guestsSelect = document.getElementById('bGuests');
      guestsSelect.value = num >= 5 ? '5+' : String(num);
    }
    bookingModal.dataset.trip = tripName || '';
    bookingModal.classList.add('open');
  };

  document.querySelectorAll('.book-btn, .book-link').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.trip, btn.dataset.price));
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ref = 'ZT-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('bookingRef').textContent = ref;
    document.getElementById('bookingSuccessTrip').textContent = bookingModal.dataset.trip || 'your trip';
    bookingForm.classList.add('hide');
    bookingSuccess.classList.add('show');
  });

  document.getElementById('bookAnotherBtn').addEventListener('click', () => bookingModal.classList.remove('open'));
  document.getElementById('modalClose').addEventListener('click', () => bookingModal.classList.remove('open'));
  bookingModal.addEventListener('click', (e) => { if (e.target === bookingModal) bookingModal.classList.remove('open'); });

  /* ---------- Live Chat Widget ---------- */
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  chatToggle.addEventListener('click', () => chatPanel.classList.toggle('open'));
  document.getElementById('chatClose').addEventListener('click', () => chatPanel.classList.remove('open'));
  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    if (!input.value.trim()) return;
    const body = document.querySelector('.chat-body');
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user'; userMsg.textContent = input.value;
    body.appendChild(userMsg); input.value = ''; body.scrollTop = body.scrollHeight;
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-msg bot';
      botMsg.textContent = 'Thanks for reaching out! A travel consultant will jump in shortly — feel free to browse destinations and packages above in the meantime.';
      body.appendChild(botMsg); body.scrollTop = body.scrollHeight;
    }, 700);
  });

  /* ---------- Live Weather (simulated) ---------- */
  const weatherData = { Paris:'⛅ 19°C', Tokyo:'🌤️ 22°C', Seoul:'🌤️ 20°C', Istanbul:'☀️ 24°C', Dubai:'☀️ 38°C', Lahore:'☀️ 33°C' };
  const weatherCity = document.getElementById('weatherCity');
  const weatherResult = document.getElementById('weatherResult');
  weatherCity.addEventListener('change', () => { weatherResult.textContent = weatherData[weatherCity.value] || '—'; });

});