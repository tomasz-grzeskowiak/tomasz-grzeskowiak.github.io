import React from 'react';
import {createRoot} from 'react-dom/client';
import * as data from './data';
import {loadLang, translateIn} from './i18n';
import './styles.css';

// After a language change the page opens where it was. The translated page can be longer or shorter, so the place
// is kept as a share of its length, and it is set again for a moment while pictures and sections take their space.
function restoreScroll() {
  let share = NaN;
  try {
    share = parseFloat(sessionStorage.getItem('lang-scroll') ?? '');
    sessionStorage.removeItem('lang-scroll');
  } catch { /* storage unavailable */ }
  if (!(share > 0)) return;
  history.scrollRestoration = 'manual';
  const until = performance.now() + 700;
  const stop = () => { share = NaN; };
  ['wheel', 'touchstart', 'keydown'].forEach((e) => addEventListener(e, stop, {once: true, passive: true}));
  const step = () => {
    if (!(share > 0) || performance.now() > until) { history.scrollRestoration = 'auto'; return; }
    scrollTo({top: share * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant'});
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// The pages read their texts when they load, so the language comes first and the app after it.
async function start() {
  await loadLang();
  Object.values(data).forEach(translateIn);
  const {default: App} = await import('./App');
  createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
  restoreScroll();
}
start();
