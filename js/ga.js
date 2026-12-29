/**
 * 台灣數位法治與AI教育推廣協會專案團隊（籌備中） 權益試算與查詢總入口 — Google Analytics GA4 共用載入器
 * stream 屬於「台灣數位法治與AI教育推廣協會專案團隊（籌備中） Network」property（與 choulegal.com、ai.choulegal.com 共用）
 */
(function () {
  var id = 'G-RT23BD12BD';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id);
})();
