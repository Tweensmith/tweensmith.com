import{r as e,J as gs,L as ms,j as t,b as J,I as vs,a1 as ks,_ as S,a as ys,V as js}from"./site-DWvwrtUb.js";import{u as _s,F as P}from"./field-CUH_EPa2.js";import{u as Es}from"./use-motion-value-B-G_VYv9.js";import{u as Ss}from"./use-transform-Yl_56jak.js";import"./use-computed-DgsIvNhR.js";const Q={sm:{w:34,h:20},md:{w:44,h:26},lg:{w:56,h:32}},Ms={sm:{w:44,h:26},md:{w:52,h:32},lg:{w:60,h:36}},X="(max-width: 640px), (pointer: coarse)",Is=y=>{const l=matchMedia(X);return l.addEventListener("change",y),()=>l.removeEventListener("change",y)},zs=()=>e.useSyncExternalStore(Is,()=>matchMedia(X).matches,()=>!1),U={label:"Email notifications",description:"A weekly digest, plus mentions and replies."},Y=`
.ts-sw-row{box-sizing:border-box;position:relative;display:flex;align-items:center;gap:16px;width:100%;max-width:var(--sw-max,400px);padding:14px 16px;font-family:var(--ts-font);cursor:pointer;
  border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:0 0 0 1px var(--ts-line);transition:background-color .2s}
.ts-sw-row:hover{background:color-mix(in srgb,var(--ts-surface) 92%,var(--ts-ink))}
.ts-sw-row.is-plain{padding:10px 0;background:none;box-shadow:none;border-radius:0}
.ts-sw-row.is-plain:hover{background:none}
.ts-sw-row.is-invalid:not(.is-plain){box-shadow:0 0 0 1.5px var(--ts-danger)}
.ts-sw-row.is-disabled{opacity:.5;cursor:not-allowed}
.ts-sw-text{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}
.ts-sw-label{font-size:15px;font-weight:550;color:var(--ts-ink)}
.ts-sw-desc{font-size:${ks("small","size")};color:var(--ts-ink2);line-height:1.4}
.ts-sw{all:unset;box-sizing:border-box;position:relative;flex-shrink:0;border-radius:999px;padding:calc(3px * var(--ts-size,1));cursor:pointer;
  --sw-off:color-mix(in srgb,var(--ts-ink) 48%,transparent);--sw-off-hover:color-mix(in srgb,var(--ts-ink) 56%,transparent);
  background:var(--sw-off);transition:background-color .25s;-webkit-tap-highlight-color:transparent}
@supports (color:light-dark(red,red)){.ts-sw{--sw-off:light-dark(color-mix(in srgb,var(--ts-ink) 48%,transparent),color-mix(in srgb,var(--ts-ink) 40%,transparent));
  --sw-off-hover:light-dark(color-mix(in srgb,var(--ts-ink) 56%,transparent),color-mix(in srgb,var(--ts-ink) 48%,transparent))}}
.ts-sw[aria-checked=true]{background:var(--ts-on-state)}
.ts-sw:focus-visible,.ts-sw[data-force=focus]{outline:2px solid var(--ts-focus);outline-offset:3px}
.ts-sw:not(:disabled):hover,.ts-sw[data-force=hover]{background:var(--sw-off-hover)}
.ts-sw[aria-checked=true]:not(:disabled):hover,.ts-sw[aria-checked=true][data-force=hover]{background:color-mix(in srgb,var(--ts-on-state) 88%,var(--ts-ink))}
.ts-sw:disabled{cursor:not-allowed;opacity:.5}
.ts-sw-row.is-disabled .ts-sw{opacity:1}
.ts-sw__thumb{display:grid;place-items:center;height:100%;border-radius:999px;background:var(--ts-surface);color:var(--ts-ink2);
  box-shadow:0 1px 3px color-mix(in srgb,var(--ts-bg) 60%,transparent),0 0 0 .5px var(--ts-line)}
.ts-sw[aria-checked=true] .ts-sw__thumb{color:var(--ts-on-state)}
.ts-sw::after{content:"";position:absolute;inset:-9px -6px}
/* right to left: the track lays out left to right and is mirrored whole, so off sits at the right and on travels
   left; the thumb's icon is turned back so the tick still reads */
.ts-sw{direction:ltr}
.ts-sw:dir(rtl){scale:-1 1}
.ts-sw:dir(rtl) .ts-sw__thumb > svg{scale:-1 1}
.ts-sw__input{position:absolute;width:1px;height:1px;margin:0;padding:0;opacity:0;pointer-events:none;clip-path:inset(50%)}
@media (max-width:640px),(pointer:coarse){.ts-sw-row{gap:14px;min-height:64px}.ts-sw-row.is-plain{min-height:56px}}
`;js("ts-switch",Y);const Ns=e.forwardRef(function({label:l="",description:G="",checked:M,defaultChecked:I=!1,size:K="md",showIcons:W=!1,showRow:ss=!0,bordered:ts=!0,disabled:es=!1,required:z=!1,name:is,value:ns="on",id:C,error:n,maxWidth:w=400,demo:R=!1,onChange:F,forceState:f,className:b,style:L,"aria-label":os,"aria-describedby":as,...T},x){const D=gs("ts-switch",Y),N=_s(),V=ms(),rs=e.useId(),r=C??rs,c=l||(R?U.label:""),g=G||(R&&!l?U.description:""),j=M!==void 0,[cs,B]=e.useState(!!I),d=j?!!M:cs,m=f==="selected"?!0:d,u=es||f==="disabled",v=(zs()?Ms:Q)[K]??Q.md,a=v.h-6,ls=v.w-a-6,_=s=>`calc(${s}px * var(--ts-size, 1))`,ds=ls/a*100+"%",k=e.useRef(null),O=e.useRef(null),us=s=>{O.current=s,typeof x=="function"?x(s):x&&(x.current=s)},[,hs]=e.useState(0),Z=e.useRef({});Z.current={on:d,controlled:j,defaultChecked:!!I,onChange:F},e.useEffect(()=>{const s=k.current?.form;if(!s)return;const p=()=>{const o=Z.current;o.controlled||B(o.defaultChecked),o.on!==o.defaultChecked&&o.onChange?.(o.defaultChecked),hs(xs=>xs+1)};return s.addEventListener("reset",p),()=>s.removeEventListener("reset",p)},[]),e.useEffect(()=>{k.current&&(k.current.checked=d)});const h=Es(1),ps=Ss(h,s=>1-(s-1)*.57),$=s=>{if(u)return;const p=!d;if(j||B(p),F?.(p,s),!V){const o=Math.max(0,1-(h.get()-1)/.28);ys(h,1,{type:"spring",stiffness:100,damping:18,velocity:Math.max(h.getVelocity(),7.1*o),restDelta:.001})}},ws=["hover","focus"].includes(f)?f:void 0,i=ss&&!!(c||g),q={"data-checked":S(m),"data-disabled":S(u),"data-invalid":S(!!n)},E=r+"e",fs=[i&&g?r+"d":null,n?E:null,as].filter(Boolean).join(" ")||void 0,A=t.jsx("input",{ref:k,type:"checkbox",className:"ts-sw__input",tabIndex:-1,"aria-hidden":!0,name:is,value:ns,required:z,disabled:u,defaultChecked:d,onFocus:()=>O.current?.focus()}),H=t.jsx("button",{ref:us,type:"button",role:"switch",id:i?r:C,"aria-checked":m,"aria-labelledby":i&&c?r+"l":void 0,"aria-describedby":fs,"aria-label":i&&c?void 0:os??(c||void 0),"aria-invalid":n?!0:void 0,"aria-required":z||void 0,className:"ts-sw"+(!i&&b?" "+b:""),"data-force":ws,disabled:u,onClick:s=>{s.stopPropagation(),$(s)},style:{width:_(v.w),height:_(v.h),...i?null:L},...i?null:T,...i?null:q,children:t.jsx(J.span,{initial:!1,animate:{x:m?ds:"0%"},transition:V?{duration:0}:{type:"spring",stiffness:520,damping:32,restDelta:50/a,restSpeed:200/a},style:{display:"block",width:_(a),height:"100%"},children:t.jsx(J.span,{className:"ts-sw__thumb",style:{width:"100%",scaleX:h,scaleY:ps},children:W&&a>=18&&t.jsx(vs,{name:m?"check":"minus",size:Math.round(a*.55),stroke:2.6})})})});if(!i)return t.jsxs(t.Fragment,{children:[D,N,H,A,n&&t.jsx(P,{id:E,error:n})]});const bs=w?typeof w=="number"?w+"px":w:"none";return t.jsxs(t.Fragment,{children:[D,N,t.jsxs("div",{className:"ts-sw-row"+(ts?"":" is-plain")+(u?" is-disabled":"")+(n?" is-invalid":"")+(b?" "+b:""),style:{"--sw-max":bs,...L},onClick:$,...T,...q,children:[t.jsxs("div",{className:"ts-sw-text",children:[c&&t.jsx("span",{id:r+"l",className:"ts-sw-label",children:c}),g&&t.jsx("span",{id:r+"d",className:"ts-sw-desc",children:g}),n&&t.jsx(P,{id:E,error:n})]}),H,A]})]})});export{Ns as Switch};
