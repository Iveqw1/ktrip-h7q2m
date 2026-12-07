import{o as r,U as e}from"./index-B_l3qGhk.js";import{a as y}from"./spots-BCIlZP3F.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=r("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=r("Landmark",[["line",{x1:"3",x2:"21",y1:"22",y2:"22",key:"j8o0r"}],["line",{x1:"6",x2:"6",y1:"18",y2:"11",key:"10tf0k"}],["line",{x1:"10",x2:"10",y1:"18",y2:"11",key:"54lgf6"}],["line",{x1:"14",x2:"14",y1:"18",y2:"11",key:"380y"}],["line",{x1:"18",x2:"18",y1:"18",y2:"11",key:"1kevvc"}],["polygon",{points:"12 2 20 7 4 7",key:"jkujk7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=r("Mountain",[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=r("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]),i=[3,7],l={food:[e("Food explorer","食べ歩き探検家","먹거리 탐험가"),e("Food master","食べ歩きマスター","먹거리 마스터")],history:[e("History explorer","歴史探検家","역사 탐험가"),e("History master","歴史マスター","역사 마스터")],nature:[e("Nature walker","自然さんぽ家","자연 산책가"),e("Nature master","自然マスター","자연 마스터")],sight:[e("Sight seeker","名所ハンター","명소 사냥꾼"),e("Sight master","名所マスター","명소 마스터")],fun:[e("Fun finder","遊び探検家","놀거리 탐험가"),e("Fun master","遊びマスター","놀거리 마스터")]},v=Object.keys(l);function c(t,o){const n=y.filter(a=>a.kind===t&&o.includes(a.id)).length,s=i.filter(a=>n>=a).length;return{kind:t,count:n,level:s,next:i[s],name:s?l[t][s-1]:void 0}}function p(t,o){const n=y.find(d=>d.id===t);if(!n||o.includes(t))return;const s=c(n.kind,o).level,a=c(n.kind,[...o,t]);return a.level>s?a:void 0}export{i as B,m as C,h as L,x as M,g as U,c as a,v as b,l as c,p as n};
