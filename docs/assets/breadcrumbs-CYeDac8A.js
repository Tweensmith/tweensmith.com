const e="breadcrumbs",n="Breadcrumbs",t="navigation",o="Navigation",a="page-navigation",s="Page navigation",r="primitive",B="web",i="free",l="A location trail that truncates by meaning.",d="As space runs out, middle levels fold into a … menu one at a time, always keeping the root and the levels nearest the current page; the current page is ellipsised only as a last resort. Crumbs slide to their new positions instead of jumping.",h="Drag the box's corner narrower: the middle folds into a … menu, one level at a time.",c="Use on pages three or more levels deep. Pass `items` ({ label, href, icon? }, root first, current page last); the last item is the current page and is not a link. With a client-side router pass `linkAs={Link}` (it receives href, to, className, onClick and children) or `renderLink(item, props)`, and `onNavigate` so levels picked from the … menu route too. The trail folds its middle to fit its container; `maxItems` also caps how many crumbs show. Don't use breadcrumbs as the only navigation.",m=["breadcrumb trail for nested folders","show where the user is in a hierarchy","file path navigation","truncate long breadcrumbs"],u=["default","open"],p=[{keys:"Tab",does:"Moves through the linked crumbs and the … button; the current page is not a Tab stop."},{keys:"Enter",does:"Follows the focused crumb."},{keys:"Enter / Space",does:"Opens the menu of folded levels and focuses its first level.",when:"on the … button"},{keys:"ArrowDown / ArrowUp",does:"Moves to the next or previous folded level.",when:"the menu is open"},{keys:"Home / End",does:"Moves to the first or last folded level.",when:"the menu is open"},{keys:"Enter",does:"Goes to the focused level and closes the menu.",when:"the menu is open"},{keys:"Escape",does:"Closes the menu and returns focus to the … button.",when:"the menu is open"}],b='A nav landmark named by `ariaLabel` ("Breadcrumb" by default) holding an ordered list; the last crumb carries aria-current="page" and the separators are hidden. The … button is named "Show N hidden levels" and reports aria-haspopup="menu" and aria-expanded; the folded levels open as a menu of menu items, and a polite live region names the level picked from it.',g=[{group:"Look",key:"separator",label:"Separator",type:"select",options:["chevron","slash","dot"],default:"chevron"},{group:"Look",key:"showIcons",label:"Icons",type:"toggle",default:!0},{group:"Look",key:"maxItems",label:"Max crumbs (0 = fit)",type:"range",min:0,max:7,step:1,default:0},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1},{group:"Demo",key:"width",label:"Width",type:"range",min:220,max:760,step:10,default:640}],f={Narrow:{width:340},Slashes:{separator:"slash",showIcons:!1}},v=[{key:"separator",control:{label:"Separator",group:"Look",kind:"select"},options:["chevron","slash","dot"],type:"string | node",default:"chevron",description:'"chevron", "slash", "dot", or your own node.'},{key:"showIcons",control:{label:"Icons",group:"Look",kind:"toggle"},type:"boolean",default:!0},{key:"maxItems",control:{label:"Max crumbs (0 = fit)",group:"Look",kind:"range"},range:{min:0,max:7,step:1},type:"number",default:0,description:"Most crumbs shown before the middle folds into the … menu (root and the levels nearest the current page stay). 0 = fold only when out of room."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"width",control:{label:"Width",group:"Demo",kind:"range"},range:{min:220,max:760,step:10},type:"number",default:640},{key:"items",type:"Array<{ label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: node; href?: string; icon?: string | node; disabled?: boolean }, index: number) => void; icon?: string | node; disabled?: boolean }>",description:`The path, root first: [{ label, href?, onClick?, icon?, disabled? }]. The last item is the current page (aria-current="page", never a link). onClick is (event, item, index). An item without href renders as a button, and the event is then the button's. icon is an icon name or a node. Empty renders nothing. Any data-… or aria-… key on an item goes onto that crumb's element (the link, button or current-page text), and into the props renderLink gets.`,default:[]},{key:"linkAs",type:"component",description:"Component rendered for linked crumbs instead of <a>, e.g. your router's Link. Receives href, to (same value), className, onClick and children. Without it, crumbs use the Theme's `link` setting (given href, className, onClick and children), else a plain <a>."},{key:"renderLink",type:"(item: { label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: node; href?: string; icon?: string | node; disabled?: boolean }, index: number) => void; icon?: string | node; disabled?: boolean }, props: { href?: string; className: string; onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void; children: node }, index: number) => node",description:"(item, props, index) => node: render a crumb link yourself. Spread props (href, className, onClick, children, and the item's own data-… and aria-… keys) onto your link."},{key:"onNavigate",type:"(item: { label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: node; href?: string; icon?: string | node; disabled?: boolean }, index: number) => void; icon?: string | node; disabled?: boolean }, index: number, event: React.MouseEvent<HTMLAnchorElement> | null) => void",description:"(item, index, event) => void when a crumb is clicked or picked from the … menu. For menu picks event is null; without onNavigate or an item onClick the menu follows the item's href."},{key:"open",type:"boolean",description:"Controlled: whether the … menu of folded levels is open (only shows while something is folded). Pass with onOpenChange."},{key:"defaultOpen",type:"boolean",description:"Uncontrolled: the … menu starts open.",default:!1},{key:"onOpenChange",type:"(open: boolean) => void",description:"(open: boolean) => void when the … menu opens or closes."},{key:"ariaLabel",type:"string",description:'Accessible name of the nav landmark. Without it, the `labels` or Phrasebook entry "navLabel", else "Breadcrumb".',default:"Breadcrumb"},{key:"labels",type:"{ navLabel?: string; showHidden?: string | { one: string; other: string }; hiddenLevels?: string }",description:`Your own words for any of the component's, by key: "navLabel" (the landmark's name when \`ariaLabel\` is not given, "Breadcrumb"), "showHidden" (the … button's name, { one: "Show {count} hidden level", other: "Show {count} hidden levels" }) and "hiddenLevels" (the menu's name). Unset keys come from the Theme's Phrasebook, then English.`},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element (wraps the nav)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],y={variant:null,size:null},w={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the … menu of folded levels is open"]]}]},R={demo:!0},x="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",N=`import { Theme } from "./components/_shared/theme";
import { Breadcrumbs } from "./components/breadcrumbs";

<Theme preset="tweensmith" mode="dark">
  <Breadcrumbs
    items={[
      { label: "Acme", href: "/", icon: "home" },
      { label: "Projects", href: "/projects" },
      { label: "Website", href: "/projects/website" },
      { label: "Launch plan" },
    ]}
    linkAs={Link}
    onNavigate={(item) => navigate(item.href)}
    maxItems={4}
  />
</Theme>`,T=[],A=[{path:"breadcrumbs/index.jsx",bytes:15484},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/overlay.jsx",bytes:20171},{path:"_shared/menu.jsx",bytes:14030},{path:"_shared/page.jsx",bytes:6754},{path:"_shared/art.jsx",bytes:7926}],C=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface BreadcrumbsProps extends Omit<React.ComponentPropsWithoutRef<"div">, "items" | "maxItems" | "linkAs" | "renderLink" | "onNavigate" | "open" | "defaultOpen" | "onOpenChange" | "separator" | "ariaLabel" | "labels" | "ref" | "showIcons" | "demo" | "width"> {
  /**
   * The path, root first: [{ label, href?, onClick?, icon?, disabled? }]. The last item is the current page (aria-current="page", never a link). onClick is (event, item, index). An item without href renders as a button, and the event is then the button's. icon is an icon name or a node. Empty renders nothing. Any data-… or aria-… key on an item goes onto that crumb's element (the link, button or current-page text), and into the props renderLink gets.
   * @default []
   */
  items?: Array<{ label: React.ReactNode; href?: string; onClick?: ((event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: React.ReactNode; href?: string; icon?: string | React.ReactNode; disabled?: boolean }, index: number) => void); icon?: string | React.ReactNode; disabled?: boolean }>;
  /**
   * Most crumbs shown before the middle folds into the … menu (root and the levels nearest the current page stay). 0 = fold only when out of room.
   * @default 0
   */
  maxItems?: number;
  /**
   * Component rendered for linked crumbs instead of <a>, e.g. your router's Link. Receives href, to (same value), className, onClick and children. Without it, crumbs use the Theme's \`link\` setting (given href, className, onClick and children), else a plain <a>.
   */
  linkAs?: React.ElementType;
  /**
   * (item, props, index) => node: render a crumb link yourself. Spread props (href, className, onClick, children, and the item's own data-… and aria-… keys) onto your link.
   */
  renderLink?: ((item: { label: React.ReactNode; href?: string; onClick?: ((event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: React.ReactNode; href?: string; icon?: string | React.ReactNode; disabled?: boolean }, index: number) => void); icon?: string | React.ReactNode; disabled?: boolean }, props: { href?: string; className: string; onClick: ((event: React.MouseEvent<HTMLAnchorElement>) => void); children: React.ReactNode }, index: number) => React.ReactNode);
  /**
   * (item, index, event) => void when a crumb is clicked or picked from the … menu. For menu picks event is null; without onNavigate or an item onClick the menu follows the item's href.
   */
  onNavigate?: ((item: { label: React.ReactNode; href?: string; onClick?: ((event: React.MouseEvent<HTMLAnchorElement> | null, item: { label: React.ReactNode; href?: string; icon?: string | React.ReactNode; disabled?: boolean }, index: number) => void); icon?: string | React.ReactNode; disabled?: boolean }, index: number, event: React.MouseEvent<HTMLAnchorElement> | null) => void);
  /**
   * Controlled: whether the … menu of folded levels is open (only shows while something is folded). Pass with onOpenChange.
   */
  open?: boolean;
  /**
   * Uncontrolled: the … menu starts open.
   * @default false
   */
  defaultOpen?: boolean;
  /** (open: boolean) => void when the … menu opens or closes. */
  onOpenChange?: ((open: boolean) => void);
  /**
   * "chevron", "slash", "dot", or your own node.
   * @default "chevron"
   */
  separator?: string | React.ReactNode;
  /**
   * Accessible name of the nav landmark. Without it, the \`labels\` or Phrasebook entry "navLabel", else "Breadcrumb".
   * @default "Breadcrumb"
   */
  ariaLabel?: string;
  /**
   * Your own words for any of the component's, by key: "navLabel" (the landmark's name when \`ariaLabel\` is not given, "Breadcrumb"), "showHidden" (the … button's name, { one: "Show {count} hidden level", other: "Show {count} hidden levels" }) and "hiddenLevels" (the menu's name). Unset keys come from the Theme's Phrasebook, then English.
   */
  labels?: { navLabel?: string; showHidden?: string | { one: string; other: string }; hiddenLevels?: string };
  /** The root element (wraps the nav). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Icons
   * @default true
   */
  showIcons?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
  /**
   * Width
   * @default 640
   */
  width?: number;
}

/**
 * Breadcrumbs. A location trail that truncates by meaning.
 * Docs: the \`usage\` field of components/breadcrumbs/meta.json.
 */
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement | null;`,M={slug:"breadcrumbs",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the click event of an item's `onClick`, of the `onClick` that `renderLink` is given and of `onNavigate` as React's own, `React.MouseEvent<HTMLAnchorElement>` (still null for a pick from the … menu). It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root writes data-open while the … menu is open, for selectors; the record lists what it promises for restyling. Without `linkAs`, crumbs are drawn with the Theme's link setting. A `labels` prop and the Theme's Phrasebook give the component's words. An item's data-… and aria-… keys reach its crumb."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the chevron separator points the way the trail reads."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Breadcrumbs."}]},H=[],S=["page-header","pagination","tabs"],I={slug:e,name:n,export:"Breadcrumbs",category:t,categoryName:o,subcategory:a,subcategoryName:s,level:r,platform:"web",tier:i,lead:l,description:d,hint:h,usage:c,intents:m,states:u,keyboard:p,screenReader:b,controls:g,presets:f,props:v,exports:k,matrix:y,styling:w,demoProps:R,install:x,theming:L,usageSnippet:N,dependencies:T,files:A,typed:C,types:E,history:M,recipes:H,related:S};export{t as category,o as categoryName,g as controls,I as default,R as demoProps,T as dependencies,d as description,k as exports,A as files,h as hint,M as history,x as install,m as intents,p as keyboard,l as lead,r as level,y as matrix,n as name,B as platform,f as presets,v as props,H as recipes,S as related,b as screenReader,e as slug,u as states,w as styling,a as subcategory,s as subcategoryName,L as theming,i as tier,C as typed,E as types,c as usage,N as usageSnippet};
