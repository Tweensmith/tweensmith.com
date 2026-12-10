import{r as a,Q as Z,R as vt,ac as wt,a3 as yt,af as kt,V as Hs,a as jt,j as s,b as O,I as rs,a2 as as,a5 as b,Z as Nt}from"./static-f5xwqS9p.js";import{u as Bs}from"./use-spring-lAc_Qy3Z.js";import{u as es}from"./use-transform-B-NcYMzr.js";import"./use-motion-value-CGtTLEBG.js";import"./use-computed-Cdbh3mX7.js";const Ct={loading:"Loading"},H=`
.ts-card{--card-r:var(--ts-radius-lg);--card-bg:var(--ts-surface);--card-ring:var(--ts-line);--card-tile:var(--ts-surface2);
  --p-wide:24px;--p-narrow:16px;--gap-wide:16px;--gap-narrow:12px;--fp-wide:16px;--fp-narrow:12px;--sg-wide:20px;--sg-narrow:16px;
  box-sizing:border-box;position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;min-width:0;
  container:ts-card / inline-size;border-radius:var(--card-r);background:var(--card-bg);color:var(--ts-ink);
  font-family:var(--ts-font);font-size:${b("body","size")};line-height:${b("body","leading")};text-align:start;-webkit-tap-highlight-color:transparent}
.ts-card *,.ts-card *::before,.ts-card *::after{box-sizing:border-box}
.ts-card::before{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;pointer-events:none;
  box-shadow:inset 0 0 0 1px var(--card-ring);transition:box-shadow .2s ease}
.ts-card--outline{--card-bg:transparent}
.ts-card--sunken{--card-bg:var(--ts-surface2);--card-ring:transparent;--card-tile:var(--ts-surface)}
.ts-card--plain{--card-bg:transparent;--card-ring:transparent;--p-wide:0px;--p-narrow:0px}
.ts-card.is-accent:not(.ts-card--plain){--card-ring:color-mix(in srgb,var(--ts-accent) 38%,var(--ts-line))}
.ts-card.is-compact{--p-wide:16px;--p-narrow:12px;--gap-wide:12px;--gap-narrow:10px;--fp-wide:12px;--fp-narrow:10px;--sg-wide:14px;--sg-narrow:12px}
.ts-card.is-compact.ts-card--plain{--p-wide:0px;--p-narrow:0px}
/* a card inside a card: the next radius down and the compact rhythm, so the inner corners sit concentric */
.ts-card .ts-card{--card-r:var(--ts-radius-md)}
.ts-card .ts-card:not(.ts-card--plain){--p-wide:16px;--p-narrow:12px;--gap-wide:12px;--gap-narrow:10px;--fp-wide:12px;--fp-narrow:10px;--sg-wide:14px;--sg-narrow:12px}

.ts-card__frame{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;
  --p:var(--p-wide);--gap:var(--gap-wide);--fp:var(--fp-wide);--sg:var(--sg-wide)}
.ts-card__main{display:flex;flex-direction:column;flex:1 1 auto;min-width:0}
@container ts-card (max-width:440px){.ts-card__frame{--p:var(--p-narrow);--gap:var(--gap-narrow);--fp:var(--fp-narrow);--sg:var(--sg-narrow)}}

.ts-card__media{position:relative;flex:none;overflow:hidden;aspect-ratio:var(--card-ratio,auto);border-radius:var(--card-r) var(--card-r) 0 0;background:var(--ts-surface2)}
.ts-card__media > :is(img,video,picture,svg,canvas,iframe){display:block;width:100%;height:100%;object-fit:cover;border:0}
.ts-card__media > picture > img{display:block;width:100%;height:100%;object-fit:cover}
.ts-card.is-side > .ts-card__frame{flex-direction:row}
.ts-card.is-side > .ts-card__frame > .ts-card__media{flex:0 0 38%;max-width:320px;min-height:160px;aspect-ratio:auto;border-radius:0;border-start-start-radius:var(--card-r);border-end-start-radius:var(--card-r)}
@container ts-card (max-width:480px){
  .ts-card.is-side > .ts-card__frame{flex-direction:column}
  .ts-card.is-side > .ts-card__frame > .ts-card__media{flex:none;max-width:none;min-height:0;aspect-ratio:var(--card-ratio,16/9);border-radius:var(--card-r) var(--card-r) 0 0}
}

.ts-card__head{display:flex;align-items:center;gap:14px;min-width:0;padding:var(--p) var(--p) 0}
.ts-card__main > .ts-card__head:last-child,.ts-card__head.is-toggle{padding-bottom:var(--p)}
.ts-card__head + .ts-card__foot{margin-top:var(--p)}
.ts-card__icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:var(--ts-radius-sm);background:var(--card-tile);color:var(--ts-ink)}
.ts-card.is-accent > .ts-card__frame .ts-card__icon{background:color-mix(in srgb,var(--ts-accent) 14%,var(--card-tile));color:color-mix(in srgb,var(--ts-accent) 70%,var(--ts-ink))}
.ts-card__mid{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;flex:1 1 auto;min-width:0}
.ts-card__text{display:flex;flex-direction:column;gap:2px;flex:1 1 14rem;min-width:0}
.ts-card__eyebrow{margin-bottom:2px;font-family:var(--ts-font-mono);font-size:${b("eyebrow","size")};line-height:16px;letter-spacing:${b("eyebrow","tracking")};text-transform:uppercase;color:var(--ts-ink2)}
.ts-card__title{margin:0;font-size:${b("h5","size")};line-height:${b("h5","leading")};font-weight:${b("h5","weight")};letter-spacing:${b("h5","tracking")};color:var(--ts-ink);overflow-wrap:anywhere}
.ts-card__desc{margin:0;font-size:${b("body","size")};line-height:1.45;color:var(--ts-ink2);overflow-wrap:anywhere}
.ts-card__actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-inline-start:auto;min-width:0}
.ts-card__end{position:relative;display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:999px;color:var(--ts-ink2);transition:background-color .2s,color .2s}
/* the arrow points to where the link goes: the other way in right to left, and its nudge goes that way too (scale
   mirrors the transform Motion writes) */
.ts-card__go:dir(rtl){scale:-1 1}
.ts-card__check{display:grid;place-items:center;width:22px;height:22px;border-radius:999px;background:var(--ts-accent);color:var(--ts-accent-ink)}
@container ts-card (max-width:440px){.ts-card__actions{flex-basis:100%;margin-inline-start:0}.ts-card__head:has(> .ts-card__mid > .ts-card__actions){align-items:flex-start}}
.ts-card.is-compact > .ts-card__frame .ts-card__head{gap:12px}
.ts-card.is-compact > .ts-card__frame .ts-card__title{font-size:15px}
.ts-card.is-compact > .ts-card__frame .ts-card__desc{font-size:13px}
.ts-card.is-compact > .ts-card__frame .ts-card__icon{width:32px;height:32px}

.ts-card__body{flex:1 1 auto;min-width:0;padding:var(--gap) var(--p) var(--p);--bleed:var(--p)}
.ts-card__main > .ts-card__body:first-child,.ts-card__fold-in > .ts-card__body:first-child{padding-top:var(--p)}
.ts-card__head.is-toggle + .ts-card__fold .ts-card__fold-in > .ts-card__body:first-child{padding-top:0}
.ts-card__body.is-flush{padding:var(--gap) 0 0;--bleed:0px;overflow:hidden}
.ts-card__main > .ts-card__body.is-flush:first-child{padding-top:0;border-radius:var(--card-r) var(--card-r) 0 0}
.ts-card__body.is-flush:last-child{border-radius:0 0 var(--card-r) var(--card-r)}
.ts-card__body.is-flush:first-child:last-child{border-radius:var(--card-r)}
.ts-card.is-side > .ts-card__frame > .ts-card__main > .ts-card__body.is-flush{border-radius:0}
.ts-card__body > :first-child{margin-top:0}
.ts-card__body > :last-child{margin-bottom:0}

.ts-card__section{display:flex;flex-direction:column;gap:12px;min-width:0;margin-inline:calc(-1 * var(--bleed,0px));padding-inline:var(--bleed,0px)}
.ts-card__section + .ts-card__section{margin-top:var(--sg,20px);padding-top:var(--sg,20px);border-top:1px solid var(--ts-line)}
.ts-card__section-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;min-width:0}
.ts-card__section-text{display:flex;flex-direction:column;gap:2px;flex:1 1 12rem;min-width:0}
.ts-card__section-title{margin:0;font-size:${b("h6","size")};line-height:${b("h6","leading")};font-weight:${b("h6","weight")};color:var(--ts-ink)}
.ts-card__section-desc{margin:0;font-size:${b("small","size")};line-height:${b("small","leading")};color:var(--ts-ink2)}
.ts-card__section-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-inline-start:auto}
.ts-card__section-head:only-child{min-height:28px}

.ts-card__foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px 12px;min-width:0;padding:var(--fp) var(--p);border-top:1px solid var(--ts-line)}
.ts-card__foot.is-start{justify-content:flex-start}
.ts-card__foot.is-between{justify-content:space-between}
.ts-card__main > .ts-card__foot:first-child{border-top:0}
/* plain: no padding of its own, but the body still keeps its distance from a footer's hairline */
.ts-card--plain > .ts-card__frame > .ts-card__main > .ts-card__body:not(:last-child),
.ts-card--plain > .ts-card__frame > .ts-card__main > .ts-card__fold > .ts-card__fold-in > .ts-card__body:not(:last-child){padding-bottom:var(--gap)}
.ts-card--plain > .ts-card__frame > .ts-card__main > .ts-card__foot,
.ts-card--plain > .ts-card__frame > .ts-card__main > .ts-card__fold > .ts-card__fold-in > .ts-card__foot{padding:var(--fp) 0 0}
.ts-card--plain > .ts-card__frame > .ts-card__main > .ts-card__head + .ts-card__foot{margin-top:var(--gap)}

.ts-card__fold{min-width:0}
.ts-card__fold-in{display:flow-root}

/* pressable: one target over the whole card */
.ts-card__hit{all:unset;cursor:pointer;pointer-events:auto;color:inherit;border-radius:2px}
.ts-card__hit::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:var(--card-r)}
.ts-card__hit:empty{display:block;width:0;height:0}
/* the ring is drawn by the target's own cover, which spans the card, so it sits on the control that has focus */
.ts-card__hit:focus-visible::after{outline:2px solid var(--ts-focus);outline-offset:3px}
.ts-card.is-pressable > .ts-card__frame{pointer-events:none}
.ts-card.is-pressable > .ts-card__frame :is(a[href],button,input,select,textarea,label,summary,video[controls],audio,iframe,[tabindex],[role=button],[role=link],[role=switch],[role=checkbox],[role=menuitem],[role=tab],[contenteditable=true],[contenteditable=""]){pointer-events:auto}
.ts-card.is-pressable{cursor:pointer}
.ts-card.is-pressable.is-disabled{cursor:not-allowed}
.ts-card.is-pressable.is-disabled .ts-card__hit{cursor:not-allowed}
.ts-card__lift{position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;
  box-shadow:0 1px 2px color-mix(in srgb,var(--ts-black) 6%,transparent),0 14px 30px -14px color-mix(in srgb,var(--ts-black) 30%,transparent)}
[data-ts-mode=dark] .ts-card__lift{box-shadow:0 1px 2px color-mix(in srgb,var(--ts-black) 40%,transparent),0 18px 36px -14px color-mix(in srgb,var(--ts-black) 75%,transparent)}
@media (hover:hover){
  .ts-card.is-pressable:not(.is-disabled):not(.is-selected):hover::before{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-ink) 20%,transparent)}
  .ts-card.is-pressable:not(.is-disabled):hover > .ts-card__frame .ts-card__end{color:var(--ts-ink)}
  .ts-card.is-pressable:not(.is-disabled):hover > .ts-card__frame > .ts-card__media > :first-child{transform:scale(1.025)}
  .ts-card__head.is-toggle:not(.is-disabled):hover .ts-card__end{background:var(--ts-surface2);color:var(--ts-ink)}
}
.ts-card.is-pressable:not(.is-selected)[data-force=hover]::before{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-ink) 20%,transparent)}
.ts-card.is-pressable[data-force=hover] > .ts-card__frame .ts-card__end{color:var(--ts-ink)}
.ts-card.is-pressable > .ts-card__frame > .ts-card__media > :first-child{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.ts-card.is-selected::before{box-shadow:inset 0 0 0 2px var(--ts-accent)}
.ts-card.is-focus{outline:2px solid var(--ts-focus);outline-offset:3px}
.ts-card.is-disabled{opacity:.5}

/* collapsible: the header is one button */
.ts-card__head.is-toggle{position:relative;isolation:isolate;cursor:pointer;border-radius:var(--card-r)}
.ts-card__head.is-toggle > *{pointer-events:none}
.ts-card__head.is-toggle :is(a[href],button,input,select,textarea,label,summary,[tabindex],[role=button],[role=link],[role=switch]){pointer-events:auto}
.ts-card__toggle{all:unset;cursor:pointer;pointer-events:auto;color:inherit;border-radius:2px}
.ts-card__toggle::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit}
.ts-card__toggle:empty{display:block;width:0;height:0}
.ts-card__head.is-toggle.is-focus{outline:2px solid var(--ts-focus);outline-offset:-4px}
.ts-card__head.is-toggle.is-disabled{cursor:not-allowed}
.ts-card__head.is-toggle.is-disabled .ts-card__toggle{cursor:not-allowed}

/* loading: bars in the body, in the kit's skeleton look */
.ts-card__sk{display:flex;flex-direction:column;gap:10px;padding-block:2px}
.ts-card__sk-bar{display:block;height:12px;border-radius:var(--ts-radius-sm);
  --sk-base:color-mix(in srgb,var(--ts-surface2) 90%,var(--ts-ink));--sk-hi:color-mix(in srgb,var(--ts-surface2) 78%,var(--ts-ink));
  background:linear-gradient(100deg,var(--sk-base) 30%,var(--sk-hi) 50%,var(--sk-base) 70%) var(--sk-base);
  background-size:200vw 100%;background-attachment:fixed;animation:ts-card-wave 1.6s linear infinite}
.ts-card--sunken > .ts-card__frame .ts-card__sk-bar{--sk-base:color-mix(in srgb,var(--ts-surface2) 84%,var(--ts-ink));--sk-hi:color-mix(in srgb,var(--ts-surface2) 72%,var(--ts-ink))}
@keyframes ts-card-wave{from{background-position:100vw 0}to{background-position:-100vw 0}}
@keyframes ts-card-pulse{0%,100%{opacity:1}50%{opacity:.6}}

@media (pointer:coarse){
  .ts-card__head.is-toggle{min-height:56px}
  .ts-card__end{width:32px;height:32px}
}
@media (prefers-reduced-motion:reduce){
  .ts-card::before,.ts-card__end{transition:none}
  .ts-card.is-pressable > .ts-card__frame > .ts-card__media > :first-child{transition:none;transform:none !important}
  .ts-card__sk-bar{animation:ts-card-pulse 2s ease-in-out infinite;background:var(--sk-base)}
}
@media print{.ts-card__part{opacity:1 !important;transform:none !important}}
`;Nt("ts-card",H);const Vs=a.createContext(null),ms=()=>a.useContext(Vs),Rt={type:"spring",stiffness:380,damping:38,mass:.9},zt={type:"spring",stiffness:420,damping:30},Et=()=>()=>{},It=()=>!1,Tt=()=>!0,Lt=()=>a.useSyncExternalStore(Et,It,Tt),Ft=(o,e)=>typeof o=="string"?s.jsx(rs,{name:o,size:e}):o,Y=a.forwardRef(function({title:e,description:n,eyebrow:p,icon:m,actions:f,titleAs:i="h3",children:v,className:g,style:_,...w},d){const x=Z("ts-card",H),u=ms(),k=u?.part,L=a.useCallback(z=>{k?.(z),typeof d=="function"?d(z):d&&(d.current=z)},[d,k]),F=a.useId(),$=a.useId(),is=u?.titleId??F,V=u?.descId??$,r=u?.press,h=u?.fold,N=i||"h3",D=u?.ariaLabel;let R=e;if(r){const z={className:"ts-card__hit","aria-describedby":n?V:void 0,"aria-label":e?void 0:D,onFocus:r.onFocus,onBlur:r.onBlur,onKeyDown:r.onKeyDown,onKeyUp:r.onKeyUp,onClick:r.onClick},J=r.disabled?"a":r.Link||"a";R=r.kind==="link"?s.jsx(J,{...z,href:r.disabled?void 0:r.href,target:r.target,rel:r.rel,role:r.disabled?"link":void 0,"aria-disabled":r.disabled||void 0,"aria-current":r.selected?"true":void 0,children:e}):s.jsx("button",{...z,type:"button",disabled:r.disabled,"aria-pressed":r.selectable?!!r.selected:void 0,children:e})}else h&&(R=s.jsx("button",{type:"button",className:"ts-card__toggle","aria-expanded":h.open,"aria-controls":h.bodyId,disabled:h.disabled,"aria-describedby":n?V:void 0,"aria-label":e?void 0:D,onClick:h.onToggle,onFocus:h.onFocus,onBlur:h.onBlur,children:e}));const P=!!(p||e||n);return s.jsxs(s.Fragment,{children:[x,s.jsxs("div",{ref:L,className:"ts-card__head ts-card__part"+(h?" is-toggle":"")+(h?.focus?" is-focus":"")+(h?.disabled?" is-disabled":"")+(g?" "+g:""),"data-still":r?"":void 0,style:_,...w,children:[m&&s.jsx("span",{className:"ts-card__icon","aria-hidden":!0,children:Ft(m,18)}),(P||f)&&s.jsxs("div",{className:"ts-card__mid",children:[P&&s.jsxs("div",{className:"ts-card__text",children:[p&&s.jsx("span",{className:"ts-card__eyebrow",children:p}),e?s.jsx(N,{id:is,className:"ts-card__title",children:R}):r||h?R:null,n&&s.jsx("p",{id:V,className:"ts-card__desc",children:n})]}),!P&&(r||h)&&R,f&&s.jsx("div",{className:"ts-card__actions",children:f})]}),!P&&!f&&(r||h)&&R,v,u?.end]})]})}),As=a.forwardRef(function({flush:e=!1,children:n,className:p,style:m,...f},i){const v=Z("ts-card",H),g=ms(),_=g?.part,w=a.useCallback(x=>{_?.(x),typeof i=="function"?i(x):i&&(i.current=x)},[i,_]),d=g?.loading;return s.jsxs(s.Fragment,{children:[v,s.jsx("div",{ref:w,className:"ts-card__body ts-card__part"+((e||g?.flush)&&!d?" is-flush":"")+(p?" "+p:""),style:m,...f,children:d?s.jsxs("div",{className:"ts-card__sk",role:"status",children:[s.jsx("span",{className:"ts-sr",children:g.loadingLabel}),s.jsx("span",{className:"ts-card__sk-bar",style:{width:"100%"},"aria-hidden":!0}),s.jsx("span",{className:"ts-card__sk-bar",style:{width:"86%"},"aria-hidden":!0}),s.jsx("span",{className:"ts-card__sk-bar",style:{width:"58%"},"aria-hidden":!0})]}):n})]})}),Ks=a.forwardRef(function({align:e="end",children:n,className:p,style:m,...f},i){const v=Z("ts-card",H),_=ms()?.part,w=a.useCallback(d=>{_?.(d),typeof i=="function"?i(d):i&&(i.current=d)},[i,_]);return s.jsxs(s.Fragment,{children:[v,s.jsx("div",{ref:w,className:"ts-card__foot ts-card__part"+(e==="start"?" is-start":e==="between"?" is-between":"")+(p?" "+p:""),style:m,...f,children:n})]})}),Mt=a.forwardRef(function({title:e,description:n,actions:p,titleAs:m="h4",children:f,className:i,style:v,...g},_){const w=Z("ts-card",H),d=a.useId(),x=m||"h4",u=e||n||p;return s.jsxs(s.Fragment,{children:[w,s.jsxs("div",{ref:_,role:e?"group":void 0,"aria-labelledby":e?d:void 0,className:"ts-card__section"+(i?" "+i:""),style:v,...g,children:[u&&s.jsxs("div",{className:"ts-card__section-head",children:[(e||n)&&s.jsxs("div",{className:"ts-card__section-text",children:[e&&s.jsx(x,{id:d,className:"ts-card__section-title",children:e}),n&&s.jsx("p",{className:"ts-card__section-desc",children:n})]}),p&&s.jsx("div",{className:"ts-card__section-actions",children:p})]}),f]})]})});function St({open:o,id:e,reduce:n,children:p}){const m=a.useRef(null),f=a.useRef(null),[i,v]=a.useState(null),[g,_]=a.useState(!1),[w,d]=a.useState(o);w!==o&&(d(o),n||_(!0));const x=a.useRef(!0);Hs(()=>{const k=f.current;if(!k||typeof ResizeObserver>"u")return;const L=new ResizeObserver(()=>v(k.offsetHeight));return L.observe(k),v(k.offsetHeight),()=>L.disconnect()},[]),a.useEffect(()=>{i!=null&&(x.current=!1)},[i]),a.useEffect(()=>{m.current&&(m.current.inert=!o)},[o]);const u=n||x.current;return s.jsx(O.div,{ref:m,id:e,className:"ts-card__fold","aria-hidden":!o||void 0,initial:!1,animate:{height:o?i??"auto":0},transition:u?{duration:0}:Rt,onAnimationStart:()=>{u||_(!0)},onAnimationComplete:()=>_(!1),style:{overflow:o&&!g?"visible":"hidden",visibility:!o&&!g?"hidden":void 0},children:s.jsx(O.div,{ref:f,className:"ts-card__fold-in",initial:!1,animate:{opacity:o?1:0},transition:o?{duration:n?.12:.22,delay:u?0:.07}:{duration:n?0:.12},children:p})})}const Ot=new Set([Y,As,Ks]),$t=a.forwardRef(function({title:e="",description:n="",eyebrow:p="",icon:m,actions:f,media:i,mediaRatio:v,layout:g="stack",children:_,footer:w,footerAlign:d="end",surface:x="card",tone:u="neutral",density:k="comfortable",flush:L=!1,href:F,target:$,rel:is,linkAs:V,onClick:r,selected:h,collapsible:N=!1,open:D,defaultOpen:R=!0,onOpenChange:P,loading:z=!1,loadingLabel:J,disabled:C=!1,appear:Ms=!0,as:Us,titleAs:Gs="h3",maxWidth:X=0,fullWidth:Ws=!1,demo:qs=!1,forceState:y,className:ns,style:gs,...Qs},A){const xs=Z("ts-card",H),os=qs?Dt():null,K=vt(),Ys=wt(),Zs=yt("card",Ct,J!=null?{loading:J}:void 0),Js=kt(V),Xs=Lt(),st=a.useRef(Xs).current,ds=a.useId(),bs=ds+"t",tt=ds+"d",vs=ds+"b",M=z||y==="loading",B=!!h||y==="selected",[at,et]=a.useState(R),ws=D!==void 0,U=y==="open"?!0:ws?!!D:at,E=!N&&!!(F||r),[rt,ss]=a.useState(!1),ys=rt||y==="focus",cs=a.useRef(null),ks=a.useCallback(t=>{cs.current=t,typeof A=="function"?A(t):A&&(A.current=t)},[A]),js=a.useRef(new Set),Ns=a.useCallback(t=>{t&&js.current.add(t)},[]),I=Bs(0,{stiffness:420,damping:30,mass:.7}),j=Bs(0,{stiffness:700,damping:40}),Cs=a.useRef(.012),it=es([I,j],([t,c])=>-3*t*(1-c)+.5*c),nt=es(j,t=>1-Cs.current*t),ot=es([I,j],([t,c])=>Math.max(0,t*(1-.7*c))),dt=es([I,j],([t,c])=>3*t-1.5*c),G=E&&!K,T=G&&!C;a.useEffect(()=>{G&&(T&&y==="hover"?I.jump(1):(!T||y!==void 0)&&(I.jump(0),j.jump(0)))},[y,G,T,I,j]);const Rs=a.useRef(!1);(B||h!==void 0)&&(Rs.current=!0);const S=a.useCallback(()=>j.set(0),[j]);a.useEffect(()=>{if(T)return addEventListener("pointerup",S),addEventListener("pointercancel",S),()=>{removeEventListener("pointerup",S),removeEventListener("pointercancel",S)}},[T,S]);const ls=()=>{const t=cs.current?.offsetWidth||400;Cs.current=Math.min(.02,5/t),j.set(1)},{onPointerEnter:zs,onPointerLeave:Es,onPointerDown:Is,...W}=Qs,ct=T?{onPointerEnter:t=>{zs?.(t),t.pointerType!=="touch"&&I.set(1)},onPointerLeave:t=>{Es?.(t),I.set(0),j.set(0)},onPointerDown:t=>{Is?.(t),t.button===0&&t.target.closest?.(".ts-card__hit")&&ls()}}:{onPointerEnter:zs,onPointerLeave:Es,onPointerDown:Is},ps=a.useRef(null);a.useEffect(()=>()=>clearTimeout(ps.current),[]);const lt=E?{kind:F?"link":"button",Link:Js,href:F,target:$,rel:is??($==="_blank"?"noopener noreferrer":void 0),disabled:C,selected:B,selectable:!F&&Rs.current,onClick:t=>{if(C){t.preventDefault();return}r?.(t)},onFocus:t=>ss(t.currentTarget.matches?.(":focus-visible")??!0),onBlur:()=>ss(!1),onKeyDown:t=>{T&&(t.key===" "&&!F?ls():t.key==="Enter"&&!t.repeat&&(ls(),clearTimeout(ps.current),ps.current=setTimeout(S,140)))},onKeyUp:t=>{t.key===" "&&S()}}:null,pt=(t,c)=>{ws||et(t),P?.(t,c)},_t=N?{open:U,bodyId:vs,disabled:C,focus:ys,onToggle:t=>{C||pt(!U,t)},onFocus:t=>ss(t.currentTarget.matches?.(":focus-visible")??!0),onBlur:()=>ss(!1)}:null;Hs(()=>{const t=cs.current;if(!Ms||K||st||!t||os)return;const c=[...js.current].filter(l=>l.isConnected&&t.contains(l)&&!l.closest("[aria-hidden=true]")).sort((l,Q)=>l.compareDocumentPosition(Q)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);if(!c.length)return;const Os=t.getBoundingClientRect();if(Os.bottom<=0)return;const $s=[];let ts=null;const hs=l=>{l.style.opacity="",l.style.transform=""};c.forEach(l=>{l.style.opacity="0",l.hasAttribute("data-still")||(l.style.transform="translateY(8px)")});const Ds=()=>c.forEach((l,Q)=>{const bt=l.hasAttribute("data-still"),Ps=jt(l,bt?{opacity:[0,1]}:{opacity:[0,1],y:[8,0]},{duration:.26,delay:Q*.04,ease:[.2,.8,.2,1]});$s.push(Ps),Ps.then(()=>requestAnimationFrame(()=>hs(l)))});return Os.top<innerHeight?Ds():typeof IntersectionObserver=="function"?(ts=new IntersectionObserver(l=>{l.some(Q=>Q.isIntersecting)&&(ts.disconnect(),Ds())},{threshold:.05}),ts.observe(t)):c.forEach(hs),()=>{ts?.disconnect(),$s.forEach(l=>l.stop()),c.forEach(hs)}},[]);let _s=null;E?_s=s.jsx("span",{className:"ts-card__end","aria-hidden":!0,children:B?s.jsx(O.span,{className:"ts-card__check",initial:K?!1:{scale:.5,opacity:0},animate:{scale:1,opacity:1},transition:{type:"spring",stiffness:520,damping:26},children:s.jsx(rs,{name:"check",size:13,stroke:2.6})},"ok"):s.jsx(O.span,{className:$==="_blank"?void 0:"ts-card__go",style:T?{x:dt,display:"grid"}:{display:"grid"},children:s.jsx(rs,{name:$==="_blank"?"external":"arrowRight",size:16,stroke:1.9})},"go")}):N&&(_s=s.jsx("span",{className:"ts-card__end","aria-hidden":!0,children:s.jsx(O.span,{style:{display:"grid"},initial:!1,animate:{rotate:U?180:0},transition:K?{duration:0}:zt,children:s.jsx(rs,{name:"chevronDown",size:16,stroke:2})})}));const ft={titleId:bs,descId:tt,part:Ns,end:_s,loading:M,loadingLabel:Zs("loading"),flush:L,press:lt,fold:_t,ariaLabel:W["aria-label"]};if(os)return s.jsxs(s.Fragment,{children:[xs,s.jsx(os,{ref:ks,locale:Ys,props:{title:e,description:n,eyebrow:p,surface:x,tone:u,density:k,footerAlign:d,flush:L,selected:B,loading:M,disabled:C,forceState:y,open:y==="open"?!0:D},className:ns,style:gs,attrs:W})]});const fs=a.Children.toArray(_),ut=fs.some(t=>a.isValidElement(t)&&Ot.has(t.type)),ht=!!(e||n||p||m||f);let us=null,q=[],Ts=null;if(ut){const t=fs.filter(c=>a.isValidElement(c)&&c.type===Y);Ts=t[0]?.props.title,us=t.length?t:E||N?s.jsx(Y,{}):null,q=fs.filter(c=>!(a.isValidElement(c)&&c.type===Y))}else us=ht||E||N?s.jsx(Y,{title:e,description:n,eyebrow:p,icon:m,actions:f,titleAs:Gs}):null,(_!=null&&_!==!1||M)&&q.push(s.jsx(As,{children:_},"b")),w&&q.push(s.jsx(Ks,{align:d,children:w},"f"));const Ls=e||Ts,Fs=Us||(Ls?"section":"div"),mt=E?O[Fs]:Fs,Ss=Ws?void 0:typeof X=="number"?X>0?X:void 0:X||void 0,gt="ts-card ts-card--"+(["card","outline","plain","sunken"].includes(x)?x:"card")+(u==="accent"?" is-accent":"")+(k==="compact"?" is-compact":"")+(g==="side"&&i?" is-side":"")+(E?" is-pressable":"")+(B?" is-selected":"")+(C?" is-disabled":"")+(ys&&E?" is-focus":"")+(ns?" "+ns:""),xt={...Ss!==void 0?{maxWidth:Ss}:null,...G?{y:it,scale:nt}:null,...gs};return s.jsxs(s.Fragment,{children:[xs,s.jsx(Vs.Provider,{value:ft,children:s.jsxs(mt,{ref:ks,className:gt,style:xt,"aria-labelledby":Ls&&!W["aria-labelledby"]&&!W["aria-label"]?bs:void 0,"aria-busy":M||void 0,"aria-disabled":C||void 0,"data-force":y&&y!=="default"?y:void 0,...ct,...W,"data-selected":as(B),"data-loading":as(M),"data-open":as(N&&U),"data-disabled":as(C),children:[G&&s.jsx(O.span,{className:"ts-card__lift",style:{opacity:ot},"aria-hidden":!0}),s.jsxs("div",{className:"ts-card__frame",children:[i&&s.jsx("div",{ref:Ns,className:"ts-card__media ts-card__part",style:v?{"--card-ratio":String(v)}:void 0,children:i}),s.jsxs("div",{className:"ts-card__main",children:[us,N?s.jsx(St,{open:U,id:vs,reduce:K,children:q}):q]})]})]})})]})});function Dt(){return $t.sample}export{$t as Card,As as CardBody,Ks as CardFooter,Y as CardHeader,Mt as CardSection};
