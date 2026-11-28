/**
 * OptomBD Module: Common & Important Eye Diseases Viewer
 * File: js/common-diseases.js
 * কাজ: ১) রোগের কার্ড তালিকা থেকে যেকোনো রোগ সিলেক্ট করার সুযোগ দেয়।
 *      ২) সিলেক্ট করলে অ্যানাটমির মতো ফুল-স্ক্রিন ভিউতে ছবি দেখায়;
 *         ডানপাশে নাম ও এক বাক্যের বর্ণনা স্থির থাকে এবং ছবি বদলানো যায়।
 */

(function (window) {
  'use strict';

  const COMMON_DISEASES = [
    {
      id: 'conjunctivitis',
      name: 'Conjunctivitis',
      description: 'চোখের কনজাঙ্কটিভার প্রদাহ, যা সাধারণত লালচে ভাব, খচখচে অনুভূতি বা ডিসচার্জের সাথে দেখা যায়।',
      images: [
        'assets/diseases/conjunctivitis/conjunctivitis-01.jpg',
        'assets/diseases/conjunctivitis/conjunctivitis-02.jpg'
      ]
    },
    {
      id: 'dry-eye',
      name: 'Dry Eye Syndrome',
      description: 'অশ্রুস্তরের পরিমাণ বা গুণগত মান কমে যাওয়ায় চোখে জ্বালাপোড়া, শুষ্কতা ও ঝাপসা ভাব দেখা দেয়।',
      images: [
        'assets/diseases/dry-eye/dry-eye-01.jpg',
        'assets/diseases/dry-eye/dry-eye-02.jpg'
      ]
    },
    {
      id: 'cataract',
      name: 'Cataract',
      description: 'চোখের স্বাভাবিক লেন্স ঘোলা হয়ে যাওয়ায় দৃষ্টি ক্রমশ ঝাপসা ও অনুজ্জ্বল হয়ে ওঠে।',
      images: [
        'assets/diseases/cataract/cataract-01.jpg',
        'assets/diseases/cataract/cataract-02.jpg'
      ]
    },
    {
      id: 'glaucoma',
      name: 'Glaucoma',
      description: 'সাধারণত ইন্ট্রাওকুলার প্রেশার ও অপটিক নার্ভের ক্ষতির সাথে যুক্ত একটি অবস্থা, যা পেরিফেরাল ভিশনকে প্রভাবিত করতে পারে।',
      images: [
        'assets/diseases/glaucoma/glaucoma-01.jpg',
        'assets/diseases/glaucoma/glaucoma-02.jpg'
      ]
    },
    {
      id: 'diabetic-retinopathy',
      name: 'Diabetic Retinopathy',
      description: 'অনিয়ন্ত্রিত ডায়াবেটিসের প্রভাবে রেটিনার ক্ষুদ্র রক্তনালির পরিবর্তনের ফলে দৃষ্টিশক্তি ক্ষতিগ্রস্ত হতে পারে।',
      images: [
        'assets/diseases/diabetic-retinopathy/diabetic-retinopathy-01.jpg',
        'assets/diseases/diabetic-retinopathy/diabetic-retinopathy-02.jpg'
      ]
    },
    {
      id: 'pterygium',
      name: 'Pterygium',
      description: 'কনজাঙ্কটিভা থেকে ত্রিভুজাকৃতির টিস্যু বেড়ে কর্নিয়ার দিকে অগ্রসর হওয়ার একটি দৃশ্যমান অবস্থা।',
      images: [
        'assets/diseases/pterygium/pterygium-01.jpg',
        'assets/diseases/pterygium/pterygium-02.jpg'
      ]
    },
    {
      id: 'stye',
      name: 'Hordeolum (Stye)',
      description: 'চোখের পাতার গ্রন্থির তীব্র প্রদাহ বা সংক্রমণের কারণে পাতায় বেদনাদায়ক ফোলা বা গুটি তৈরি হতে পারে।',
      images: [
        'assets/diseases/stye/stye-01.jpg',
        'assets/diseases/stye/stye-02.jpg'
      ]
    },
    {
      id: 'keratoconus',
      name: 'Keratoconus',
      description: 'কর্নিয়া পাতলা হয়ে শঙ্কুর মতো বেঁকে যাওয়ায় অনিয়মিত অ্যাস্টিগমেটিজম ও দৃষ্টি বিকৃতি দেখা দেয়।',
      images: [
        'assets/diseases/keratoconus/keratoconus-01.jpg',
        'assets/diseases/keratoconus/keratoconus-02.jpg'
      ]
    },
    {
      id: 'corneal-ulcer',
      name: 'Corneal Ulcer',
      description: 'কর্নিয়ার উপরিভাগে টিস্যু ক্ষয় বা ঘা সৃষ্টি হওয়া একটি সংবেদনশীল ও জরুরি মূল্যায়নযোগ্য অবস্থা।',
      images: [
        'assets/diseases/corneal-ulcer/corneal-ulcer-01.jpg',
        'assets/diseases/corneal-ulcer/corneal-ulcer-02.jpg'
      ]
    },
    {
      id: 'amd',
      name: 'Age-Related Macular Degeneration',
      description: 'রেটিনার ম্যাকুলার পরিবর্তনের কারণে কেন্দ্রীয় বা সরাসরি সামনের দৃষ্টিশক্তি ঝাপসা হয়ে যেতে পারে।',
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

  function renderDiseasesPage(container, onBackToMenu) {
    lastContainer = container;
    lastOnBack = onBackToMenu;

    if (mode === 'detail') {
      renderFullDetailView(container, onBackToMenu);
    } else {
      renderCardsGridView(container, onBackToMenu);
    }
  }

  // ১. রোগ সিলেক্ট করার কার্ড ভিউ
  function renderCardsGridView(container, onBackToMenu) {
    let cardsHtml = '';
    for (let i = 0; i < COMMON_DISEASES.length; i++) {
      const item = COMMON_DISEASES[i];
      const isSelected = i === activeIndex;
      cardsHtml +=
        '<button type="button" class="disease-select-card" data-disease-index="' + i + '" ' +
          'style="text-align:left; background:' + (isSelected ? '#172554' : '#111827') + '; ' +
          'color:#ffffff; border:2px solid ' + (isSelected ? '#60a5fa' : 'rgba(255,255,255,0.14)') + '; ' +
          'border-radius:14px; padding:18px; cursor:pointer; display:flex; flex-direction:column; gap:8px; outline:none;">' +
          '<span style="font-size:0.85rem; color:#93c5fd;">' + (i + 1) + ' / ' + COMMON_DISEASES.length + '</span>' +
          '<strong style="font-size:1.3rem; line-height:1.25;">' + item.name + '</strong>' +
          '<span style="font-size:0.98rem; color:rgba(255,255,255,0.82); line-height:1.45;">' + item.description + '</span>' +
        '</button>';
    }

    container.innerHTML =
      '<div style="width:100%; min-height:100vh; background:#000000; color:#ffffff; padding:28px 36px; box-sizing:border-box;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:24px; flex-wrap:wrap;">' +
          '<div>' +
            '<h2 style="margin:0; font-size:1.9rem; color:#ffffff;">Common & Important Eye Diseases</h2>' +
            '<p style="margin:4px 0 0; color:rgba(255,255,255,0.72);">রোগ সিলেক্ট করলে ফুল-স্ক্রিনে ছবি ও বর্ণনা দেখা যাবে</p>' +
          '</div>' +
          '<button type="button" id="btn-diseases-menu-back" class="nav-pill-btn primary" style="font-size:1.05rem; padding:11px 20px;">◄ Back to Menu</button>' +
        '</div>' +

        '<div id="diseases-card-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:18px;">' +
          cardsHtml +
        '</div>' +
      '</div>';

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
        focusTarget.focus();
      }, 0);
    }
  }

  // ২. অ্যানাটমির মতো ফুল-স্ক্রিন ভিউ (বামে ছবি, ডানে স্থির নাম ও এক বাক্যের বর্ণনা)
  function renderFullDetailView(container, onBackToMenu) {
    const disease = COMMON_DISEASES[activeIndex];
    const safeImgIdx = imageIndex % disease.images.length;
    const imgSrc = disease.images[safeImgIdx];

    container.innerHTML =
      '<div class="anatomy-pure-stage" style="position:relative; width:100vw; height:100vh; background:#000000; display:flex; align-items:center; justify-content:flex-start; padding:24px 360px 24px 36px; box-sizing:border-box; overflow:hidden;">' +
        // কার্ড তালিকায় ফেরার বাটন
        '<button type="button" id="btn-disease-back-list" class="anatomy-floating-close" style="z-index:25;">◄ Diseases</button>' +

        // বাম/মাঝখানে রোগের ছবি
        '<div class="anatomy-image-canvas" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; z-index:5;">' +
          '<img id="disease-detail-img" src="' + imgSrc + '" alt="' + disease.name + '" class="anatomy-full-img" style="max-height:60vh; max-width:100%; object-fit:contain; transition:none;" />' +
          '<div id="disease-detail-fallback" class="anatomy-fallback hidden" style="color:#ffffff;">' +
            '<p><code>' + imgSrc + '</code></p>' +
          '</div>' +
        '</div>' +

        // ডানপাশে স্থিরভাবে রোগের নাম ও এক বাক্যের বর্ণনা (ছবি বদলালেও একই থাকে)
        '<aside id="disease-detail-side" aria-live="polite" style="position:fixed; right:36px; top:50%; transform:translateY(-50%); display:flex; flex-direction:column; gap:12px; width:300px; padding:18px 22px; border-left:3px solid rgba(255,255,255,0.45); background:rgba(0,0,0,0.72); z-index:20; pointer-events:none;">' +
          '<span style="color:rgba(255,255,255,0.75); font-size:0.95rem; letter-spacing:0.05em;">' +
            'Disease ' + (activeIndex + 1) + '/' + COMMON_DISEASES.length + ' • Image ' + (safeImgIdx + 1) + '/' + disease.images.length +
          '</span>' +
          '<h2 style="color:#ffffff; font-size:clamp(1.7rem, 2.8vw, 2.5rem); font-weight:700; margin:0; line-height:1.15;">' +
            disease.name +
          '</h2>' +
          '<p style="color:#ffffff; font-size:1.15rem; line-height:1.55; margin:0;">' +
            disease.description +
          '</p>' +
        '</aside>' +

        // নিচের বামদিকে ছবি বদলানোর এরো বাটন (◄ / ►)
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

  // রিমোট বা কীবোর্ডের keydown ইভেন্ট হ্যান্ডল করার হেল্পার
  function handleKey(event, container, onBackToMenu) {
    const key = event.key;
    const code = event.keyCode;

    if (mode === 'detail') {
      if (key === 'ArrowRight' || code === 39) {
        event.preventDefault();
        stepImage(1, container, onBackToMenu);
        return true;
      }
      if (key === 'ArrowLeft' || code === 37) {
        event.preventDefault();
        stepImage(-1, container, onBackToMenu);
        return true;
      }
      if (key === 'Escape' || key === 'Backspace' || code === 4 || code === 27) {
        event.preventDefault();
        backToList(container, onBackToMenu);
        return true;
      }
    } else if (mode === 'list') {
      if (key === 'ArrowRight' || key === 'ArrowDown' || code === 39 || code === 40) {
        event.preventDefault();
        activeIndex = (activeIndex + 1) % COMMON_DISEASES.length;
        renderCardsGridView(container, onBackToMenu);
        return true;
      }
      if (key === 'ArrowLeft' || key === 'ArrowUp' || code === 37 || code === 38) {
        event.preventDefault();
        activeIndex = (activeIndex - 1 + COMMON_DISEASES.length) % COMMON_DISEASES.length;
        renderCardsGridView(container, onBackToMenu);
        return true;
      }
      if (key === 'Enter' || code === 13 || code === 23 || code === 66) {
        const focusedCard = document.activeElement && document.activeElement.closest('.disease-select-card');
        if (focusedCard) {
          event.preventDefault();
          const idx = Number(focusedCard.getAttribute('data-disease-index'));
          openDiseaseDetail(idx, container, onBackToMenu);
          return true;
        }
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