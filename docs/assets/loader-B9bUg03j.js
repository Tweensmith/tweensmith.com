const e="loader",t="Loader",n="feedback",o="Feedback",s="loading",a="Loading",i="primitive",_="web",r="free",l="Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.",d="Reduced motion falls back to a gentle fade.",p="Five loaders sharing one size, speed and tone.",c='Prefer Progress when you know the fraction, Skeleton when you know the layout. Use a loader for short unknown waits inside buttons, chat replies and small panels. Pick a `kind` (ring by default) and `size`, and set `label` to what is loading ("Checking code"); `showLabel` shows it beside the loader. If visible text next to it already says it, pass label="" so it is not read twice.',h=["loading spinner","typing indicator dots","thinking animation for an AI reply","small busy indicator"],g=["default"],b=[],u='A role="status" region named by `label` ("Loading"), read as visually hidden text unless `showLabel`; the drawing is hidden. With label="" the whole loader is hidden, for when text beside it already says what is loading.',m=[{group:"Type",key:"kind",label:"Kind",type:"select",options:["all","orbit","pulse","bars","dots","ring"],default:"ring"},{group:"Look",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"speed",label:"Cycle (s)",type:"range",min:.5,max:2.5,step:.1,default:1},{group:"Look",key:"tone",label:"Tone",type:"select",options:["accent","ink","muted","success","danger"],default:"accent"},{group:"Content",key:"label",label:"Label",type:"text",default:"Loading"},{group:"Content",key:"showLabel",label:"Show label",type:"toggle",default:!1},{group:"Content",key:"labelPosition",label:"Label position",type:"select",options:["end","below"],default:"end"}],y={Typing:{kind:"dots",size:28},"Large ring":{kind:"ring",size:80},Muted:{tone:"muted"}},f=[{key:"kind",control:{label:"Kind",group:"Type",kind:"select"},options:["all","orbit","pulse","bars","dots","ring"],type:'"ring" | "orbit" | "pulse" | "bars" | "dots" | "all"',default:"ring",description:'Which loader. "all" shows the five side by side (a sampler, not for real UI).'},{key:"size",control:{label:"Size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Width and height: sm 20px (inside a button or beside a line of text), md 40px, lg 64px (a panel or an empty page). A number sets it in px exactly."},{key:"speed",control:{label:"Cycle (s)",group:"Look",kind:"range"},range:{min:.5,max:2.5,step:.1},type:"number",default:1},{key:"tone",control:{label:"Tone",group:"Look",kind:"select"},options:["accent","ink","muted","success","danger"],type:'"accent" | "ink" | "muted" | "success" | "danger"',default:"accent"},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Loading",description:`What is loading. Read by screen readers through a role="status" region; "" hides the loader from assistive tech (use when nearby text says it). Left out, it is the Phrasebook's word for "Loading" when a <Theme> gives one.`},{key:"showLabel",control:{label:"Show label",group:"Content",kind:"toggle"},type:"boolean",default:!1,description:"Show the label as text beside (or below) the loader instead of only to screen readers."},{key:"labelPosition",control:{label:"Label position",group:"Content",kind:"select"},options:["end","below"],type:'"end" | "below"',default:"end",description:"Where the visible label sits."},{key:"ref",type:"Ref<HTMLSpanElement>",description:"The root (the status region)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own."}],k=[],w={variant:null,size:["sm","md","lg"]},x=null,L={kind:"all"},v="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { Theme } from "./components/_shared/theme";
import { Loader } from "./components/loader";

<Theme preset="tweensmith" mode="dark">
  <Loader kind="dots" size={24} label="Ada is typing" showLabel />
  
  {/* text beside it already says it */}
  <span><Loader size={16} label="" /> Checking code…</span>
</Theme>`,z=[],C=[{path:"loader/index.jsx",bytes:8574},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],P=!0,R=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own.
 */
export interface LoaderProps extends Omit<React.ComponentPropsWithoutRef<"span">, "label" | "showLabel" | "labelPosition" | "kind" | "size" | "ref" | "speed" | "tone"> {
  /**
   * What is loading. Read by screen readers through a role="status" region; "" hides the loader from assistive tech (use when nearby text says it). Left out, it is the Phrasebook's word for "Loading" when a <Theme> gives one.
   * @default "Loading"
   */
  label?: string;
  /**
   * Show the label as text beside (or below) the loader instead of only to screen readers.
   * @default false
   */
  showLabel?: boolean;
  /**
   * Where the visible label sits.
   * @default "end"
   */
  labelPosition?: "end" | "below";
  /**
   * Which loader. "all" shows the five side by side (a sampler, not for real UI).
   * @default "ring"
   */
  kind?: "ring" | "orbit" | "pulse" | "bars" | "dots" | "all";
  /**
   * Width and height: sm 20px (inside a button or beside a line of text), md 40px, lg 64px (a panel or an empty page). A number sets it in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /** The root (the status region). */
  ref?: React.Ref<HTMLSpanElement>;
  /**
   * Cycle (s)
   * @default 1
   */
  speed?: number;
  /**
   * Tone
   * @default "accent"
   */
  tone?: "accent" | "ink" | "muted" | "success" | "danger";
}

/**
 * Loader. Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.
 * Docs: the \`usage\` field of components/loader/meta.json.
 */
export declare function Loader(props: LoaderProps): React.ReactElement | null;`,W={slug:"loader",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The default name, "Loading", is kept in a table of words, so a Phrasebook given to <Theme> translates it; a `label` of your own is used as it is. The record lists what the loader promises for restyling: nothing beyond the theme\'s variables.'},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Loader."}]},A=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],F=["progress","skeleton"],j={slug:e,name:t,export:"Loader",category:n,categoryName:o,subcategory:s,subcategoryName:a,level:i,platform:"web",tier:r,lead:l,description:d,hint:p,usage:c,intents:h,states:g,keyboard:b,screenReader:u,controls:m,presets:y,props:f,exports:k,matrix:w,styling:x,demoProps:L,install:v,theming:T,usageSnippet:S,dependencies:z,files:C,typed:P,types:R,history:W,recipes:A,related:F};export{n as category,o as categoryName,m as controls,j as default,L as demoProps,z as dependencies,d as description,k as exports,C as files,p as hint,W as history,v as install,h as intents,b as keyboard,l as lead,i as level,w as matrix,t as name,_ as platform,y as presets,f as props,A as recipes,F as related,u as screenReader,e as slug,g as states,x as styling,s as subcategory,a as subcategoryName,T as theming,r as tier,P as typed,R as types,c as usage,S as usageSnippet};
