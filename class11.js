/* Class 11 — Chapter 23: Unemployment */
(() => {
  const screens = [...document.querySelectorAll('.screen')];
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const fullscreen = document.getElementById('fullscreen');
  const label = document.getElementById('screen-label');
  const count = document.getElementById('screen-count');
  const time = document.getElementById('screen-time');
  let index = 0;

  const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
  const stage = (el, smallText, titleText, detailText) => {
    el.replaceChildren();
    const small = document.createElement('small');
    const strong = document.createElement('strong');
    const span = document.createElement('span');
    small.textContent = smallText;
    strong.textContent = titleText;
    span.textContent = detailText;
    el.append(small, strong, span);
  };
  const show = (nextIndex) => {
    index = clamp(nextIndex, 0, screens.length - 1);
    screens.forEach((screen, i) => screen.classList.toggle('active', i === index));
    label.textContent = screens[index].dataset.label || '';
    count.textContent = `${index + 1} / ${screens.length}`;
    time.textContent = screens[index].dataset.time || '';
    prev.disabled = index === 0;
    next.disabled = index === screens.length - 1;
    window.history.replaceState(null, '', `#screen-${index + 1}`);
  };
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  fullscreen.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (_) {
      fullscreen.textContent = 'Full screen unavailable';
    }
  });
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const editing = target instanceof HTMLElement && (target.matches('input,select,textarea') || target.isContentEditable);
    const activating = target instanceof HTMLButtonElement && ['Enter', ' '].includes(event.key);
    if (editing || activating) return;
    if (['ArrowRight', 'PageDown', 'Enter'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) {
      event.preventDefault();
      show(index + 1);
    }
    if (['ArrowLeft', 'PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
      event.preventDefault();
      show(index - 1);
    }
    if (event.key.toLowerCase() === 'f') fullscreen.click();
    if (event.key === 'Home') show(0);
    if (event.key === 'End') show(screens.length - 1);
  });
  window.addEventListener('hashchange', () => {
    const match = window.location.hash.match(/screen-(\d+)/);
    if (match) show(Number(match[1]) - 1);
  });

  const statusCases = {
    malik: ['Unemployed', 'Yes—he is unemployed.', 'He has no job, is actively searching, and is available to accept work.'],
    zari: ['Employed', 'Yes—she is employed.', 'Searching for a better job does not make someone unemployed when they already have a job.'],
    stephanie: ['Employed', 'Yes—she is employed.', 'Working even ten hours a week counts as employed; she may also be underemployed.'],
    taylor: ['Not in labor force', 'Not yet.', 'Planning to search next month is not active search today.'],
    wei: ['Employed', 'Yes—he is employed.', 'Part-time Uber work counts as employment, even while he searches for a retail job.'],
    gita: ['Not in labor force', 'Not in the labor force.', 'She is not working, searching, or currently available to start a job.']
  };
  const statusStage = document.getElementById('status-stage');
  document.querySelectorAll('[data-status-case]').forEach((button) => button.addEventListener('click', () => {
    const item = statusCases[button.dataset.statusCase];
    document.querySelectorAll('[data-status-case]').forEach((b) => b.classList.toggle('selected', b === button));
    stage(statusStage, item[0], item[1], item[2]);
  }));
  document.getElementById('reset-status').addEventListener('click', () => {
    document.querySelectorAll('[data-status-case]').forEach((b) => b.classList.remove('selected'));
    stage(statusStage, 'Ask the diagnostic questions', 'Are they working? Searching? Available to accept a job?', 'Click a case after the class votes. The official definition is narrower than everyday language.');
  });

  const revealRates = document.getElementById('reveal-rates');
  const rateAnswer = document.getElementById('rate-answer');
  revealRates.addEventListener('click', () => {
    rateAnswer.hidden = !rateAnswer.hidden;
    revealRates.textContent = rateAnswer.hidden ? 'Reveal the rates' : 'Hide the rates';
  });

  const revealAlternatives = document.getElementById('reveal-alternatives');
  const alternativeAnswer = document.getElementById('alternative-answer');
  revealAlternatives.addEventListener('click', () => {
    alternativeAnswer.hidden = !alternativeAnswer.hidden;
    revealAlternatives.textContent = alternativeAnswer.hidden ? 'Widen the lens' : 'Hide the lens';
  });

  const initial = window.location.hash.match(/screen-(\d+)/);
  show(initial ? Number(initial[1]) - 1 : 0);
})();
