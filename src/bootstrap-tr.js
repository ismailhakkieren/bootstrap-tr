/*!
 * Bootstrap Turkish (TR) Locale
 * Bootstrap 5+ için Türkçe lokalizasyon paketi
 * (c) 2026 İsmail Hakkı Eren
 * MIT License
 */
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BootstrapTR = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const strings = {
    close: 'Kapat',
    previous: 'Önceki',
    next: 'Sonraki',
    play: 'Oynat',
    pause: 'Duraklat',
    show: 'Göster',
    hide: 'Gizle',
    submit: 'Gönder',
    cancel: 'İptal',
    confirm: 'Onayla',
    yes: 'Evet',
    no: 'Hayır',
    save: 'Kaydet',
    delete: 'Sil',
    edit: 'Düzenle',
    search: 'Ara',
    loading: 'Yükleniyor...',
    noResults: 'Sonuç bulunamadı',
    toggleNavigation: 'Menüyü aç/kapat',
    toggleDropdown: 'Açılır menüyü aç/kapat',
    requiredField: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta adresi giriniz',
    invalidUrl: 'Geçerli bir URL giriniz',
    invalidNumber: 'Geçerli bir sayı giriniz',
    tooShort: 'Çok kısa',
    tooLong: 'Çok uzun',
    patternMismatch: 'Lütfen istenen formata uygun değer giriniz',
    rangeOverflow: 'Değer üst sınırı aşıyor',
    rangeUnderflow: 'Değer alt sınırın altında',
    stepMismatch: 'Lütfen geçerli bir değer giriniz'
  };

  const ariaMap = {
    '.btn-close': 'close',
    '[data-bs-dismiss="modal"]': 'close',
    '[data-bs-dismiss="alert"]': 'close',
    '[data-bs-dismiss="toast"]': 'close',
    '[data-bs-dismiss="offcanvas"]': 'close',
    '.carousel-control-prev': 'previous',
    '.carousel-control-next': 'next',
    '.navbar-toggler': 'toggleNavigation',
    '.dropdown-toggle': 'toggleDropdown'
  };

  function apply(rootEl) {
    rootEl = rootEl || document;
    Object.keys(ariaMap).forEach(function (selector) {
      const key = ariaMap[selector];
      rootEl.querySelectorAll(selector).forEach(function (el) {
        if (!el.hasAttribute('aria-label') || el.getAttribute('data-bs-tr-override') === 'true') {
          el.setAttribute('aria-label', strings[key]);
        }
        const sr = el.querySelector('.visually-hidden, .sr-only, .carousel-control-prev-icon + .visually-hidden, .carousel-control-next-icon + .visually-hidden');
        if (sr && !sr.textContent.trim()) sr.textContent = strings[key];
      });
    });
  }

  function setupValidationMessages(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('invalid', function () {
        const v = field.validity;
        if (v.valueMissing) field.setCustomValidity(strings.requiredField);
        else if (v.typeMismatch && field.type === 'email') field.setCustomValidity(strings.invalidEmail);
        else if (v.typeMismatch && field.type === 'url') field.setCustomValidity(strings.invalidUrl);
        else if (v.typeMismatch && field.type === 'number') field.setCustomValidity(strings.invalidNumber);
        else if (v.tooShort) field.setCustomValidity(strings.tooShort);
        else if (v.tooLong) field.setCustomValidity(strings.tooLong);
        else if (v.patternMismatch) field.setCustomValidity(strings.patternMismatch);
        else if (v.rangeOverflow) field.setCustomValidity(strings.rangeOverflow);
        else if (v.rangeUnderflow) field.setCustomValidity(strings.rangeUnderflow);
        else if (v.stepMismatch) field.setCustomValidity(strings.stepMismatch);
        else field.setCustomValidity('');
      });
      field.addEventListener('input', function () {
        field.setCustomValidity('');
      });
    });
  }

  function autoInit() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        apply(document);
        document.querySelectorAll('form.needs-validation, form[data-bs-tr-validate]').forEach(setupValidationMessages);
      });
    } else {
      apply(document);
      document.querySelectorAll('form.needs-validation, form[data-bs-tr-validate]').forEach(setupValidationMessages);
    }
  }

  return {
    strings: strings,
    apply: apply,
    setupValidationMessages: setupValidationMessages,
    autoInit: autoInit
  };
});
