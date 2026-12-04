// Analityka formularzy na formularz.kapitalownia.pl (Plausible, bez cookies).
// Włączenie: wpisz w DOMENA tę samą domenę co w panelu Plausible (np. 'kapitalownia.pl').
// Puste = skrypt Plausible się nie ładuje, a zdarzenia są ignorowane.
(function () {
  var DOMENA = '';
  window.kapZdarzenie = function (nazwa, cechy) {
    try { if (typeof window.plausible === 'function') window.plausible(nazwa, { props: cechy || {} }); } catch (e) {}
  };
  if (!DOMENA) return;
  window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true;
  s.setAttribute('data-domain', DOMENA);
  s.src = 'https://plausible.io/js/script.outbound-links.js';
  document.head.appendChild(s);
})();
