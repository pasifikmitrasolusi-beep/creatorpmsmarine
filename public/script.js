
(function forceEnglishFirstVisit(){
  const versionKey = 'pms_lang_version';
  const currentVersion = 'v8.3';
  if (localStorage.getItem(versionKey) !== currentVersion) {
    localStorage.setItem('pms_lang', 'en');
    localStorage.setItem(versionKey, currentVersion);
  }
})();

(function(){
  const mobile = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  if (mobile && nav) mobile.addEventListener('click', () => nav.classList.toggle('open'));

  const langBtn = document.querySelector('.lang-btn');
  const langMenu = document.querySelector('.lang-menu');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => { e.stopPropagation(); langMenu.classList.toggle('open'); });
    document.addEventListener('click', () => langMenu.classList.remove('open'));
  }

  const translations = window.PMS_TEXT_TRANSLATIONS || {};
  const keepTags = new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','INPUT','OPTION']);
  function walkTextNodes(root){
    const nodes=[];
    const walker=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node){
        if(!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent=node.parentElement;
        if(!parent || keepTags.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n; while(n=walker.nextNode()) nodes.push(n);
    return nodes;
  }
  const textNodes = walkTextNodes(document.body);
  textNodes.forEach(node => { node.__pmsOriginal = node.nodeValue.trim(); });

  function setLanguage(lang){
    const dict = translations[lang] || translations.en || {};
    localStorage.setItem('pms_lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh' : lang;
    if(langBtn) langBtn.textContent = (lang === 'zh' ? '中文' : lang.toUpperCase()) + ' ▾';
    document.querySelectorAll('[data-lang]').forEach(btn => btn.classList.toggle('active-lang', btn.getAttribute('data-lang') === lang));
    textNodes.forEach(node => {
      const original = node.__pmsOriginal || node.nodeValue.trim();
      const leading = (node.nodeValue.match(/^\s*/) || [''])[0];
      const trailing = (node.nodeValue.match(/\s*$/) || [''])[0];
      node.nodeValue = leading + (dict[original] || original) + trailing;
    });
    if(langMenu) langMenu.classList.remove('open');
  }

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); setLanguage(btn.getAttribute('data-lang')); });
  });
  setLanguage(localStorage.getItem('pms_lang') || 'en');
})();