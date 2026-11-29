/**
 * OptomBD Module 3: Developer Profile & Clinical Credit Page
 * File: js/developer.js
 */

(function (window) {
  'use strict';

  const PHOTO_PATH = 'assets/others/mohiuahmed.png';

  const DEVELOPER_INFO = {
    appName: 'OptomBD — Clinical Visual Acuity System',
    version: 'v2.4',
    developerName: 'Mohiuddin Ahmed',
    primaryRole: 'Optometrist & Director, Smart Optics & Eye Care',
    location: 'Damudya, Shariatpur, Bangladesh',
    qualifications: [
      'Diploma in Optometry & Low Vision (DOLV)',
      'Diploma in Electronics Engineering (DPI)',
      'Diploma in Homoeopathic Medicine & Surgery (D.H.M.S.)'
    ],
    trainings: [
      'Surveyorship (Eureka, 2007)',
      'PLC Automation (System Engineering, 2013)',
      'Chip-Level Repairing (KLS, 2016)',
      'App Development (Bongo Academy, 2024)'
    ],
    socialLinks: [
      {
        label: 'YouTube Channel',
        handle: '@mu_ahmed',
        url: 'https://www.youtube.com/@mu_ahmed',
        icon: '▶',
        accent: '#ef4444'
      },
      {
        label: 'Facebook Page',
        handle: 'facebook.com/muahmedofficial',
        url: 'https://www.facebook.com/muahmedofficial',
        icon: 'f',
        accent: '#3b82f6'
      }
    ],
    appDescription:
      'OptomBD is a clinical visual acuity and ocular presentation system designed for eye clinics and vision centers, featuring multi-chart testing, Mirror mode, Duochrome, 100mm screen calibration, and anatomy slides.',
    disclaimer:
      'Verify viewing distance and 100mm screen calibration before clinical assessment.'
  };

  function openExternalUrl(url) {
    if (!url) return;
    try {
      const popup = window.open(url, '_blank', 'noopener,noreferrer');
      if (popup) {
        try {
          popup.focus();
        } catch (focusErr) {}
        return;
      }
    } catch (e) {}

    window.location.href = url;
  }

  function renderDeveloperPage(container, onBackToMenu) {
    const qualListHTML = DEVELOPER_INFO.qualifications
      .map(function (q) {
        return '<li>' + q + '</li>';
      })
      .join('');

    const trainingListHTML = DEVELOPER_INFO.trainings
      .map(function (t) {
        return '<li>' + t + '</li>';
      })
      .join('');

    const socialLinksHTML = DEVELOPER_INFO.socialLinks
      .map(function (item, index) {
        return (
          '<button type="button" class="dev-social-btn nav-pill-btn" data-url="' +
          item.url +
          '" data-index="' +
          index +
          '" style="display:flex; align-items:center; gap:12px; width:100%; justify-content:space-between; padding:12px 16px; border-radius:12px; text-align:left;">' +
            '<span style="display:flex; align-items:center; gap:12px; min-width:0;">' +
              '<span style="display:inline-flex; align-items:center; justify-content:center; width:36px; height:36px; border-radius:10px; background:' +
              item.accent +
              '; color:#ffffff; font-weight:700; font-size:1.05rem; flex-shrink:0;">' +
              item.icon +
              '</span>' +
              '<span style="display:flex; flex-direction:column; min-width:0;">' +
                '<strong style="font-size:1rem; line-height:1.25;">' +
                item.label +
                '</strong>' +
                '<span style="font-size:0.88rem; opacity:0.82; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' +
                item.handle +
                '</span>' +
              '</span>' +
            '</span>' +
            '<span style="font-size:0.95rem; opacity:0.85; flex-shrink:0;">↗</span>' +
          '</button>'
        );
      })
      .join('');

    container.innerHTML =
      '<div class="subpage-card dev-large-stage">' +
        '<div class="subpage-header dev-large-header">' +
          '<div>' +
            '<h2>About Developer</h2>' +
            '<p>' + DEVELOPER_INFO.appName + ' • ' + DEVELOPER_INFO.version + '</p>' +
          '</div>' +
          '<button type="button" id="btn-dev-back" class="nav-pill-btn primary dev-back-large">◄ Back to Menu</button>' +
        '</div>' +

        '<div class="dev-profile-grid dev-large-grid" style="align-items:stretch;">' +
          '<div class="dev-card primary-card dev-large-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">' +
            '<div style="display:flex; align-items:center; gap:18px; flex-wrap:wrap;">' +
              '<div class="dev-photo-frame" style="position:relative; width:176px; height:192px; min-width:176px; min-height:192px; margin:0; border-radius:18px; overflow:hidden; border:3px solid #0284c7; background:#e0f2fe; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' +
                '<img id="dev-profile-photo" src="' + PHOTO_PATH + '" alt="Mohiuddin Ahmed" class="dev-photo-img" style="width:100%; height:100%; max-width:100%; max-height:100%; object-fit:cover; object-position:center top; border:none; border-radius:0; display:block;" />' +
                '<div id="dev-photo-fallback" class="dev-photo-fallback hidden" style="position:absolute; inset:0; width:100%; height:100%; border:none; border-radius:0; background:#e0f2fe; color:#0369a1; font-weight:800; font-size:1.2rem; display:flex; align-items:center; justify-content:center;">M. U. Ahmed</div>' +
              '</div>' +

              '<div style="flex:1; min-width:180px;">' +
                '<h3 class="dev-name-lg" style="margin:0;">' + DEVELOPER_INFO.developerName + '</h3>' +
                '<p class="dev-role dev-role-lg" style="margin:6px 0 0;">' + DEVELOPER_INFO.primaryRole + '</p>' +
                '<p class="dev-meta dev-meta-lg" style="margin:6px 0 0;">📍 ' + DEVELOPER_INFO.location + '</p>' +
              '</div>' +
            '</div>' +

            '<div class="dev-qual-box" style="margin-top:2px;">' +
              '<div class="dev-qual-title dev-qual-title-lg">Qualifications</div>' +
              '<ul class="dev-qual-list dev-qual-list-lg">' + qualListHTML + '</ul>' +
              '<div class="dev-qual-title dev-qual-title-lg" style="margin-top:10px;">Trainings</div>' +
              '<ul class="dev-qual-list dev-qual-list-lg">' + trainingListHTML + '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="dev-card dev-large-card dev-about-col" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">' +
            '<div style="display:flex; flex-direction:column; gap:14px;">' +
              '<div>' +
                '<span class="dev-tag">ABOUT APP</span>' +
                '<h3 class="dev-about-heading">About OptomBD</h3>' +
                '<p class="dev-text dev-text-lg">' + DEVELOPER_INFO.appDescription + '</p>' +
              '</div>' +

              '<div class="dev-social-box" style="display:flex; flex-direction:column; gap:10px;">' +
                '<div class="dev-qual-title dev-qual-title-lg" style="margin-bottom:2px;">Connect & Channels</div>' +
                socialLinksHTML +
              '</div>' +
            '</div>' +

            '<div class="dev-disclaimer dev-disclaimer-lg">' + DEVELOPER_INFO.disclaimer + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const imgEl = document.getElementById('dev-profile-photo');
    const fallbackEl = document.getElementById('dev-photo-fallback');
    if (imgEl && fallbackEl) {
      imgEl.onerror = function () {
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
      };
      imgEl.onload = function () {
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
      };
      if (imgEl.complete && imgEl.naturalWidth === 0) {
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
      }
    }

    const backBtn = document.getElementById('btn-dev-back');
    const socialButtons = Array.from(container.querySelectorAll('.dev-social-btn'));
    const focusableButtons = [backBtn].concat(socialButtons).filter(Boolean);

    socialButtons.forEach(function (btn) {
      btn.onclick = function (event) {
        if (event && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
        const targetUrl = btn.getAttribute('data-url');
        openExternalUrl(targetUrl);
      };
    });

    if (backBtn) {
      backBtn.onclick = onBackToMenu;
    }

    container.onkeydown = function (event) {
      const key = event.key;
      const code = event.keyCode;
      const currentIdx = focusableButtons.indexOf(document.activeElement);

      if (key === 'ArrowDown' || code === 40) {
        event.preventDefault();
        const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % focusableButtons.length : 0;
        focusableButtons[nextIdx].focus();
      } else if (key === 'ArrowUp' || code === 38) {
        event.preventDefault();
        const prevIdx =
          currentIdx >= 0
            ? (currentIdx - 1 + focusableButtons.length) % focusableButtons.length
            : focusableButtons.length - 1;
        focusableButtons[prevIdx].focus();
      }
    };

    if (focusableButtons[0]) {
      setTimeout(function () {
        try {
          focusableButtons[0].focus();
        } catch (focusErr) {}
      }, 0);
    }
  }

  window.OptomBDDeveloper = {
    render: renderDeveloperPage
  };
})(window);