(function () {
  'use strict';

  const API_BASE_EXPECTED = 'https://api.totallyarealapi.com/api/v1/post?id=';
  const API_KEY = (window.MOCK_SOCIAL_CONFIG && window.MOCK_SOCIAL_CONFIG.apiKey) || '';

  const toastEl = document.getElementById('toast');

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('toast--show');
    setTimeout(() => toastEl.classList.remove('toast--show'), 1800);
  }

  function setBusy(btn, busy) {
    if (busy) {
      btn.setAttribute('aria-disabled', 'true');
    } else {
      btn.removeAttribute('aria-disabled');
    }
  }

  function bumpCount(id) {
    const counter = document.querySelector(`.like-count[data-for="${id}"]`);
    if (!counter) return;
    const current = parseInt(counter.textContent || '0', 10) || 0;
    counter.textContent = current + 1;
  }

  async function sendLike(href, id) {
    // Ensure we keep the "link to the API" requirement while using POST
    // We POST to the anchor's href and include the provided key on every request.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch(href, {
        method: 'POST',
        mode: 'cors', // will still work as a demo even if blocked; UI updates regardless
        headers: {
          'Content-Type': 'application/json',
          // Embed API key (two common conventions for demos)
          'Authorization': `Bearer ${API_KEY}`,
          'X-API-Key': API_KEY
        },
        body: JSON.stringify({ action: 'like', postId: id }),
        signal: controller.signal
      });

      // Update UI optimistically; but also react to response if available
      if (res.ok) {
        showToast('Liked! ✅');
      } else {
        // Even on non-2xx, we demonstrate the POST; keep it friendly
        showToast('Request sent (non-2xx response).');
      }
    } catch (err) {
      showToast('Request attempted (network issue in demo).');
    } finally {
      clearTimeout(timeout);
    }
  }

  function onLikeClick(e) {
    const target = e.target.closest('a.like-btn');
    if (!target) return;
    e.preventDefault();

    const id = target.getAttribute('data-id') || target.closest('[data-id]')?.getAttribute('data-id');
    const href = target.getAttribute('href') || '';

    if (!id || !href || !href.startsWith(API_BASE_EXPECTED)) {
      showToast('Invalid like target.');
      return;
    }

    // Optimistic UI: bump immediately
    bumpCount(id);
    setBusy(target, true);

    sendLike(href, id).finally(() => {
      // Re-enable to allow repeated likes in a demo (or keep disabled if you prefer)
      setBusy(target, false);
    });
  }

  function init() {
    // Delegate clicks from the feed
    document.getElementById('feed').addEventListener('click', onLikeClick);
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();