(function () {
  'use strict';
  // Alert naborów na stronach /nabory/: zapis e-mail + powiat, wysyłka jak formularz kontaktowy
  var alertF = document.getElementById('alert-naborow');
  if (alertF) {
    var aStart = String(Date.now());
    var aStatus = document.getElementById('alert-naborow-status');
    var aBlad = function (id, msg) {
      var el = document.getElementById(id), err = document.getElementById(id + '-error');
      if (!el || !err) return;
      err.textContent = msg; err.hidden = !msg;
      if (msg) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id + '-error'); }
      else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    };
    alertF.addEventListener('submit', function (e) {
      e.preventDefault();
      var el = alertF.elements, bledy = [];
      var email = el.email.value.trim(), miejsce = el.miejscowosc.value.trim();
      aBlad('a-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : (bledy.push('a-email'), 'Sprawdź adres, np. nazwa@domena.pl.'));
      aBlad('a-woj', el.wojewodztwo.value ? '' : (bledy.push('a-woj'), 'Wybierz województwo.'));
      aBlad('a-miejsce', miejsce ? '' : (bledy.push('a-miejsce'), 'Wpisz powiat albo miejscowość.'));
      aBlad('a-zgoda', el.zgoda.checked ? '' : (bledy.push('a-zgoda'), 'Zaznacz zgodę, żebyśmy mogli wysłać powiadomienie.'));
      if (bledy.length) { document.getElementById(bledy[0]).focus(); return; }
      var fd = new FormData(alertF);
      fd.set('rodzaj', el.alert_rodzaj.value === 'ngo' ? 'ngo' : el.alert_rodzaj.value === 'start' ? 'start' : 'firma');
      fd.set('zrodlo', 'alert-naborow');
      fd.set('powiadomienia', 'tak');
      fd.set('t', aStart);
      fd.set('opis', 'Prośba o powiadomienie o naborze. Strona: ' + location.pathname + '. Powiat albo miejscowość: ' + miejsce + '.');
      var btn = alertF.querySelector('[type="submit"]');
      btn.disabled = true; aStatus.hidden = true;
      fetch('/api/formularz.php', { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (d) {
          if (!d.ok) throw new Error(d.message || 'blad');
          aStatus.className = 'form-status form-status--ok';
          aStatus.textContent = 'Zapisane. Napiszemy na ' + email + ', gdy w Twoim powiecie ruszy nabór.';
          aStatus.hidden = false;
          alertF.querySelectorAll('input, select, button').forEach(function (x) { x.disabled = true; });
          if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'alert-naborow', title: 'Zapis na alert naborów', event: true });
        })
        .catch(function () {
          btn.disabled = false;
          aStatus.className = 'form-status form-status--error';
          aStatus.innerHTML = 'Nie udało się zapisać. Spróbuj ponownie albo napisz na <a href="mailto:kontakt@kapitalownia.pl">kontakt@kapitalownia.pl</a>.';
          aStatus.hidden = false;
        });
    });
  }
  // Filtry poradników na /wiedza/ (bez JS widać wszystkie karty)
  var afiltry = document.querySelector('.afiltry');
  if (afiltry) {
    afiltry.hidden = false;
    afiltry.addEventListener('click', function (e) {
      var b = e.target.closest('.afiltr'); if (!b) return;
      var g = b.getAttribute('data-filtr');
      afiltry.querySelectorAll('.afiltr').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('#acards > .acard').forEach(function (c) { c.hidden = !!g && c.getAttribute('data-grupa') !== g; });
    });
  }

  // Menu na telefonie
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    document.documentElement.classList.add('js');
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  // Liczniki: wartość końcowa jest w HTML, animacja tylko ją odtwarza
  var counters = document.querySelectorAll('[data-count]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    var run = function (el) {
      var end = Number(el.getAttribute('data-count'));
      var start = null, dur = 1200;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  // Kalkulator kwot: zaznacza programy, których limit pokrywa wpisaną kwotę
  var calc = document.getElementById('kalkulator');
  if (calc) {
    var calcInput = document.getElementById('calc-kwota');
    var calcOut = document.getElementById('calc-wynik');
    var calcRows = document.querySelectorAll('.calc__table tbody tr');
    var update = function () {
      var raw = calcInput.value.replace(/[^\d,.]/g, '').replace(',', '.');
      var v = parseFloat(raw);
      var ok = 0;
      calcRows.forEach(function (tr) {
        var cell = tr.querySelector('.calc__fit');
        tr.classList.remove('is-fit', 'is-short');
        cell.textContent = '';
        if (!v) return;
        var fit = Number(tr.getAttribute('data-limit')) >= v;
        if (fit) ok++;
        tr.classList.add(fit ? 'is-fit' : 'is-short');
        cell.textContent = fit ? 'Mieści się w limicie' : 'Powyżej limitu';
      });
      calcOut.textContent = !v ? '' : ok
        ? 'Twoja kwota mieści się w limicie ' + ok + (ok === 1 ? ' programu.' : ' programów.') + ' Pamiętaj, że urząd może mieć niższy limit niż ustawowy.'
        : 'Ta kwota przekracza limity programów na start. Można łączyć różne źródła, na przykład dotację i pożyczkę, jeśli pozwalają na to ich zasady.';
    };
    calcInput.addEventListener('input', update);
    calc.addEventListener('submit', function (e) { e.preventDefault(); update(); });
  }

  // Ocena szans: proste reguły na podstawie ogólnych warunków programów
  var quiz = document.getElementById('ocena');
  if (quiz) {
    var kwoty = JSON.parse(quiz.getAttribute('data-kwoty'));
    var quizErr = document.getElementById('ocena-error');
    var wynik = document.getElementById('ocena-wynik');
    var lista = document.getElementById('ocena-lista');
    var suma = document.getElementById('ocena-suma');
    var cta = document.getElementById('ocena-cta');
    var cena = document.getElementById('ocena-cena');
    var val = function (n) { var r = quiz.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    quiz.addEventListener('submit', function (e) {
      e.preventDefault();
      var names = ['status', 'firma', 'orzeczenie', 'opiekun', 'srodki', 'miejsce'];
      var missing = names.filter(function (n) { return !val(n); });
      if (missing.length) {
        var n = missing.length;
        quizErr.textContent = 'Odpowiedz jeszcze na ' + n + (n === 1 ? ' pytanie' : n < 5 ? ' pytania' : ' pytań') + ', żeby zobaczyć wynik.';
        quizErr.hidden = false;
        var first = quiz.querySelector('#q-' + missing[0] + ' input');
        if (first) first.focus();
        return;
      }
      quizErr.hidden = true;
      var s = val('status'), firma = val('firma') === 'tak', orz = val('orzeczenie') === 'tak', opiekun = val('opiekun') === 'tak', srodki = val('srodki'), miejsce = val('miejsce');
      var bezrob = s === 'bezrobotny', poszuk = s === 'poszukujacy', niepracuje = s === 'niepracuje', nisko = s === 'pracuje-nisko', pracuje = s === 'pracuje' || nisko;
      var out = [];
      // Dotacja z urzędu pracy (art. 147 i 148 ustawy o rynku pracy)
      if (firma) out.push({ o: 'nie', p: 'Dotacja z urzędu pracy', t: 'Warunkiem jest brak firmy, także zawieszonej, w ostatnich 12 miesiącach.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      else if (srodki === 'tak') out.push({ o: 'nie', p: 'Dotacja z urzędu pracy', t: 'Dotacji nie dostanie osoba, która wcześniej otrzymała bezzwrotne środki publiczne na założenie firmy.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      else if (bezrob) out.push({ o: 'tak', p: 'Dotacja z urzędu pracy', t: 'Status osoby bezrobotnej to podstawowy warunek. Limit ustawowy to do ' + kwoty.pup + ', a urząd ustala własny, w 2026 roku zwykle od 30 do 40 tys. zł.', l: '/dotacja-z-urzedu-pracy/', u: 'pup', n: kwoty.n_pup, g: kwoty.n_pup });
      else if (opiekun && !pracuje) out.push({ o: 'moze', p: 'Dotacja z urzędu pracy', t: 'Opiekun osoby z niepełnosprawnością, który nie pracuje i jest zarejestrowany jako poszukujący pracy, też może dostać dotację.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      else if (poszuk || niepracuje) out.push({ o: 'moze', p: 'Dotacja z urzędu pracy', t: 'Wystarczy zarejestrować się w urzędzie pracy jako osoba bezrobotna. Wtedy ta ścieżka się otwiera.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      else if (pracuje) out.push({ o: 'nie', p: 'Dotacja z urzędu pracy', t: 'Każda umowa o pracę i każde zlecenie, nawet na część etatu, wyklucza status osoby bezrobotnej. Jest za to pożyczka Wsparcie w starcie.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      else out.push({ o: 'moze', p: 'Dotacja z urzędu pracy', t: 'Najczęściej trzeba mieć status osoby bezrobotnej w urzędzie pracy. Sprawdzimy Twoją sytuację.', l: '/dotacja-z-urzedu-pracy/', u: 'pup' });
      // PFRON (art. 12a ustawy o rehabilitacji)
      if (orz) {
        if (srodki === 'tak') out.push({ o: 'nie', p: 'Środki PFRON na działalność', t: 'Środków PFRON nie można dostać, jeśli wcześniej otrzymano bezzwrotne środki publiczne na ten cel.', l: '/finansowanie-na-start/#program-pfron', u: 'pfron' });
        else if (pracuje) out.push({ o: 'nie', p: 'Środki PFRON na działalność', t: 'Środki PFRON na start wymagają, żeby nie pozostawać w zatrudnieniu. Po odejściu z pracy i rejestracji w urzędzie ta ścieżka się otwiera.', l: '/finansowanie-na-start/#program-pfron', u: 'pfron' });
        else if ((bezrob || poszuk) && !firma) out.push({ o: srodki === 'niewiem' ? 'moze' : 'tak', p: 'Środki PFRON na działalność', t: 'Dla osób z orzeczeniem, zarejestrowanych w urzędzie pracy. Do ' + kwoty.pfron + ' albo do ' + kwoty.pfron24 + ' przy zobowiązaniu na 24 miesiące.' + (srodki === 'niewiem' ? ' Sprawdzimy, czy nie przyznano Ci wcześniej podobnych środków.' : ''), l: '/finansowanie-na-start/#program-pfron', u: 'pfron', n: srodki === 'niewiem' ? 0 : kwoty.n_pfron24, g: srodki === 'niewiem' ? 0 : kwoty.n_pfron24 });
        else out.push({ o: 'moze', p: 'Środki PFRON na działalność', t: 'Potrzebna jest rejestracja w urzędzie pracy jako osoba bezrobotna albo poszukująca pracy, która nie pracuje.', l: '/finansowanie-na-start/#program-pfron', u: 'pfron' });
      }
      // Wsparcie w starcie (art. 172 i 187 ustawy o rynku pracy)
      var umorzenie = ' Po roku prowadzenia firmy można umorzyć do ' + kwoty.umorzenie + ', ale nie więcej niż połowę pożyczki.';
      if (firma) out.push({ o: 'nie', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Pożyczkę dostaje osoba, która przez ostatnie 12 miesięcy nie prowadziła firmy, także zawieszonej.', l: '/wsparcie-w-starcie/', u: 'wws' });
      else if (bezrob) out.push({ o: 'tak', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Do ' + kwoty.wws + ', oprocentowanie 0,25% rocznie, spłata do 7 lat i rok przerwy w spłacie kapitału.' + (srodki === 'tak' ? '' : umorzenie + ' Umorzenie wyklucza późniejszą dotację z urzędu pracy, więc trzeba wybrać jedną z tych dróg.'), l: '/wsparcie-w-starcie/', u: 'wws', n: kwoty.n_wws, g: srodki === 'tak' ? 0 : Math.floor(kwoty.n_pup) });
      else if (poszuk || niepracuje || s === 'student' || opiekun && !pracuje) out.push({ o: 'tak', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Pożyczka dla osób, które nie pracują. Do ' + kwoty.wws + ', oprocentowanie 0,25% rocznie, spłata do 7 lat i rok przerwy w spłacie kapitału.' + (srodki === 'tak' ? '' : ' Umorzenie części pożyczki jest możliwe po rejestracji w urzędzie pracy jako osoba bezrobotna przed złożeniem wniosku.'), l: '/wsparcie-w-starcie/', u: 'wws', n: kwoty.n_wws });
      else if (nisko) out.push({ o: 'tak', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Pożyczka jest też dla osób pracujących, których średni miesięczny przychód z ostatnich 3 miesięcy nie przekracza przeciętnego wynagrodzenia. Do ' + kwoty.wws + ', 0,25% rocznie, spłata do 7 lat, bez rezygnacji z pracy. W tym wariancie nie ma umorzenia.', l: '/wsparcie-w-starcie/', u: 'wws', n: kwoty.n_wws });
      else if (s === 'pracuje') out.push({ o: 'nie', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Przy przychodzie wyższym od przeciętnego wynagrodzenia pracujący nie dostaną tej pożyczki. Zostają pożyczki dla firm i premia z LGD.', l: '/wsparcie-w-starcie/', u: 'wws' });
      else out.push({ o: 'moze', p: 'Pożyczka BGK Wsparcie w starcie', t: 'Program obejmuje kilka grup osób. Sprawdzimy, czy należysz do jednej z nich.', l: '/wsparcie-w-starcie/', u: 'wws' });
      // LGD
      if (miejsce === 'miasto') out.push({ o: 'nie', p: 'Premia z Lokalnej Grupy Działania', t: 'LGD działają głównie na obszarach wiejskich i w mniejszych miejscowościach.', l: '/finansowanie-na-start/#program-lgd', u: 'lgd' });
      else if (firma) out.push({ o: 'nie', p: 'Premia z Lokalnej Grupy Działania', t: 'Premię na start dostaje osoba, która w ostatnim roku nie prowadziła firmy.', l: '/finansowanie-na-start/#program-lgd', u: 'lgd' });
      else out.push({ o: 'moze', p: 'Premia z Lokalnej Grupy Działania', t: 'Bezzwrotna premia, dostępna również dla osób pracujących. Sprawdzimy, czy Twoja gmina należy do LGD i kiedy jest najbliższy nabór. Kwotę określa ogłoszenie.', l: '/finansowanie-na-start/#program-lgd', u: 'lgd' });
      var maks = out.reduce(function (m, r) { return r.o === 'tak' && r.n > m ? r.n : m; }, 0);
      var bezzwrotnie = out.reduce(function (m, r) { return r.o === 'tak' && r.g > m ? r.g : m; }, 0);
      var zl = function (n) { return n.toLocaleString('pl-PL') + ' zł'; };
      suma.textContent = !maks ? 'Na dziś żaden program nie pasuje wprost, ale poniżej piszemy, co zmienić, żeby się zakwalifikować.'
        : bezzwrotnie && bezzwrotnie < maks ? 'Możesz ubiegać się nawet o ' + zl(maks) + ', z czego do ' + zl(bezzwrotnie) + ' bez zwrotu. Szczegóły poniżej.'
        : 'Możesz ubiegać się nawet o ' + zl(maks) + (bezzwrotnie ? ' bez zwrotu' : '') + '. Szczegóły poniżej.';
      var label = { tak: 'Pasuje wstępnie', moze: 'Do sprawdzenia', nie: 'Raczej nie teraz' };
      var order = { tak: 0, moze: 1, nie: 2 };
      out.sort(function (a, b) { return order[a.o] - order[b.o]; });
      lista.innerHTML = out.map(function (r) {
        return '<li class="quiz__item quiz__item--' + r.o + '"><span class="tag">' + label[r.o] + '</span><h3><a href="' + r.l + '">' + esc(r.p) + '</a></h3><p>' + esc(r.t) + '</p></li>';
      }).join('');
      var best = out[0];
      // Pewny wynik przy usłudze na start prowadzi od razu do zamówienia
      var start = best.o === 'tak' && /^(pup|pfron|wws|lgd)$/.test(best.u);
      cta.href = best.o === 'nie' ? '/kontakt/' : '/kontakt/?usluga=' + best.u;
      cta.textContent = start ? 'Chcę złożyć wniosek, poproś o wycenę' : 'Poproś o bezpłatną ocenę';
      if (cena) cena.hidden = !start;
      wynik.hidden = false;
      wynik.focus();
      wynik.scrollIntoView({ block: 'start' });
      ostatniWynik = {
        status: (quiz.querySelector('input[name="status"]:checked + .choice__body') || {}).textContent || s,
        odpowiedzi: names.map(function (n) { var r = quiz.querySelector('input[name="' + n + '"]:checked'); var b = r && r.parentNode.querySelector('.choice__body'); return n + ': ' + (b ? b.textContent : val(n)); }).join('\n'),
        wynik: suma.textContent + '\n' + out.map(function (r) { return '- ' + label[r.o] + ': ' + r.p; }).join('\n')
      };
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'ocena-szans-wynik', title: 'Wynik oceny szans', event: true });
    });

    // Zapis wyniku: kontakt, powiat i zgoda na powiadomienia o naborach
    var ostatniWynik = null;
    var zapis = document.getElementById('ocena-zapis');
    if (zapis) {
      var zStatus = document.getElementById('ocena-zapis-status');
      var zStart = String(Date.now());
      var bladPola = function (id, msg) {
        var el = document.getElementById(id), err = document.getElementById(id + '-error');
        if (!el || !err) return;
        if (msg) { el.setAttribute('aria-invalid', 'true'); err.textContent = msg; err.hidden = false; }
        else { el.removeAttribute('aria-invalid'); err.hidden = true; err.textContent = ''; }
      };
      zapis.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = zapis.elements.email.value.trim();
        var bledy = [];
        bladPola('z-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : (bledy.push('z-email'), 'Sprawdź adres, np. nazwa@domena.pl.'));
        bladPola('z-woj', zapis.elements.wojewodztwo.value ? '' : (bledy.push('z-woj'), 'Wybierz województwo.'));
        bladPola('z-miejsce', zapis.elements.miejscowosc.value.trim() ? '' : (bledy.push('z-miejsce'), 'Wpisz powiat albo miejscowość.'));
        bladPola('z-zgoda', zapis.elements.zgoda.checked ? '' : (bledy.push('z-zgoda'), 'Zaznacz to pole, żebyśmy mogli odpowiedzieć.'));
        if (bledy.length) { document.getElementById(bledy[0]).focus(); return; }
        var fd = new FormData(zapis);
        fd.set('rodzaj', 'start');
        fd.set('zrodlo', 'ocena-szans');
        fd.set('t', zStart);
        fd.set('start_status', ostatniWynik ? ostatniWynik.status : 'nie podano');
        if (!fd.get('start_branza')) fd.set('start_branza', 'nie podano');
        fd.set('opis', 'Wynik oceny szans ze strony.\n\n' + (ostatniWynik ? ostatniWynik.wynik + '\n\nOdpowiedzi:\n' + ostatniWynik.odpowiedzi : 'Brak wyniku.'));
        var btn = zapis.querySelector('[type="submit"]');
        btn.disabled = true;
        zStatus.hidden = true;
        fetch('/api/formularz.php', { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
          .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
          .then(function (d) {
            if (!d.ok) throw new Error(d.message || 'blad');
            zStatus.className = 'form-status form-status--ok';
            zStatus.textContent = 'Dziękujemy. Sprawdzimy nabór w Twoim powiecie i odpiszemy na ' + email + ', zwykle tego samego dnia roboczego.';
            zStatus.hidden = false;
            zapis.querySelectorAll('input, select, button').forEach(function (el) { el.disabled = true; });
            if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'ocena-szans-zapis', title: 'Zapis wyniku oceny szans', event: true });
          })
          .catch(function () {
            btn.disabled = false;
            zStatus.className = 'form-status form-status--error';
            zStatus.innerHTML = 'Nie udało się wysłać. Spróbuj ponownie albo napisz na <a href="mailto:kontakt@kapitalownia.pl">kontakt@kapitalownia.pl</a>.';
            zStatus.hidden = false;
          });
      });
    }
  }

  var form = document.getElementById('formularz');
  // Mapa naborów: filtry, mapa województw, adres z filtrami (#woj-mazowieckie, ?kto=ngo)
  var nbForm = document.getElementById('nb-filtry');
  if (nbForm) {
    var nbList = document.getElementById('nb-lista');
    var nbItems = Array.prototype.slice.call(nbList.children);
    var nbCount = document.getElementById('nb-licznik');
    var nbEmpty = document.getElementById('nb-pusto');
    var nbMap = Array.prototype.slice.call(document.querySelectorAll('.pl-map__woj'));
    var odmiana = function (n) { return n === 1 ? 'nabór' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'nabory' : 'naborów'; };
    var nbApply = function (push) {
      var f = nbForm.elements, q = f.q.value.trim().toLowerCase(), woj = f.woj.value, kto = f.kto.value, forma = f.forma.value, st = f.status.value;
      var shown = 0;
      nbItems.forEach(function (li) {
        var d = li.dataset;
        var ok = (!woj || (' ' + d.woj + ' ').indexOf(' ' + woj + ' ') > -1 || d.woj.indexOf('polska') > -1) &&
          (!kto || (' ' + d.kto + ' ').indexOf(' ' + kto + ' ') > -1) &&
          (!forma || d.forma === forma) &&
          (st === '' || (st === 'aktywne' ? d.status !== 'zakonczony' : d.status === st)) &&
          (!q || q.split(/\s+/).every(function (w) { return d.szukaj.indexOf(w) > -1; }));
        li.hidden = !ok; if (ok) shown++;
      });
      var sorted = nbItems.slice().sort(f.sort.value === 'nowe'
        ? function (a, b) { return nbItems.indexOf(b) - nbItems.indexOf(a); }
        : function (a, b) { return a.dataset.do < b.dataset.do ? -1 : a.dataset.do > b.dataset.do ? 1 : 0; });
      sorted.forEach(function (li) { nbList.appendChild(li); });
      nbCount.textContent = 'Znaleziono ' + shown + ' ' + odmiana(shown) + (woj ? ' w województwie ' + f.woj.options[f.woj.selectedIndex].text : '');
      nbEmpty.hidden = shown > 0;
      nbMap.forEach(function (a) { a.classList.toggle('is-active', a.dataset.woj === woj); });
      if (push && window.history.replaceState) {
        var p = new URLSearchParams();
        ['q', 'kto', 'forma'].forEach(function (k) { if (f[k].value) p.set(k, f[k].value); });
        if (st !== 'aktywne') p.set('status', st);
        window.history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + (woj ? '#woj-' + woj : ''));
      }
    };
    var init = new URLSearchParams(location.search);
    ['q', 'kto', 'forma', 'status'].forEach(function (k) { if (init.has(k) && nbForm.elements[k]) nbForm.elements[k].value = init.get(k); });
    var h = location.hash.match(/^#woj-([a-z-]+)$/); if (h) nbForm.elements.woj.value = h[1];
    nbForm.addEventListener('input', function () { nbApply(true); });
    nbForm.addEventListener('submit', function (e) { e.preventDefault(); });
    nbMap.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        nbForm.elements.woj.value = nbForm.elements.woj.value === a.dataset.woj ? '' : a.dataset.woj;
        nbApply(true);
        document.getElementById('lista').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    nbApply(false);
  }

  if (!form) return;

  // Usługa wybrana na stronie programu lub cennika
  try {
    var wanted = new URLSearchParams(window.location.search).get('usluga');
    var sel = form.elements.usluga;
    if (wanted && sel && sel.querySelector('option[value="' + wanted.replace(/[^\w-]/g, '') + '"]')) sel.value = wanted;
  } catch (e) { /* stare przeglądarki */ }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var groups = form.querySelectorAll('.form-group--type');
  var errorBox = document.getElementById('form-errors');
  var statusBox = document.getElementById('form-status');
  var success = document.getElementById('form-success');
  var submitBtn = form.querySelector('[type="submit"]');
  var submitLabel = submitBtn.textContent;

  // Szkic formularza zostaje tylko w tej przeglądarce i znika po wysłaniu
  var DRAFT_KEY = 'kapitalownia-szkic-' + window.location.pathname;
  var SKIP = { www: 1, t: 1, zgoda: 1, zamowienie: 1 };
  function saveDraft() {
    try {
      var data = {};
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || SKIP[el.name] || el.type === 'submit') return;
        if (el.type === 'radio' || el.type === 'checkbox') { if (el.checked) (data[el.name] = data[el.name] || []).push(el.value); }
        else if (el.value) data[el.name] = el.value;
      });
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch (e) { /* brak dostępu do pamięci przeglądarki */ }
  }
  function restoreDraft() {
    try {
      var data = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (!data) return;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || !(el.name in data)) return;
        if (el.type === 'radio' || el.type === 'checkbox') el.checked = data[el.name].indexOf(el.value) >= 0;
        else if (!el.value) el.value = data[el.name];
      });
    } catch (e) { /* uszkodzony lub niedostępny szkic */ }
  }
  function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* bez znaczenia */ } }
  form.elements.t.value = String(Date.now());

  function currentType() {
    var r = form.querySelector('input[name="rodzaj"]:checked');
    return r ? r.value : '';
  }

  // Pokazuje tylko sekcję dla wybranego rodzaju klienta. Ukryte pola są
  // wyłączane, więc nie są walidowane ani wysyłane.
  function syncGroups() {
    var type = currentType();
    groups.forEach(function (g) {
      var active = g.getAttribute('data-type') === type;
      g.hidden = !active;
      g.disabled = !active;
      g.classList.toggle('is-active', active);
    });
  }
  form.addEventListener('change', function (e) {
    if (e.target.name === 'rodzaj') { syncGroups(); clearError(e.target); }
    saveDraft();
  });
  form.addEventListener('input', saveDraft);
  restoreDraft();
  syncGroups();

  function errorEl(input) {
    var id = input.name === 'rodzaj' ? 'f-rodzaj' : input.id;
    return document.getElementById(id + '-error');
  }
  function setError(input, msg) {
    var el = errorEl(input);
    if (input.type !== 'radio') {
      input.setAttribute('aria-invalid', 'true');
      var described = (input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
      if (described.indexOf(el.id) < 0) described.push(el.id);
      input.setAttribute('aria-describedby', described.join(' '));
    }
    el.textContent = msg;
    el.hidden = false;
  }
  function clearError(input) {
    var el = errorEl(input);
    if (!el) return;
    input.removeAttribute('aria-invalid');
    el.hidden = true;
    el.textContent = '';
  }

  function labelOf(input) {
    if (input.name === 'rodzaj') return 'Kim jesteś';
    if (input.name === 'zgoda') return 'Zgoda';
    if (input.name === 'usluga') return 'Usługa';
    var l = form.querySelector('label[for="' + input.id + '"]');
    return l ? l.firstChild.textContent.trim() : input.name;
  }

  function validateField(input) {
    if (input.disabled) return '';
    var v = (input.value || '').trim();
    var required = input.required || input.hasAttribute('data-required');
    if (input.type === 'radio') {
      return currentType() ? '' : 'Wybierz, kim jesteś, żeby dopasować pytania.';
    }
    if (input.type === 'checkbox') {
      return required && !input.checked ? 'Zaznacz to pole, żebyśmy mogli odpowiedzieć na zgłoszenie.' : '';
    }
    if (required && !v) return input.tagName === 'SELECT' ? 'Wybierz jedną z opcji.' : 'To pole jest wymagane.';
    if (input.type === 'email' && v && !EMAIL_RE.test(v)) return 'Sprawdź adres, np. nazwa@domena.pl.';
    var min = input.getAttribute('minlength');
    if (min && v && v.length < Number(min)) return 'Napisz trochę więcej, co najmniej ' + min + ' znaków.';
    return '';
  }

  function fieldsToCheck() {
    var list = [form.querySelector('input[name="rodzaj"]')];
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (el.name === 'rodzaj' || el.type === 'hidden' || el.name === 'www') return;
      if (el.closest('fieldset[disabled]')) return;
      list.push(el);
    });
    return list;
  }

  function validateAll() {
    var problems = [];
    fieldsToCheck().forEach(function (input) {
      var msg = validateField(input);
      if (msg) { setError(input, msg); problems.push({ input: input, msg: msg }); }
      else clearError(input);
    });
    return problems;
  }

  form.addEventListener('blur', function (e) {
    var t = e.target;
    if (!t.name || t.type === 'radio' || t.type === 'hidden') return;
    if (t.getAttribute('aria-invalid') === 'true') {
      var msg = validateField(t);
      if (msg) setError(t, msg); else clearError(t);
    }
  }, true);
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true' && !validateField(e.target)) clearError(e.target);
  });

  function showErrors(problems) {
    errorBox.innerHTML = '<p><strong>Popraw ' + (problems.length === 1 ? 'jedno pole' : 'zaznaczone pola') + ', żeby wysłać zgłoszenie.</strong></p><ul>' +
      problems.map(function (p) {
        var target = p.input.type === 'radio' ? p.input.id || '' : p.input.id;
        return '<li><a href="#' + (target || 'formularz') + '" data-focus="' + p.input.name + '">' + labelOf(p.input) + '</a></li>';
      }).join('') + '</ul>';
    errorBox.hidden = false;
    errorBox.focus();
  }
  errorBox.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-focus]');
    if (!a) return;
    e.preventDefault();
    var el = form.querySelector('[name="' + a.getAttribute('data-focus') + '"]');
    if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
  });

  function setStatus(html, kind) {
    statusBox.className = 'form-status form-status--' + kind;
    statusBox.innerHTML = html;
    statusBox.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statusBox.hidden = true;
    var problems = validateAll();
    if (problems.length) { showErrors(problems); return; }
    errorBox.hidden = true;

    if (form.getAttribute('data-mode') === 'preview') {
      setStatus('<p><strong>Wersja robocza.</strong> Formularz przeszedł walidację, ale w podglądzie nie wysyła danych. Po wdrożeniu zgłoszenie trafi do Kapitałowni.</p>', 'info');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Wysyłanie…';
    var body = new URLSearchParams(new FormData(form));
    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    }).then(function (res) {
      return res.json().catch(function () { return { ok: false }; }).then(function (data) { return { res: res, data: data }; });
    }).then(function (r) {
      if (r.res.ok && r.data && r.data.ok) {
        success.querySelector('[data-email]').textContent = form.elements.email.value.trim();
        clearDraft();
        form.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({ block: 'start' });
        return;
      }
      if (r.data && r.data.errors) {
        var list = [];
        Object.keys(r.data.errors).forEach(function (name) {
          var el = form.querySelector('[name="' + name + '"]');
          if (el) { setError(el, r.data.errors[name]); list.push({ input: el, msg: r.data.errors[name] }); }
        });
        if (list.length) { showErrors(list); return; }
      }
      throw new Error((r.data && r.data.message) || 'Błąd serwera');
    }).catch(function () {
      setStatus('<p><strong>Nie udało się wysłać zgłoszenia.</strong> Twoje odpowiedzi zostały w formularzu. Spróbuj ponownie za chwilę albo napisz bezpośrednio na <a href="mailto:kontakt@kapitalownia.pl">kontakt@kapitalownia.pl</a>.</p>', 'error');
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    });
  });

  // Wejście sekcji: treść jest widoczna bez JS, animacja tylko ją odsłania
  if (!reduce && 'IntersectionObserver' in window) {
    var items = document.querySelectorAll('.section__head, .card, .review, .pcompact, .section--steps li, .split__body li, .note, .program, .service, .acard');
    if (items.length) {
      document.documentElement.classList.add('reveal-on');
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target, sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
          el.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
          el.classList.add('is-in');
          seen.unobserve(el);
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      Array.prototype.forEach.call(items, function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
        else { el.classList.add('reveal'); seen.observe(el); }
      });
    }
  }

})();

/* Krótkie zgłoszenie na stronie głównej (5 pól). Wysyła do tego samego /api/formularz.php co pełny formularz. */
(function () {
  var form = document.querySelector('form[data-krotki]');
  if (!form) return;
  var status = form.querySelector('.kform__status'), btn = form.querySelector('button[type="submit"]'), label = btn.textContent, busy = false;
  var KEY = 'kap-krotki';
  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || '{}');
    ['inne_kto', 'opis', 'wojewodztwo', 'email'].forEach(function (n) { if (saved[n] && !form.elements[n].value) form.elements[n].value = saved[n]; });
  } catch (e) {}
  form.addEventListener('input', function () {
    try { sessionStorage.setItem(KEY, JSON.stringify({ inne_kto: form.elements.inne_kto.value, opis: form.elements.opis.value, wojewodztwo: form.elements.wojewodztwo.value, email: form.elements.email.value })); } catch (e) {}
  });
  function msg(el) {
    var v = (el.value || '').trim();
    if (el.name === 'inne_kto' && !v) return 'Wybierz jedną z opcji.';
    if (el.name === 'wojewodztwo' && !v) return 'Wybierz województwo.';
    if (el.name === 'opis' && v.length < 20) return 'Napisz trochę więcej, co najmniej 20 znaków.';
    if (el.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Podaj poprawny adres e-mail.';
    if (el.name === 'zgoda' && !el.checked) return 'Zaznacz to pole, żebyśmy mogli odpowiedzieć.';
    return '';
  }
  function mark(el, m) {
    var box = el.closest('.kform__pole').querySelector('.kform__blad');
    if (!box.id) box.id = 'blad-' + el.name;
    if (m) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', box.id); box.textContent = m; box.hidden = false; }
    else { el.removeAttribute('aria-invalid'); box.hidden = true; box.textContent = ''; }
  }
  function show(kind, html) { status.setAttribute('data-kind', kind); status.innerHTML = html; status.hidden = false; }
  var fields = ['inne_kto', 'opis', 'wojewodztwo', 'email', 'zgoda'].map(function (n) { return form.elements[n]; });
  fields.forEach(function (el) { el.addEventListener('change', function () { if (el.getAttribute('aria-invalid')) mark(el, msg(el)); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    status.hidden = true;
    var first = null;
    fields.forEach(function (el) { var m = msg(el); mark(el, m); if (m && !first) first = el; });
    if (first) { first.focus(); return; }
    if (form.getAttribute('data-mode') === 'preview') { show('ok', '<strong>Wersja robocza.</strong> Formularz przeszedł walidację, ale w podglądzie nie wysyła danych.'); return; }
    busy = true; btn.disabled = true; btn.textContent = 'Wysyłanie…';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { return { res: res, d: d }; }); })
      .then(function (r) {
        if (r.res.ok && r.d && r.d.ok) {
          try { sessionStorage.removeItem(KEY); } catch (e) {}
          var em = form.elements.email.value.trim();
          form.reset();
          show('ok', '<strong>Dziękujemy, zgłoszenie dotarło.</strong> Odpowiemy na adres <span></span>.');
          status.querySelector('span').textContent = em;
          btn.hidden = true;
          return;
        }
        if (r.d && r.d.errors) {
          var any = false;
          Object.keys(r.d.errors).forEach(function (n) { if (form.elements[n] && form.elements[n].type !== 'hidden') { mark(form.elements[n], r.d.errors[n]); any = true; } });
          if (any) return;
        }
        throw new Error('blad');
      })
      .catch(function () { show('err', '<strong>Nie udało się wysłać zgłoszenia.</strong> Twoje odpowiedzi zostały w formularzu. Spróbuj ponownie za chwilę albo napisz na <a href="mailto:kontakt@kapitalownia.pl">kontakt@kapitalownia.pl</a>.'); })
      .then(function () { busy = false; btn.disabled = false; btn.textContent = label; });
  });
})();
