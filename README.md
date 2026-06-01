# bootstrap-tr

Bootstrap 5+ için Türkçe lokalizasyon paketi — `aria-label`, modal/carousel/toast/offcanvas metinleri ve HTML5 form validation mesajlarını Türkçeleştirir.

> Bootstrap için **resmi** bir locale paketi yoktur. Bu kütüphane DOM üzerinden eksik metinleri otomatik tamamlar.

## Kurulum

```bash
npm install bootstrap-tr
```

veya CDN olmadan dist'i indir:

```html
<script src="bootstrap-tr.js"></script>
```

## Kullanım

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="bootstrap-tr.js"></script>
<script>BootstrapTR.autoInit();</script>
```

Veya manuel:

```js
import BootstrapTR from 'bootstrap-tr';

// Tüm sayfaya uygula
BootstrapTR.apply(document);

// Form validation Türkçe mesajları
document.querySelectorAll('form.needs-validation').forEach(BootstrapTR.setupValidationMessages);
```

## Neyi Çevirir?

| Bileşen | Özellik | Çeviri |
|---|---|---|
| `.btn-close` | `aria-label` | Kapat |
| `.carousel-control-prev/next` | `aria-label` + `.visually-hidden` | Önceki / Sonraki |
| `.navbar-toggler` | `aria-label` | Menüyü aç/kapat |
| `.dropdown-toggle` | `aria-label` | Açılır menüyü aç/kapat |
| Form validation | `setCustomValidity()` | Bu alan zorunludur, Geçerli bir e-posta giriniz, vb. |

## API

### `BootstrapTR.strings`
Tüm çevrilebilir string'lerin objesi. İhtiyaca göre değiştirebilirsin.

```js
BootstrapTR.strings.close = 'X';
```

### `BootstrapTR.apply(root)`
`root` (default: `document`) altındaki Bootstrap bileşenlerine Türkçe `aria-label` uygular.

### `BootstrapTR.setupValidationMessages(form)`
HTML5 form validation mesajlarını Türkçeleştirir.

### `BootstrapTR.autoInit()`
DOM hazır olduğunda `apply()` + tüm `.needs-validation` formları otomatik kurar.

## Demo

`examples/index.html` dosyasını tarayıcıda aç.

## Lisans

MIT © İsmail Hakkı Eren

---

# bootstrap-tr (English)

Turkish localization for Bootstrap 5+. Patches missing `aria-label`s on close buttons, carousel controls, navbar toggler, dropdowns, and translates HTML5 form validation messages to Turkish.

## Install

```bash
npm install bootstrap-tr
```

## Use

```html
<script src="bootstrap.bundle.min.js"></script>
<script src="bootstrap-tr.js"></script>
<script>BootstrapTR.autoInit();</script>
```

MIT licensed.
