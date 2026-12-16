const e="rating",t="Rating",a="forms",n="Forms",o="choices",r="Choices",s="primitive",q="web",l="free",i="Stars that fill to the pointer in half steps; click commits, leaving reverts.",d="A slider for assistive tech, with a hidden input that carries the value in a form. The star under the pointer lifts; committing pops the filled stars in sequence.",u="Hover across the stars, click to rate.",c="Use for reviews and quick feedback. Give it `label` (or `aria-label`), then `value` + `onChange` (controlled) or `defaultValue`; set `name` to submit it in a <form> and `required` to block an empty rating. `clearable` lets people take a rating back to 0. For an average, pass `value` with `readOnly`. Pass `words` (one per whole star, index 0 unused) to show a word under the stars. Pair with a text box when the rating is low; that's when people have something to say.",h=["star rating input","rate a product","leave a review score","show average rating stars"],p=["default","hover","focus","disabled"],m=[{keys:"Tab",does:"Moves to the stars, one stop; read-only and disabled ratings are skipped."},{keys:"ArrowRight / ArrowUp",does:"Raises the rating by half a star, or a whole star with allowHalf off. In right to left ArrowLeft raises it."},{keys:"ArrowLeft / ArrowDown",does:"Lowers the rating by the same step, down to the lowest rating. In right to left ArrowRight lowers it."},{keys:"Home / End",does:"Sets the lowest rating (one step, or 0 when clearable) or the highest."},{keys:"Backspace / Delete / 0",does:"Clears the rating to 0.",when:"clearable"}],g='A slider named by `label` (or `aria-label`). It says its value as "3.5 out of 5 stars" (`formatValue`), followed by the word from `words` for that star, and says the new value as it changes. Read-only and disabled are announced; with `error` it is marked invalid and the message is read as its description.',f=[{group:"Value",key:"defaultValue",label:"Initial value",type:"range",min:0,max:10,step:.5,default:0},{group:"Value",key:"max",label:"Stars",type:"range",min:3,max:10,step:1,default:5},{group:"Value",key:"allowHalf",label:"Half steps",type:"toggle",default:!0},{group:"Value",key:"clearable",label:"Clearable",type:"toggle",default:!1},{group:"Style",key:"size",label:"Star size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"gap",label:"Gap",type:"range",min:0,max:16,step:1,unit:"px",default:6},{group:"Style",key:"tone",label:"Tone",type:"select",options:["accent","danger","success"],default:"accent"},{group:"Display",key:"showValue",label:"Show number",type:"toggle",default:!0},{group:"Display",key:"showWords",label:"Show words",type:"toggle",default:!0},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={Average:{readOnly:!0,defaultValue:4.5,showWords:!1,label:"4,218 reviews"},Compact:{size:18,gap:2,showWords:!1}},b=[{key:"defaultValue",control:{label:"Initial value",group:"Value",kind:"range"},range:{min:0,max:10,step:.5},type:"number",default:0,description:"Starting rating when uncontrolled; also what a form reset returns to. 0 is no rating."},{key:"max",control:{label:"Stars",group:"Value",kind:"range"},range:{min:3,max:10,step:1},type:"number",default:5},{key:"allowHalf",control:{label:"Half steps",group:"Value",kind:"toggle"},type:"boolean",default:!0},{key:"clearable",control:{label:"Clearable",group:"Value",kind:"toggle"},type:"boolean",default:!1,description:"Clicking the current value, Backspace, Delete or 0 clears to 0."},{key:"size",control:{label:"Star size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Size of one star: sm 20px (a table row or review card), md 30px, lg 40px (the one question on a feedback screen). On a phone smaller stars grow to about 36px so a finger can scrub them. A number sets it in px exactly."},{key:"gap",control:{label:"Gap",group:"Style",kind:"range"},range:{min:0,max:16,step:1,unit:"px"},type:"number",default:6},{key:"tone",control:{label:"Tone",group:"Style",kind:"select"},options:["accent","danger","success"],type:'"accent" | "danger" | "success"',default:"accent"},{key:"showValue",control:{label:"Show number",group:"Display",kind:"toggle"},type:"boolean",default:!0},{key:"showWords",control:{label:"Show words",group:"Display",kind:"toggle"},type:"boolean",default:!0},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The form will not submit while the rating is 0 (native validation)."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"value",type:"number",description:"Controlled rating, 0 to max. Pass it with onChange and the stars show exactly this. Leave undefined to let the component keep its own."},{key:"onChange",type:"(value: number) => void",description:"(value: number) => void, when the committed rating changes (click, tap, keys, clear, form reset)."},{key:"words",type:"string[]",description:'A word per whole star, e.g. ["", "Poor", "Fair", "Good", "Great", "Excellent"]; shown under the stars and added to the announced value.'},{key:"formatValue",type:"(value: number, max: number) => string",description:'(value, max) => string, the announced value. Default: "3.5 out of 5 stars".'},{key:"name",type:"string",description:"Form field name; a hidden input submits the rating (empty when 0)."},{key:"id",type:"string",description:"Id for the slider element."},{key:"error",type:"string",description:"An error you already have, shown under the stars and announced."},{key:"labels",type:"{ valueText?: string | { one: string; other: string }; withWord?: string }",description:'Replaces the component\'s own words one key at a time: `valueText` (the announced value, {value} and {max} filled, plural on {max}: "{value} out of {max} stars") and `withWord` ("{text}, {word}", the value followed by the word from `words`). The rest come from a Phrasebook on Theme, then English. `formatValue` still wins over `valueText`.'},{key:"ref",type:"Ref<HTMLDivElement>",description:"Goes to the slider element (the row of stars), for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],w=[],k={variant:null,size:["sm","md","lg"]},v={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","`error` is set"]]}]},x={demo:!0,defaultValue:3.5},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",T=`import { Theme } from "./components/_shared/theme";
import { Rating } from "./components/rating";

<Theme preset="tweensmith" mode="dark">
  <Rating
    label="How was your order?"
    name="rating"
    required
    clearable
    value={rating}
    onChange={setRating}
    words={["", "Poor", "Fair", "Good", "Great", "Excellent"]}
  />
</Theme>`,V=[],A=[{path:"rating/index.jsx",bytes:11828},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624}],C=!0,D=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface RatingProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "onChange" | "words" | "formatValue" | "clearable" | "name" | "id" | "required" | "error" | "labels" | "size" | "ref" | "max" | "allowHalf" | "gap" | "tone" | "showValue" | "showWords" | "label" | "readOnly" | "disabled" | "demo"> {
  /**
   * Controlled rating, 0 to max. Pass it with onChange and the stars show exactly this. Leave undefined to let the component keep its own.
   */
  value?: number;
  /**
   * Starting rating when uncontrolled; also what a form reset returns to. 0 is no rating.
   * @default 0
   */
  defaultValue?: number;
  /** (value: number) => void, when the committed rating changes (click, tap, keys, clear, form reset). */
  onChange?: ((value: number) => void);
  /**
   * A word per whole star, e.g. ["", "Poor", "Fair", "Good", "Great", "Excellent"]; shown under the stars and added to the announced value.
   */
  words?: string[];
  /** (value, max) => string, the announced value. Default: "3.5 out of 5 stars". */
  formatValue?: ((value: number, max: number) => string);
  /**
   * Clicking the current value, Backspace, Delete or 0 clears to 0.
   * @default false
   */
  clearable?: boolean;
  /** Form field name; a hidden input submits the rating (empty when 0). */
  name?: string;
  /** Id for the slider element. */
  id?: string;
  /**
   * The form will not submit while the rating is 0 (native validation).
   * @default false
   */
  required?: boolean;
  /** An error you already have, shown under the stars and announced. */
  error?: string;
  /**
   * Replaces the component's own words one key at a time: \`valueText\` (the announced value, {value} and {max} filled, plural on {max}: "{value} out of {max} stars") and \`withWord\` ("{text}, {word}", the value followed by the word from \`words\`). The rest come from a Phrasebook on Theme, then English. \`formatValue\` still wins over \`valueText\`.
   */
  labels?: { valueText?: string | { one: string; other: string }; withWord?: string };
  /**
   * Size of one star: sm 20px (a table row or review card), md 30px, lg 40px (the one question on a feedback screen). On a phone smaller stars grow to about 36px so a finger can scrub them. A number sets it in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /** Goes to the slider element (the row of stars), for focus(). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Stars
   * @default 5
   */
  max?: number;
  /**
   * Half steps
   * @default true
   */
  allowHalf?: boolean;
  /**
   * Gap
   * @default 6
   */
  gap?: number;
  /**
   * Tone
   * @default "accent"
   */
  tone?: "accent" | "danger" | "success";
  /**
   * Show number
   * @default true
   */
  showValue?: boolean;
  /**
   * Show words
   * @default true
   */
  showWords?: boolean;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Read only
   * @default false
   */
  readOnly?: boolean;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Rating. Stars that fill to the pointer in half steps; click commits, leaving reverts.
 * Docs: the \`usage\` field of components/rating/meta.json.
 */
export declare function Rating(props: RatingProps): React.ReactElement | null;`,P={slug:"rating",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-disabled, data-readonly and data-invalid while each state is on; the record lists them in its styling field. The star colour\'s variable is private now (--rate-tone, still set by `tone`). New `labels` prop: the announced value comes from one English table ("3.5 out of 5 stars", plural on the number of stars), which `labels` or a Phrasebook on Theme can change; `formatValue` still wins.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: ArrowLeft raises the rating and ArrowRight lowers it, and a pointer picks the star under it, counted from the right."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Rating."}]},H=[],W=["slider","choice-cards","swatch-group"],z={slug:e,name:t,export:"Rating",category:a,categoryName:n,subcategory:o,subcategoryName:r,level:s,platform:"web",tier:l,lead:i,description:d,hint:u,usage:c,intents:h,states:p,keyboard:m,screenReader:g,controls:f,presets:y,props:b,exports:w,matrix:k,styling:v,demoProps:x,install:S,theming:R,usageSnippet:T,dependencies:V,files:A,typed:C,types:D,history:P,recipes:H,related:W};export{a as category,n as categoryName,f as controls,z as default,x as demoProps,V as dependencies,d as description,w as exports,A as files,u as hint,P as history,S as install,h as intents,m as keyboard,i as lead,s as level,k as matrix,t as name,q as platform,y as presets,b as props,H as recipes,W as related,g as screenReader,e as slug,p as states,v as styling,o as subcategory,r as subcategoryName,R as theming,l as tier,C as typed,D as types,c as usage,T as usageSnippet};
