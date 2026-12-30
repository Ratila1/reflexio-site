// Reveal the fixed top wordmark only once the hero has been scrolled past.
(function () {
  var topbar = document.getElementById('topbar');
  var hero = document.querySelector('.hero');
  if (!topbar || !hero) return;

  var toggle = function () {
    var threshold = hero.offsetHeight * 0.6;
    if (window.scrollY > threshold) {
      topbar.classList.add('is-visible');
    } else {
      topbar.classList.remove('is-visible');
    }
  };

  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
})();

// Russian / English language switcher.
(function () {
  var translations = {
    ru: {
      'meta.title': 'Reflexio — ambient black metal',
      'meta.desc': 'Reflexio — ambient black metal проект. Синглы «Contra Auroram» и «Oblivio Te», сниппет нового трека «Nigor».',
      'og.title': 'Reflexio — ambient black metal',
      'og.desc': 'Ambient black metal проект Reflexio. Слушайте «Contra Auroram», «Oblivio Te» и сниппет нового трека «Nigor».',

      'nav.aria': 'Разделы сайта',
      'nav.bio': 'О проекте',
      'nav.releases': 'Релизы',
      'nav.gallery': 'Галерея',
      'nav.contacts': 'Контакты',

      'bio.title': 'О проекте',
      'bio.p1': 'Reflexio — сольный проект: вся музыка от первой ноты до сведения делается одним человеком. В основе — грязная, намеренно неотшлифованная гитара и синтезатор, между которыми прорастают живые звуки природы.',
      'bio.p2': 'Цель проекта — не показать технику, а принести в музыку эмоцию: погрузить в собственные миры, у каждого из которых есть имя на латыни. Слушать это лучше всего в наушниках, оставшись наедине со звуком.',
      'bio.p3': 'Дебютный сингл «Contra Auroram» вышел 26 июля 2026 года. Второй сингл, «Oblivio Te», увидел свет 31 августа 2026-го. Сниппет нового трека «Nigor» (3:20–3:40) уже можно послушать ниже.',

      'releases.title': 'Релизы',
      'rel.contra.status': 'вышел',
      'rel.contra.meta': 'сингл · 26.07.2026',
      'rel.contra.desc': 'Первый выпущенный трек проекта — точка отсчёта для Reflexio.',
      'rel.contra.alt': 'Обложка «Contra Auroram»',
      'rel.oblivio.status': 'вышел',
      'rel.oblivio.meta': 'сингл · 31.08.2026',
      'rel.oblivio.desc': 'Второй сингл проекта — продолжение пути в собственные миры.',
      'rel.oblivio.alt': 'Обложка «Oblivio Te»',
      'rel.nigor.status': 'новый трек',
      'rel.nigor.meta': 'сниппет · 2026',
      'rel.nigor.desc': 'Новый трек Reflexio — фрагмент уже можно послушать здесь.',
      'rel.nigor.alt': 'Обложка «Nigor»',
      'rel.nigor.snippet': 'Сниппет трека · 3:20–3:40',
      'player.play': 'Воспроизвести',
      'player.pause': 'Пауза',
      'player.seek': 'Позиция воспроизведения',

      'gallery.title': 'Галерея',
      'gallery.contra.alt': '«Contra Auroram», обложка',
      'gallery.contra.cap': 'Contra Auroram, 2026',
      'gallery.oblivio.alt': '«Oblivio Te», обложка',
      'gallery.oblivio.cap': 'Oblivio Te, 2026',
      'gallery.nigor.alt': '«Nigor», обложка',
      'gallery.nigor.cap': 'Nigor, 2026',
      'gallery.open': 'Открыть обложку в полном размере',
      'lightbox.close': 'Закрыть',

      'contacts.title': 'Контакты',
      'contacts.email': 'почта',
      'contacts.note': 'По вопросам сотрудничества, буков, рецензий и релизов — пишите на почту или в Instagram.'
    },

    en: {
      'meta.title': 'Reflexio — ambient black metal',
      'meta.desc': 'Reflexio is an ambient black metal project. Singles “Contra Auroram” and “Oblivio Te”, plus a snippet of the new track “Nigor”.',
      'og.title': 'Reflexio — ambient black metal',
      'og.desc': 'Ambient black metal project Reflexio. Listen to “Contra Auroram”, “Oblivio Te” and a snippet of the new track “Nigor”.',

      'nav.aria': 'Site sections',
      'nav.bio': 'About',
      'nav.releases': 'Releases',
      'nav.gallery': 'Gallery',
      'nav.contacts': 'Contact',

      'bio.title': 'About',
      'bio.p1': 'Reflexio is a solo project: all the music, from the first note to the final mix, is made by one person. At its core are dirty, deliberately unpolished guitar and synthesizer, with the living sounds of nature growing between them.',
      'bio.p2': 'The aim is not to show off technique but to bring emotion into the music: to draw you into its own worlds, each of which has a Latin name. It is best listened to on headphones, alone with the sound.',
      'bio.p3': 'The debut single “Contra Auroram” was released on 26 July 2026. The second single, “Oblivio Te”, followed on 31 August 2026. A snippet of the new track “Nigor” (3:20–3:40) is available to listen to below.',

      'releases.title': 'Releases',
      'rel.contra.status': 'out now',
      'rel.contra.meta': 'single · 26.07.2026',
      'rel.contra.desc': 'The first released track of the project — the starting point for Reflexio.',
      'rel.contra.alt': '“Contra Auroram” cover art',
      'rel.oblivio.status': 'out now',
      'rel.oblivio.meta': 'single · 31.08.2026',
      'rel.oblivio.desc': 'The project’s second single — a continuation of the journey into its own worlds.',
      'rel.oblivio.alt': '“Oblivio Te” cover art',
      'rel.nigor.status': 'new track',
      'rel.nigor.meta': 'snippet · 2026',
      'rel.nigor.desc': 'A new Reflexio track — listen to a snippet here.',
      'rel.nigor.alt': '“Nigor” cover art',
      'rel.nigor.snippet': 'Track snippet · 3:20–3:40',
      'player.play': 'Play',
      'player.pause': 'Pause',
      'player.seek': 'Playback position',

      'gallery.title': 'Gallery',
      'gallery.contra.alt': '“Contra Auroram” cover art',
      'gallery.contra.cap': 'Contra Auroram, 2026',
      'gallery.oblivio.alt': '“Oblivio Te” cover art',
      'gallery.oblivio.cap': 'Oblivio Te, 2026',
      'gallery.nigor.alt': '“Nigor” cover art',
      'gallery.nigor.cap': 'Nigor, 2026',
      'gallery.open': 'Open cover in full size',
      'lightbox.close': 'Close',

      'contacts.title': 'Contact',
      'contacts.email': 'email',
      'contacts.note': 'For collaborations, bookings, reviews and releases — write to email or Instagram.'
    }
  };

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'ru';
    var dict = translations[lang];

    document.documentElement.lang = lang;

    var title = document.getElementById('page-title');
    if (title) title.textContent = dict['meta.title'];

    var metaDesc = document.getElementById('meta-desc');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

    var ogTitle = document.getElementById('og-title');
    if (ogTitle) ogTitle.setAttribute('content', dict['og.title']);

    var ogDesc = document.getElementById('og-desc');
    if (ogDesc) ogDesc.setAttribute('content', dict['og.desc']);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('reflexio-lang', lang);
    } catch (e) {
      // Storage may be unavailable (private mode); the switcher still works.
    }

    document.dispatchEvent(new CustomEvent('reflexio:language', { detail: lang }));
  }

  var saved = null;
  try {
    saved = localStorage.getItem('reflexio-lang');
  } catch (e) {}

  var browserLang = (navigator.language || 'ru').toLowerCase().indexOf('en') === 0 ? 'en' : 'ru';
  var initial = saved === 'en' || saved === 'ru' ? saved : browserLang;

  applyLanguage(initial);

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });
})();

// Custom audio player for the Nigor snippet.
(function () {
  var player = document.querySelector('[data-player]');
  if (!player) return;

  var audio = player.querySelector('audio');
  var toggle = player.querySelector('[data-player-toggle]');
  var seek = player.querySelector('.player__seek');
  var currentEl = player.querySelector('[data-player-current]');
  var durationEl = player.querySelector('[data-player-duration]');
  if (!audio || !toggle || !seek || !currentEl || !durationEl) return;

  var labels = {
    ru: { play: 'Воспроизвести', pause: 'Пауза', seek: 'Позиция воспроизведения' },
    en: { play: 'Play', pause: 'Pause', seek: 'Playback position' }
  };
  var lang = document.documentElement.lang === 'en' ? 'en' : 'ru';

  var formatTime = function (seconds) {
    if (!isFinite(seconds) || seconds < 0) seconds = 0;
    var total = Math.floor(seconds);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  };

  var updateLabels = function () {
    var dict = labels[lang];
    toggle.setAttribute('aria-label', audio.paused ? dict.play : dict.pause);
    seek.setAttribute('aria-label', dict.seek);
  };

  var updateProgress = function () {
    var duration = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 20;
    var ratio = Math.min(Math.max(audio.currentTime / duration, 0), 1);
    seek.max = duration;
    seek.value = audio.currentTime;
    seek.style.setProperty('--progress', (ratio * 100) + '%');
    currentEl.textContent = formatTime(audio.currentTime);
  };

  audio.addEventListener('loadedmetadata', function () {
    durationEl.textContent = formatTime(audio.duration);
    updateProgress();
  });

  toggle.addEventListener('click', function () {
    if (audio.paused) {
      var played = audio.play();
      if (played && played.catch) played.catch(function () {});
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', function () {
    player.classList.add('is-playing');
    updateLabels();
  });

  audio.addEventListener('pause', function () {
    player.classList.remove('is-playing');
    updateLabels();
  });

  audio.addEventListener('ended', function () {
    player.classList.remove('is-playing');
    audio.currentTime = 0;
    updateProgress();
    updateLabels();
  });

  audio.addEventListener('timeupdate', updateProgress);

  seek.addEventListener('input', function () {
    audio.currentTime = parseFloat(seek.value) || 0;
    updateProgress();
  });

  document.addEventListener('reflexio:language', function (event) {
    lang = event.detail === 'en' ? 'en' : 'ru';
    updateLabels();
  });

  durationEl.textContent = formatTime(audio.duration);
  updateLabels();
  updateProgress();
})();

// Gallery lightbox: open a release cover in full size.
(function () {
  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  var image = lightbox.querySelector('.lightbox__img');
  var caption = lightbox.querySelector('.lightbox__cap');
  var closeBtn = lightbox.querySelector('[data-lightbox-close]');
  var opener = null;

  var syncFromOpener = function () {
    if (!opener) return;
    var figure = opener.closest('.plate');
    var thumb = opener.querySelector('img');
    var cap = figure ? figure.querySelector('.plate__cap') : null;
    image.alt = thumb ? thumb.alt : '';
    caption.textContent = cap ? cap.textContent : '';
  };

  var open = function (btn) {
    opener = btn;
    image.src = btn.getAttribute('data-lightbox');
    syncFromOpener();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  var close = function () {
    lightbox.hidden = true;
    image.src = '';
    document.body.style.overflow = '';
    if (opener) opener.focus();
    opener = null;
  };

  document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      open(btn);
    });
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !lightbox.hidden) close();
  });
  document.addEventListener('reflexio:language', function () {
    if (!lightbox.hidden) syncFromOpener();
  });
})();
