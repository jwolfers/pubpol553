/* Class 12 — Chapter 24: Inflation and Money */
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

  const inflationCases = {
    rent: ['Inflation', 'Yes, this is evidence of inflation.', 'Rent is a large part of the CPI basket, and a broad rise in rents raises the overall price level.'],
    house: ['Relative-price change', 'Not by itself.', 'One house becoming more valuable is a change in a particular price, not a generalized rise in prices.'],
    phone: ['Quality improvement', 'Probably a quality-adjusted price decrease.', 'The phone delivers more value for the same money, one of the CPI’s measurement challenges.'],
    eggs: ['Relative-price change', 'Not by itself.', 'Eggs can become more expensive relative to other goods without broad inflation.'],
    basket: ['Inflation', 'Yes, the CPI says average prices rose 3%.', 'The fixed basket costs 3% more, so the purchasing power of a dollar fell by roughly 3%.'],
    gas: ['Mixed evidence', 'Gas falling does not rule out inflation.', 'Some prices can fall while the overall price level rises. Inflation is about the average, not every item.']
  };
  const inflationStage = document.getElementById('inflation-stage');
  document.querySelectorAll('[data-inflation-case]').forEach((button) => button.addEventListener('click', () => {
    const item = inflationCases[button.dataset.inflationCase];
    document.querySelectorAll('[data-inflation-case]').forEach((b) => b.classList.toggle('selected', b === button));
    stage(inflationStage, item[0], item[1], item[2]);
  }));
  document.getElementById('reset-inflation').addEventListener('click', () => {
    document.querySelectorAll('[data-inflation-case]').forEach((b) => b.classList.remove('selected'));
    stage(inflationStage, 'Ask the diagnostic question', 'Did the overall price level rise?', 'Click a case after the class votes. Inflation and relative-price changes can occur at the same time.');
  });

  const maxAnswer = document.getElementById('max-answer');
  const revealMax = document.getElementById('reveal-max');
  if (maxAnswer && revealMax) {
    revealMax.addEventListener('click', () => {
      maxAnswer.hidden = !maxAnswer.hidden;
      revealMax.textContent = maxAnswer.hidden ? 'Reveal the answer' : 'Hide the answer';
    });
  }

  const basketAnswer = document.getElementById('basket-answer');
  const revealBaskets = document.getElementById('reveal-baskets');
  revealBaskets.addEventListener('click', () => {
    basketAnswer.hidden = !basketAnswer.hidden;
    revealBaskets.textContent = basketAnswer.hidden ? 'Reveal the rates' : 'Hide the rates';
  });

  const measureCases = {
    cola: ['CPI', 'Use the CPI.', 'The chapter describes CPI indexation as the standard way to adjust wages and benefits for the cost of living.'],
    fed: ['PCE deflator', 'Use the PCE deflator.', 'The Fed’s 2% target is stated in terms of PCE, whose basket updates and includes items paid for by others.'],
    firm: ['PPI', 'Use the producer price index.', 'PPI tracks prices of inputs entering production, which is what the manufacturer wants to monitor.'],
    gdp: ['GDP deflator', 'Use the GDP deflator.', 'It measures prices of goods and services produced domestically and converts nominal GDP into real GDP.'],
    trend: ['Core inflation', 'Look at core inflation.', 'It excludes volatile food and energy prices to give a cleaner read on the underlying trend.']
  };
  const measureStage = document.getElementById('measure-stage');
  document.querySelectorAll('[data-measure]').forEach((button) => button.addEventListener('click', () => {
    const item = measureCases[button.dataset.measure];
    document.querySelectorAll('[data-measure]').forEach((b) => b.classList.toggle('selected', b === button));
    stage(measureStage, item[0], item[1], item[2]);
  }));
  document.getElementById('reset-measure').addEventListener('click', () => {
    document.querySelectorAll('[data-measure]').forEach((b) => b.classList.remove('selected'));
    stage(measureStage, 'Ask what the measure is for', 'CPI, PCE, core inflation, PPI, or the GDP deflator?', 'There is no single “true” inflation number. The task determines the useful measure.');
  });

  const starwarsAnswer = document.getElementById('starwars-answer');
  const revealStarwars = document.getElementById('reveal-starwars');
  if (starwarsAnswer && revealStarwars) {
    revealStarwars.addEventListener('click', () => {
      starwarsAnswer.hidden = !starwarsAnswer.hidden;
      revealStarwars.textContent = starwarsAnswer.hidden ? 'Convert to 2024 dollars' : 'Hide the conversion';
    });
  }

  const interestAnswer = document.getElementById('interest-answer');
  const revealInterest = document.getElementById('reveal-interest');
  revealInterest.addEventListener('click', () => {
    interestAnswer.hidden = !interestAnswer.hidden;
    revealInterest.textContent = interestAnswer.hidden ? 'Reveal the calculation' : 'Hide the calculation';
  });

  const wageAnswer = document.getElementById('wage-answer');
  const revealWage = document.getElementById('reveal-wage');
  revealWage.addEventListener('click', () => {
    wageAnswer.hidden = !wageAnswer.hidden;
    revealWage.textContent = wageAnswer.hidden ? 'Reveal the real change' : 'Hide the real change';
  });

  const retirementAnswer = document.getElementById('retirement-answer');
  const revealRetirement = document.getElementById('reveal-retirement');
  revealRetirement.addEventListener('click', () => {
    retirementAnswer.hidden = !retirementAnswer.hidden;
    revealRetirement.textContent = retirementAnswer.hidden ? 'Translate the balance' : 'Hide the translation';
  });

  const moneyCases = {
    exchange: ['Medium of exchange', 'Money lets you pay for the bridge.', 'You do not need the bridge operator to want whatever you happen to produce. Money removes the double coincidence of wants.'],
    account: ['Unit of account', 'Money lets you compare prices.', 'Dollars provide a common measuring stick for the value of the lamps.'],
    value: ['Store of value', 'Money carries purchasing power into the future.', 'A savings account stores value, though inflation can erode what that value buys.']
  };
  const moneyStage = document.getElementById('money-stage');
  document.querySelectorAll('[data-money-function]').forEach((button) => button.addEventListener('click', () => {
    const item = moneyCases[button.dataset.moneyFunction];
    document.querySelectorAll('[data-money-function]').forEach((b) => b.classList.toggle('selected', b === button));
    stage(moneyStage, item[0], item[1], item[2]);
  }));
  document.getElementById('reset-money').addEventListener('click', () => {
    document.querySelectorAll('[data-money-function]').forEach((b) => b.classList.remove('selected'));
    stage(moneyStage, 'Ask what money is doing', 'Medium of exchange, unit of account, or store of value?', 'Money removes the need for a double coincidence of wants and gives people a common way to compare and save value.');
  });

  const costCases = {
    menu: ['Menu cost', 'This is a menu cost.', 'The seller spends time and resources changing posted prices, labels, or software.'],
    shoe: ['Shoe-leather cost', 'This is a shoe-leather cost.', 'The buyer spends time and effort moving money around because cash loses value.'],
    signal: ['Confused price signals', 'Inflation makes the signal noisy.', 'The producer cannot tell whether the price rose because demand rose or because all prices are rising.'],
    redistribute: ['Redistribution', 'Unexpected inflation shifts wealth.', 'The fixed-rate borrower repays with dollars that buy less, so the lender receives a lower real return.']
  };
  const costStage = document.getElementById('cost-stage');
  document.querySelectorAll('[data-cost-case]').forEach((button) => button.addEventListener('click', () => {
    const item = costCases[button.dataset.costCase];
    document.querySelectorAll('[data-cost-case]').forEach((b) => b.classList.toggle('selected', b === button));
    stage(costStage, item[0], item[1], item[2]);
  }));
  document.getElementById('reset-costs').addEventListener('click', () => {
    document.querySelectorAll('[data-cost-case]').forEach((b) => b.classList.remove('selected'));
    stage(costStage, 'Classify the cost', 'Menu costs, shoe-leather costs, confused signals, or redistribution?', 'Expected inflation still uses resources. Unexpected inflation also scrambles information and changes who gains and loses.');
  });

  const initial = window.location.hash.match(/screen-(\d+)/);
  show(initial ? Number(initial[1]) - 1 : 0);
})();
