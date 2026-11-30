'use strict';
(() => {
  const translations = {
    'zh-CN': {
      home: '主页', products: '产品', support: '支持中心', contact: '联系我们',
      heading: '正在开工。', lead: '这里暂时什么也没有。',
      intro: '我们是虹焰 Neonflare，来自中国的音频团队',
      description: '我们想做超级便宜大碗的音源硬件，我们来得很急，连公司都没注册。',
      email: '联系邮箱', phone: '联系电话', qq: '联系 QQ', unavailable: '暂不可用', ok: '知道了',
      brandLabel: '虹焰 Neonflare 主页', navLabel: '主导航', workerAlt: '工人正在施工',
      cookieTitle: 'Cookie 设置', cookieDescription: '允许用 Cookie 记住语言吗？设置选择本身会被保存。',
      accept: '允许', reject: '不允许', cookieError: '浏览器未允许保存 Cookie，本次设置仅在当前页面有效。'
    },
    'zh-TW': {
      home: '首頁', products: '產品', support: '支援中心', contact: '聯絡我們',
      heading: '正在開工。', lead: '這裡暫時什麼也沒有。',
      intro: '我們是虹焰 Neonflare，來自中國的音訊團隊',
      description: '我們想做超級便宜又大碗的音源硬體，起步很急，連公司都還沒註冊。',
      email: '電子郵件', phone: '聯絡電話', qq: '聯絡 QQ', unavailable: '暫不可用', ok: '知道了',
      brandLabel: '虹焰 Neonflare 首頁', navLabel: '主導覽', workerAlt: '工人正在施工',
      cookieTitle: 'Cookie 設定', cookieDescription: '允許用 Cookie 記住語言嗎？設定選擇本身會被儲存。',
      accept: '允許', reject: '不允許', cookieError: '瀏覽器不允許儲存 Cookie，本次設定僅在目前頁面有效。'
    },
    en: {
      home: 'Home', products: 'Products', support: 'Support', contact: 'Contact',
      heading: 'Work in progress.', lead: 'Nothing here just yet.',
      intro: 'We’re Neonflare, an audio team from China.',
      description: 'We want to build sound modules that offer a lot for very little. We got started in such a hurry, we haven’t even registered a company.',
      email: 'Email', phone: 'Phone', qq: 'QQ', unavailable: 'Not available yet', ok: 'OK',
      brandLabel: 'Neonflare home', navLabel: 'Main navigation', workerAlt: 'A worker at a construction site',
      cookieTitle: 'Cookie settings', cookieDescription: 'Allow a cookie to remember your language? Your consent choice will also be saved.',
      accept: 'Allow', reject: 'Decline', cookieError: 'Your browser blocked cookies. These settings apply only to this page visit.'
    },
    ru: {
      home: 'Главная', products: 'Продукты', support: 'Поддержка', contact: 'Контакты',
      heading: 'Работаем над сайтом.', lead: 'Здесь пока ничего нет.',
      intro: 'Мы Neonflare — команда из Китая, работающая со звуком.',
      description: 'Хотим делать недорогие звуковые модули с большими возможностями. Начали так спешно, что ещё даже не зарегистрировали компанию.',
      email: 'Эл. почта', phone: 'Телефон', qq: 'QQ', unavailable: 'Пока недоступно', ok: 'Понятно',
      brandLabel: 'Neonflare — главная', navLabel: 'Основная навигация', workerAlt: 'Рабочий на стройке',
      cookieTitle: 'Настройки cookie', cookieDescription: 'Разрешить cookie для сохранения языка? Ваш выбор согласия также будет сохранён.',
      accept: 'Разрешить', reject: 'Отклонить', cookieError: 'Браузер заблокировал cookie. Настройки действуют только до закрытия этой страницы.'
    }
  };
  const languageSelect = document.querySelector('#language');
  const cookieDialog = document.querySelector('#cookie-dialog');
  const cookieError = document.querySelector('#cookie-error');
  const consentName = 'neonflare_consent';
  const languageName = 'neonflare_language';
  function readCookie(name) {
    try {
      const entry = document.cookie.split('; ').find(value => value.startsWith(name + '='));
      return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
    } catch { return null; }
  }
  function writeCookie(name, value, maxAge = 31536000) {
    try {
      document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
      return maxAge === 0 ? readCookie(name) === null : readCookie(name) === value;
    } catch { return false; }
  }
  function deviceLanguage() {
    for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
      const code = (tag || '').toLowerCase();
      if (code === 'zh' || code.startsWith('zh-')) {
        return /(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(code) && !code.includes('hans') ? 'zh-TW' : 'zh-CN';
      }
      if (code === 'en' || code.startsWith('en-')) return 'en';
      if (code === 'ru' || code.startsWith('ru-')) return 'ru';
    }
    return 'en';
  }
  let consent = readCookie(consentName);
  if (!['allow', 'deny'].includes(consent)) consent = null;
  const savedLanguage = consent === 'allow' ? readCookie(languageName) : null;
  let language = Object.hasOwn(translations, savedLanguage) ? savedLanguage : deviceLanguage();
  let manuallySelected = Boolean(savedLanguage && Object.hasOwn(translations, savedLanguage));
  if (consent !== 'allow' && readCookie(languageName)) writeCookie(languageName, '', 0);
  window.updateLocalizedTitle = () => {
    document.title = location.hash === '#contact' ? `${translations[language].contact} · 虹焰 Neonflare` : '虹焰 Neonflare';
  };
  function applyLanguage(value) {
    language = value;
    document.documentElement.lang = value;
    languageSelect.value = value;
    const strings = translations[value];
    document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = strings[element.dataset.i18n]; });
    for (const attribute of ['aria', 'alt']) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
        element.setAttribute(attribute === 'aria' ? 'aria-label' : 'alt', strings[element.getAttribute(`data-i18n-${attribute}`)]);
      });
    }
    window.updateLocalizedTitle();
  }
  languageSelect.addEventListener('change', () => {
    manuallySelected = true;
    applyLanguage(languageSelect.value);
    if (consent === 'allow') writeCookie(languageName, language);
  });
  window.addEventListener('languagechange', () => {
    if (!manuallySelected) applyLanguage(deviceLanguage());
  });
  function saveConsent(value) {
    consent = value;
    const consentSaved = writeCookie(consentName, value);
    const preferenceSaved = value === 'allow' ? writeCookie(languageName, language) : writeCookie(languageName, '', 0);
    if (consentSaved && preferenceSaved) cookieDialog.close();
    else {
      cookieError.hidden = false;
      // Keep the choice for this visit even when browser storage is disabled.
      document.querySelector('#cookie-accept').hidden = true;
      document.querySelector('#cookie-reject').textContent = translations[language].ok;
      document.querySelector('#cookie-reject').onclick = () => cookieDialog.close();
    }
  }
  document.querySelector('#cookie-accept').addEventListener('click', () => saveConsent('allow'));
  document.querySelector('#cookie-reject').addEventListener('click', () => {
    if (cookieError.hidden) saveConsent('deny');
  });
  document.querySelector('#cookie-settings').addEventListener('click', () => {
    cookieError.hidden = true;
    document.querySelector('#cookie-accept').hidden = false;
    document.querySelector('#cookie-reject').onclick = null;
    applyLanguage(language);
    cookieDialog.showModal();
  });
  applyLanguage(language);
  if (!consent) cookieDialog.showModal();
})();
