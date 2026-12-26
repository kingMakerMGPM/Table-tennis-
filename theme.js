// iOS "liquid glass" theme layered over the app. Remove the script tag in worker.js to undo.
(()=>{
const font='-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",sans-serif';
const wall='radial-gradient(90% 50% at 50% -5%,#24443a 0,transparent 70%),radial-gradient(70% 45% at 100% 100%,#2a2419 0,transparent 75%),linear-gradient(#0f1311,#080909)';
const glass=`background:linear-gradient(135deg,rgba(255,255,255,.11),rgba(255,255,255,.035) 45%,rgba(255,255,255,.065))!important;-webkit-backdrop-filter:blur(22px) saturate(180%)!important;backdrop-filter:blur(22px) saturate(180%)!important;border:1px solid rgba(232,210,166,.18)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -1px 0 rgba(255,255,255,.04),0 12px 32px rgba(0,0,0,.28)!important`;
const vars=`--bg1:#17201c;--bg2:#0b0d0c;--tx:#fff;--tx2:rgba(255,255,255,.76);--tx3:rgba(255,255,255,.55);--nt:#fff;--nb:rgba(255,255,255,.16);--nl:rgba(255,255,255,.24);--gl:rgba(255,255,255,.18);--gl2:rgba(255,255,255,.07);--ln:rgba(255,255,255,.22);--ln-strong:rgba(255,255,255,.4);--fld:rgba(255,255,255,.14);--fld2:rgba(255,255,255,.08);--sheet:rgba(22,27,25,.92);--sheet2:rgba(34,40,37,.85);--sh:rgba(0,0,0,.35);--sgb:rgba(255,255,255,.18);--sgb2:rgba(255,255,255,.1);--sgl:rgba(255,255,255,.28);--tab:#2c5545;--tab2:#3f7560;--accent:#d8bd86;--lime:#d8bd86;color-scheme:dark`;
const common=`button{font-family:${font};transition:transform .35s cubic-bezier(.34,1.56,.64,1)}button:active{transform:scale(.95)}
:focus-visible{outline:2px solid #d8bd86;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media(prefers-reduced-transparency:reduce){*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}`;
const inner=`:root:root{${vars}}
body{font-family:${font}!important;background:${wall} fixed!important;color:#fff}
.bgfx{display:none!important}.art{opacity:.14!important;filter:blur(6px)!important}
.glass,.g,.btn-ghost,.seg,.segmented{${glass}}
.btn,.seg button,.seg-btn{border-radius:999px!important}
input,select,textarea{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:var(--ln)!important;border-radius:14px!important}
.seg button.on,.seg-btn.active{background:rgba(255,255,255,.9)!important;color:#0b0d0c!important}
.step-badge{color:#d8bd86!important;background:rgba(216,189,134,.12)!important;border-color:rgba(216,189,134,.35)!important}
.brand-icon{background:linear-gradient(145deg,#2f5a4a,#17302a)!important}
${common}`;
const shell=`body{font-family:${font};background:${wall} fixed!important;color:#fff!important}
.bgfx,#home .logo::before,#home .logo::after,#home .logo h1::before,#home .logo h1::after,#home .card::before,#home .card::after{display:none!important}
#home{max-width:480px;margin:0 auto;padding:calc(56px + env(safe-area-inset-top)) 16px 32px}
#home .logo{text-align:left;margin:0 4px 20px}
#home .logo h1,#home .logo small{color:#fff;background:none;-webkit-text-fill-color:currentColor;text-shadow:none;filter:none}
#home .logo h1{font-size:34px;font-weight:700;letter-spacing:-.02em}#home .logo small{color:#d8bd86}
#home .card .ic{background:linear-gradient(145deg,#2f5a4a,#17302a)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)!important}
#home .card .ic svg{stroke:#ecd9ac}
#app .bar{padding-top:max(10px,env(safe-area-inset-top))!important}
#a2hs{margin:18px 4px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.66)}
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
const skin=()=>{const d=f.contentDocument;if(d&&d.head&&d.body.children.length&&!d.getElementById('nc')){add(d,inner).id='nc';f.style.background='#0b0d0c'}};
f.addEventListener('load',skin);skin();
// iPhone Safari has no full screen for web pages, so explain the Home Screen route.
if(/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone){const p=document.createElement('p');p.id='a2hs';p.textContent='For full screen: tap Share in Safari, then Add to Home Screen, and open mytrippy from the new icon.';document.getElementById('home').appendChild(p)}
})();
