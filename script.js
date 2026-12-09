document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const dropdown = document.getElementById('perfumeDropdown');
  const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
  const searchToggle = document.getElementById('searchToggle');
  const searchDrawer = document.getElementById('searchDrawer');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const cartCountEl = document.getElementById('cartCount');
  const toastEl = document.getElementById('toastMsg');

  let cartCount = 0;

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  // 1. Scroll paytida Header fonini o'zgartirish
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  });

  // 2. Navbar Dropdown menyusi
  dropdownToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    dropdownToggle.setAttribute('aria-expanded', isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
      dropdownToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Aktiv havolani belgilash
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-links a').forEach((el) => el.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // 3. Animatsiyali Qidiruv paneli va jonli filtrlash
  searchToggle.addEventListener('click', () => {
    const isOpen = searchDrawer.classList.toggle('open');
    searchToggle.setAttribute('aria-expanded', isOpen);
    searchDrawer.setAttribute('aria-hidden', !isOpen);
    if (isOpen) {
      setTimeout(() => searchInput.focus(), 180);
    }
  });

  searchClose.addEventListener('click', () => {
    searchDrawer.classList.remove('open');
    searchToggle.setAttribute('aria-expanded', 'false');
    searchDrawer.setAttribute('aria-hidden', 'true');
    searchInput.value = '';
    document.querySelectorAll('.perfume-card').forEach((card) => {
      card.style.display = '';
    });
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.perfume-card').forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });

  // 4. Savatcha va Batafsil tugmalari
  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount += 1;
      cartCountEl.textContent = cartCount;
      const dict = translations[currentLang];
      showToast(dict.toastCart(btn.dataset.name));
    });
  });

  document.querySelectorAll('.quick-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dict = translations[currentLang];
      showToast(dict.toastDetails(btn.dataset.title));
    });
  });

  // 5. Parfume Karusel Boshqaruvi (4 ta slayd)
  const carouselData = {
    uz: [
      {
        tag: 'LIMITED EDITION',
        title: 'Numen Noir',
        desc: 'Tungi sahro shabadasi va qimmatbaho ud essensiyasidan ilhomlangan chuqur va jozibador kompozitsiya.',
        price: '$210'
      },
      {
        tag: 'GOLDEN SERIES',
        title: 'Sahara Gold',
        desc: 'Quyosh botishidagi oltin qumlar va iliq amber-vanil notalarining hashamatli uyg‘unligi.',
        price: '$195'
      },
      {
        tag: 'FLORAL VELVET',
        title: 'Rose Damascena',
        desc: 'Damashq atirguli, pushti murch va oq mushk bilan boyitilgan nozik va unutilmas ifor.',
        price: '$175'
      },
      {
        tag: 'ROYAL RESERVE',
        title: 'Oud Imperial',
        desc: 'Noyob sharqona daraxt smolasi va za’faron uyg‘unligidagi uzoq saqlanuvchi eksklyuziv parfyum.',
        price: '$230'
      }
    ],
    en: [
      {
        tag: 'LIMITED EDITION',
        title: 'Numen Noir',
        desc: 'A deep, captivating composition inspired by desert night breezes and rare agarwood essence.',
        price: '$210'
      },
      {
        tag: 'GOLDEN SERIES',
        title: 'Sahara Gold',
        desc: 'A luxurious harmony of sunset golden dunes and warm amber-vanilla accords.',
        price: '$195'
      },
      {
        tag: 'FLORAL VELVET',
        title: 'Rose Damascena',
        desc: 'A delicate, unforgettable scent enriched with Damask rose, pink pepper, and white musk.',
        price: '$175'
      },
      {
        tag: 'ROYAL RESERVE',
        title: 'Oud Imperial',
        desc: 'An exclusive long-lasting fragrance blending precious oriental resin and saffron.',
        price: '$230'
      }
    ],
    ru: [
      {
        tag: 'LIMITED EDITION',
        title: 'Numen Noir',
        desc: 'Глубокая и притягательная композиция, вдохновлённая ночным бризом пустыни и редким удом.',
        price: '$210'
      },
      {
        tag: 'GOLDEN SERIES',
        title: 'Sahara Gold',
        desc: 'Роскошная гармония золотых дюн на закате и тёплых амброво-ванильных аккордов.',
        price: '$195'
      },
      {
        tag: 'FLORAL VELVET',
        title: 'Rose Damascena',
        desc: 'Нежный и незабываемый аромат с нотами дамасской розы, розового перца и белого мускуса.',
        price: '$175'
      },
      {
        tag: 'ROYAL RESERVE',
        title: 'Oud Imperial',
        desc: 'Эксклюзивный стойкий парфюм с сочетанием восточных смол и благородного шафрана.',
        price: '$230'
      }
    ]
  };

  let slideIdx = 0;
  const slideImages = document.querySelectorAll('.carousel-slide-img');
  const slideDots = document.querySelectorAll('.c-dot');
  const cDetails = document.getElementById('carouselDetails');
  const cTag = document.getElementById('carouselTag');
  const cTitle = document.getElementById('carouselTitle');
  const cDesc = document.getElementById('carouselDesc');
  const cPrice = document.getElementById('carouselPrice');
  const cBuyBtn = document.getElementById('carouselBuyBtn');
  const cCurrent = document.getElementById('carouselCurrent');

  function updateCarousel(newIndex, animate = true) {
    const list = carouselData[currentLang];
    slideIdx = (newIndex + list.length) % list.length;
    const item = list[slideIdx];

    slideImages.forEach((img, i) => img.classList.toggle('active', i === slideIdx));
    slideDots.forEach((dot, i) => dot.classList.toggle('active', i === slideIdx));
    cCurrent.textContent = String(slideIdx + 1).padStart(2, '0');

    if (animate) {
      cDetails.classList.add('switching');
      setTimeout(() => {
        cTag.textContent = item.tag;
        cTitle.textContent = item.title;
        cDesc.textContent = item.desc;
        cPrice.textContent = item.price;
        cBuyBtn.dataset.name = item.title;
        cDetails.classList.remove('switching');
      }, 180);
    } else {
      cTag.textContent = item.tag;
      cTitle.textContent = item.title;
      cDesc.textContent = item.desc;
      cPrice.textContent = item.price;
      cBuyBtn.dataset.name = item.title;
    }
  }

  document.getElementById('carouselPrev').addEventListener('click', () => updateCarousel(slideIdx - 1));
  document.getElementById('carouselNext').addEventListener('click', () => updateCarousel(slideIdx + 1));
  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => updateCarousel(Number(dot.dataset.slide)));
  });

  // 6. Scroll Reveal Box Animatsiyasi (IntersectionObserver)
  const revealBoxes = document.querySelectorAll('.reveal-box');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.12 }
  );
  revealBoxes.forEach((box) => observer.observe(box));

  // 7. Footer Obuna formasi
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const dict = translations[currentLang];
    if (!email || !email.includes('@')) {
      showToast(dict.toastEmailError);
      newsletterEmail.focus();
      return;
    }
    showToast(dict.toastEmailOk(email));
    newsletterForm.reset();
  });

  // 8. Tilni almashtirish tizimi (UZ | EN | RU)
  const translations = {
    uz: {
      nav_home: 'Bosh sahifa',
      nav_types: 'Atir turlari',
      type_oud: 'Oud & Sharqona',
      type_floral: 'Gullik & Nafis',
      type_woody: 'Yog‘ochli & Amber',
      type_unisex: 'Unisex Kolleksiya',
      nav_reviews: 'Fikrlar',
      nav_collection: 'Kolleksiya',
      nav_contact: 'Aloqa',
      searchPlaceholder: 'Atir nomini yoki iforini qidiring...',
      emailPlaceholder: 'Email pochtangiz...',
      hero_badge: 'EXCLUSIVE FRAGRANCE HOUSE',
      hero_heading: 'Oltin Sahro Ifori',
      hero_desc: 'Issiq amber, noyob ud yog‘ochi va nozik gullar uyg‘unligida yaratilgan mualliflik parfyumlari kolleksiyasi.',
      btn_explore: 'Kolleksiyani ko‘rish',
      btn_discover: 'Top atirlar',
      sec_types_title: 'Atirlar Turi',
      card1_desc: 'Qora ud yog‘ochi, tutunli ladan va iliq amber notalari bilan uzoq saqlanuvchi kechki ifor.',
      card2_desc: 'Madagaskar vanili, za’faron va baxmal mushk uyg‘unligidagi nafis va iliq shleyf.',
      card3_desc: 'Oq sandal daraxti, kardamon va bergamotning kunduzgi sokin va jozibador uyg‘unligi.',
      btn_details: 'Batafsil',
      sec_carousel_title: 'Maxsus Parfume Kolleksiyasi',
      btn_buy: 'Savatchaga qo‘shish',
      sec_reviews_title: 'Mijozlar Fikri',
      rev1_text: '“Numen Noir ifori kun bo‘yi saqlanib turadi. Qadoqlanishi ham juda hashamatli, sovg‘a uchun eng zo‘r tanlov.”',
      rev2_text: '“Ombre Nomade Royal menga juda yoqdi. Yog‘ochli va amber notalari o‘ta did bilan uyg‘unlashtirilgan.”',
      rev3_text: '“Amber Velours kundalik foydalanish uchun nihoyatda mayin va yoqimli. Yetkazib berish ham juda tez bo‘ldi.”',
      rev4_text: '“Santal Dune unisex atirini oldim — ham ishxonada, ham kechki uchrashuvlarda o‘ziga xos taassurot qoldiradi.”',
      footer_about: 'Sharqona hashamat va zamonaviy parfyumeriya san’ati uyg‘unligi. Har bir tomchida o‘ziga xos xarakter.',
      footer_links_title: 'Tezkor havolalar',
      footer_news_title: 'Yangiliklarga obuna bo‘ling',
      footer_news_desc: 'Yangi kolleksiyalar va maxsus takliflardan birinchi bo‘lib xabardor bo‘ling.',
      btn_subscribe: 'Yuborish',
      footer_copy: '© 2026 Parfume. Barcha huquqlar himoyalangan.',
      toastLang: 'Til O‘ZBEK tiliga o‘zgartirildi',
      toastCart: (name) => `"${name}" savatchaga qo‘shildi!`,
      toastDetails: (name) => `${name} — 100% original parfyum essensiyasi.`,
      toastEmailError: 'Iltimos, to‘g‘ri email manzil kiriting!',
      toastEmailOk: (email) => `"${email}" obuna ro‘yxatiga qo‘shildi!`
    },
    en: {
      nav_home: 'Home',
      nav_types: 'Perfume Types',
      type_oud: 'Oud & Oriental',
      type_floral: 'Floral & Delicate',
      type_woody: 'Woody & Amber',
      type_unisex: 'Unisex Collection',
      nav_reviews: 'Reviews',
      nav_collection: 'Collection',
      nav_contact: 'Contact',
      searchPlaceholder: 'Search perfume name or notes...',
      emailPlaceholder: 'Your email address...',
      hero_badge: 'EXCLUSIVE FRAGRANCE HOUSE',
      hero_heading: 'Golden Desert Essence',
      hero_desc: 'An artisanal collection of luxury fragrances crafted from warm amber, rare agarwood, and delicate florals.',
      btn_explore: 'Explore Collection',
      btn_discover: 'Signature Scents',
      sec_types_title: 'Perfume Types',
      card1_desc: 'Long-lasting evening scent blending dark agarwood, smoky incense, and warm amber notes.',
      card2_desc: 'Refined, velvety sillage crafted from Madagascar vanilla, saffron, and soft musk.',
      card3_desc: 'A serene daytime harmony of white sandalwood, cardamom, and fresh bergamot.',
      btn_details: 'Details',
      sec_carousel_title: 'Signature Parfume Collection',
      btn_buy: 'Add to Bag',
      sec_reviews_title: 'Customer Reviews',
      rev1_text: '“Numen Noir lasts all day long. The bottle and packaging feel truly luxurious — a wonderful gift choice.”',
      rev2_text: '“I loved Ombre Nomade Royal. The woody and amber notes are balanced with remarkable taste.”',
      rev3_text: '“Amber Velours is remarkably soft and pleasant for daily wear, and delivery was super fast.”',
      rev4_text: '“Bought the unisex Santal Dune — leaves a refined impression both at the office and evening events.”',
      footer_about: 'Where oriental luxury meets modern perfumery. Distinct character in every single drop.',
      footer_links_title: 'Quick Links',
      footer_news_title: 'Subscribe for Updates',
      footer_news_desc: 'Be the first to discover new releases and exclusive private offers.',
      btn_subscribe: 'Subscribe',
      footer_copy: '© 2026 Parfume. All rights reserved.',
      toastLang: 'Language switched to ENGLISH',
      toastCart: (name) => `"${name}" added to your bag!`,
      toastDetails: (name) => `${name} — 100% authentic extrait de parfum.`,
      toastEmailError: 'Please enter a valid email address!',
      toastEmailOk: (email) => `"${email}" subscribed successfully!`
    },
    ru: {
      nav_home: 'Главная',
      nav_types: 'Виды ароматов',
      type_oud: 'Уд и Восток',
      type_floral: 'Цветочные',
      type_woody: 'Древесные и Амбра',
      type_unisex: 'Унисекс коллекция',
      nav_reviews: 'Отзывы',
      nav_collection: 'Коллекция',
      nav_contact: 'Контакты',
      searchPlaceholder: 'Поиск по названию или нотам...',
      emailPlaceholder: 'Ваш email адрес...',
      hero_badge: 'EXCLUSIVE FRAGRANCE HOUSE',
      hero_heading: 'Аромат Золотой Пустыни',
      hero_desc: 'Авторская коллекция парфюмерии, созданная из тёплой амбры, редкого уда и тонких цветочных аккордов.',
      btn_explore: 'Смотреть коллекцию',
      btn_discover: 'Топ ароматы',
      sec_types_title: 'Виды Ароматов',
      card1_desc: 'Стойкий вечерний аромат с нотами чёрного уда, дымного ладана и тёплой амбры.',
      card2_desc: 'Утончённый бархатный шлейф из мадагаскарской ванили, шафрана и нежного мускуса.',
      card3_desc: 'Спокойная дневная гармония белого сандала, кардамона и свежего бергамота.',
      btn_details: 'Подробнее',
      sec_carousel_title: 'Эксклюзивная Коллекция Parfume',
      btn_buy: 'В корзину',
      sec_reviews_title: 'Отзывы Клиентов',
      rev1_text: '«Аромат Numen Noir держится весь день. Упаковка выглядит по-настоящему роскошно — идеальный подарок.»',
      rev2_text: '«Ombre Nomade Royal очень понравился. Древесные и амбровые ноты сбалансированы безупречно.»',
      rev3_text: '«Amber Velours невероятно мягкий и приятный на каждый день, а доставка была очень быстрой.»',
      rev4_text: '«Взял унисекс Santal Dune — производит особое впечатление и в офисе, и на вечерних встречах.»',
      footer_about: 'Гармония восточной роскоши и современного парфюмерного искусства. Характер в каждой капле.',
      footer_links_title: 'Быстрые ссылки',
      footer_news_title: 'Подпишитесь на новости',
      footer_news_desc: 'Узнавайте первыми о новых коллекциях и закрытых предложениях.',
      btn_subscribe: 'Отправить',
      footer_copy: '© 2026 Parfume. Все права защищены.',
      toastLang: 'Язык изменён на РУССКИЙ',
      toastCart: (name) => `«${name}» добавлен в корзину!`,
      toastDetails: (name) => `${name} — 100% оригинальная парфюмерная эссенция.`,
      toastEmailError: 'Пожалуйста, введите корректный email!',
      toastEmailOk: (email) => `«${email}» добавлен в рассылку!`
    }
  };

  let currentLang = localStorage.getItem('parfume_lang') || 'uz';
  const langButtons = document.querySelectorAll('.lang-icon-btn');

  function setLanguage(lang, notify = false) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('parfume_lang', lang);
    document.documentElement.lang = lang;

    langButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.lang === lang));

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    searchInput.placeholder = dict.searchPlaceholder;
    newsletterEmail.placeholder = dict.emailPlaceholder;
    updateCarousel(slideIdx, false);

    if (notify) {
      showToast(dict.toastLang);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang, true));
  });

  setLanguage(currentLang, false);
});