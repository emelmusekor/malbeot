// 시험용 자동 풀이: index.html?auto=en-1-0[&wrong]  → 제목에 DONE/ERR
(function () {
  const errs = [];
  window.addEventListener('error', e => { errs.push(e.message); document.title = 'ERR ' + e.message; });
  window.__AUTO = function (spec) {
    const [l, d, st] = spec.split('-'); const wrongOnce = /[?&]wrong/.test(location.search);
    let started = false, wrongDone = false, steps = 0, seen = {};
    const tick = () => {
      steps++;
      if (steps > 4000) { document.title = 'ERR 너무 오래 걸림'; return; }
      if (errs.length) return;
      if (!started) {
        const demo = [...document.querySelectorAll('button')].find(b => b.textContent === '체험 시작');
        if (demo) demo.click();
        if (S.prog) { setLang(l); startLesson({ l, d: +d, st: +st }); started = true; }
        return setTimeout(tick, 50);
      }
      if (!L) {
        const r = document.querySelector('.result');
        if (r) { document.title = 'DONE ' + spec + ' ' + [...r.querySelectorAll('.kpi b')].map(b => b.textContent).join(' | ') + ' kinds=' + Object.keys(seen).join(','); return; }
        return setTimeout(tick, 100);
      }
      const go = document.getElementById('go');
      if (go && !go.disabled && /계속|알겠어요|시작하기|다 들었어요|다음 대사/.test(go.textContent)) { go.click(); return setTimeout(tick, 30); }
      const it = L.cur; if (!it) return setTimeout(tick, 50);
      seen[it.k] = (seen[it.k] || 0) + 1;
      const A = document.getElementById('qarea');
      const beWrong = wrongOnce && !wrongDone && L.scoredN === 2 && !it.retry;
      if (it.k === 'pick' || it.k === 'fill') {
        const btns = A.querySelectorAll('.opts .opt');
        if (btns.length && !A.querySelector('.opt.good')) {
          let idx = it.opts.findIndex(o => o.ok); if (beWrong) { idx = (idx + 1) % it.opts.length; wrongDone = true; }
          btns[idx].click();
        }
      } else if (it.k === 'build') {
        if (!A.querySelector('.slot .tile')) {
          const tiles = beWrong ? it.s.tiles.slice().reverse() : it.s.tiles; if (beWrong) wrongDone = true;
          tiles.forEach(t => { const b = [...A.querySelectorAll('.bank .tile:not(.used)')].find(x => x.textContent === t); if (b) b.click(); else document.title = 'ERR 조각 없음 ' + t; });
          go.click();
        }
      } else if (it.k === 'type') {
        const ta = A.querySelector('textarea'); if (ta && !ta.value) { ta.value = it.s.t; ta.dispatchEvent(new Event('input')); go.click(); }
      } else if (it.k === 'match') {
        const left = [...A.querySelectorAll('.match .opt')];
        if (!A.querySelector('.match .gone')) it.pairs.forEach(w => {
          const a = left.find(b => b.textContent === w.t && !b.classList.contains('gone')), c = left.find(b => b.textContent === w.e + ' ' + w.m && !b.classList.contains('gone'));
          if (!a || !c) { document.title = 'ERR 짝 없음 ' + w.t; return; } a.click(); c.click();
        });
      } else if (it.k === 'speak') {
        const s = document.querySelector('#footx .skip'); if (s) s.click();
      }
      setTimeout(tick, 40);
    };
    setTimeout(tick, 100);
  };
})();
