import{Q as d,R as f,j as e,W as b,b as v,I as c,r as l,Z as x}from"./static-CJXds00A.js";const p=`
.ts-field{display:flex;flex-direction:column;gap:7px;font-family:var(--ts-font);width:100%}
.ts-field__label{font-size:calc(13px * var(--ts-size,1));font-weight:550;color:var(--ts-ink);letter-spacing:-0.005em}
.ts-field__label .req{color:var(--ts-ink2);font-weight:400;margin-inline-start:4px}
.ts-box{position:relative;display:flex;align-items:center;gap:10px;min-height:calc(48px * var(--ts-size,1));padding:0 14px;border-radius:var(--ts-radius-md);
  background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line);transition:box-shadow .18s,background-color .18s;color:var(--ts-ink)}
.ts-box:hover,.ts-box[data-force=hover]{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-ink) 22%,transparent)}
.ts-box:focus-within,.ts-box[data-force=focus]{box-shadow:inset 0 0 0 1.5px var(--ts-focus),0 0 0 4px color-mix(in srgb,var(--ts-focus) 16%,transparent)}
.ts-box.is-error{box-shadow:inset 0 0 0 1.5px var(--ts-danger),0 0 0 4px color-mix(in srgb,var(--ts-danger) 14%,transparent)}
.ts-box.is-success{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-success) 60%,transparent)}
.ts-box.is-disabled{opacity:.5;pointer-events:none}
.ts-box > svg{color:var(--ts-ink2)}
.ts-input{all:unset;flex:1;min-width:0;font-size:calc(15px * var(--ts-size,1));color:var(--ts-ink);line-height:1.3}
.ts-input::placeholder{color:var(--ts-ink2)}
.ts-input:focus-visible{outline:none}
.ts-msg{display:flex;align-items:center;gap:6px;font-size:calc(13px * var(--ts-size,1));min-height:18px;color:var(--ts-ink2)}
.ts-msg.is-error{color:var(--ts-danger)}
.ts-msg.is-success{color:var(--ts-success)}
.ts-iconbtn{all:unset;display:grid;place-items:center;width:30px;height:30px;margin-inline-end:-6px;border-radius:var(--ts-radius-sm);color:var(--ts-ink2);cursor:pointer}
.ts-iconbtn:hover{color:var(--ts-ink);background:var(--ts-surface2)}
.ts-iconbtn:focus-visible{outline:2px solid var(--ts-focus);outline-offset:1px}
`;x("ts-field",p);const h=()=>d("ts-field",p),u=`
.ts-flabel{position:absolute;inset-inline-start:var(--fl-left,14px);top:var(--fl-top,50%);transform:translateY(-50%);transform-origin:left center;pointer-events:none;
  color:var(--ts-ink2);font-size:calc(15px * var(--ts-size,1));white-space:nowrap;max-width:calc(100% - var(--fl-left,14px) - var(--fl-right,14px));overflow:hidden;text-overflow:ellipsis;
  transition:transform .22s cubic-bezier(.2,.8,.2,1),color .18s}
.ts-flabel:dir(rtl){transform-origin:right center}
.ts-flabel.is-up{transform:translateY(-118%) scale(.78)}
.ts-box:focus-within .ts-flabel{color:var(--ts-focus)}
.ts-box.is-error .ts-flabel{color:var(--ts-danger)}
.ts-field.is-label-float .ts-box,.ts-field.is-label-above .ts-box{box-sizing:border-box}
.ts-field.is-label-float .ts-box{min-height:calc(56px * var(--ts-size,1));cursor:text}
.ts-field.is-label-float .ts-input{padding-top:calc(16px * var(--ts-size,1))}
.ts-field.is-label-above .ts-box{min-height:calc(48px * var(--ts-size,1))}
@media (prefers-reduced-motion:reduce){.ts-flabel{transition:none}}
@media (max-width:640px),(pointer:coarse){.ts-flabel{font-size:16px}}
@media (max-width:640px),(pointer:coarse){.ts-field.is-label-above .ts-box{min-height:calc(52px * var(--ts-size,1))}}
`;x("ts-field-label",u);const g=()=>d("ts-field-label",u);function w({placement:s="above",htmlFor:a,id:i,up:r=!1,required:n=!1,as:t="label",children:o}){return s==="float"?e.jsxs(t,{htmlFor:t==="label"?a:void 0,id:i,className:"ts-flabel"+(r?" is-up":""),children:[o,n&&e.jsx("span",{"aria-hidden":!0,children:" *"})]}):e.jsxs(t,{htmlFor:t==="label"?a:void 0,id:i,className:"ts-field__label",children:[o,n&&e.jsx("span",{className:"req","aria-hidden":!0,children:"*"})]})}function y(s,a){const i=l.useRef(0),r=l.useRef(a);r.current=a,l.useEffect(()=>{i.current!==s&&(i.current=s,s&&r.current())},[s])}function k(){const s=l.useId();return{input:s+"in",label:s+"lb",msg:s+"msg"}}function z(){return f()?{}:{x:[0,-7,6,-4,3,0],transition:{duration:.4,ease:"easeOut"}}}function j({id:s,hint:a,error:i,success:r}){const n=f(),t=i?"error":r?"success":"hint",o=i||r||a||"";return e.jsx("div",{id:s,className:"ts-msg"+(t!=="hint"?" is-"+t:""),"aria-live":t==="error"?"assertive":"polite",children:e.jsx(b,{mode:"popLayout",initial:!1,children:e.jsxs(v.span,{initial:n?{opacity:0}:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},transition:{duration:.18},style:{display:"inline-flex",alignItems:"center",gap:6},children:[t==="error"&&e.jsx(c,{name:"alert",size:14}),t==="success"&&e.jsx(c,{name:"check",size:14,stroke:2.2}),o]},t+o)})})}export{j as F,g as a,k as b,z as c,y as d,w as e,h as u};
