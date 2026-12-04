/**
 * OptomBD Main Controller
 * File: app.js
 * কাজ: ভিশন চার্ট, মেনু, ইশিহারা টেস্ট, সেটিংস, আপডেট চেক এবং রিমোট/কীবোর্ড নেভিগেশন নিয়ন্ত্রণ করে।
 */

(function () {
  'use strict';

  // অন্যান্য মডিউল ফাইল থেকে আসা অবজেক্ট রেফারেন্স
  const Optotypes = window.OptomBDOptotypes;
  const AnatomyPage = window.OptomBDAnatomy;
  const OurAppsPage = window.OptomBDOurApps;
  const DeveloperPage = window.OptomBDDeveloper;

  function getDiseasesModule() {
    return window.OptomBDCommonDiseases || window.CommonDiseasesPage || null;
  }

  // চার্ট দেখার সম্ভাব্য দূরত্ব (মিটারে) ও লোকাল স্টোরেজ কী
  const DISTANCES = [1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0];
  const STORAGE_KEY = 'optombd_config_v3';

  // অ্যাপের বর্তমান ভার্সন এবং GitHub-এর version.json URL
  const CURRENT_APP_VERSION = '2.1.0';
  const REMOTE_VERSION_URL = 'https://raw.githubusercontent.com/muahmed-bd/optombd/main/version.json';

  // মেইন মেনুর ১২টি কার্ডের তালিকা (action অনুযায়ী নির্দিষ্ট ভিউ বা চার্ট খোলে)
  const MENU_CARDS_12 = [
    { action: 'selectChart',  value: 'englishLetters', icon: 'ABC',  title: 'English Letters',  sub: 'Acuity Chart' },
    { action: 'selectChart',  value: 'numbers',        icon: '123',  title: 'English Numbers',  sub: 'Acuity Chart' },
    { action: 'selectChart',  value: 'banglaLetters',  icon: 'কখগ', title: 'Bangla Letters',   sub: 'Acuity Chart' },
    { action: 'selectChart',  value: 'banglaNumbers',  icon: '১২৩', title: 'Bangla Numbers',   sub: 'Acuity Chart' },
    { action: 'selectChart',  value: 'tumblingE',      icon: 'E',    title: 'Tumbling E',       sub: 'Acuity Chart' },
    { action: 'selectChart',  value: 'landoltC',       icon: 'C',    title: 'Landolt C',        sub: 'Acuity Chart' },
    { action: 'openIshihara', value: 'ishihara',       icon: '🔴🟢', title: 'Ishihara',         sub: 'Color Test' },
    { action: 'openAnatomy',  value: '',               icon: '👁️',   title: 'Anatomy',          sub: 'Ocular Slides' },
    { action: 'openDiseases', value: '',               icon: '🩺',   title: 'Common Diseases',  sub: 'Clinical Notes' },
    { action: 'openSettings', value: '',               icon: '⚙️',   title: 'Settings',         sub: 'Calibration & Mirror' },
    { action: 'openDeveloper',value: '',               icon: '👨‍⚕️', title: 'About',            sub: 'Developer Info' },
    { action: 'openOurApps',  value: '',               icon: '📱',   title: 'Our Apps',         sub: 'More Apps' }
  ];

  // অ্যাপের চলমান অবস্থা (চার্ট টাইপ, মিরর, ডুওক্রোম, দূরত্ব, ক্যালিব্রেশন, ভিউ ও আপডেট তথ্য)
  const state = {
    chartType: 'tumblingE',
    displayMode: 'full',
    duochrome: false,
    mirror: false,
    distanceMeters: 3.0,
    calBarPx: 378,
    acuityIndex: 0,
    singleIndex: 0,
    activeView: 'chart',
    menuFocusIndex: 0,
    currentSymbols: [],
    updateStatus: 'Idle',
    updateMessage: 'Tap "Check for Updates" when connected to the internet.',
    remoteVersion: null,
    updateAvailable: false,
    isCheckingUpdate: false
  };

  // =========================================================================
  // সেকশন: ISHIHARA COLOR VISION TEST (আন্তর্জাতিক সিরিয়াল + সহজ স্ক্রিনিং)
  // =========================================================================

  const ISHIHARA_PLATES = [
    { plateNo: 1,  title: 'Plate 01 (Demo)', img: 'assets/ishihara/plate-01.jpg', normal: '12', deficiency: '12 (সবাই সাধারণত স্পষ্ট দেখে)', screeningTip: 'ডেমো প্লেট: স্বাভাবিক ও কালার ডেফিসিয়েন্সি—উভয় ক্ষেত্রেই ১২ দেখা যায়।' },
    { plateNo: 2,  title: 'Plate 02',        img: 'assets/ishihara/plate-02.jpg', normal: '8',  deficiency: '3', screeningTip: 'রেড-গ্রিন ডেফিসিয়েন্সিতে ৮-এর বদলে ৩ দেখা যেতে পারে।' },
    { plateNo: 3,  title: 'Plate 03',        img: 'assets/ishihara/plate-03.jpg', normal: '29', deficiency: '70', screeningTip: 'স্বাভাবিক দৃষ্টিতে ২৯ এবং ডেফিসিয়েন্সিতে অনেক সময় ৭০ দেখা যায়।' },
    { plateNo: 4,  title: 'Plate 04',        img: 'assets/ishihara/plate-04.jpg', normal: '5',  deficiency: '2', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৫ এবং ডেফিসিয়েন্সিতে ২ দেখা যেতে পারে।' },
    { plateNo: 5,  title: 'Plate 05',        img: 'assets/ishihara/plate-05.jpg', normal: '3',  deficiency: '5', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৩ এবং ডেফিসিয়েন্সিতে ৫ মনে হতে পারে।' },
    { plateNo: 6,  title: 'Plate 06',        img: 'assets/ishihara/plate-06.jpg', normal: '15', deficiency: '17', screeningTip: 'স্বাভাবিক দৃষ্টিতে ১৫ এবং ডেফিসিয়েন্সিতে ১৭ দেখা যেতে পারে।' },
    { plateNo: 7,  title: 'Plate 07',        img: 'assets/ishihara/plate-07.jpg', normal: '74', deficiency: '21', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৭৪ এবং ডেফিসিয়েন্সিতে ২১ দেখা যেতে পারে।' },
    { plateNo: 8,  title: 'Plate 08',        img: 'assets/ishihara/plate-08.jpg', normal: '6',  deficiency: 'অস্পষ্ট / দেখা যায় না', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৬ স্পষ্ট; ডেফিসিয়েন্সিতে পড়া কঠিন হয়।' },
    { plateNo: 9,  title: 'Plate 09',        img: 'assets/ishihara/plate-09.jpg', normal: '45', deficiency: 'অস্পষ্ট / দেখা যায় না', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৪৫ দেখা যায়; ডেফিসিয়েন্সিতে অস্পষ্ট হতে পারে।' },
    { plateNo: 10, title: 'Plate 10',        img: 'assets/ishihara/plate-10.jpg', normal: '5',  deficiency: 'অস্পষ্ট / দেখা যায় না', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৫ দেখা যায়; ডেফিসিয়েন্সিতে মিশে যেতে পারে।' },
    { plateNo: 11, title: 'Plate 11',        img: 'assets/ishihara/plate-11.jpg', normal: '7',  deficiency: 'অস্পষ্ট / দেখা যায় না', screeningTip: 'স্বাভাবিক দৃষ্টিতে ৭ দেখা যায়; ডেফিসিয়েন্সিতে অনুপস্থিত মনে হতে পারে।' },
    { plateNo: 12, title: 'Plate 12',        img: 'assets/ishihara/plate-12.jpg', normal: '16', deficiency: 'অস্পষ্ট / দেখা যায় না', screeningTip: 'স্বাভাবিক দৃষ্টিতে ১৬ দেখা যায়; ডেফিসিয়েন্সিতে চেনা কঠিন হয়।' }
  ];

  let ishiharaIndex = 0;
  let showIshiharaKey = false;
  let ishiharaMarks = new Array(ISHIHARA_PLATES.length).fill(null);

  function getIshiharaScreeningSummary() {
    const diagnosticMarks = ishiharaMarks.slice(1);
    const defCount = diagnosticMarks.filter(function (m) { return m === 'deficiency'; }).length;
    const normCount = diagnosticMarks.filter(function (m) { return m === 'normal'; }).length;

    if (defCount === 0 && normCount === 0) {
      return 'স্ক্রিনিং নোট: প্লেটগুলো দেখে Normal বা Deficiency মার্ক করলে এখানে সারসংক্ষেপ দেখাবে।';
    }
    if (defCount >= 3) {
      return 'স্ক্রিনিং ফলাফল (' + defCount + '/11 প্লেটে Deficiency মার্ক): Red-Green Color Vision Deficiency-এর সম্ভাবনা নির্দেশ করে (Protan/Deutan উপধরন যাচাইয়ের জন্য বিস্তারিত মূল্যায়ন প্রয়োজন)।';
    }
    if (defCount > 0) {
      return 'স্ক্রিনিং ফলাফল (' + defCount + '/11 প্লেটে Deficiency মার্ক): আংশিক বা সীমিত কালার ভিশন পার্থক্য পরিলক্ষিত হয়েছে; আলো ও দূরত্ব নিশ্চিত করে পুনরায় যাচাই করুন।';
    }
    return 'স্ক্রিনিং ফলাফল (' + normCount + '/11 প্লেটে Normal মার্ক): এখন পর্যন্ত স্বাভাবিক (Normal) কালার ভিশন রেসপন্স পাওয়া গেছে।';
  }

  function renderIshiharaPage(container) {
    const plate = ISHIHARA_PLATES[ishiharaIndex];
    const currentMark = ishiharaMarks[ishiharaIndex];
    const summaryText = getIshiharaScreeningSummary();

    container.innerHTML =
      '<div class="subpage-card" style="max-width:1280px; width:96%; margin:0 auto;">' +
        '<div class="subpage-header">' +
          '<div>' +
            '<h2 style="font-size:1.8rem;">Ishihara Color Vision Test</h2>' +
            '<p style="font-size:1.15rem;">' + plate.title + ' — Plate ' + (ishiharaIndex + 1) + ' of ' + ISHIHARA_PLATES.length + '</p>' +
          '</div>' +
          '<button type="button" id="btn-ishihara-back" class="nav-pill-btn primary" style="font-size:1.1rem; padding:12px 20px;">◄ Back to Menu</button>' +
        '</div>' +

        '<div style="display:flex; flex-direction:column; align-items:center; gap:16px; padding:10px 0;">' +
          '<div style="background:#fff; padding:18px; border-radius:16px; display:flex; justify-content:center; align-items:center; box-shadow:0 8px 24px rgba(0,0,0,0.25);">' +
            '<img id="ishihara-img" src="' + plate.img + '" alt="' + plate.title + '" style="height:68vh; max-height:700px; width:auto; max-width:92vw; object-fit:contain; border-radius:12px;" />' +
          '</div>' +

          '<div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center; align-items:center;">' +
            '<button type="button" id="btn-mark-normal" class="nav-pill-btn" style="font-size:1.05rem; padding:10px 18px; ' + (currentMark === 'normal' ? 'outline:3px solid #22c55e;' : '') + '">Mark: Normal</button>' +
            '<button type="button" id="btn-mark-def" class="nav-pill-btn" style="font-size:1.05rem; padding:10px 18px; ' + (currentMark === 'deficiency' ? 'outline:3px solid #ef4444;' : '') + '">Mark: Deficiency</button>' +
            '<button type="button" id="btn-mark-reset" class="nav-pill-btn" style="font-size:1.05rem; padding:10px 18px;">Clear All</button>' +
          '</div>' +

          (showIshiharaKey
            ? '<div class="update-card" style="width:100%; max-width:900px; text-align:left; font-size:1.1rem; line-height:1.55;">' +
                '<div><strong>Normal Vision:</strong> ' + plate.normal + '</div>' +
                '<div><strong>Color Deficiency:</strong> ' + plate.deficiency + '</div>' +
                '<div style="margin-top:6px; opacity:0.92;">' + plate.screeningTip + '</div>' +
                '<div style="margin-top:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.18);"><strong>' + summaryText + '</strong></div>' +
              '</div>'
            : '<div class="update-card" style="width:100%; max-width:900px; text-align:left; font-size:1.05rem; line-height:1.45;">' +
                '<div>' + summaryText + '</div>' +
              '</div>') +

          '<div style="display:flex; gap:16px; flex-wrap:wrap; justify-content:center;">' +
            '<button type="button" id="btn-ishihara-prev" class="nav-pill-btn" style="font-size:1.25rem; padding:14px 26px;">◄ Previous</button>' +
            '<button type="button" id="btn-ishihara-key" class="nav-pill-btn" style="font-size:1.25rem; padding:14px 26px;">' + (showIshiharaKey ? 'Hide Key' : 'Show Key') + '</button>' +
            '<button type="button" id="btn-ishihara-next" class="nav-pill-btn primary" style="font-size:1.25rem; padding:14px 26px;">Next ►</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    const imgEl = document.getElementById('ishihara-img');
    if (imgEl) {
      imgEl.onerror = function () {
        this.alt = 'Image not found: ' + plate.img;
      };
    }

    document.getElementById('btn-ishihara-back').onclick = function () { setView('menu'); };
    document.getElementById('btn-ishihara-prev').onclick = function () {
      ishiharaIndex = (ishiharaIndex - 1 + ISHIHARA_PLATES.length) % ISHIHARA_PLATES.length;
      renderAll();
    };
    document.getElementById('btn-ishihara-next').onclick = function () {
      ishiharaIndex = (ishiharaIndex + 1) % ISHIHARA_PLATES.length;
      renderAll();
    };
    document.getElementById('btn-ishihara-key').onclick = function () {
      showIshiharaKey = !showIshiharaKey;
      renderAll();
    };
    document.getElementById('btn-mark-normal').onclick = function () {
      ishiharaMarks[ishiharaIndex] = 'normal';
      renderAll();
    };
    document.getElementById('btn-mark-def').onclick = function () {
      ishiharaMarks[ishiharaIndex] = 'deficiency';
      renderAll();
    };
    document.getElementById('btn-mark-reset').onclick = function () {
      ishiharaMarks = new Array(ISHIHARA_PLATES.length).fill(null);
      renderAll();
    };
  }

  // =========================================================================
  // সেকশন: REMOTE UPDATE & VERSION MANAGEMENT (GitHub + AndroidUpdater)
  // =========================================================================

  window.onNativeUpdateStatus = function (statusObj) {
    if (!statusObj) return;

    if (statusObj.state === 'checking') {
      state.isCheckingUpdate = true;
      state.updateStatus = 'Checking...';
      state.updateMessage = statusObj.message || 'Checking Git repository for new version...';
    } else if (statusObj.state === 'downloading') {
      state.isCheckingUpdate = true;
      state.updateStatus = 'Downloading (' + (statusObj.progress || 0) + '%)';
      state.updateMessage = statusObj.message || 'Downloading updated files...';
    } else if (statusObj.state === 'up_to_date') {
      state.isCheckingUpdate = false;
      state.updateAvailable = false;
      state.updateStatus = 'Up to Date';
      state.updateMessage = statusObj.message || 'You are on the latest version (v' + CURRENT_APP_VERSION + ').';
    } else if (statusObj.state === 'completed') {
      state.isCheckingUpdate = false;
      state.updateAvailable = false;
      state.updateStatus = 'Updated';
      state.updateMessage = statusObj.message || 'Update completed. Reloading...';
    } else if (statusObj.state === 'error') {
      state.isCheckingUpdate = false;
      state.updateAvailable = false;
      state.updateStatus = 'Update Failed';
      state.updateMessage = statusObj.message || 'No internet connection or Git update server unreachable.';
    }

    if (typeof renderAll === 'function' && state.activeView === 'settings') {
      renderAll();
    }
  };

  function compareVersions(remoteVer, localVer) {
    const rParts = String(remoteVer || '0.0.0').trim().split('.').map(function (n) { return parseInt(n, 10) || 0; });
    const lParts = String(localVer || '0.0.0').trim().split('.').map(function (n) { return parseInt(n, 10) || 0; });
    const len = Math.max(rParts.length, lParts.length);

    for (let i = 0; i < len; i++) {
      const rv = rParts[i] || 0;
      const lv = lParts[i] || 0;
      if (rv > lv) return 1;
      if (rv < lv) return -1;
    }
    return 0;
  }

  function checkForGitUpdates() {
    if (state.isCheckingUpdate) return;

    if (window.AndroidUpdater && typeof window.AndroidUpdater.checkForUpdates === 'function') {
      state.isCheckingUpdate = true;
      state.updateStatus = 'Checking...';
      state.updateMessage = 'Connecting to native updater...';
      if (state.activeView === 'settings') renderAll();
      window.AndroidUpdater.checkForUpdates();
      return;
    }

    if (!navigator.onLine) {
      state.updateStatus = 'Offline';
      state.updateAvailable = false;
      state.updateMessage = 'No internet connection. Running offline local build.';
      if (state.activeView === 'settings') renderAll();
      return;
    }

    state.isCheckingUpdate = true;
    state.updateStatus = 'Checking...';
    state.updateMessage = 'Checking Git repository for new version...';
    if (state.activeView === 'settings') renderAll();

    const cacheBustUrl = REMOTE_VERSION_URL + (REMOTE_VERSION_URL.includes('?') ? '&' : '?') + 't=' + Date.now();

    fetch(cacheBustUrl, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        const latestVer = data && data.version ? String(data.version).trim() : null;
        state.remoteVersion = latestVer;

        if (!latestVer) {
          state.updateStatus = 'Invalid Info';
          state.updateAvailable = false;
          state.updateMessage = 'Could not read remote version info.';
          return;
        }

        if (compareVersions(latestVer, CURRENT_APP_VERSION) > 0) {
          state.updateAvailable = true;
          state.updateStatus = 'Update Available';
          state.updateMessage = 'New updates are available (v' + latestVer + ').' + (data.notes ? ' — ' + data.notes : '');
        } else {
          state.updateAvailable = false;
          state.updateStatus = 'Up to Date';
          state.updateMessage = 'You are on the latest version (v' + CURRENT_APP_VERSION + ').';
        }
      })
      .catch(function () {
        state.updateAvailable = false;
        state.updateStatus = 'Offline / Unreachable';
        state.updateMessage = 'No internet connection or Git update server unreachable.';
      })
      .finally(function () {
        state.isCheckingUpdate = false;
        if (state.activeView === 'settings') renderAll();
      });
  }

  // =========================================================================
  // সেকশন: CONFIG STORAGE & VISUAL ACUITY CHART RENDERING
  // =========================================================================

  function loadSavedConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return;
      if (Optotypes.CHART_LABELS[saved.chartType]) state.chartType = saved.chartType;
      if (saved.displayMode === 'full' || saved.displayMode === 'single') state.displayMode = saved.displayMode;
      if (typeof saved.duochrome === 'boolean') state.duochrome = saved.duochrome;
      if (typeof saved.mirror === 'boolean') state.mirror = saved.mirror;
      if (DISTANCES.includes(saved.distanceMeters)) state.distanceMeters = saved.distanceMeters;
      if (typeof saved.calBarPx === 'number' && saved.calBarPx >= 150 && saved.calBarPx <= 1200) {
        state.calBarPx = saved.calBarPx;
      }
    } catch (e) {}
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        chartType: state.chartType,
        displayMode: state.displayMode,
        duochrome: state.duochrome,
        mirror: state.mirror,
        distanceMeters: state.distanceMeters,
        calBarPx: state.calBarPx
      }));
    } catch (e) {}
  }

  function regenerateLine() {
    const level = Optotypes.ACUITY_LEVELS[state.acuityIndex];
    state.currentSymbols = Optotypes.generateSymbolsForLine(state.chartType, level.count);
    state.singleIndex = 0;
  }

  function renderChartHUD() {
    const level = Optotypes.ACUITY_LEVELS[state.acuityIndex];
    const sizePx = Optotypes.calculateOptotypePx(level.denom, state.distanceMeters, state.calBarPx);

    const hudChart = document.getElementById('hud-chart-type');
    const hudMirrorBadge = document.getElementById('hud-mirror-badge');
    const hudMetric = document.getElementById('hud-metric');
    const hudImperial = document.getElementById('hud-imperial');
    const hudLogmar = document.getElementById('hud-logmar');
    const hudDist = document.getElementById('hud-distance');
    const hudMode = document.getElementById('hud-display-mode');
    const hudMirrorText = document.getElementById('hud-mirror-text');
    const row = document.getElementById('optotype-row');

    if (hudChart) hudChart.textContent = Optotypes.CHART_LABELS[state.chartType].toUpperCase();
    if (hudMirrorBadge) hudMirrorBadge.classList.toggle('hidden', !state.mirror);
    if (hudMetric) hudMetric.textContent = level.metric;
    if (hudImperial) hudImperial.textContent = level.imperial;
    if (hudLogmar) hudLogmar.textContent = level.logmar;
    if (hudDist) hudDist.textContent = state.distanceMeters.toFixed(1) + ' m';
    if (hudMode) {
      hudMode.textContent = state.displayMode === 'full'
        ? 'Full Line (' + level.count + ')'
        : 'Single (' + (state.singleIndex + 1) + '/' + level.count + ')';
    }
    if (hudMirrorText) hudMirrorText.textContent = state.mirror ? 'ON' : 'Off';

    document.body.classList.toggle('duochrome-active', state.duochrome);
    document.body.classList.toggle('mirror-active', state.mirror);

    if (row) {
      row.innerHTML = '';
      row.style.gap = sizePx.toFixed(2) + 'px';
      const items = state.displayMode === 'single'
        ? [state.currentSymbols[state.singleIndex]]
        : state.currentSymbols;

      items.forEach(function (sym) {
        row.appendChild(Optotypes.createOptotypeElement(state.chartType, sym, sizePx));
      });
    }
  }

  // =========================================================================
  // সেকশন: MENU, SETTINGS & EXIT CONFIRM RENDERERS
  // =========================================================================

 function renderCardMenu(container) {
    const cardsHTML = MENU_CARDS_12.map(function (card) {
      const isActiveChart = card.action === 'selectChart' && state.chartType === card.value;
      const cls = 'menu-card nav-card' + (isActiveChart ? ' is-active-chart' : '');
      return (
        '<button type="button" class="' + cls + '" data-action="' + card.action + '" data-value="' + card.value + '">' +
          '<span class="card-icon" style="display:inline-flex; align-items:center; justify-content:center; min-width:56px; height:48px; padding:0 10px; border-radius:14px; background:rgba(255,255,255,0.78); box-shadow:inset 0 0 0 1px rgba(203,213,225,0.75);">' + card.icon + '</span>' +
          '<span class="card-title-bn">' + card.title + '</span>' +
          '<span class="card-sub-en">' + card.sub + '</span>' +
        '</button>'
      );
    }).join('');

    container.innerHTML =
      '<div class="menu-top-bar">' +
        '<div>' +
          '<h2>OptomBD Menu</h2>' +
          '<p>Select an option using remote or pointer</p>' +
        '</div>' +
        '<button type="button" id="btn-back-to-chart" class="nav-pill-btn primary">Chart ✕</button>' +
      '</div>' +
      '<div class="cards-grid-12">' + cardsHTML + '</div>';

    const closeBtn = document.getElementById('btn-back-to-chart');
    if (closeBtn) closeBtn.onclick = function () { setView('chart'); };

    const cards = Array.from(container.querySelectorAll('.nav-card'));
    if (state.menuFocusIndex >= cards.length) state.menuFocusIndex = 0;
    cards.forEach(function (card, idx) {
      card.classList.toggle('focused', idx === state.menuFocusIndex);
      card.onclick = function () {
        state.menuFocusIndex = idx;
        executeCardAction(card);
      };
    });
  }

  function renderSettingsPage(container) {
    const pxPerMm = (state.calBarPx / 100).toFixed(2);
    const alertClass = state.updateAvailable
      ? 'update-banner has-update'
      : (navigator.onLine ? 'update-banner' : 'update-banner is-offline');

    container.innerHTML =
      '<div class="subpage-card">' +
        '<div class="subpage-header">' +
          '<div>' +
            '<h2>Settings</h2>' +
            '<p>Mirror, Duochrome, Distance, 100mm Calibration & System Updates</p>' +
          '</div>' +
          '<button type="button" id="btn-set-back" class="nav-pill-btn primary">◄ Back to Menu</button>' +
        '</div>' +

        '<div class="settings-grid">' +
          '<div class="setting-box">' +
            '<div><h3>Mirror Mode</h3><p>Horizontal flip for mirror setup</p></div>' +
            '<button type="button" id="set-mirror" class="nav-pill-btn">' + (state.mirror ? 'ON' : 'OFF') + '</button>' +
          '</div>' +

          '<div class="setting-box">' +
            '<div><h3>Duochrome (Red / Green)</h3><p>Red-green background on all charts</p></div>' +
            '<button type="button" id="set-duo" class="nav-pill-btn">' + (state.duochrome ? 'ON' : 'OFF') + '</button>' +
          '</div>' +

          '<div class="setting-box">' +
            '<div><h3>Viewing Distance</h3><p>Patient test distance</p></div>' +
            '<button type="button" id="set-dist" class="nav-pill-btn">' + state.distanceMeters.toFixed(1) + ' m</button>' +
          '</div>' +

          '<div class="setting-box">' +
            '<div><h3>Presentation Mode</h3><p>Full line or single optotype</p></div>' +
            '<button type="button" id="set-mode" class="nav-pill-btn">' + (state.displayMode === 'full' ? 'Full Line' : 'Single') + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="update-card ' + alertClass + '">' +
          '<div class="update-info">' +
            '<div class="update-version-row">' +
              '<span class="version-badge">Current Version: v' + CURRENT_APP_VERSION + '</span>' +
              '<span class="status-chip">' + state.updateStatus + '</span>' +
            '</div>' +
            '<p class="update-msg">' + state.updateMessage + '</p>' +
          '</div>' +
          '<button type="button" id="btn-check-update" class="nav-pill-btn primary" ' + (state.isCheckingUpdate ? 'disabled' : '') + '>' +
            (state.isCheckingUpdate ? 'Checking...' : 'Check for Updates') +
          '</button>' +
        '</div>' +

        '<div class="cal-page-body">' +
          '<div class="cal-controls-row">' +
            '<button type="button" id="btn-cal-minus" class="cal-step-btn">◄ -2 px</button>' +
            '<div class="cal-readout-pill">100mm Bar: ' + state.calBarPx + ' px (' + pxPerMm + ' px/mm)</div>' +
            '<button type="button" id="btn-cal-plus" class="cal-step-btn">+2 px ►</button>' +
          '</div>' +
          '<div class="cal-track">' +
            '<div id="calibration-bar" style="width: ' + state.calBarPx + 'px;">' +
              '<span>0 mm</span><span>100 mm</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('btn-set-back').onclick = function () { setView('menu'); };
    document.getElementById('btn-check-update').onclick = checkForGitUpdates;

    document.getElementById('set-mirror').onclick = function () {
      state.mirror = !state.mirror;
      saveConfig();
      renderAll();
    };
    document.getElementById('set-duo').onclick = function () {
      state.duochrome = !state.duochrome;
      saveConfig();
      renderAll();
    };
    document.getElementById('set-dist').onclick = function () {
      const idx = DISTANCES.indexOf(state.distanceMeters);
      state.distanceMeters = DISTANCES[(idx + 1) % DISTANCES.length];
      saveConfig();
      renderAll();
    };
    document.getElementById('set-mode').onclick = function () {
      state.displayMode = state.displayMode === 'full' ? 'single' : 'full';
      state.singleIndex = 0;
      saveConfig();
      renderAll();
    };
    document.getElementById('btn-cal-minus').onclick = function () {
      state.calBarPx = Math.max(150, state.calBarPx - 2);
      saveConfig();
      renderAll();
    };
    document.getElementById('btn-cal-plus').onclick = function () {
      state.calBarPx = Math.min(1200, state.calBarPx + 2);
      saveConfig();
      renderAll();
    };
  }

  const EXIT_APP_LOGO_SVG =
    '<svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">' +
      '<path d="M4 24 C11 12, 37 12, 44 24 C37 36, 11 36, 4 24 Z" fill="none" stroke="#ffffff" stroke-width="3.2"/>' +
      '<circle cx="24" cy="24" r="7" fill="#ffffff"/>' +
      '<circle cx="22" cy="22" r="2.2" fill="#0284c7"/>' +
    '</svg>';

  function exitOptomBDApp() {
    try {
      if (window.Android && typeof window.Android.exitApp === 'function') {
        window.Android.exitApp();
        return;
      }
    } catch (e) {}

    try {
      if (window.AndroidInterface && typeof window.AndroidInterface.exitApp === 'function') {
        window.AndroidInterface.exitApp();
        return;
      }
    } catch (e) {}

    try {
      window.open('', '_self');
      window.close();
    } catch (e) {}

    const statusEl = document.getElementById('optom-exit-note');
    if (statusEl) {
      statusEl.textContent = 'Please use your device Home/Back button to exit the app window.';
    }
  }

  const EXIT_LOGO_PATH = 'assets/others/optombd_logo.png';
  const EXIT_BANNER_PATH = 'assets/others/optombd_banner.png';

  const EXIT_FALLBACK_LOGO_SVG =
    '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">' +
      '<path d="M4 24 C11 12, 37 12, 44 24 C37 36, 11 36, 4 24 Z" fill="none" stroke="#0284c7" stroke-width="3.2"/>' +
      '<circle cx="24" cy="24" r="7" fill="#0284c7"/>' +
      '<circle cx="22" cy="22" r="2.2" fill="#ffffff"/>' +
    '</svg>';

  function exitOptomBDApp() {
    try {
      if (window.Android && typeof window.Android.exitApp === 'function') {
        window.Android.exitApp();
        return;
      }
    } catch (e) {}

    try {
      if (window.AndroidInterface && typeof window.AndroidInterface.exitApp === 'function') {
        window.AndroidInterface.exitApp();
        return;
      }
    } catch (e) {}

    try {
      window.open('', '_self');
      window.close();
    } catch (e) {}

    const statusEl = document.getElementById('optom-exit-note');
    if (statusEl) {
      statusEl.textContent = 'Please use your device Home/Back button to exit the app window.';
    }
  }

  function renderExitConfirmPage(container) {
    container.innerHTML =
      '<div class="exit-modal-card" role="dialog" aria-modal="true" aria-labelledby="optom-exit-title">' +
        '<button type="button" id="btn-exit-top-x" class="optom-exit-close-x" title="Exit App" aria-label="Exit App">✕</button>' +
        '<div class="optom-exit-split">' +
          '<div class="optom-exit-left">' +
            '<div class="optom-exit-logo-wrap">' +
              '<img id="optom-exit-logo-img" src="' + EXIT_LOGO_PATH + '" alt="OptomBD Logo" class="optom-exit-logo-img" />' +
              '<div id="optom-exit-logo-fallback" class="hidden">' + EXIT_FALLBACK_LOGO_SVG + '</div>' +
            '</div>' +
            '<h3 id="optom-exit-title" style="margin:0 0 6px; font-size:1.35rem; color:#0f172a;">Exit OptomBD?</h3>' +
            '<p style="margin:0 0 16px; color:#475569; font-size:0.95rem;">Stay on the chart, open Menu, or exit the application.</p>' +
            '<div class="exit-actions">' +
              '<button type="button" id="btn-stay-chart" class="exit-stay-btn">Stay in Chart</button>' +
              '<button type="button" id="btn-confirm-exit" class="exit-confirm-btn">Menu</button>' +
              '<button type="button" id="btn-exit-app-red" class="optom-exit-red-btn"><span>✕</span><span>Exit App</span></button>' +
            '</div>' +
            '<p id="optom-exit-note" style="margin:10px 0 0; font-size:0.84rem; color:#b91c1c; font-weight:600; min-height:1.1em;"></p>' +
          '</div>' +

          '<div class="optom-exit-banner-box">' +
            '<img id="optom-exit-banner-img" src="' + EXIT_BANNER_PATH + '" alt="OptomBD Banner" class="optom-exit-banner-img" />' +
            '<div id="optom-exit-banner-fallback" class="hidden" style="text-align:center; padding:14px; color:#0369a1; font-weight:800;">OptomBD Clinical System</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const logoImg = document.getElementById('optom-exit-logo-img');
    const logoFallback = document.getElementById('optom-exit-logo-fallback');
    if (logoImg && logoFallback) {
      logoImg.onerror = function () {
        logoImg.classList.add('hidden');
        logoFallback.classList.remove('hidden');
      };
    }

    const bannerImg = document.getElementById('optom-exit-banner-img');
    const bannerFallback = document.getElementById('optom-exit-banner-fallback');
    if (bannerImg && bannerFallback) {
      bannerImg.onerror = function () {
        bannerImg.classList.add('hidden');
        bannerFallback.classList.remove('hidden');
      };
    }

    const stayBtn = document.getElementById('btn-stay-chart');
    const menuBtn = document.getElementById('btn-confirm-exit');
    const redBtn = document.getElementById('btn-exit-app-red');
    const topXBtn = document.getElementById('btn-exit-top-x');

    if (stayBtn) stayBtn.onclick = function () { setView('chart'); };
    if (menuBtn) menuBtn.onclick = function () { setView('menu'); };
    if (redBtn) redBtn.onclick = exitOptomBDApp;
    if (topXBtn) topXBtn.onclick = exitOptomBDApp;

    const actionButtons = [stayBtn, menuBtn, redBtn].filter(Boolean);
    if (actionButtons[0]) {
      setTimeout(function () {
        try {
          actionButtons[0].focus();
        } catch (e) {}
      }, 0);
    }

    container.onkeydown = function (event) {
      if (state.activeView !== 'exitConfirm') return;
      const key = event.key;
      const code = event.keyCode;
      const idx = actionButtons.indexOf(document.activeElement);

      if (key === 'ArrowRight' || code === 39) {
        event.preventDefault();
        const next = idx >= 0 ? (idx + 1) % actionButtons.length : 0;
        actionButtons[next].focus();
      } else if (key === 'ArrowLeft' || code === 37) {
        event.preventDefault();
        const prev = idx >= 0 ? (idx - 1 + actionButtons.length) % actionButtons.length : actionButtons.length - 1;
        actionButtons[prev].focus();
      }
    };
  }
  // =========================================================================
  // সেকশন: VIEW SWITCHING, STEP BACK & MASTER RENDER
  // =========================================================================

  function executeCardAction(card) {
    const action = card.getAttribute('data-action');
    const val = card.getAttribute('data-value');

    if (action === 'selectChart') {
      state.chartType = val;
      regenerateLine();
      saveConfig();
      setView('chart');
    } else if (action === 'openAnatomy') {
      setView('anatomy');
    } else if (action === 'openDiseases') {
      const diseasesMod = getDiseasesModule();
      if (diseasesMod && typeof diseasesMod.resetToList === 'function') {
        diseasesMod.resetToList();
      }
      setView('diseases');
      setView('diseases');
    } else if (action === 'openSettings') {
      setView('settings');
    } else if (action === 'openDeveloper') {
      setView('developer');
    } else if (action === 'openOurApps') {
      setView('ourApps');
    } else if (action === 'openIshihara') {
      setView('ishihara');
    }
  }

  function setView(viewName) {
    state.activeView = viewName;
    renderAll();
  }

  function handleStepBack(e) {
    const subPages = ['settings', 'anatomy', 'diseases', 'ishihara', 'developer', 'ourApps'];
    if (subPages.includes(state.activeView)) {
      if (e) e.preventDefault();
      setView('menu');
      return true;
    }
    if (state.activeView === 'menu') {
      if (e) e.preventDefault();
      setView('chart');
      return true;
    }
    if (state.activeView === 'chart') {
      if (e) e.preventDefault();
      setView('exitConfirm');
      return true;
    }
    if (state.activeView === 'exitConfirm') {
      if (e) e.preventDefault();
      setView('chart');
      return true;
    }
    return false;
  }

  function renderAll() {
    renderChartHUD();

    const overlay = document.getElementById('tv-menu-overlay');
    const container = document.getElementById('overlay-container');
    if (!overlay || !container) return;

    overlay.classList.toggle('anatomy-mode', state.activeView === 'anatomy' || state.activeView === 'diseases');

    if (state.activeView === 'chart') {
      overlay.classList.add('hidden');
      return;
    }

    overlay.classList.remove('hidden');

    if (state.activeView === 'menu') {
      renderCardMenu(container);
    } else if (state.activeView === 'settings') {
      renderSettingsPage(container);
    } else if (state.activeView === 'anatomy') {
      AnatomyPage.render(container, function () { setView('menu'); });
    } else if (state.activeView === 'diseases') {
      const diseasesMod = getDiseasesModule();
      if (diseasesMod && typeof diseasesMod.render === 'function') {
        diseasesMod.render(container, function () { setView('menu'); });
      }
    } else if (state.activeView === 'developer') {
      DeveloperPage.render(container, function () { setView('menu'); });
    } else if (state.activeView === 'ourApps') {
      OurAppsPage.render(container, function () { setView('menu'); });
    } else if (state.activeView === 'exitConfirm') {
      renderExitConfirmPage(container);
    } else if (state.activeView === 'ishihara') {
      renderIshiharaPage(container);
    }
  }

  // =========================================================================
  // সেকশন: CHART CONTROLS & KEYBOARD / TV REMOTE EVENT BINDING
  // =========================================================================

  function goBigger() {
    if (state.acuityIndex > 0) {
      state.acuityIndex--;
      regenerateLine();
      renderAll();
    }
  }

  function goSmaller() {
    if (state.acuityIndex < Optotypes.ACUITY_LEVELS.length - 1) {
      state.acuityIndex++;
      regenerateLine();
      renderAll();
    }
  }

  function goNextRandom() {
    const level = Optotypes.ACUITY_LEVELS[state.acuityIndex];
    if (state.displayMode === 'single' && state.singleIndex < level.count - 1) {
      state.singleIndex++;
    } else {
      regenerateLine();
    }
    renderAll();
  }

  function goPrevRandom() {
    if (state.displayMode === 'single' && state.singleIndex > 0) {
      state.singleIndex--;
    } else {
      regenerateLine();
    }
    renderAll();
  }

  function bindEvents() {
    document.getElementById('btn-up').onclick = goBigger;
    document.getElementById('btn-down').onclick = goSmaller;
    document.getElementById('btn-left').onclick = goPrevRandom;
    document.getElementById('btn-right').onclick = goNextRandom;
    document.getElementById('btn-menu').onclick = function () { setView('menu'); };

    try {
      window.history.pushState({ optombd: true }, '');
      window.addEventListener('popstate', function () {
        window.history.pushState({ optombd: true }, '');
        handleStepBack(null);
      });
    } catch (e) {}

    document.addEventListener('keydown', function (e) {
  const key = e.key;
  const code = e.keyCode || e.which;

  const isUp = key === 'ArrowUp' || key === 'Up' || code === 19 || code === 38;
      const isDown = key === 'ArrowDown' || key === 'Down' || code === 20 || code === 40;
      const isLeft = key === 'ArrowLeft' || key === 'Left' || code === 21 || code === 37;
      const isRight = key === 'ArrowRight' || key === 'Right' || code === 22 || code === 39;
      const isEnter = key === 'Enter' || code === 23 || code === 66 || code === 13;
      const isBack = key === 'Escape' || key === 'Backspace' || code === 4;

      const overlayContainer = document.getElementById('overlay-container');
      const backToMenu = function () { setView('menu'); };

          if (isBack) {
              if (state.activeView === 'diseases') {
                const diseasesMod = getDiseasesModule();
                const handled = diseasesMod && typeof diseasesMod.handleKey === 'function'
                  ? diseasesMod.handleKey(e, overlayContainer, backToMenu)
                  : false;
                console.log('DEBUG ESC in diseases:', { handled: handled, diseasesMod: !!diseasesMod });
                if (handled) {
                  e.preventDefault();
                  if (typeof e.stopPropagation === 'function') e.stopPropagation();
                  if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
                  return;
                }
              }
              handleStepBack(e);
              return;
            }
        

      if (isUp || isDown || isLeft || isRight || isEnter) {
        e.preventDefault();
      }

      if (state.activeView === 'diseases' && (isUp || isDown || isLeft || isRight || isEnter)) {
        const diseasesMod = getDiseasesModule();
        if (diseasesMod && typeof diseasesMod.handleKey === 'function') {
          if (diseasesMod.handleKey(e, overlayContainer, backToMenu)) {
            return;
          }
        }
      }

      if (state.activeView === 'exitConfirm') {
        if (isEnter) {
          setView('chart');
        }
        return;
      }
      if (state.activeView === 'chart') {
        if (isDown) goSmaller();
        else if (isUp) goBigger();
        else if (isRight) goNextRandom();
        else if (isLeft) goPrevRandom();
        else if (isEnter) setView('menu');
        return;
      }

      if (state.activeView === 'menu') {
        const cards = Array.from(document.querySelectorAll('#overlay-container .nav-card'));
        if (!cards.length) return;

        const gridEl = document.querySelector('#overlay-container .cards-grid-12');
        let cols = 4;
        if (gridEl && cards.length > 1) {
          const firstTop = cards[0].getBoundingClientRect().top;
          let rowCount = 0;
          for (let i = 0; i < cards.length; i++) {
            if (Math.abs(cards[i].getBoundingClientRect().top - firstTop) < 5) {
              rowCount++;
            } else {
              break;
            }
          }
          if (rowCount > 0) cols = rowCount;
        }

        if (isRight) {
          state.menuFocusIndex = (state.menuFocusIndex + 1) % cards.length;
          renderAll();
        } else if (isLeft) {
          state.menuFocusIndex = (state.menuFocusIndex - 1 + cards.length) % cards.length;
          renderAll();
        } else if (isDown) {
          const nextIdx = state.menuFocusIndex + cols;
          state.menuFocusIndex = nextIdx < cards.length ? nextIdx : state.menuFocusIndex % cols;
          renderAll();
        } else if (isUp) {
          const prevIdx = state.menuFocusIndex - cols;
          if (prevIdx >= 0) {
            state.menuFocusIndex = prevIdx;
          } else {
            const colPos = state.menuFocusIndex % cols;
            const lastRowStart = Math.floor((cards.length - 1) / cols) * cols;
            state.menuFocusIndex = Math.min(lastRowStart + colPos, cards.length - 1);
          }
          renderAll();
        } else if (isEnter) {
          executeCardAction(cards[state.menuFocusIndex]);
        }
        return;
      }

      if (state.activeView === 'settings') {
        const focusables = Array.from(
          document.querySelectorAll('#overlay-container button:not([disabled])')
        );
        if (!focusables.length) return;

        let currentIdx = focusables.indexOf(document.activeElement);
        if (currentIdx === -1) currentIdx = 0;

        if (isRight || isDown) {
          const nextIdx = (currentIdx + 1) % focusables.length;
          focusables[nextIdx].focus();
        } else if (isLeft || isUp) {
          const prevIdx = (currentIdx - 1 + focusables.length) % focusables.length;
          focusables[prevIdx].focus();
        } else if (isEnter) {
          focusables[currentIdx].click();
        }
        return;
      }

      if (state.activeView === 'anatomy') {
        const container = document.getElementById('overlay-container');
        if (isDown || isRight) {
          AnatomyPage.stepPart(1, container, function () { setView('menu'); });
        } else if (isUp || isLeft) {
          AnatomyPage.stepPart(-1, container, function () { setView('menu'); });
        } else if (isEnter) {
          setView('menu');
        }
        return;
      }

      if (state.activeView === 'diseases') {
        const container = document.getElementById('overlay-container');
        const diseasesMod = getDiseasesModule();
        if (diseasesMod && typeof diseasesMod.handleKey === 'function') {
          diseasesMod.handleKey(e, container, function () { setView('menu'); });
        }
        return;
      }

      if (state.activeView === 'ishihara') {
        if (isRight) {
          ishiharaIndex = (ishiharaIndex + 1) % ISHIHARA_PLATES.length;
          renderAll();
        } else if (isLeft) {
          ishiharaIndex = (ishiharaIndex - 1 + ISHIHARA_PLATES.length) % ISHIHARA_PLATES.length;
          renderAll();
        } else if (isUp || isDown) {
          showIshiharaKey = !showIshiharaKey;
          renderAll();
        } else if (isEnter) {
          setView('menu');
        }
      }
    });
  }

  // অ্যাপ চালু হওয়ার প্রাথমিক ধাপসমূহ
  loadSavedConfig();
  regenerateLine();
  bindEvents();
  renderAll();

  // =========================================================================
  // সেকশন: SPLASH SCREEN (Logo, App Name, Tagline, Developer & Init Status)
  // =========================================================================

  (function initOptomBDSplash() {
    const SPLASH_ID = 'optombd-splash-screen';
    const SPLASH_LOGO_SRC = 'assets/others/optombd_logo.png';
    const SPLASH_DURATION_MS = 1650;

    if (document.getElementById(SPLASH_ID)) return;

    const splashEl = document.createElement('div');
    splashEl.id = SPLASH_ID;
    splashEl.setAttribute('role', 'status');
    splashEl.setAttribute('aria-label', 'OptomBD Splash Screen');

    splashEl.innerHTML =
      '<div class="optom-splash-card">' +
        '<div class="optom-splash-logo-box">' +
          '<img id="optom-splash-logo-img" src="' + SPLASH_LOGO_SRC + '" alt="OptomBD Logo" class="optom-splash-logo-img" />' +
          '<span id="optom-splash-logo-fallback" class="hidden" style="font-weight:800; color:#0284c7; font-size:1.15rem;">OptomBD</span>' +
        '</div>' +
        '<h1 class="optom-splash-title">OptomBD</h1>' +
        '<p class="optom-splash-tagline">Clear vision begins with accurate clinical precision.</p>' +
        '<div class="optom-splash-dev-gap">' +
          '<div class="optom-splash-dev-label">Developed by:</div>' +
          '<div class="optom-splash-dev-name">Mohiuddin Ahmed</div>' +
        '</div>' +
        '<div class="optom-splash-status-wrap">' +
          '<div class="optom-splash-bar-track"><div class="optom-splash-bar-fill"></div></div>' +
          '<p id="optom-splash-status-msg" class="optom-splash-status-text">Initializing clinical visual acuity system...</p>' +
        '</div>' +
      '</div>';

    function attachSplash() {
      if (!document.body || document.getElementById(SPLASH_ID)) return;
      document.body.appendChild(splashEl);

      const logoImg = document.getElementById('optom-splash-logo-img');
      const logoFallback = document.getElementById('optom-splash-logo-fallback');
      if (logoImg && logoFallback) {
        logoImg.onerror = function () {
          logoImg.classList.add('hidden');
          logoFallback.classList.remove('hidden');
        };
      }

      const statusMsg = document.getElementById('optom-splash-status-msg');
      const statusTimer = setTimeout(function () {
        if (statusMsg) {
          statusMsg.textContent = 'Preparing optotypes & calibration modules...';
        }
      }, 800);

      let dismissed = false;
      function dismissSplash() {
        if (dismissed) return;
        dismissed = true;
        clearTimeout(statusTimer);
        clearTimeout(autoHideTimer);
        document.removeEventListener('keydown', onAnyInput, true);
        splashEl.classList.add('splash-hide');
        setTimeout(function () {
          if (splashEl && splashEl.parentNode) {
            splashEl.parentNode.removeChild(splashEl);
          }
        }, 360);
      }

      function onAnyInput() {
        dismissSplash();
      }

      const autoHideTimer = setTimeout(dismissSplash, SPLASH_DURATION_MS);
      splashEl.addEventListener('click', dismissSplash);
      document.addEventListener('keydown', onAnyInput, true);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attachSplash, { once: true });
    } else {
      attachSplash();
    }
  })();
})();