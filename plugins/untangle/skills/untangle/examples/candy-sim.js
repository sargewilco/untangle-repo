/* Live Bayesian belief simulator — candy/bag example.
   Self-contained; drives the #sim card in the worked example. */
(function () {
  var sim = document.getElementById('sim');
  if (!sim) return;

  var P = [0, 0.25, 0.5, 0.75, 1.0];        // lime-rate of each bag h1..h5
  var PRIOR = [0.10, 0.20, 0.40, 0.20, 0.10];
  var NAMES = ['h\u2081', 'h\u2082', 'h\u2083', 'h\u2084', 'h\u2085'];

  var belief, drawn, limes, trueBag;

  var bars = sim.querySelector('#bars');
  var sel = sim.querySelector('#trueBag');
  var last = sim.querySelector('#lastDraw');
  var rDrawn = sim.querySelector('#rDrawn');
  var rMap = sim.querySelector('#rMap');
  var rBayes = sim.querySelector('#rBayes');
  var rMapP = sim.querySelector('#rMapP');

  for (var i = 0; i < 5; i++) {
    var lime = Math.round(P[i] * 100);
    bars.insertAdjacentHTML('beforeend',
      '<div class="bar-row"><span class="lab"><b>' + NAMES[i] + '</b> ' + lime + '% lime</span>' +
      '<span class="track"><span class="fill h' + (i + 1) + '" data-i="' + i + '"></span></span>' +
      '<span class="pct" data-i="' + i + '"></span></div>');
  }
  var fills = bars.querySelectorAll('.fill');
  var pcts = bars.querySelectorAll('.pct');

  function pickTrue() {
    var v = sel.value;
    trueBag = (v === 'r') ? Math.floor(Math.random() * 5) : parseInt(v, 10);
  }

  function argmax(a) {
    var m = 0;
    for (var i = 1; i < a.length; i++) if (a[i] > a[m]) m = i;
    return m;
  }

  function render() {
    for (var i = 0; i < 5; i++) {
      fills[i].style.width = (belief[i] * 100).toFixed(1) + '%';
      pcts[i].textContent = (belief[i] * 100).toFixed(0) + '%';
    }
    var m = argmax(belief);
    var bayes = 0;
    for (var j = 0; j < 5; j++) bayes += belief[j] * P[j];
    rDrawn.textContent = drawn + (drawn ? ' (' + limes + ' lime)' : '');
    rMap.textContent = NAMES[m];
    rBayes.textContent = bayes.toFixed(2);
    rMapP.textContent = P[m].toFixed(2);
  }

  function chip(isLime) {
    last.innerHTML = '<span class="dot" style="background:' + (isLime ? '#7ab648' : '#d24b4b') +
      '"></span> last: ' + (isLime ? 'lime' : 'cherry');
  }

  function drawOne() {
    var isLime = Math.random() < P[trueBag];
    var s = 0;
    for (var i = 0; i < 5; i++) { belief[i] *= isLime ? P[i] : (1 - P[i]); s += belief[i]; }
    if (s > 0) for (var k = 0; k < 5; k++) belief[k] /= s;
    drawn++; if (isLime) limes++;
    return isLime;
  }

  function reset() {
    belief = PRIOR.slice(); drawn = 0; limes = 0;
    pickTrue();
    last.innerHTML = '';
    render();
  }

  sim.querySelector('#draw1').addEventListener('click', function () { chip(drawOne()); render(); });
  sim.querySelector('#draw10').addEventListener('click', function () {
    var lastLime;
    for (var n = 0; n < 10; n++) lastLime = drawOne();
    chip(lastLime); render();
  });
  sim.querySelector('#reset').addEventListener('click', reset);
  sel.addEventListener('change', reset);

  reset();
})();
