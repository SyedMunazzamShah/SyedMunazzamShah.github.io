/* Light/dark theme: apply the saved choice before the page draws, then wire up the menu button. */
(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}})();
document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.theme-toggle');if(!b)return;
var sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function cur(){var t=document.documentElement.getAttribute('data-theme');if(t)return t;return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
function draw(){var d=cur()==='dark';b.innerHTML=(d?sun:moon)+'<span>'+(d?'Light':'Dark')+'</span>';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
b.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}draw()});
if(window.matchMedia){var m=matchMedia('(prefers-color-scheme: dark)');if(m.addEventListener)m.addEventListener('change',draw)}
draw()});
