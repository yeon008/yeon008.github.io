(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Elements
  ------------------------------------------------------------------ */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var secWebtoon = document.getElementById('webtoon');
  var secAI = document.getElementById('ai');
  var secYoutube = document.getElementById('youtube');
  var secPublishing = document.getElementById('publishing');
  var secArt = document.getElementById('art');
  var secResume = document.getElementById('resume');
  var workSections = [secWebtoon, secAI, secYoutube, secPublishing, secArt];
  var filterCount = document.getElementById('filterCount');
  var workTop = document.getElementById('work');
  var stickyHeader = document.querySelector('.header');
  var stickyBar = document.querySelector('.filterbar');
  var currentFilter = 'webtoon';

  var sectionTargets = {
    webtoon: '#webtoon',
    ai: '#ai',
    youtube: '#youtube',
    publishing: '#publishing',
    art: '#art',
    resume: '#resume'
  };

  var sectionAliases = {
    'youtube': 'youtube',
    'youtube-channel': 'youtube',
    'publishing': 'publishing',
    'publish': 'publishing',
    'book': 'publishing'
  };

  /* Sticky header + tab bar height feeds scroll-padding, so a section never
     lands under the bar (the bar wraps to two rows on small phones). */
  function syncStickyOffset() {
    var h = (stickyHeader ? stickyHeader.offsetHeight : 0) + (stickyBar ? stickyBar.offsetHeight : 0);
    document.documentElement.style.scrollPaddingTop = h + 'px';
  }

  /* Subtle elevation on the fixed header once the page moves */
  function syncHeaderState() {
    if (!stickyHeader) return;
    stickyHeader.classList.toggle('is-stuck', window.scrollY > 6);
  }
  window.addEventListener('scroll', syncHeaderState, { passive: true });
  syncHeaderState();

  /* ------------------------------------------------------------------
     Tabs — only the active section is shown (default: 01 Webtoon)
  ------------------------------------------------------------------ */
  function applyFilter(filter, options) {
    options = options || {};
    if (sectionAliases[filter]) filter = sectionAliases[filter];
    if (!sectionTargets[filter]) filter = 'webtoon';
    currentFilter = filter;

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter ? 'true' : 'false');
    });

    var isResume = filter === 'resume';

    secResume.hidden = !isResume;

    workSections.forEach(function (sec) {
      var match = !isResume && sec.getAttribute('data-sec') === filter;
      sec.hidden = !match;
    });

    if (filterCount) {
      if (isResume) {
        filterCount.textContent = 'Resume';
      } else {
        var count = 0;
        workSections.forEach(function (sec) {
          if (sec.hidden) return;
          count += sec.querySelectorAll('.tile:not(.pub-logo), .linkcard, .works-list > li').length;
        });
        filterCount.textContent = count + ' works';
      }
    }

    if (options.scrollTo) {
      var target = document.querySelector(typeof options.scrollTo === 'string' ? options.scrollTo : sectionTargets[filter]);
      if (target) {
        syncStickyOffset();
        // wait a frame so hidden sections settle before measuring
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'), { scrollTo: sectionTargets[chip.getAttribute('data-filter')] });
    });
  });

  syncStickyOffset();
  window.addEventListener('resize', syncStickyOffset);
  if (window.ResizeObserver && stickyBar) {
    try { new ResizeObserver(syncStickyOffset).observe(stickyBar); } catch (e) {}
  }

  /* Header nav / index / hero buttons: switch filter and scroll */
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function (el) {
    el.addEventListener('click', function (event) {
      var go = el.getAttribute('data-goto');
      if (!sectionTargets[go]) return;
      event.preventDefault();
      applyFilter(go, { scrollTo: sectionTargets[go] });
    });
  });

  /* Brand link -> top */
  Array.prototype.forEach.call(document.querySelectorAll('.brand'), function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* Restore tab from URL hash, e.g. index.html#art — otherwise open 01 Webtoon */
  function filterFromHash(useDefault) {
    var hash = decodeURIComponent((window.location.hash || '').replace('#', '')).trim();
    if (sectionAliases[hash]) hash = sectionAliases[hash];
    if (sectionTargets[hash]) {
      applyFilter(hash);
    } else if (useDefault) {
      applyFilter('webtoon');
    }
  }
  filterFromHash(true);
  window.addEventListener('hashchange', function () { filterFromHash(false); });

  /* ------------------------------------------------------------------
     Lightbox
  ------------------------------------------------------------------ */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbK = document.getElementById('lbK');
  var lbT = document.getElementById('lbT');
  var lbD = document.getElementById('lbD');
  var lbCount = document.getElementById('lbCount');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbBody = document.getElementById('lbBody');
  var lbCap = document.getElementById('lbCap');

  var lbList = [];
  var lbIndex = 0;
  var lastFocus = null;

  function visibleTiles() {
    return Array.prototype.filter.call(document.querySelectorAll('.tile'), function (tile) {
      return !tile.closest('[hidden]');
    });
  }

  function tileData(tile) {
    var img = tile.querySelector('img');
    var k = tile.querySelector('.tile-cap .k');
    var h = tile.querySelector('.tile-cap h3');
    var p = tile.querySelector('.tile-cap p');
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') || '',
      k: k ? k.textContent.trim() : '',
      t: h ? h.textContent.trim() : '',
      d: p ? p.textContent.trim() : ''
    };
  }

  function renderLightbox() {
    if (!lbList.length) return;
    var data = tileData(lbList[lbIndex]);
    lbImg.setAttribute('src', data.src);
    lbImg.setAttribute('alt', data.alt);
    lbK.textContent = data.k;
    lbT.textContent = data.t;
    lbD.textContent = data.d;
    lbD.hidden = !data.d;
    lbCount.textContent = (lbIndex + 1) + ' / ' + lbList.length;

    var multi = lbList.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;

    // Preload neighbouring images
    if (multi) {
      [-1, 1].forEach(function (offset) {
        var neighbour = lbList[(lbIndex + offset + lbList.length) % lbList.length];
        var img = neighbour.querySelector('img');
        if (img) {
          var pre = new Image();
          pre.src = img.getAttribute('src');
        }
      });
    }
  }

  function openLightbox(tile) {
    lbList = visibleTiles();
    lbIndex = lbList.indexOf(tile);
    if (lbIndex < 0) lbIndex = 0;
    lastFocus = document.activeElement;
    renderLightbox();
    lb.hidden = false;
    document.body.classList.add('lb-open');
    try { lbClose.focus({ preventScroll: true }); } catch (e) { lbClose.focus(); }
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    lbImg.setAttribute('src', '');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
  }

  function stepLightbox(delta) {
    if (!lbList.length || lb.hidden) return;
    lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
    renderLightbox();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.tile-media'), function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(btn.closest('.tile'));
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  lbNext.addEventListener('click', function () { stepLightbox(1); });

  // Click on the dark backdrop (not the image / captions / buttons) closes
  lb.addEventListener('click', function (event) {
    if (event.target === lb || event.target === lbBody) closeLightbox();
  });

  document.addEventListener('keydown', function (event) {
    if (lb.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); }
  });

  // Touch swipe on mobile
  var touchX = null;
  var touchY = null;
  lbBody.addEventListener('touchstart', function (event) {
    if (event.touches.length === 1) {
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
    }
  }, { passive: true });
  lbBody.addEventListener('touchend', function (event) {
    if (touchX === null) return;
    var t = event.changedTouches[0];
    var dx = t.clientX - touchX;
    var dy = t.clientY - touchY;
    touchX = null;
    touchY = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  /* ------------------------------------------------------------------
     Conti vertical scroll viewer (webtoon-style continuous scroll)
  ------------------------------------------------------------------ */
  var cv = document.getElementById('contiViewer');
  var cvScroll = document.getElementById('cvScroll');
  var cvPages = document.getElementById('cvPages');
  var cvClose = document.getElementById('cvClose');
  var cvZoom = document.getElementById('cvZoom');
  var cvTop = document.getElementById('cvTop');
  var cvCount = document.getElementById('cvCount');
  var openContiBtn = document.getElementById('openConti');
  var cvImgs = cv ? Array.prototype.slice.call(cvPages.querySelectorAll('img')) : [];
  var cvLastFocus = null;
  var cvTick = false;

  function cvPageIndex() {
    if (!cvImgs.length) return 0;
    var line = cvScroll.getBoundingClientRect().top + cvScroll.clientHeight * 0.35;
    var idx = 0;
    for (var i = 0; i < cvImgs.length; i++) {
      if (cvImgs[i].getBoundingClientRect().top <= line) idx = i;
      else break;
    }
    return idx;
  }

  function updateCvCount() {
    if (!cvCount) return;
    if (!cvImgs.length) { cvCount.textContent = '0 / 0'; return; }
    cvCount.textContent = (cvPageIndex() + 1) + ' / ' + cvImgs.length;
  }

  function openConti() {
    if (!cv) return;
    cvLastFocus = document.activeElement;
    cv.classList.remove('cv-zoom');
    if (cvZoom) {
      cvZoom.setAttribute('aria-pressed', 'false');
      cvZoom.textContent = '확대';
    }
    cv.hidden = false;
    document.body.classList.add('cv-open');
    cvScroll.scrollTop = 0;
    cvScroll.scrollLeft = 0;
    updateCvCount();
    // focus the scroll area so PageDown / arrow keys scroll the strip right away
    try { cvScroll.focus({ preventScroll: true }); } catch (e) { cvScroll.focus(); }
  }

  function closeConti() {
    if (!cv || cv.hidden) return;
    cv.hidden = true;
    document.body.classList.remove('cv-open');
    cv.classList.remove('cv-zoom');
    if (cvZoom) {
      cvZoom.setAttribute('aria-pressed', 'false');
      cvZoom.textContent = '확대';
    }
    if (cvLastFocus && typeof cvLastFocus.focus === 'function') {
      try { cvLastFocus.focus({ preventScroll: true }); } catch (e) { cvLastFocus.focus(); }
    }
  }

  function toggleCvZoom() {
    if (!cv) return;
    var on = cv.classList.toggle('cv-zoom');
    cvZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
    cvZoom.textContent = on ? '맞춤' : '확대';
    cvScroll.scrollLeft = 0;
    updateCvCount();
  }

  if (cv) {
    if (openContiBtn) openContiBtn.addEventListener('click', openConti);
    cvClose.addEventListener('click', closeConti);
    if (cvZoom) cvZoom.addEventListener('click', toggleCvZoom);
    if (cvTop) cvTop.addEventListener('click', function () {
      cvScroll.scrollTo({ top: 0, behavior: 'smooth' });
    });
    cvScroll.addEventListener('scroll', function () {
      if (cvTick) return;
      cvTick = true;
      window.requestAnimationFrame(function () {
        cvTick = false;
        updateCvCount();
      });
    }, { passive: true });
    window.addEventListener('resize', updateCvCount);

    document.addEventListener('keydown', function (event) {
      if (cv.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); closeConti(); }
    });
  }

  /* Expose minimal hooks for inspection (harmless in production) */
  window.__portfolio = {
    applyFilter: applyFilter,
    openLightboxByIndex: function (i) {
      var tiles = visibleTiles();
      if (tiles[i]) openLightbox(tiles[i]);
    },
    closeLightbox: closeLightbox,
    openConti: openConti,
    closeConti: closeConti,
    currentFilter: function () { return currentFilter; }
  };
})();
