/* ═══════════════════════════════════════════
   script.js — Lógica principal compartida
   Fibonacci · Números Primos · Fusión
═══════════════════════════════════════════ */

/* ── Navegación móvil ── */
document.addEventListener('DOMContentLoaded', function () {

  /* Hamburger */
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  /* Marcar link activo */
  var links = document.querySelectorAll('.nav-links a');
  var path  = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(function (link) {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });

  /* Animaciones de entrada al hacer scroll */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.block, .exercise-card').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

/* ═══════════════════════
   UTILIDADES MATEMÁTICAS
═══════════════════════ */

/* Verificar si un número es primo usando getElementById-friendly pattern */
function esPrimo(n) {
  if (n < 2) return false;
  var contador = 0;
  for (var i = 1; i <= n; i++) {
    if (n % i === 0) contador++;
  }
  return contador === 2;
}

/* Obtener siguiente primo mayor a n */
function siguientePrimo(n) {
  var candidate = n + 1;
  while (!esPrimo(candidate)) { candidate++; }
  return candidate;
}

/* ═══════════════════════
   EJERCICIO 1 — FIBONACCI
═══════════════════════ */
function calcularFibonacci() {
  /* Leer con getElementById (requerimiento obligatorio) */
  var inputMeses = document.getElementById('inputMeses');
  var meses = parseInt(inputMeses.value);

  var errorEl  = document.getElementById('errorFib');
  var resultEl = document.getElementById('resultFib');

  /* Limpiar */
  errorEl.textContent = '';
  resultEl.classList.remove('show');

  /* Validar */
  if (isNaN(meses) || meses < 1 || meses > 30) {
    errorEl.textContent = 'Ingresa un número de meses entre 1 y 30.';
    return;
  }

  /* Calcular Fibonacci sin arrays — solo variables simples */
  var a = 1, b = 1, c;
  var total = 0;
  var filas  = '';
  var secuencia = [];

  for (var mes = 1; mes <= meses; mes++) {
    var deposito;
    if (mes === 1) { deposito = 1; }
    else if (mes === 2) { deposito = 1; }
    else {
      c = a + b;
      a = b;
      b = c;
      deposito = c;
    }
    if (mes === 1) { a = 1; b = 1; }

    total += deposito;
    secuencia.push(deposito);

    var esMayor = mes === meses;
    filas += '<tr' + (esMayor ? ' class="highlight"' : '') + '>' +
      '<td>' + mes + '</td>' +
      '<td>Bs. ' + deposito + '</td>' +
      '<td>Bs. ' + total + '</td>' +
      '<td>' + (esPrimo(deposito) ? '<span style="color:var(--gold)">✦ Primo</span>' : '—') + '</td>' +
      '</tr>';
  }

  /* Mostrar en página con getElementById */
  document.getElementById('statMeses').textContent  = meses;
  document.getElementById('statTotal').textContent  = 'Bs. ' + total;
  document.getElementById('statMaximo').textContent = 'Bs. ' + secuencia[secuencia.length - 1];
  document.getElementById('fibTable').innerHTML     = filas;
  document.getElementById('fibSecuencia').textContent = secuencia.join(' → ');

  resultEl.classList.add('show');

  /* Scroll suave al resultado */
  setTimeout(function () {
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

/* ═══════════════════════
   EJERCICIO 2 — PRIMOS
═══════════════════════ */
function verificarPrimo() {
  /* Leer con getElementById */
  var numero = parseInt(document.getElementById('inputNumero').value);

  var errorEl  = document.getElementById('errorPrimo');
  var resultEl = document.getElementById('resultPrimo');

  errorEl.textContent = '';
  resultEl.classList.remove('show');

  if (isNaN(numero) || numero < 1 || numero > 99999) {
    errorEl.textContent = 'Ingresa un número entero entre 1 y 99.999.';
    return;
  }

  var primo    = esPrimo(numero);
  var nivel    = primo ? 100 : Math.min(30 + Math.floor(Math.random() * 20), 45);
  var password = '';

  if (!primo) {
    /* Generar contraseña con primos */
    var p1 = siguientePrimo(numero % 100);
    var p2 = siguientePrimo(p1);
    var p3 = siguientePrimo(p2);
    password = 'PX-' + p1 + '-' + p2 + '-' + p3 + '-SEC';
  }

  /* Mostrar con getElementById */
  document.getElementById('primoNumero').textContent  = numero;
  document.getElementById('primoEstado').textContent  = primo ? 'Número primo' : 'No es primo';

  var badgeEl = document.getElementById('primoBadge');
  badgeEl.className = 'result-badge ' + (primo ? 'badge-success' : 'badge-warning');
  badgeEl.innerHTML = (primo ? '🔒' : '🔓') + ' ' +
    (primo
      ? 'Código seguro — ' + numero + ' es primo'
      : numero + ' no es primo — generando clave mejorada');

  var barEl = document.getElementById('securityBarFill');
  barEl.style.width = '0%';
  setTimeout(function () { barEl.style.width = nivel + '%'; }, 50);
  document.getElementById('securityLevel').textContent = nivel + '%';

  var passSection = document.getElementById('passSection');
  if (!primo) {
    passSection.style.display = 'block';
    document.getElementById('passwordDisplay').textContent = password;
    document.getElementById('passNivel').textContent = '100%';
    document.getElementById('passPrimos').textContent = password.match(/\d+/g).filter(function(n){ return esPrimo(+n); }).join(', ');
  } else {
    passSection.style.display = 'none';
  }

  resultEl.classList.add('show');
  setTimeout(function () {
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

/* ═══════════════════════
   EJERCICIO 3 — FUSIÓN
═══════════════════════ */
function calcularFusion() {
  /* Leer con getElementById */
  var terminos = parseInt(document.getElementById('inputTerminos').value);

  var errorEl  = document.getElementById('errorFusion');
  var resultEl = document.getElementById('resultFusion');

  errorEl.textContent = '';
  resultEl.classList.remove('show');

  if (isNaN(terminos) || terminos < 2 || terminos > 40) {
    errorEl.textContent = 'Ingresa una cantidad de términos entre 2 y 40.';
    return;
  }

  /* Generar Fibonacci sin arrays */
  var a = 0, b = 1, c;
  var secuencia = [];
  var todosPrimos  = 0;
  var totalPrimos  = 0;

  for (var t = 1; t <= terminos; t++) {
    var val;
    if (t === 1)      { val = 0; }
    else if (t === 2) { val = 1; }
    else {
      c = a + b;
      a = b;
      b = c;
      val = c;
    }
    if (t === 1) { a = 0; b = 1; }
    secuencia.push(val);
    if (esPrimo(val)) totalPrimos++;
    todosPrimos++;
  }

  /* Construir tabla */
  var filas = '';
  for (var i = 0; i < secuencia.length; i++) {
    var v = secuencia[i];
    var primo = esPrimo(v);
    filas += '<tr' + (primo ? ' class="prime-row"' : '') + '>' +
      '<td>' + (i + 1) + '</td>' +
      '<td><strong>' + v + '</strong></td>' +
      '<td>' + (primo ? '✦ Sí' : '—') + '</td>' +
      '<td>' + (primo ? 'Alta' : 'Baja') + '</td>' +
      '</tr>';
  }

  /* Chips visuales */
  var chipsHTML = '';
  for (var j = 0; j < secuencia.length; j++) {
    var sv = secuencia[j];
    var isPrimo = esPrimo(sv);
    chipsHTML += '<span class="chip' + (isPrimo ? '' : ' normal') + '">' +
      (isPrimo ? '✦ ' : '') + sv + '</span>';
  }

  /* Estadísticas con getElementById */
  document.getElementById('fusionTerminos').textContent = terminos;
  document.getElementById('fusionPrimos').textContent   = totalPrimos;
  document.getElementById('fusionPct').textContent      = Math.round((totalPrimos / terminos) * 100) + '%';
  document.getElementById('fusionMax').textContent      = Math.max.apply(null, secuencia);
  document.getElementById('fusionTable').innerHTML      = filas;
  document.getElementById('fusionChips').innerHTML      = chipsHTML;

  resultEl.classList.add('show');
  setTimeout(function () {
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}