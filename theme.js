// iOS "liquid glass" theme layered over the app. Remove the script tag in worker.js to undo.
(()=>{
const font='-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",sans-serif';
const wall='radial-gradient(60% 40% at 15% 12%,#0a84ff 0,transparent 70%),radial-gradient(55% 38% at 90% 30%,#bf5af2 0,transparent 70%),radial-gradient(65% 42% at 20% 78%,#30b0c7 0,transparent 70%),radial-gradient(55% 40% at 90% 92%,#ff9f0a 0,transparent 70%),#0b1026';
const glass=`background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.07) 45%,rgba(255,255,255,.13))!important;-webkit-backdrop-filter:blur(22px) saturate(180%)!important;backdrop-filter:blur(22px) saturate(180%)!important;border:1px solid rgba(255,255,255,.22)!important;box-shadow:inset 1px 1px 1px rgba(255,255,255,.45),inset -1px -1px 1px rgba(255,255,255,.18),0 12px 32px rgba(0,0,0,.28)!important`;
const vars=`--bg1:#1c2450;--bg2:#0b1026;--tx:#fff;--tx2:rgba(255,255,255,.76);--tx3:rgba(255,255,255,.55);--nt:#fff;--nb:rgba(255,255,255,.16);--nl:rgba(255,255,255,.24);--gl:rgba(255,255,255,.18);--gl2:rgba(255,255,255,.07);--ln:rgba(255,255,255,.22);--ln-strong:rgba(255,255,255,.4);--fld:rgba(255,255,255,.14);--fld2:rgba(255,255,255,.08);--sheet:rgba(34,40,78,.82);--sheet2:rgba(48,54,96,.75);--sh:rgba(0,0,0,.35);--sgb:rgba(255,255,255,.18);--sgb2:rgba(255,255,255,.1);--sgl:rgba(255,255,255,.28);--tab:#0a6fe0;--tab2:#3b9dff;--accent:#0a84ff;--lime:#30d158;color-scheme:dark`;
const common=`button{font-family:${font};transition:transform .35s cubic-bezier(.34,1.56,.64,1)}button:active{transform:scale(.95)}
:focus-visible{outline:2px solid #64d2ff;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media(prefers-reduced-transparency:reduce){*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}`;
const inner=`:root:root{${vars}}
body{font-family:${font}!important;background:${wall} fixed!important;color:#fff}
.bgfx{display:none!important}.art{opacity:.14!important;filter:blur(6px)!important}
.glass,.g,.btn-ghost,.seg,.segmented{${glass}}
.btn,.seg button,.seg-btn{border-radius:999px!important}
input,select,textarea{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:var(--ln)!important;border-radius:14px!important}
.seg button.on,.seg-btn.active{background:rgba(255,255,255,.9)!important;color:#0b1026!important}
.step-badge{color:#fff!important}
${common}`;
const shell=`body{font-family:${font};background:${wall} fixed!important;color:#fff!important}
.bgfx,#home .logo::before,#home .logo::after,#home .logo h1::before,#home .logo h1::after,#home .card::before,#home .card::after{display:none!important}
#home{max-width:480px;margin:0 auto;padding:calc(56px + env(safe-area-inset-top)) 16px 32px}
#home .logo{text-align:left;margin:0 4px 20px}
#home .logo h1,#home .logo small{color:#fff;background:none;-webkit-text-fill-color:currentColor;text-shadow:none;filter:none}
#home .logo h1{font-size:34px;font-weight:700;letter-spacing:-.02em}#home .logo small{opacity:.7}
#home .cards{display:grid!important;grid-template-columns:1fr!important;gap:14px;width:100%}
#home .card{display:flex;flex-direction:row!important;align-items:center!important;gap:16px;width:100%;text-align:left;padding:20px 16px;border-radius:28px;color:#fff;${glass}}
#home .card b{color:#fff;font-size:20px}#home .card em{color:rgba(255,255,255,.78);-webkit-text-fill-color:currentColor}
#home .card .go{margin-left:auto;flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.18)!important;color:#fff}
#app .bar{color:#fff!important;${glass}}
#app .back{color:#fff!important;border-radius:999px!important;${glass}}#ttl{color:#fff!important;font-weight:600}
${common}`;
const add=(d,css)=>{const s=d.createElement('style');s.textContent=css;d.head.appendChild(s);return s};
add(document,shell);
const f=document.getElementById('fr');
const skin=()=>{const d=f.contentDocument;if(d&&d.head&&d.body.children.length&&!d.getElementById('nc')){add(d,inner).id='nc';f.style.background='#0b1026'}};
f.addEventListener('load',skin);skin();
})();
