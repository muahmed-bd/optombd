/**
 * OptomBD Module: Common & Important Eye Diseases Viewer
 * File: js/common-diseases.js
 * কাজ: ১) রোগের কার্ড তালিকা থেকে যেকোনো রোগ সিলেক্ট করার সুযোগ দেয়।
 *      ২) সিলেক্ট করলে অ্যানাটমির মতো ফুল-স্ক্রিন ভিউতে ছবি দেখায়;
 *         ডানপাশে নাম ও এক বাক্যের বর্ণনা স্থির থাকে এবং ছবি বদলানো যায়।
 */

(function (window) {
  'use strict';

  const DOCTOR_PHOTO_PATH = 'assets/others/mohiuahmed.png';
  const DOCTOR_SUBTITLE = 'Diploma in Optometry & Low Vision';

  function getDiseaseIconSvg(id) {
    switch (id) {
      case 'conjunctivitis':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<path d="M6 32 C16 17, 48 17, 58 32 C48 47, 16 47, 6 32 Z" fill="#ffffff" stroke="#e11d48" stroke-width="3.2"/>' +
            '<circle cx="32" cy="32" r="11" fill="#38bdf8" stroke="#0284c7" stroke-width="2.2"/>' +
            '<circle cx="32" cy="32" r="5" fill="#0f172a"/>' +
            '<circle cx="29" cy="29" r="2" fill="#ffffff"/>' +
          '</svg>'
        );
      case 'dry-eye':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<path d="M32 10 C32 10, 15 30, 15 41 C15 50.4, 22.6 58, 32 58 C41.4 58, 49 50.4, 49 41 C49 30, 32 10, 32 10 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' +
            '<path d="M24 42 C24 46.5, 27.6 50, 32 50" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'cataract':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<circle cx="32" cy="32" r="21" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>' +
            '<circle cx="32" cy="32" r="12" fill="#cbd5e1" opacity="0.9"/>' +
            '<circle cx="28" cy="28" r="5" fill="#ffffff" opacity="0.85"/>' +
          '</svg>'
        );
      case 'glaucoma':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<circle cx="25" cy="32" r="15" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
            '<circle cx="25" cy="32" r="6" fill="#0369a1"/>' +
            '<path d="M40 32 C46 32, 47 23, 55 23" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' +
            '<path d="M40 36 C46 36, 47 43, 55 43" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'diabetic-retinopathy':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<circle cx="32" cy="32" r="21" fill="#fff1f2" stroke="#e11d48" stroke-width="3"/>' +
            '<path d="M16 32 Q26 20 35 32 T50 28" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>' +
            '<path d="M20 42 Q31 32 42 42" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/>' +
            '<circle cx="38" cy="25" r="3" fill="#be123c"/>' +
          '</svg>'
        );
      case 'pterygium':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<path d="M6 32 C16 17, 48 17, 58 32 C48 47, 16 47, 6 32 Z" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>' +
            '<circle cx="38" cy="32" r="9" fill="#38bdf8"/>' +
            '<path d="M8 32 L34 25 L34 39 Z" fill="#fda4af" opacity="0.85"/>' +
          '</svg>'
        );
      case 'stye':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<path d="M10 34 C18 20, 46 20, 54 34" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>' +
            '<path d="M12 36 C20 46, 44 46, 52 36" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
            '<circle cx="32" cy="24" r="8" fill="#fecdd3" stroke="#e11d48" stroke-width="2.6"/>' +
          '</svg>'
        );
      case 'keratoconus':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<path d="M12 44 C16 26, 26 14, 32 14 C38 14, 48 26, 52 44" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>' +
            '<line x1="12" y1="44" x2="52" y2="44" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'corneal-ulcer':
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<circle cx="32" cy="32" r="21" fill="#f8fafc" stroke="#0284c7" stroke-width="3"/>' +
            '<circle cx="32" cy="32" r="10" fill="#e2e8f0"/>' +
            '<circle cx="35" cy="29" r="5" fill="#fef08a" stroke="#eab308" stroke-width="2.2"/>' +
          '</svg>'
        );
      case 'amd':
      default:
        return (
          '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">' +
            '<circle cx="32" cy="32" r="21" fill="#f0fdf4" stroke="#0d9488" stroke-width="3"/>' +
            '<circle cx="32" cy="32" r="12" fill="none" stroke="#14b8a6" stroke-width="2.5"/>' +
            '<circle cx="32" cy="32" r="5" fill="#f59e0b"/>' +
          '</svg>'
        );
    }
  }

  const COMMON_DISEASES = [
    {
      id: 'conjunctivitis',
      name: 'Conjunctivitis',
      shortName: '',
      description: 'চোখের কনজাঙ্কটিভার প্রদাহ, যা সাধারণত লালচে ভাব, খচখচে অনুভূতি বা ডিসচার্জের সাথে দেখা যায়।',
      images: [
        'assets/diseases/conjunctivitis/conjunctivitis-01.jpg',
        'assets/diseases/conjunctivitis/conjunctivitis-02.jpg'
      ]
    },
    {
      id: 'dry-eye',
      name: 'Dry Eye Syndrome',
      shortName: 'DES',
      description: 'অশ্রুস্তরের পরিমাণ বা গুণগত মান কমে যাওয়ায় চোখে জ্বালাপোড়া, শুষ্কতা ও ঝাপসা ভাব দেখা দেয়।',
      images: [
        'assets/diseases/dry-eye/dry-eye-01.jpg',
        'assets/diseases/dry-eye/dry-eye-02.jpg'
      ]
    },
    {
      id: 'cataract',
      name: 'Cataract',
      shortName: '',
      description: 'চোখের স্বাভাবিক লেন্স ঘোলা হয়ে যাওয়ায় দৃষ্টি ক্রমশ ঝাপসা ও অনুজ্জ্বল হয়ে ওঠে।',
      images: [
        'assets/diseases/cataract/cataract-01.jpg',
        'assets/diseases/cataract/cataract-02.jpg'
      ]
    },
    {
      id: 'glaucoma',
      name: 'Glaucoma',
      shortName: '',
      description: 'সাধারণত ইন্ট্রাওকুলার প্রেশার ও অপটিক নার্ভের ক্ষতির সাথে যুক্ত একটি অবস্থা, যা পেরিফেরাল ভিশনকে প্রভাবিত করতে পারে।',
      images: [
        'assets/diseases/glaucoma/glaucoma-01.jpg',
        'assets/diseases/glaucoma/glaucoma-02.jpg'
      ]
    },
    {
      id: 'diabetic-retinopathy',
      name: 'Diabetic Retinopathy',
      shortName: 'DR',
      description: 'অনিয়ন্ত্রিত ডায়াবেটিসের প্রভাবে রেটিনার ক্ষুদ্র রক্তনালির পরিবর্তনের ফলে দৃষ্টিশক্তি ক্ষতিগ্রস্ত হতে পারে।',
      images: [
        'assets/diseases/diabetic-retinopathy/diabetic-retinopathy-01.jpg',
        'assets/diseases/diabetic-retinopathy/diabetic-retinopathy-02.jpg'
      ]
    },
    {
      id: 'pterygium',
      name: 'Pterygium',
      shortName: '',
      description: 'কনজাঙ্কটিভা থেকে ত্রিভুজাকৃতির টিস্যু বেড়ে কর্নিয়ার দিকে অগ্রসর হওয়ার একটি দৃশ্যমান অবস্থা।',
      images: [
        'assets/diseases/pterygium/pterygium-01.jpg',
        'assets/diseases/pterygium/pterygium-02.jpg'
      ]
    },
    {
      id: 'stye',
      name: 'Hordeolum',
      shortName: 'Stye',
      description: 'চোখের পাতার গ্রন্থির তীব্র প্রদাহ বা সংক্রমণের কারণে পাতায় বেদনাদায়ক ফোলা বা গুটি তৈরি হতে পারে।',
      images: [
        'assets/diseases/stye/stye-01.jpg',
        'assets/diseases/stye/stye-02.jpg'
      ]
    },
    {
      id: 'keratoconus',
      name: 'Keratoconus',
      shortName: 'KC',
      description: 'কর্নিয়া পাতলা হয়ে শঙ্কুর মতো বেঁকে যাওয়ায় অনিয়মিত অ্যাস্টিগমেটিজম ও দৃষ্টি বিকৃতি দেখা দেয়।',
      images: [
        'assets/diseases/keratoconus/keratoconus-01.jpg',
        'assets/diseases/keratoconus/keratoconus-02.jpg'
      ]
    },
    {
      id: 'corneal-ulcer',
      name: 'Corneal Ulcer',
      shortName: '',
      description: 'কর্নিয়ার উপরিভাগে টিস্যু ক্ষয় বা ঘা সৃষ্টি হওয়া একটি সংবেদনশীল ও জরুরি মূল্যায়নযোগ্য অবস্থা।',
      images: [
        'assets/diseases/corneal-ulcer/corneal-ulcer-01.jpg',
        'assets/diseases/corneal-ulcer/corneal-ulcer-02.jpg'
      ]
    },
    {
      id: 'amd',
      name: 'Macular Degeneration',
      shortName: 'AMD',
      description: 'রেটিনার ম্যাকুলার পরিবর্তনের কারণে কেন্দ্রীয় বা সরাসরি সামনের দৃষ্টিশক্তি ঝাপসা হয়ে যেতে পারে।',
      images: [
        'assets/diseases/amd/amd-01.jpg',
        'assets/diseases/amd/amd-02.jpg'
      ]
    }
  ];

  // 'list' = রোগের কার্ড তালিকা, 'detail' = অ্যানাটমির মতো ফুল-স্ক্রিন স্লাইডার ভিউ
  let mode = 'list';
  let activeIndex = 0;
  let imageIndex = 0;
  let lastContainer = null;
  let lastOnBack = null;

  function getGridColumns(containerEl) {
    const grid = containerEl && containerEl.querySelector('#diseases-card-grid');
    if (!grid) return 1;
    const cards = Array.from(grid.querySelectorAll('.disease-select-card'));
    if (cards.length <= 1) return 1;

    const firstTop = cards[0].offsetTop;
    let cols = 0;
    for (let i = 0; i < cards.length; i++) {
      if (Math.abs(cards[i].offsetTop - firstTop) <= 4) {
        cols++;
      } else {
        break;
      }
    }
    return cols > 0 ? cols : 1;
  }

  function moveCardSelection(delta, container, onBackToMenu) {
    const total = COMMON_DISEASES.length;
    if (total === 0) return;

    activeIndex = (activeIndex + delta + total) % total;
    renderCardsGridView(container || lastContainer, onBackToMenu || lastOnBack);
  }

  function renderDiseasesPage(container, onBackToMenu) {
    lastContainer = container;
    lastOnBack = onBackToMenu;

    if (mode === 'detail') {
      renderFullDetailView(container, onBackToMenu);
    } else {
      renderCardsGridView(container, onBackToMenu);
    }
  }

  // ১. ফাইনাল কার্ড ভিউ: বামে পুরো বক্স জুড়ে ফেড-বটম ছবি ও নিচে নাম-যোগ্যতা, ডানে নরম ইলিশনযুক্ত স্কয়ার কার্ড
  function renderCardsGridView(container, onBackToMenu) {
    let cardsHtml = '';
    for (let i = 0; i < COMMON_DISEASES.length; i++) {
      const item = COMMON_DISEASES[i];
      const isSelected = i === activeIndex;
      const shortBadge = item.shortName
        ? '<span style="display:block; font-size:0.78rem; font-weight:600; color:#64748b; margin-top:3px;">(' + item.shortName + ')</span>'
        : '';

      const softIllusionBg = isSelected
        ? 'radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.96) 0%, rgba(240, 249, 255, 0.9) 55%, rgba(224, 242, 254, 0.85) 100%)'
        : 'radial-gradient(circle at 20% 16%, rgba(255, 255, 255, 0.92) 0%, rgba(241, 245, 249, 0.82) 52%, rgba(226, 232, 240, 0.72) 100%)';

      cardsHtml +=
        '<button type="button" class="disease-select-card" data-disease-index="' + i + '" ' +
          'style="position:relative; aspect-ratio:1 / 1; width:100%; text-align:center; ' +
          'background:' + softIllusionBg + '; ' +
          'color:#0f172a; border:1px solid ' + (isSelected ? '#7dd3fc' : 'rgba(255, 255, 255, 0.92)') + '; ' +
          'border-radius:16px; padding:14px 10px; cursor:pointer; overflow:hidden; ' +
          'display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; ' +
          'box-shadow:' + (isSelected
            ? '0 12px 26px rgba(2, 132, 199, 0.16), 0 0 0 2px rgba(56, 189, 248, 0.35)'
            : '0 8px 20px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)') + '; ' +
          'transform:' + (isSelected ? 'translateY(-2px)' : 'none') + '; transition:all 0.14s ease; outline:none;">' +
          '<span style="position:relative; z-index:2; display:inline-flex; align-items:center; justify-content:center; width:54px; height:54px; border-radius:14px; background:rgba(255,255,255,0.75); box-shadow:inset 0 0 0 1px rgba(203,213,225,0.75); flex-shrink:0;">' +
            getDiseaseIconSvg(item.id) +
          '</span>' +
          '<span style="position:relative; z-index:2; display:block; line-height:1.22; max-width:100%;">' +
            '<strong style="display:block; font-size:1.02rem; font-weight:700; color:#0f172a; word-break:break-word;">' + item.name + '</strong>' +
            shortBadge +
          '</span>' +
        '</button>';
    }

    container.innerHTML =
      '<div style="position:relative; width:100%; min-height:100vh; ' +
        'background:linear-gradient(135deg, #f8fafc 0%, #e0f2fe 58%, #bae6fd 100%); ' +
        'color:#0f172a; padding:24px 32px; box-sizing:border-box; overflow-x:hidden;">' +

        // হেডার বার (ইংরেজি সাবটাইটেলসহ)
        '<div style="position:relative; z-index:2; display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:22px; flex-wrap:wrap;">' +
          '<div>' +
            '<h2 style="margin:0; font-size:1.95rem; font-weight:800; color:#0f172a;">Common & Important Eye Diseases</h2>' +
            '<p style="margin:4px 0 0; font-size:0.98rem; color:#334155;">Select a disease to view full description and images</p>' +
          '</div>' +
          '<button type="button" id="btn-diseases-menu-back" class="nav-pill-btn primary" style="font-size:1.02rem; padding:10px 20px;">◄ Back to Menu</button>' +
        '</div>' +

        // মূল দুই অংশ: বামে পুরো বক্স জুড়ে ছবি ও নিচে তথ্য, ডানে স্কয়ার কার্ড গ্রিড
        '<div style="position:relative; z-index:2; display:grid; grid-template-columns:255px minmax(0, 1fr); gap:26px; align-items:stretch;">' +

          // বাম বক্স: পুরো উচ্চতা জুড়ে ছবি, নিচের দিকে ফেড ও একদম নিচে নাম + যোগ্যতা
          '<div style="position:relative; display:flex; flex-direction:column; justify-content:flex-end; min-height:420px; ' +
            'border-radius:20px; overflow:hidden; ' +
            'background:linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(240,249,255,0.92) 100%); ' +
            'border:1px solid rgba(255,255,255,0.92); box-shadow:0 10px 26px rgba(15,23,42,0.08);">' +

            '<div style="position:relative; flex:1; width:100%; overflow:hidden;">' +
              '<img id="diseases-side-doctor-img" src="' + DOCTOR_PHOTO_PATH + '" alt="Mohiuddin Ahmed" ' +
                'style="width:100%; height:100%; object-fit:cover; object-position:center top; display:block; ' +
                '-webkit-mask-image:linear-gradient(to bottom, #000000 58%, rgba(0,0,0,0) 100%); ' +
                'mask-image:linear-gradient(to bottom, #000000 58%, rgba(0,0,0,0) 100%);" />' +
              '<div id="diseases-side-doctor-fallback" class="hidden" ' +
                'style="width:100%; height:100%; background:#e0f2fe; color:#0369a1; font-weight:800; font-size:1.2rem; display:flex; align-items:center; justify-content:center;">M. U. Ahmed</div>' +
              '<div style="position:absolute; left:0; right:0; bottom:0; height:64px; ' +
                'background:linear-gradient(to bottom, rgba(248,250,252,0) 0%, rgba(248,250,252,0.94) 100%); pointer-events:none;"></div>' +
            '</div>' +

            '<div style="position:relative; z-index:2; text-align:center; padding:6px 14px 16px 14px; background:rgba(248,250,252,0.94);">' +
              '<div style="font-weight:800; font-size:1.08rem; color:#0f172a; line-height:1.25;">Mohiuddin Ahmed</div>' +
              '<div style="font-size:0.84rem; color:#475569; font-weight:600; margin-top:4px; line-height:1.35;">' + DOCTOR_SUBTITLE + '</div>' +
            '</div>' +
          '</div>' +

          // ডান পাশে স্কয়ার কার্ড গ্রিড
          '<div id="diseases-card-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(156px, 1fr)); gap:16px; align-content:start;">' +
            cardsHtml +
          '</div>' +
        '</div>' +
      '</div>';

    const docImg = document.getElementById('diseases-side-doctor-img');
    const docFallback = document.getElementById('diseases-side-doctor-fallback');
    if (docImg && docFallback) {
      docImg.onerror = function () {
        docImg.classList.add('hidden');
        docFallback.classList.remove('hidden');
      };
      docImg.onload = function () {
        docImg.classList.remove('hidden');
        docFallback.classList.add('hidden');
      };
    }

    const backBtn = document.getElementById('btn-diseases-menu-back');
    if (backBtn) backBtn.onclick = onBackToMenu;

    const cardEls = container.querySelectorAll('.disease-select-card');
    cardEls.forEach(function (cardEl) {
      const idx = Number(cardEl.getAttribute('data-disease-index'));
      cardEl.onfocus = function () {
        activeIndex = idx;
      };
      cardEl.onclick = function () {
        openDiseaseDetail(idx, container, onBackToMenu);
      };
    });

    const focusTarget = cardEls[activeIndex] || cardEls[0];
    if (focusTarget) {
      setTimeout(function () {
        try {
          focusTarget.focus();
          focusTarget.scrollIntoView({ block: 'nearest', behavior: 'auto' });
        } catch (e) {}
      }, 0);
    }
  }

  // ২. অ্যানাটমির মতো ফুল-স্ক্রিন ভিউ (বামে ছবি, ডানে স্থির নাম ও এক বাক্যের বর্ণনা)
  function renderFullDetailView(container, onBackToMenu) {
    const disease = COMMON_DISEASES[activeIndex];
    const safeImgIdx = imageIndex % disease.images.length;
    const imgSrc = disease.images[safeImgIdx];

    container.innerHTML =
      '<div class="anatomy-pure-stage" style="position:relative; width:100vw; height:100vh; background:#000000; display:flex; align-items:center; justify-content:flex-start; padding:28px 360px 84px 36px; box-sizing:border-box; overflow:hidden;">' +
        '<button type="button" id="btn-disease-back-list" class="anatomy-floating-close" style="z-index:25;">◄ Diseases</button>' +

        '<div class="anatomy-image-canvas" style="width:100%; height:100%; display:flex; align-items:center; justify-content:flex-start; padding-left:12px; box-sizing:border-box; z-index:5;">' +
          '<img id="disease-detail-img" src="' + imgSrc + '" alt="' + disease.name + '" class="anatomy-full-img" style="max-height:66vh; max-width:100%; margin:0; object-fit:contain; border-radius:12px; transition:none;" />' +
          '<div id="disease-detail-fallback" class="anatomy-fallback hidden" style="color:#ffffff;">' +
            '<p><code>' + imgSrc + '</code></p>' +
          '</div>' +
        '</div>' +

        '<aside id="disease-detail-side" aria-live="polite" style="position:fixed; right:36px; top:50%; transform:translateY(-50%); display:flex; flex-direction:column; gap:12px; width:300px; padding:18px 22px; border-left:3px solid rgba(255,255,255,0.45); background:rgba(0,0,0,0.82); z-index:20; pointer-events:none;">' +
          '<span style="color:rgba(255,255,255,0.75); font-size:0.95rem; letter-spacing:0.05em;">' +
            'Disease ' + (activeIndex + 1) + '/' + COMMON_DISEASES.length + ' • Image ' + (safeImgIdx + 1) + '/' + disease.images.length +
          '</span>' +
          '<h2 style="color:#ffffff; font-size:clamp(1.7rem, 2.8vw, 2.5rem); font-weight:700; margin:0; line-height:1.15;">' +
            disease.name + (disease.shortName ? ' (' + disease.shortName + ')' : '') +
          '</h2>' +
          '<p style="color:#ffffff; font-size:1.15rem; line-height:1.55; margin:0;">' +
            disease.description +
          '</p>' +
        '</aside>' +

        '<div class="anatomy-bottom-left-arrows" style="z-index:25;">' +
          '<button type="button" id="btn-disease-img-prev" class="anat-arrow-btn" title="Previous Image">◄</button>' +
          '<button type="button" id="btn-disease-img-next" class="anat-arrow-btn" title="Next Image">►</button>' +
        '</div>' +
      '</div>';

    const imgEl = document.getElementById('disease-detail-img');
    const fallbackEl = document.getElementById('disease-detail-fallback');
    if (imgEl && fallbackEl) {
      imgEl.onerror = function () {
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
      };
      imgEl.onload = function () {
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
      };
    }

    const backListBtn = document.getElementById('btn-disease-back-list');
    const prevImgBtn = document.getElementById('btn-disease-img-prev');
    const nextImgBtn = document.getElementById('btn-disease-img-next');

    if (backListBtn) {
      backListBtn.onclick = function () {
        mode = 'list';
        renderCardsGridView(container, onBackToMenu);
      };
    }
    if (prevImgBtn) {
      prevImgBtn.onclick = function () {
        stepImage(-1, container, onBackToMenu);
      };
    }
    if (nextImgBtn) {
      nextImgBtn.onclick = function () {
        stepImage(1, container, onBackToMenu);
      };
    }
  }

  function openDiseaseDetail(index, container, onBackToMenu) {
    activeIndex = (index + COMMON_DISEASES.length) % COMMON_DISEASES.length;
    imageIndex = 0;
    mode = 'detail';
    renderFullDetailView(container || lastContainer, onBackToMenu || lastOnBack);
  }

  function stepImage(dir, container, onBackToMenu) {
    const imgs = COMMON_DISEASES[activeIndex].images;
    imageIndex = (imageIndex + dir + imgs.length) % imgs.length;
    if (mode === 'detail') {
      renderFullDetailView(container || lastContainer, onBackToMenu || lastOnBack);
    }
  }

  function stepDisease(dir, container, onBackToMenu) {
    activeIndex = (activeIndex + dir + COMMON_DISEASES.length) % COMMON_DISEASES.length;
    imageIndex = 0;
    renderDiseasesPage(container || lastContainer, onBackToMenu || lastOnBack);
  }

  function backToList(container, onBackToMenu) {
    mode = 'list';
    renderCardsGridView(container || lastContainer, onBackToMenu || lastOnBack);
  }

  function handleKey(event, container, onBackToMenu) {
    const targetContainer = container || lastContainer;
    const targetBack = onBackToMenu || lastOnBack;
    const key = event.key;
    const code = event.keyCode;

    if (mode === 'detail') {
      if (key === 'ArrowRight' || code === 39) {
        event.preventDefault();
        stepImage(1, targetContainer, targetBack);
        return true;
      }
      if (key === 'ArrowLeft' || code === 37) {
        event.preventDefault();
        stepImage(-1, targetContainer, targetBack);
        return true;
      }
      if (key === 'Escape' || key === 'Backspace' || code === 4 || code === 27) {
        event.preventDefault();
        backToList(targetContainer, targetBack);
        return true;
      }
    } else if (mode === 'list') {
      const cols = getGridColumns(targetContainer);

      if (key === 'ArrowRight' || code === 39) {
        event.preventDefault();
        moveCardSelection(1, targetContainer, targetBack);
        return true;
      }
      if (key === 'ArrowLeft' || code === 37) {
        event.preventDefault();
        moveCardSelection(-1, targetContainer, targetBack);
        return true;
      }
      if (key === 'ArrowDown' || code === 40) {
        event.preventDefault();
        moveCardSelection(cols, targetContainer, targetBack);
        return true;
      }
      if (key === 'ArrowUp' || code === 38) {
        event.preventDefault();
        moveCardSelection(-cols, targetContainer, targetBack);
        return true;
      }
      if (key === 'Enter' || code === 13 || code === 23 || code === 66) {
        event.preventDefault();
        const focusedCard = document.activeElement && document.activeElement.closest('.disease-select-card');
        const idx = focusedCard ? Number(focusedCard.getAttribute('data-disease-index')) : activeIndex;
        openDiseaseDetail(idx, targetContainer, targetBack);
        return true;
      }
    }
    return false;
  }

  window.OptomBDCommonDiseases = {
    render: renderDiseasesPage,
    openDetail: openDiseaseDetail,
    stepImage: stepImage,
    stepDisease: stepDisease,
    backToList: backToList,
    handleKey: handleKey
  };
})(window);