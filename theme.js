// Premium "night court" theme layered over the app. Remove the script tag in worker.js to undo.
(()=>{
const vars=`--bg1:#141a26;--bg2:#07090e;--tx:#f4f1ea;--tx2:rgba(244,241,234,.66);--tx3:rgba(244,241,234,.46);--nt:#f4f1ea;--nb:rgba(255,255,255,.08);--nl:rgba(255,255,255,.14);--gl:rgba(255,255,255,.09);--gl2:rgba(255,255,255,.03);--ln:rgba(255,255,255,.14);--ln-strong:rgba(255,255,255,.24);--fld:rgba(255,255,255,.08);--fld2:rgba(255,255,255,.04);--sheet:rgba(20,26,38,.95);--sheet2:rgba(30,37,52,.9);--sh:rgba(0,0,0,.5);--sgb:rgba(255,255,255,.1);--sgb2:rgba(255,255,255,.05);--sgl:rgba(255,255,255,.16);--tab:#d9560b;--tab2:#ff7a1f;--accent:#ff7a1f;--lime:#ff8a2a;color-scheme:dark`;
const inner=`:root:root{${vars}}
body{background:radial-gradient(90% 50% at 50% 0%,rgba(255,122,31,.16),transparent 70%),linear-gradient(#111723,#07090e) fixed!important;color:var(--tx)}
.bgfx{display:none!important}
.art{filter:brightness(.28) saturate(.8)!important}
.glass,.g{background:linear-gradient(160deg,rgba(255,255,255,.085),rgba(255,255,255,.03))!important;border-color:rgba(255,255,255,.13)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 18px 40px rgba(0,0,0,.4)!important}
.btn-ghost{background:rgba(255,255,255,.08)!important;color:var(--tx)!important;border-color:var(--ln)!important}
input,select,textarea{background:rgba(255,255,255,.07)!important;color:var(--tx)!important;border-color:var(--ln)!important}
button{transition:transform .16s,filter .16s}button:active{transform:scale(.97)}
:focus-visible{outline:2px solid #ff8a2a;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
const shell=`body{background:radial-gradient(80% 45% at 50% 0%,rgba(255,122,31,.22),transparent 70%),#07090e!important;color:#f4f1ea!important}
.bgfx{display:none!important}
#home{max-width:480px;margin:0 auto;padding:calc(56px + env(safe-area-inset-top)) 20px 32px}
#home .logo{text-align:left;margin:0 0 28px}
#home .logo h1{font-size:44px;letter-spacing:-.04em;color:#f4f1ea;background:none;-webkit-text-fill-color:currentColor}
#home .logo small{color:#ff8a2a;-webkit-text-fill-color:currentColor}
#home .cards{display:grid!important;grid-template-columns:1fr!important;gap:14px;width:100%}
#home .logo *,#home .logo,#home .logo h1::before,#home .logo h1::after{text-shadow:none!important;filter:none!important}
#home .logo::before,#home .logo::after,#home .logo h1::before,#home .logo h1::after{display:none!important}
#home .card::after{display:none!important}
#ttl{color:#f4f1ea!important}
#home .card{display:flex;flex-direction:row!important;align-items:center!important;gap:16px;width:100%;text-align:left;padding:22px 18px;border-radius:22px;color:#f4f1ea;background:linear-gradient(160deg,#1b2231,#10141e);border:1px solid rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 20px 40px rgba(0,0,0,.45)}
#home .card:first-child{background:linear-gradient(160deg,#173250,#0c1524)}
#home .card b{color:#f4f1ea;font-size:21px}#home .card em{color:rgba(244,241,234,.65);-webkit-text-fill-color:currentColor}
#home .card .go{margin-left:auto;flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.08)!important;color:#ff8a2a}
#app .bar{background:#0c101a!important;color:#f4f1ea!important;border-color:rgba(255,255,255,.1)!important}
#app .back{color:#f4f1ea!important;background:rgba(255,255,255,.09)!important}`;
const add=(d,css)=>{const s=d.createElement('style');s.textContent=css;d.head.appendChild(s)};
add(document,shell);
const f=document.getElementById('fr');
const skin=()=>{const d=f.contentDocument;if(d&&d.head&&d.body.children.length&&!d.getElementById('nc')){add(d,inner);d.head.lastChild.id='nc';f.style.background='#07090e'}};
f.addEventListener('load',skin);skin();
})();
