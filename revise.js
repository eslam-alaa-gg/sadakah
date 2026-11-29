/* Progressive enhancement for the revised entry point. */
(function () {
  function init() {
    var hero = document.querySelector('.me-hero');
    var note = hero && hero.querySelector('.me-note');

    if (hero && note && !hero.querySelector('.hero-actions')) {
      var actions = document.createElement('div');
      actions.className = 'hero-actions';
      actions.setAttribute('aria-label', 'الخطوات المقترحة');
      actions.innerHTML =
        '<button class="hero-action hero-action-primary" type="button" data-hero-action="pray">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.6-4.9-9.8-9.1A5.7 5.7 0 0 1 12 5.5a5.7 5.7 0 0 1 9.8 6.4C19.6 16.1 12 21 12 21z"></path></svg>' +
        '<span>ادعُ لهما الآن</span></button>' +
        '<a class="hero-action hero-action-secondary" href="#quran">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>' +
        '<span>استمع إلى سورة يس</span></a>';
      note.insertAdjacentElement('afterend', actions);

      actions.querySelector('[data-hero-action="pray"]').addEventListener('click', function () {
        var prayButton = document.getElementById('pray-btn');
        var remember = document.getElementById('remember');
        if (prayButton) prayButton.click();
        if (remember) remember.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var moreLabel = document.querySelector('.bn a[href="#more"] span');
    if (moreLabel) moreLabel.textContent = 'المزيد';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
