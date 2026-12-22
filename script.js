// セクションのスクロール表示
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 棒グラフのアニメーションと数字のカウントアップ
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCount(el) {
  const target = Number(el.dataset.count);
  if (reducedMotion) {
    el.textContent = target;
    return;
  }
  const duration = 1100;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * progress);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const row = entry.target;
    const fill = row.querySelector('.bar-fill');
    fill.style.width = fill.dataset.width + '%';
    animateCount(row.querySelector('.count'));
    barObserver.unobserve(row);
  });
}, { threshold: 0.4 });
document.querySelectorAll('.bar-row').forEach((el) => barObserver.observe(el));

// セルフチェックの音切り替え
const exampleEl = document.getElementById('check-example');
const guideEl = document.getElementById('check-guide');

function selectSound(button) {
  document.querySelectorAll('.sound-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sound === button.dataset.sound);
  });
  exampleEl.textContent = button.dataset.example;
  guideEl.textContent =
    '「' + button.dataset.sound + '」の音で、息が横から漏れるような、湿った感じの音になっていないか聞いてみてください。';
}

document.querySelectorAll('.sound-btn').forEach((button) => {
  button.addEventListener('click', () => selectSound(button));
});

// ヒーローのチップからセルフチェックへ
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const target = document.querySelector(
      '.sound-btn[data-sound="' + chip.dataset.sound + '"]'
    );
    if (target) selectSound(target);
    document.getElementById('check').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  });
});
