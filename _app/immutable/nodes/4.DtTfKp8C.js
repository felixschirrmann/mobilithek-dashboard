import{s as ht,u as Se,d as m,F as Ze,i as p,e as y,j as ce,m as E,r as kt,p as pt,G as vt,a as S,b as C,c as v,h as Lt,f as Ne,g as De,k as Re,l as L,t as Ce,n as Xe,o as Dt,q as yt,w as Et,B as St}from"../chunks/scheduler.DcBmII01.js";import{S as _t,i as gt,d as b,t as k,a as f,c as Be,m as c,b as $,e as w,g as Ke}from"../chunks/index.DVPDpKJq.js";import{d as Mt,e as At,s as Rt,Q as Ie,p as Ct,a as et,r as tt,C as Tt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CCS2t4vd.js";import{w as jt}from"../chunks/entry.DO8gXEt4.js";import{h as fe,p as xt}from"../chunks/button.BzftlUnb.js";import{F as Bt,V as We,Q as Fe,D as Kt,K as Ve}from"../chunks/Filterleiste.Br6FhaQU.js";import{G as nt,B as Pe,K as Ye,E as It,a as Ft,b as Te}from"../chunks/Karte.fPF5x9AB.js";import{p as Wt}from"../chunks/stores.Cr7NCzhU.js";import{a as qt}from"../chunks/tipps.BP8p1JSK.js";function Pt(l){let n;return{c(){n=E("div"),this.h()},l(a){n=y(a,"DIV",{style:!0}),ce(n).forEach(m),this.h()},h(){Ze(n,"width","100%"),Ze(n,"height",l[0]+"px")},m(a,t){p(a,n,t),l[12](n)},p(a,[t]){t&1&&Ze(n,"height",a[0]+"px")},i:Se,o:Se,d(a){a&&m(n),l[12](null)}}}function Nt(l,n,a){let t,s,{rows:e=[]}=n,{title:r=""}=n,{subtitle:o=""}=n,{format:u=z=>z.toLocaleString("de-DE")}=n,{color:i="#4e79a7"}=n,{selected:D=null}=n,{onClick:M=void 0}=n,{height:j=340}=n,A,x,P;kt(()=>{a(9,x=Mt(A,null,{renderer:"svg"})),x.setOption(s,!0),x.on("click",z=>{M&&M(z.name===D?null:z.name)}),P=new ResizeObserver(()=>x&&x.resize()),P.observe(A)}),pt(()=>{P&&P.disconnect(),x&&x.dispose()});function V(z){vt[z?"unshift":"push"](()=>{A=z,a(1,A)})}return l.$$set=z=>{"rows"in z&&a(2,e=z.rows),"title"in z&&a(3,r=z.title),"subtitle"in z&&a(4,o=z.subtitle),"format"in z&&a(5,u=z.format),"color"in z&&a(6,i=z.color),"selected"in z&&a(7,D=z.selected),"onClick"in z&&a(8,M=z.onClick),"height"in z&&a(0,j=z.height)},l.$$.update=()=>{l.$$.dirty&4&&a(11,t=[...e].reverse()),l.$$.dirty&2552&&a(10,s={animation:!1,title:r||o?{text:r,subtext:o,left:0,textStyle:{fontSize:14}}:void 0,grid:{left:190,right:70,top:r||o?56:8,bottom:8},tooltip:{trigger:"item",formatter:z=>z.name+": "+u(z.value)},xAxis:{type:"value",show:!1},yAxis:{type:"category",data:t.map(z=>z.name),axisTick:{show:!1},axisLine:{show:!1},axisLabel:{width:180,overflow:"truncate",formatter:z=>z===D?"{b|"+z+"}":z,rich:{b:{fontWeight:"bold"}}}},series:[{type:"bar",barMaxWidth:22,cursor:M?"pointer":"default",data:t.map(z=>({value:z.wert,itemStyle:{color:i,opacity:D&&z.name!==D?.35:1}})),label:{show:!0,position:"right",formatter:z=>u(z.value)}}]}),l.$$.dirty&1536&&x&&s&&x.setOption(s,!0)},[j,A,e,r,o,u,i,D,M,x,s,t,V]}class bt extends _t{constructor(n){super(),gt(this,n,Nt,Pt,ht,{rows:2,title:3,subtitle:4,format:5,color:6,selected:7,onClick:8,height:0})}}function Jt(l){let n,a=B.title+"",t;return{c(){n=E("h1"),t=Ce(a),this.h()},l(s){n=y(s,"H1",{class:!0});var e=ce(n);t=Re(e,a),e.forEach(m),this.h()},h(){C(n,"class","title")},m(s,e){p(s,n,e),S(n,t)},p:Se,d(s){s&&m(n)}}}function Gt(l){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:Se,p:Se,d:Se}}function Ut(l){let n,a,t,s,e;return document.title=n=B.title,{c(){a=L(),t=E("meta"),s=L(),e=E("meta"),this.h()},l(r){a=v(r),t=y(r,"META",{property:!0,content:!0}),s=v(r),e=y(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;C(t,"property","og:title"),C(t,"content",((r=B.og)==null?void 0:r.title)??B.title),C(e,"name","twitter:title"),C(e,"content",((o=B.og)==null?void 0:o.title)??B.title)},m(r,o){p(r,a,o),p(r,t,o),p(r,s,o),p(r,e,o)},p(r,o){o&0&&n!==(n=B.title)&&(document.title=n)},d(r){r&&(m(a),m(t),m(s),m(e))}}}function Ht(l){var e,r;let n,a,t=(B.description||((e=B.og)==null?void 0:e.description))&&Ot(),s=((r=B.og)==null?void 0:r.image)&&Vt();return{c(){t&&t.c(),n=L(),s&&s.c(),a=Ne()},l(o){t&&t.l(o),n=v(o),s&&s.l(o),a=Ne()},m(o,u){t&&t.m(o,u),p(o,n,u),s&&s.m(o,u),p(o,a,u)},p(o,u){var i,D;(B.description||(i=B.og)!=null&&i.description)&&t.p(o,u),(D=B.og)!=null&&D.image&&s.p(o,u)},d(o){o&&(m(n),m(a)),t&&t.d(o),s&&s.d(o)}}}function Ot(l){let n,a,t,s,e;return{c(){n=E("meta"),a=L(),t=E("meta"),s=L(),e=E("meta"),this.h()},l(r){n=y(r,"META",{name:!0,content:!0}),a=v(r),t=y(r,"META",{property:!0,content:!0}),s=v(r),e=y(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,u;C(n,"name","description"),C(n,"content",B.description??((r=B.og)==null?void 0:r.description)),C(t,"property","og:description"),C(t,"content",((o=B.og)==null?void 0:o.description)??B.description),C(e,"name","twitter:description"),C(e,"content",((u=B.og)==null?void 0:u.description)??B.description)},m(r,o){p(r,n,o),p(r,a,o),p(r,t,o),p(r,s,o),p(r,e,o)},p:Se,d(r){r&&(m(n),m(a),m(t),m(s),m(e))}}}function Vt(l){let n,a,t;return{c(){n=E("meta"),a=L(),t=E("meta"),this.h()},l(s){n=y(s,"META",{property:!0,content:!0}),a=v(s),t=y(s,"META",{name:!0,content:!0}),this.h()},h(){var s,e;C(n,"property","og:image"),C(n,"content",et((s=B.og)==null?void 0:s.image)),C(t,"name","twitter:image"),C(t,"content",et((e=B.og)==null?void 0:e.image))},m(s,e){p(s,n,e),p(s,a,e),p(s,t,e)},p:Se,d(s){s&&(m(n),m(a),m(t))}}}function at(l){let n,a;return n=new Fe({props:{queryID:"opt_datenstand",queryResult:l[1]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&2&&(e.queryResult=t[1]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function rt(l){let n,a;return n=new Fe({props:{queryID:"opt_ladepunktart",queryResult:l[2]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&4&&(e.queryResult=t[2]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function lt(l){let n,a;return n=new Fe({props:{queryID:"opt_kennzahl",queryResult:l[3]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&8&&(e.queryResult=t[3]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function st(l){let n,a;return n=new Fe({props:{queryID:"stand",queryResult:l[4]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&16&&(e.queryResult=t[4]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function Yt(l){var o;let n,a,t,s,e,r;return n=new Pe({props:{data:l[2],name:"ladepunktart",value:"ladepunktart",order:"ladepunktart_sort",title:"Ladepunktart",defaultValue:"Gesamt"}}),t=new Pe({props:{data:l[3],name:"kennzahl",value:"kennzahl",label:"kennzahl_label",order:"kennzahl",title:"Kennzahl",defaultValue:"Anzahl"}}),e=new Kt({props:{data:l[1],name:"datenstand",value:"datenstand",label:"datenstand_txt",order:"datenstand_sort",title:"Monat",defaultValue:(o=l[1][0])==null?void 0:o.datenstand}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment),s=L(),w(e.$$.fragment)},l(u){$(n.$$.fragment,u),a=v(u),$(t.$$.fragment,u),s=v(u),$(e.$$.fragment,u)},m(u,i){c(n,u,i),p(u,a,i),c(t,u,i),p(u,s,i),c(e,u,i),r=!0},p(u,i){var A;const D={};i[0]&4&&(D.data=u[2]),n.$set(D);const M={};i[0]&8&&(M.data=u[3]),t.$set(M);const j={};i[0]&2&&(j.data=u[1]),i[0]&2&&(j.defaultValue=(A=u[1][0])==null?void 0:A.datenstand),e.$set(j)},i(u){r||(f(n.$$.fragment,u),f(t.$$.fragment,u),f(e.$$.fragment,u),r=!0)},o(u){k(n.$$.fragment,u),k(t.$$.fragment,u),k(e.$$.fragment,u),r=!1},d(u){u&&(m(a),m(s)),b(n,u),b(t,u),b(e,u)}}}function it(l){let n,a;return n=new Fe({props:{queryID:"kpi_text",queryResult:l[5]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&32&&(e.queryResult=t[5]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function Qt(l){let n,a,t="Ladepunkte",s,e,r,o,u,i,D="Ladestationen",M,j,A,x,P,V,z="Ladestandorte",se,O,ee,$e,te,ie,he="Ladeleistung",Z,ke,R,Me,ne,ue,ve="Ø Ladeleistung je Ladepunkt",pe,ye,_e,we,ae,re,ze="Ladeleistung lt. Ladestationen",je,Le,Q,ge;return r=new We({props:{data:l[5],column:"ladepunkte"}}),A=new We({props:{data:l[5],column:"ladestationen"}}),ee=new We({props:{data:l[5],column:"ladestandorte"}}),R=new We({props:{data:l[5],column:"leistung"}}),_e=new We({props:{data:l[5],column:"je_lp"}}),Q=new We({props:{data:l[5],column:"station"}}),{c(){n=E("div"),a=E("p"),a.textContent=t,s=L(),e=E("p"),w(r.$$.fragment),o=L(),u=E("div"),i=E("p"),i.textContent=D,M=L(),j=E("p"),w(A.$$.fragment),x=L(),P=E("div"),V=E("p"),V.textContent=z,se=L(),O=E("p"),w(ee.$$.fragment),$e=L(),te=E("div"),ie=E("p"),ie.textContent=he,Z=L(),ke=E("p"),w(R.$$.fragment),Me=L(),ne=E("div"),ue=E("p"),ue.textContent=ve,pe=L(),ye=E("p"),w(_e.$$.fragment),we=L(),ae=E("div"),re=E("p"),re.textContent=ze,je=L(),Le=E("p"),w(Q.$$.fragment),this.h()},l(_){n=y(_,"DIV",{});var T=ce(n);a=y(T,"P",{class:!0,"data-svelte-h":!0}),De(a)!=="svelte-skxhid"&&(a.textContent=t),s=v(T),e=y(T,"P",{class:!0});var Ee=ce(e);$(r.$$.fragment,Ee),Ee.forEach(m),T.forEach(m),o=v(_),u=y(_,"DIV",{});var de=ce(u);i=y(de,"P",{class:!0,"data-svelte-h":!0}),De(i)!=="svelte-11xpawn"&&(i.textContent=D),M=v(de),j=y(de,"P",{class:!0});var Ae=ce(j);$(A.$$.fragment,Ae),Ae.forEach(m),de.forEach(m),x=v(_),P=y(_,"DIV",{});var le=ce(P);V=y(le,"P",{class:!0,"data-svelte-h":!0}),De(V)!=="svelte-1mslz4u"&&(V.textContent=z),se=v(le),O=y(le,"P",{class:!0});var Y=ce(O);$(ee.$$.fragment,Y),Y.forEach(m),le.forEach(m),$e=v(_),te=y(_,"DIV",{});var oe=ce(te);ie=y(oe,"P",{class:!0,"data-svelte-h":!0}),De(ie)!=="svelte-1tsf5nl"&&(ie.textContent=he),Z=v(oe),ke=y(oe,"P",{class:!0});var be=ce(ke);$(R.$$.fragment,be),be.forEach(m),oe.forEach(m),Me=v(_),ne=y(_,"DIV",{});var xe=ce(ne);ue=y(xe,"P",{class:!0,"data-svelte-h":!0}),De(ue)!=="svelte-3ckho"&&(ue.textContent=ve),pe=v(xe),ye=y(xe,"P",{class:!0});var qe=ce(ye);$(_e.$$.fragment,qe),qe.forEach(m),xe.forEach(m),we=v(_),ae=y(_,"DIV",{});var me=ce(ae);re=y(me,"P",{class:!0,"data-svelte-h":!0}),De(re)!=="svelte-14mquwi"&&(re.textContent=ze),je=v(me),Le=y(me,"P",{class:!0});var X=ce(Le);$(Q.$$.fragment,X),X.forEach(m),me.forEach(m),this.h()},h(){C(a,"class","text-sm text-base-content-muted"),C(e,"class","text-xl font-medium"),C(i,"class","text-sm text-base-content-muted"),C(j,"class","text-xl font-medium"),C(V,"class","text-sm text-base-content-muted"),C(O,"class","text-xl font-medium"),C(ie,"class","text-sm text-base-content-muted"),C(ke,"class","text-xl font-medium"),C(ue,"class","text-sm text-base-content-muted"),C(ye,"class","text-xl font-medium"),C(re,"class","text-sm text-base-content-muted"),C(Le,"class","text-xl font-medium")},m(_,T){p(_,n,T),S(n,a),S(n,s),S(n,e),c(r,e,null),p(_,o,T),p(_,u,T),S(u,i),S(u,M),S(u,j),c(A,j,null),p(_,x,T),p(_,P,T),S(P,V),S(P,se),S(P,O),c(ee,O,null),p(_,$e,T),p(_,te,T),S(te,ie),S(te,Z),S(te,ke),c(R,ke,null),p(_,Me,T),p(_,ne,T),S(ne,ue),S(ne,pe),S(ne,ye),c(_e,ye,null),p(_,we,T),p(_,ae,T),S(ae,re),S(ae,je),S(ae,Le),c(Q,Le,null),ge=!0},p(_,T){const Ee={};T[0]&32&&(Ee.data=_[5]),r.$set(Ee);const de={};T[0]&32&&(de.data=_[5]),A.$set(de);const Ae={};T[0]&32&&(Ae.data=_[5]),ee.$set(Ae);const le={};T[0]&32&&(le.data=_[5]),R.$set(le);const Y={};T[0]&32&&(Y.data=_[5]),_e.$set(Y);const oe={};T[0]&32&&(oe.data=_[5]),Q.$set(oe)},i(_){ge||(f(r.$$.fragment,_),f(A.$$.fragment,_),f(ee.$$.fragment,_),f(R.$$.fragment,_),f(_e.$$.fragment,_),f(Q.$$.fragment,_),ge=!0)},o(_){k(r.$$.fragment,_),k(A.$$.fragment,_),k(ee.$$.fragment,_),k(R.$$.fragment,_),k(_e.$$.fragment,_),k(Q.$$.fragment,_),ge=!1},d(_){_&&(m(n),m(o),m(u),m(x),m(P),m($e),m(te),m(Me),m(ne),m(we),m(ae)),b(r),b(A),b(ee),b(R),b(_e),b(Q)}}}function ut(l){let n,a;return n=new Fe({props:{queryID:"ring",queryResult:l[6]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&64&&(e.queryResult=t[6]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function dt(l){let n,a;return n=new Fe({props:{queryID:"karte",queryResult:l[7]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&128&&(e.queryResult=t[7]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function ot(l){let n,a;return n=new Fe({props:{queryID:"einwohner_stand",queryResult:l[8]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&256&&(e.queryResult=t[8]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function mt(l){let n,a;return n=new Fe({props:{queryID:"rang",queryResult:l[9]}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[0]&512&&(e.queryResult=t[9]),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function Zt(l){let n,a,t,s;return n=new Te({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new Te({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p:Se,i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function Xt(l){let n,a;return n=new Pe({props:{name:"ring_metrik",$$slots:{default:[Zt]},$$scope:{ctx:l}}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function en(l){let n,a,t,s;return n=new Ye({props:{title:"Anteile nach Ladepunktart",subtitle:(l[0].ring_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"allen Ladepunkten":"der gesamten Ladeleistung"):l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].datenstand.label,$$slots:{default:[Xt]},$$scope:{ctx:l}}}),t=new It({props:{config:{animation:!1,backgroundColor:"transparent",tooltip:{trigger:"item",formatter:l[52]},legend:{bottom:0},color:["#4e79a7","#f28e2b","#e15759","#bab0ac"],series:[{type:"pie",radius:["40%","68%"],center:["50%","48%"],avoidLabelOverlap:!0,itemStyle:{borderColor:"#fff",borderWidth:2},label:{formatter:l[53]},data:[...l[6]].map(l[54])}]},height:"400px"}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p(e,r){const o={};r[0]&1&&(o.subtitle=(e[0].ring_metrik==="anteilig"?"Anteil an "+(e[0].kennzahl==="Anzahl"?"allen Ladepunkten":"der gesamten Ladeleistung"):e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+e[0].datenstand.label),r[2]&16384&&(o.$$scope={dirty:r,ctx:e}),n.$set(o);const u={};r[0]&65&&(u.config={animation:!1,backgroundColor:"transparent",tooltip:{trigger:"item",formatter:e[52]},legend:{bottom:0},color:["#4e79a7","#f28e2b","#e15759","#bab0ac"],series:[{type:"pie",radius:["40%","68%"],center:["50%","48%"],avoidLabelOverlap:!0,itemStyle:{borderColor:"#fff",borderWidth:2},label:{formatter:e[53]},data:[...e[6]].map(e[54])}]}),t.$set(u)},i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function tn(l){let n,a,t,s,e,r;return n=new Te({props:{valueLabel:"Deutschland",value:"Deutschland"}}),t=new Te({props:{valueLabel:"Bundesland",value:"Bundesland"}}),e=new Te({props:{valueLabel:"Kreis",value:"Kreis",default:!0}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment),s=L(),w(e.$$.fragment)},l(o){$(n.$$.fragment,o),a=v(o),$(t.$$.fragment,o),s=v(o),$(e.$$.fragment,o)},m(o,u){c(n,o,u),p(o,a,u),c(t,o,u),p(o,s,u),c(e,o,u),r=!0},p:Se,i(o){r||(f(n.$$.fragment,o),f(t.$$.fragment,o),f(e.$$.fragment,o),r=!0)},o(o){k(n.$$.fragment,o),k(t.$$.fragment,o),k(e.$$.fragment,o),r=!1},d(o){o&&(m(a),m(s)),b(n,o),b(t,o),b(e,o)}}}function nn(l){let n,a,t,s;return n=new Te({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new Te({props:{valueLabel:"je 10.000 Einwohner",value:"je 10.000 Einwohner"}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p:Se,i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function an(l){let n,a,t,s;return n=new Pe({props:{name:"karte_ebene",$$slots:{default:[tn]},$$scope:{ctx:l}}}),t=new Pe({props:{name:"karte_bezug",$$slots:{default:[nn]},$$scope:{ctx:l}}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p(e,r){const o={};r[2]&16384&&(o.$$scope={dirty:r,ctx:e}),n.$set(o);const u={};r[2]&16384&&(u.$$scope={dirty:r,ctx:e}),t.$set(u)},i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function rn(l){let n,a,t,s;return n=new Ye({props:{title:(l[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung")+" "+(l[0].karte_ebene==="Kreis"?"je Kreis":l[0].karte_ebene==="Bundesland"?"je Bundesland":"in Deutschland"),subtitle:(l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW":(l[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung in kW")+" je 10.000 Einwohner")+" · "+l[0].ladepunktart+" · "+l[0].datenstand.label,$$slots:{default:[an]},$$scope:{ctx:l}}}),t=new Ft({props:{geo:l[0].karte_ebene==="Bundesland"?"laender":l[0].karte_ebene==="Deutschland"?"deutschland":"kreise",rows:[...l[7]],stellen:l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?0:1:l[0].kennzahl==="Anzahl"?1:0,zahl:l[55],einheit:l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?"Ladepunkte":"MW":(l[0].kennzahl==="Anzahl"?"Ladepunkte":"kW")+" je 10.000 Einwohner",height:400}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p(e,r){const o={};r[0]&1&&(o.title=(e[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung")+" "+(e[0].karte_ebene==="Kreis"?"je Kreis":e[0].karte_ebene==="Bundesland"?"je Bundesland":"in Deutschland")),r[0]&1&&(o.subtitle=(e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW":(e[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung in kW")+" je 10.000 Einwohner")+" · "+e[0].ladepunktart+" · "+e[0].datenstand.label),r[2]&16384&&(o.$$scope={dirty:r,ctx:e}),n.$set(o);const u={};r[0]&1&&(u.geo=e[0].karte_ebene==="Bundesland"?"laender":e[0].karte_ebene==="Deutschland"?"deutschland":"kreise"),r[0]&128&&(u.rows=[...e[7]]),r[0]&1&&(u.stellen=e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?0:1:e[0].kennzahl==="Anzahl"?1:0),r[0]&1&&(u.zahl=e[55]),r[0]&1&&(u.einheit=e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?"Ladepunkte":"MW":(e[0].kennzahl==="Anzahl"?"Ladepunkte":"kW")+" je 10.000 Einwohner"),t.$set(u)},i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function ln(l){let n,a,t,s;return n=new Te({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new Te({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p:Se,i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function sn(l){let n,a;return n=new Pe({props:{name:"betreiber_metrik",$$slots:{default:[ln]},$$scope:{ctx:l}}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function ft(l){let n,a,t,s,e,r;return{c(){n=E("button"),a=Ce("Auswahl "),t=Ce(l[10]),s=Ce(" aufheben – alle Betreiber zeigen"),this.h()},l(o){n=y(o,"BUTTON",{class:!0});var u=ce(n);a=Re(u,"Auswahl "),t=Re(u,l[10]),s=Re(u," aufheben – alle Betreiber zeigen"),u.forEach(m),this.h()},h(){C(n,"class","text-xs text-primary hover:underline")},m(o,u){p(o,n,u),S(n,a),S(n,t),S(n,s),e||(r=St(n,"click",l[57]),e=!0)},p(o,u){u[0]&1024&&Et(t,o[10])},d(o){o&&m(n),e=!1,r()}}}function un(l){let n,a,t,s,e,r;n=new Ye({props:{title:"Top 10 Betreiber"+(l[10]?" bei "+l[10]:""),subtitle:(l[0].betreiber_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+(l[10]?" des Datenanbieters":" aller Betreiber"):l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].ladepunktart,$$slots:{default:[sn]},$$scope:{ctx:l}}}),t=new bt({props:{rows:[...l[9]].filter(l[56]),format:l[11](l[0].kennzahl,l[0].betreiber_metrik),color:"#4e79a7",height:300}});let o=l[10]&&ft(l);return{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment),s=L(),o&&o.c(),e=Ne()},l(u){$(n.$$.fragment,u),a=v(u),$(t.$$.fragment,u),s=v(u),o&&o.l(u),e=Ne()},m(u,i){c(n,u,i),p(u,a,i),c(t,u,i),p(u,s,i),o&&o.m(u,i),p(u,e,i),r=!0},p(u,i){const D={};i[0]&1024&&(D.title="Top 10 Betreiber"+(u[10]?" bei "+u[10]:"")),i[0]&1025&&(D.subtitle=(u[0].betreiber_metrik==="anteilig"?"Anteil an "+(u[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+(u[10]?" des Datenanbieters":" aller Betreiber"):u[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+u[0].ladepunktart),i[2]&16384&&(D.$$scope={dirty:i,ctx:u}),n.$set(D);const M={};i[0]&1537&&(M.rows=[...u[9]].filter(u[56])),i[0]&1&&(M.format=u[11](u[0].kennzahl,u[0].betreiber_metrik)),t.$set(M),u[10]?o?o.p(u,i):(o=ft(u),o.c(),o.m(e.parentNode,e)):o&&(o.d(1),o=null)},i(u){r||(f(n.$$.fragment,u),f(t.$$.fragment,u),r=!0)},o(u){k(n.$$.fragment,u),k(t.$$.fragment,u),r=!1},d(u){u&&(m(a),m(s),m(e)),b(n,u),b(t,u),o&&o.d(u)}}}function dn(l){let n,a,t,s;return n=new Te({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new Te({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p:Se,i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function on(l){let n,a;return n=new Pe({props:{name:"anbieter_metrik",$$slots:{default:[dn]},$$scope:{ctx:l}}}),{c(){w(n.$$.fragment)},l(t){$(n.$$.fragment,t)},m(t,s){c(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(f(n.$$.fragment,t),a=!0)},o(t){k(n.$$.fragment,t),a=!1},d(t){b(n,t)}}}function mn(l){let n,a,t,s;return n=new Ye({props:{title:"Top 10 Datenanbieter",subtitle:(l[0].anbieter_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+" aller Datenanbieter":l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].ladepunktart+" · Balken anklicken: Betreiber dieses Anbieters",$$slots:{default:[on]},$$scope:{ctx:l}}}),t=new bt({props:{rows:[...l[9]].filter(l[58]),format:l[11](l[0].kennzahl,l[0].anbieter_metrik),color:"#76b7b2",selected:l[10],onClick:l[12],height:300}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment)},l(e){$(n.$$.fragment,e),a=v(e),$(t.$$.fragment,e)},m(e,r){c(n,e,r),p(e,a,r),c(t,e,r),s=!0},p(e,r){const o={};r[0]&1&&(o.subtitle=(e[0].anbieter_metrik==="anteilig"?"Anteil an "+(e[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+" aller Datenanbieter":e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+e[0].ladepunktart+" · Balken anklicken: Betreiber dieses Anbieters"),r[2]&16384&&(o.$$scope={dirty:r,ctx:e}),n.$set(o);const u={};r[0]&513&&(u.rows=[...e[9]].filter(e[58])),r[0]&1&&(u.format=e[11](e[0].kennzahl,e[0].anbieter_metrik)),r[0]&1024&&(u.selected=e[10]),t.$set(u)},i(e){s||(f(n.$$.fragment,e),f(t.$$.fragment,e),s=!0)},o(e){k(n.$$.fragment,e),k(t.$$.fragment,e),s=!1},d(e){e&&m(a),b(n,e),b(t,e)}}}function fn(l){let n,a,t,s,e,r,o,u;return n=new Ve({props:{$$slots:{default:[en]},$$scope:{ctx:l}}}),t=new Ve({props:{$$slots:{default:[rn]},$$scope:{ctx:l}}}),e=new Ve({props:{$$slots:{default:[un]},$$scope:{ctx:l}}}),o=new Ve({props:{$$slots:{default:[mn]},$$scope:{ctx:l}}}),{c(){w(n.$$.fragment),a=L(),w(t.$$.fragment),s=L(),w(e.$$.fragment),r=L(),w(o.$$.fragment)},l(i){$(n.$$.fragment,i),a=v(i),$(t.$$.fragment,i),s=v(i),$(e.$$.fragment,i),r=v(i),$(o.$$.fragment,i)},m(i,D){c(n,i,D),p(i,a,D),c(t,i,D),p(i,s,D),c(e,i,D),p(i,r,D),c(o,i,D),u=!0},p(i,D){const M={};D[0]&65|D[2]&16384&&(M.$$scope={dirty:D,ctx:i}),n.$set(M);const j={};D[0]&129|D[2]&16384&&(j.$$scope={dirty:D,ctx:i}),t.$set(j);const A={};D[0]&1537|D[2]&16384&&(A.$$scope={dirty:D,ctx:i}),e.$set(A);const x={};D[0]&1537|D[2]&16384&&(x.$$scope={dirty:D,ctx:i}),o.$set(x)},i(i){u||(f(n.$$.fragment,i),f(t.$$.fragment,i),f(e.$$.fragment,i),f(o.$$.fragment,i),u=!0)},o(i){k(n.$$.fragment,i),k(t.$$.fragment,i),k(e.$$.fragment,i),k(o.$$.fragment,i),u=!1},d(i){i&&(m(a),m(s),m(r)),b(n,i),b(t,i),b(e,i),b(o,i)}}}function hn(l){let n,a,t,s,e,r,o='<span class="font-semibold">Ladepunkte</span> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./status">Status</a> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./ladevorgaenge">Ladevorgänge</a> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./daten-vollstaendigkeit">Daten-Vollständigkeit</a>',u,i,D=`Ladeinfrastruktur in Deutschland nach den AFIR-Daten der Betreiber: Ladepunkte, Ladestationen und Ladestandorte mit Nennleistung, Region und Betreiber.
Quelle: Mobilithek, die Plattform des Bundes für Mobilitätsdaten; die Betreiber melden dort nach der EU-Verordnung AFIR.
Zeitraum: Bestand je Monatsende ab November 2026, Status und Ladevorgänge je Monat ab Dezember 2026.
Dargestellt mit Evidence, veröffentlicht auf GitHub Pages.`,M,j,A,x,P,V,z,se,O,ee,$e,te,ie,he,Z,ke,R,Me,ne,ue="Ladepunktart-Filter",ve,pe,ye="Monat",_e,we,ae="Karte",re,ze,je="Karte je 10.000 Einwohner",Le,Q,ge,_,T="Grenzen",Ee,de,Ae="Daten",le,Y,oe,be=typeof B<"u"&&B.title&&B.hide_title!==!0&&Jt();function xe(d,h){return typeof B<"u"&&B.title?Ut:Gt}let me=xe()(l),X=typeof B=="object"&&Ht(),F=l[1]&&at(l),N=l[2]&&rt(l),J=l[3]&&lt(l),G=l[4]&&st(l);V=new Bt({props:{tips:qt,$$slots:{default:[Yt]},$$scope:{ctx:l}}});let K=l[5]&&it(l);O=new nt({props:{cols:"6",class:"mb-6",$$slots:{default:[Qt]},$$scope:{ctx:l}}});let I=l[6]&&ut(l),W=l[7]&&dt(l),U=l[8]&&ot(l),H=l[9]&&mt(l);return Z=new nt({props:{cols:"2",$$slots:{default:[fn]},$$scope:{ctx:l}}}),Q=new We({props:{data:l[8],column:"txt"}}),Y=new We({props:{data:l[4],column:"txt"}}),{c(){be&&be.c(),n=L(),me.c(),a=E("meta"),t=E("meta"),X&&X.c(),s=Ne(),e=L(),r=E("nav"),r.innerHTML=o,u=L(),i=E("p"),i.textContent=D,M=L(),F&&F.c(),j=L(),N&&N.c(),A=L(),J&&J.c(),x=L(),G&&G.c(),P=L(),w(V.$$.fragment),z=L(),K&&K.c(),se=L(),w(O.$$.fragment),ee=L(),I&&I.c(),$e=L(),W&&W.c(),te=L(),U&&U.c(),ie=L(),H&&H.c(),he=L(),w(Z.$$.fragment),ke=L(),R=E("p"),Me=Ce(`NLP bis 22 kW, SLP über 22 bis 149 kW, HPC ab 150 kW (nach Nennleistung des Ladepunkts), unbekannt = ohne Leistungsangabe (nur im Ring bei Anzahl).
Ladeleistung = Summe der Nennleistung der Ladepunkte (höchste Leistung je Ladepunkt laut Stammdaten); teilen sich Ladepunkte die Leistung ihrer Ladestation, ist die tatsächlich gleichzeitig verfügbare Leistung geringer.
Ladeleistung lt. Ladestationen = Summe der von den Ladestationen gemeldeten Gesamtleistung, ungeprüft (auch unplausible Angaben); ohne Angabe der Station zählt die Leistung ihrer Ladepunkte. Immer für alle Ladepunkte, der Filter Ladepunktart wirkt darauf nicht.
`),ne=E("strong"),ne.textContent=ue,ve=Ce(`: KPIs, Karte und Ranglisten zeigen nur Ladepunkte dieser Art; bei anteilig den Anteil an allen.
Schalter absolut/anteilig oben rechts gelten nur für das jeweilige Visual.
Ladestationen und Ladestandorte mit mindestens einem Ladepunkt der Art, laut Stammquelle des Ladepunkts.
Datenanbieter = Angebot der Mobilithek, aus dem die Stammdaten des Ladepunkts stammen (jeder Ladepunkt zählt einmal).
`),pe=E("strong"),pe.textContent=ye,_e=Ce(`: Bestand am Monatsende.
`),we=E("strong"),we.textContent=ae,re=Ce(`: Farbstufen nach Quintilen (je Stufe etwa ein Fünftel der Kreise bzw. Bundesländer); Bundesländer und Deutschland als Summe der Kreise, ohne Ladepunkte ohne Koordinaten.
`),ze=E("strong"),ze.textContent=je,Le=Ce(": Bevölkerung am "),w(Q.$$.fragment),ge=Ce(` laut Eurostat (demo_r_pjanaggr3, Fortschreibung der statistischen Ämter des Bundes und der Länder).
`),_=E("strong"),_.textContent=T,Ee=Ce(": © EuroGeographics. "),de=E("strong"),de.textContent=Ae,le=Ce(": Mobilithek, Stand "),w(Y.$$.fragment),this.h()},l(d){be&&be.l(d),n=v(d);const h=Lt("svelte-2igo1p",document.head);me.l(h),a=y(h,"META",{name:!0,content:!0}),t=y(h,"META",{name:!0,content:!0}),X&&X.l(h),s=Ne(),h.forEach(m),e=v(d),r=y(d,"NAV",{class:!0,"data-svelte-h":!0}),De(r)!=="svelte-9tdm0l"&&(r.innerHTML=o),u=v(d),i=y(d,"P",{class:!0,"data-svelte-h":!0}),De(i)!=="svelte-1njidx0"&&(i.textContent=D),M=v(d),F&&F.l(d),j=v(d),N&&N.l(d),A=v(d),J&&J.l(d),x=v(d),G&&G.l(d),P=v(d),$(V.$$.fragment,d),z=v(d),K&&K.l(d),se=v(d),$(O.$$.fragment,d),ee=v(d),I&&I.l(d),$e=v(d),W&&W.l(d),te=v(d),U&&U.l(d),ie=v(d),H&&H.l(d),he=v(d),$(Z.$$.fragment,d),ke=v(d),R=y(d,"P",{class:!0});var q=ce(R);Me=Re(q,`NLP bis 22 kW, SLP über 22 bis 149 kW, HPC ab 150 kW (nach Nennleistung des Ladepunkts), unbekannt = ohne Leistungsangabe (nur im Ring bei Anzahl).
Ladeleistung = Summe der Nennleistung der Ladepunkte (höchste Leistung je Ladepunkt laut Stammdaten); teilen sich Ladepunkte die Leistung ihrer Ladestation, ist die tatsächlich gleichzeitig verfügbare Leistung geringer.
Ladeleistung lt. Ladestationen = Summe der von den Ladestationen gemeldeten Gesamtleistung, ungeprüft (auch unplausible Angaben); ohne Angabe der Station zählt die Leistung ihrer Ladepunkte. Immer für alle Ladepunkte, der Filter Ladepunktart wirkt darauf nicht.
`),ne=y(q,"STRONG",{"data-svelte-h":!0}),De(ne)!=="svelte-1khy0rs"&&(ne.textContent=ue),ve=Re(q,`: KPIs, Karte und Ranglisten zeigen nur Ladepunkte dieser Art; bei anteilig den Anteil an allen.
Schalter absolut/anteilig oben rechts gelten nur für das jeweilige Visual.
Ladestationen und Ladestandorte mit mindestens einem Ladepunkt der Art, laut Stammquelle des Ladepunkts.
Datenanbieter = Angebot der Mobilithek, aus dem die Stammdaten des Ladepunkts stammen (jeder Ladepunkt zählt einmal).
`),pe=y(q,"STRONG",{"data-svelte-h":!0}),De(pe)!=="svelte-1u8yde3"&&(pe.textContent=ye),_e=Re(q,`: Bestand am Monatsende.
`),we=y(q,"STRONG",{"data-svelte-h":!0}),De(we)!=="svelte-husrzl"&&(we.textContent=ae),re=Re(q,`: Farbstufen nach Quintilen (je Stufe etwa ein Fünftel der Kreise bzw. Bundesländer); Bundesländer und Deutschland als Summe der Kreise, ohne Ladepunkte ohne Koordinaten.
`),ze=y(q,"STRONG",{"data-svelte-h":!0}),De(ze)!=="svelte-l9n6hg"&&(ze.textContent=je),Le=Re(q,": Bevölkerung am "),$(Q.$$.fragment,q),ge=Re(q,` laut Eurostat (demo_r_pjanaggr3, Fortschreibung der statistischen Ämter des Bundes und der Länder).
`),_=y(q,"STRONG",{"data-svelte-h":!0}),De(_)!=="svelte-195t9n"&&(_.textContent=T),Ee=Re(q,": © EuroGeographics. "),de=y(q,"STRONG",{"data-svelte-h":!0}),De(de)!=="svelte-1a8l984"&&(de.textContent=Ae),le=Re(q,": Mobilithek, Stand "),$(Y.$$.fragment,q),q.forEach(m),this.h()},h(){C(a,"name","twitter:card"),C(a,"content","summary_large_image"),C(t,"name","twitter:site"),C(t,"content","@evidence_dev"),C(r,"class","flex gap-6 text-sm mb-4 border-b border-base-300 pb-2"),C(i,"class","text-sm text-base-content-muted mb-2"),C(R,"class","text-xs text-base-content-muted mt-4")},m(d,h){be&&be.m(d,h),p(d,n,h),me.m(document.head,null),S(document.head,a),S(document.head,t),X&&X.m(document.head,null),S(document.head,s),p(d,e,h),p(d,r,h),p(d,u,h),p(d,i,h),p(d,M,h),F&&F.m(d,h),p(d,j,h),N&&N.m(d,h),p(d,A,h),J&&J.m(d,h),p(d,x,h),G&&G.m(d,h),p(d,P,h),c(V,d,h),p(d,z,h),K&&K.m(d,h),p(d,se,h),c(O,d,h),p(d,ee,h),I&&I.m(d,h),p(d,$e,h),W&&W.m(d,h),p(d,te,h),U&&U.m(d,h),p(d,ie,h),H&&H.m(d,h),p(d,he,h),c(Z,d,h),p(d,ke,h),p(d,R,h),S(R,Me),S(R,ne),S(R,ve),S(R,pe),S(R,_e),S(R,we),S(R,re),S(R,ze),S(R,Le),c(Q,R,null),S(R,ge),S(R,_),S(R,Ee),S(R,de),S(R,le),c(Y,R,null),oe=!0},p(d,h){typeof B<"u"&&B.title&&B.hide_title!==!0&&be.p(d,h),me.p(d,h),typeof B=="object"&&X.p(d,h),d[1]?F?(F.p(d,h),h[0]&2&&f(F,1)):(F=at(d),F.c(),f(F,1),F.m(j.parentNode,j)):F&&(Ke(),k(F,1,1,()=>{F=null}),Be()),d[2]?N?(N.p(d,h),h[0]&4&&f(N,1)):(N=rt(d),N.c(),f(N,1),N.m(A.parentNode,A)):N&&(Ke(),k(N,1,1,()=>{N=null}),Be()),d[3]?J?(J.p(d,h),h[0]&8&&f(J,1)):(J=lt(d),J.c(),f(J,1),J.m(x.parentNode,x)):J&&(Ke(),k(J,1,1,()=>{J=null}),Be()),d[4]?G?(G.p(d,h),h[0]&16&&f(G,1)):(G=st(d),G.c(),f(G,1),G.m(P.parentNode,P)):G&&(Ke(),k(G,1,1,()=>{G=null}),Be());const q={};h[0]&14|h[2]&16384&&(q.$$scope={dirty:h,ctx:d}),V.$set(q),d[5]?K?(K.p(d,h),h[0]&32&&f(K,1)):(K=it(d),K.c(),f(K,1),K.m(se.parentNode,se)):K&&(Ke(),k(K,1,1,()=>{K=null}),Be());const Ge={};h[0]&32|h[2]&16384&&(Ge.$$scope={dirty:h,ctx:d}),O.$set(Ge),d[6]?I?(I.p(d,h),h[0]&64&&f(I,1)):(I=ut(d),I.c(),f(I,1),I.m($e.parentNode,$e)):I&&(Ke(),k(I,1,1,()=>{I=null}),Be()),d[7]?W?(W.p(d,h),h[0]&128&&f(W,1)):(W=dt(d),W.c(),f(W,1),W.m(te.parentNode,te)):W&&(Ke(),k(W,1,1,()=>{W=null}),Be()),d[8]?U?(U.p(d,h),h[0]&256&&f(U,1)):(U=ot(d),U.c(),f(U,1),U.m(ie.parentNode,ie)):U&&(Ke(),k(U,1,1,()=>{U=null}),Be()),d[9]?H?(H.p(d,h),h[0]&512&&f(H,1)):(H=mt(d),H.c(),f(H,1),H.m(he.parentNode,he)):H&&(Ke(),k(H,1,1,()=>{H=null}),Be());const Ue={};h[0]&1729|h[2]&16384&&(Ue.$$scope={dirty:h,ctx:d}),Z.$set(Ue);const He={};h[0]&256&&(He.data=d[8]),Q.$set(He);const Oe={};h[0]&16&&(Oe.data=d[4]),Y.$set(Oe)},i(d){oe||(f(F),f(N),f(J),f(G),f(V.$$.fragment,d),f(K),f(O.$$.fragment,d),f(I),f(W),f(U),f(H),f(Z.$$.fragment,d),f(Q.$$.fragment,d),f(Y.$$.fragment,d),oe=!0)},o(d){k(F),k(N),k(J),k(G),k(V.$$.fragment,d),k(K),k(O.$$.fragment,d),k(I),k(W),k(U),k(H),k(Z.$$.fragment,d),k(Q.$$.fragment,d),k(Y.$$.fragment,d),oe=!1},d(d){d&&(m(n),m(e),m(r),m(u),m(i),m(M),m(j),m(A),m(x),m(P),m(z),m(se),m(ee),m($e),m(te),m(ie),m(he),m(ke),m(R)),be&&be.d(d),me.d(d),m(a),m(t),X&&X.d(d),m(s),F&&F.d(d),N&&N.d(d),J&&J.d(d),G&&G.d(d),b(V,d),K&&K.d(d),b(O,d),I&&I.d(d),W&&W.d(d),U&&U.d(d),H&&H.d(d),b(Z,d),b(Q),b(Y)}}}const B={title:"Ladepunkte"};function kn(l,n,a){let t,s;Xe(l,Wt,g=>a(51,t=g)),Xe(l,tt,g=>a(63,s=g));let{data:e}=n,{data:r={},customFormattingSettings:o,__db:u,inputs:i}=e;Dt(tt,s="6666cd76f96956469e7be39d750cc7d9",s);let D=At(jt(i));pt(D.subscribe(g=>a(0,i=g))),yt(Tt,{getCustomFormats:()=>o.customFormats||[]});const M=(g,Qe)=>xt(u.query,g,{query_name:Qe});Rt(M),t.params,kt(()=>!0);let j={initialData:void 0,initialError:void 0},A=fe`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
-- intern bleibt der Wert datenstand ('aktuell' bzw. 'MM-JJJJ')
with d as (
  select datenstand, any_value(datenstand_sort) as datenstand_sort, max(stand) as stand,
         case when datenstand = 'aktuell' then cast(max(stand) as date)
              else strptime('01-' || datenstand, '%d-%m-%Y')::date end as tag
  from mobilithek.v_ladepunkt
  group by datenstand
)
select datenstand, datenstand_sort,
       case month(tag)
         when 1 then 'Januar' when 2 then 'Februar' when 3 then 'März' when 4 then 'April' when 5 then 'Mai'
         when 6 then 'Juni' when 7 then 'Juli' when 8 then 'August' when 9 then 'September' when 10 then 'Oktober'
         when 11 then 'November' else 'Dezember' end || ' ' || year(tag)
       || case when datenstand = 'aktuell' then ' (bis ' || strftime(tag, '%d.%m.') || ')' else '' end as datenstand_txt
from d
order by datenstand_sort`,x=`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
-- intern bleibt der Wert datenstand ('aktuell' bzw. 'MM-JJJJ')
with d as (
  select datenstand, any_value(datenstand_sort) as datenstand_sort, max(stand) as stand,
         case when datenstand = 'aktuell' then cast(max(stand) as date)
              else strptime('01-' || datenstand, '%d-%m-%Y')::date end as tag
  from mobilithek.v_ladepunkt
  group by datenstand
)
select datenstand, datenstand_sort,
       case month(tag)
         when 1 then 'Januar' when 2 then 'Februar' when 3 then 'März' when 4 then 'April' when 5 then 'Mai'
         when 6 then 'Juni' when 7 then 'Juli' when 8 then 'August' when 9 then 'September' when 10 then 'Oktober'
         when 11 then 'November' else 'Dezember' end || ' ' || year(tag)
       || case when datenstand = 'aktuell' then ' (bis ' || strftime(tag, '%d.%m.') || ')' else '' end as datenstand_txt
from d
order by datenstand_sort`;r.opt_datenstand_data&&(r.opt_datenstand_data instanceof Error?j.initialError=r.opt_datenstand_data:j.initialData=r.opt_datenstand_data,r.opt_datenstand_columns&&(j.knownColumns=r.opt_datenstand_columns));let P,V=!1;const z=Ie.createReactive({callback:g=>{a(1,P=g)},execFn:M},{id:"opt_datenstand",...j});z(x,{noResolve:A,...j}),globalThis[Symbol.for("opt_datenstand")]={get value(){return P}};let se={initialData:void 0,initialError:void 0},O=fe`select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort`,ee="select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort";r.opt_ladepunktart_data&&(r.opt_ladepunktart_data instanceof Error?se.initialError=r.opt_ladepunktart_data:se.initialData=r.opt_ladepunktart_data,r.opt_ladepunktart_columns&&(se.knownColumns=r.opt_ladepunktart_columns));let $e,te=!1;const ie=Ie.createReactive({callback:g=>{a(2,$e=g)},execFn:M},{id:"opt_ladepunktart",...se});ie(ee,{noResolve:O,...se}),globalThis[Symbol.for("opt_ladepunktart")]={get value(){return $e}};let he={initialData:void 0,initialError:void 0},Z=fe`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`,ke=`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`;r.opt_kennzahl_data&&(r.opt_kennzahl_data instanceof Error?he.initialError=r.opt_kennzahl_data:he.initialData=r.opt_kennzahl_data,r.opt_kennzahl_columns&&(he.knownColumns=r.opt_kennzahl_columns));let R,Me=!1;const ne=Ie.createReactive({callback:g=>{a(3,R=g)},execFn:M},{id:"opt_kennzahl",...he});ne(ke,{noResolve:Z,...he}),globalThis[Symbol.for("opt_kennzahl")]={get value(){return R}};let ue={initialData:void 0,initialError:void 0},ve=fe`select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt`,pe="select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt";r.stand_data&&(r.stand_data instanceof Error?ue.initialError=r.stand_data:ue.initialData=r.stand_data,r.stand_columns&&(ue.knownColumns=r.stand_columns));let ye,_e=!1;const we=Ie.createReactive({callback:g=>{a(4,ye=g)},execFn:M},{id:"stand",...ue});we(pe,{noResolve:ve,...ue}),globalThis[Symbol.for("stand")]={get value(){return ye}};let ae={initialData:void 0,initialError:void 0},re=fe`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
)
select
    max(case when kennzahl = 'Ladepunkte'    then txt end) as ladepunkte,
    max(case when kennzahl = 'Ladestationen' then txt end) as ladestationen,
    max(case when kennzahl = 'Ladestandorte' then txt end) as ladestandorte,
    max(case when kennzahl = 'Ladeleistung'  then txt end) as leistung,
    max(case when kennzahl = 'Ladeleistung je Ladepunkt' then txt end) as je_lp,
    max(case when kennzahl = 'Ladeleistung stationsbasiert' then txt end) as station
from (
    select kennzahl,
           case when kennzahl in ('Ladeleistung', 'Ladeleistung stationsbasiert') then translate(format('{:,.0f}', wert / 1000), ',.', '.,') || ' MW'
                when kennzahl = 'Ladeleistung je Ladepunkt' then translate(format('{:,.1f}', wert), ',.', '.,') || ' kW'
                else translate(format('{:,.0f}', wert), ',.', '.,') end as txt
    from k
    where metrik = 'absolut'
)`,ze=`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
)
select
    max(case when kennzahl = 'Ladepunkte'    then txt end) as ladepunkte,
    max(case when kennzahl = 'Ladestationen' then txt end) as ladestationen,
    max(case when kennzahl = 'Ladestandorte' then txt end) as ladestandorte,
    max(case when kennzahl = 'Ladeleistung'  then txt end) as leistung,
    max(case when kennzahl = 'Ladeleistung je Ladepunkt' then txt end) as je_lp,
    max(case when kennzahl = 'Ladeleistung stationsbasiert' then txt end) as station
from (
    select kennzahl,
           case when kennzahl in ('Ladeleistung', 'Ladeleistung stationsbasiert') then translate(format('{:,.0f}', wert / 1000), ',.', '.,') || ' MW'
                when kennzahl = 'Ladeleistung je Ladepunkt' then translate(format('{:,.1f}', wert), ',.', '.,') || ' kW'
                else translate(format('{:,.0f}', wert), ',.', '.,') end as txt
    from k
    where metrik = 'absolut'
)`;r.kpi_text_data&&(r.kpi_text_data instanceof Error?ae.initialError=r.kpi_text_data:ae.initialData=r.kpi_text_data,r.kpi_text_columns&&(ae.knownColumns=r.kpi_text_columns));let je,Le=!1;const Q=Ie.createReactive({callback:g=>{a(5,je=g)},execFn:M},{id:"kpi_text",...ae});Q(ze,{noResolve:re,...ae}),globalThis[Symbol.for("kpi_text")]={get value(){return je}};let ge={initialData:void 0,initialError:void 0},_=fe`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${i.datenstand.value}'
  and kennzahl   = '${i.kennzahl}'
  and metrik     = '${i.ring_metrik}'
order by sort`,T=`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${i.datenstand.value}'
  and kennzahl   = '${i.kennzahl}'
  and metrik     = '${i.ring_metrik}'
order by sort`;r.ring_data&&(r.ring_data instanceof Error?ge.initialError=r.ring_data:ge.initialData=r.ring_data,r.ring_columns&&(ge.knownColumns=r.ring_columns));let Ee,de=!1;const Ae=Ie.createReactive({callback:g=>{a(6,Ee=g)},execFn:M},{id:"ring",...ge});Ae(T,{noResolve:_,...ge}),globalThis[Symbol.for("ring")]={get value(){return Ee}};let le={initialData:void 0,initialError:void 0},Y=fe`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
      and kennzahl     = '${i.kennzahl}'
      and metrik       = 'absolut'
),
g as (
    select 'Kreis' as ebene, kreis_id as id, kreis as name, sum(wert) as wert, sum(einwohner) as ew from k group by all
    union all
    select 'Bundesland', substr(kreis_id, 1, 3), bundesland, sum(wert), sum(einwohner) from k group by all
    union all
    select 'Deutschland', 'DE', 'Deutschland', sum(wert), sum(einwohner) from k
)
select id, name,
       case when '${i.karte_bezug}' = 'absolut'
            then case when '${i.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${i.karte_ebene}'
order by id`,oe=`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
      and kennzahl     = '${i.kennzahl}'
      and metrik       = 'absolut'
),
g as (
    select 'Kreis' as ebene, kreis_id as id, kreis as name, sum(wert) as wert, sum(einwohner) as ew from k group by all
    union all
    select 'Bundesland', substr(kreis_id, 1, 3), bundesland, sum(wert), sum(einwohner) from k group by all
    union all
    select 'Deutschland', 'DE', 'Deutschland', sum(wert), sum(einwohner) from k
)
select id, name,
       case when '${i.karte_bezug}' = 'absolut'
            then case when '${i.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${i.karte_ebene}'
order by id`;r.karte_data&&(r.karte_data instanceof Error?le.initialError=r.karte_data:le.initialData=r.karte_data,r.karte_columns&&(le.knownColumns=r.karte_columns));let be,xe=!1;const qe=Ie.createReactive({callback:g=>{a(7,be=g)},execFn:M},{id:"karte",...le});qe(oe,{noResolve:Y,...le}),globalThis[Symbol.for("karte")]={get value(){return be}};let me={initialData:void 0,initialError:void 0},X=fe`select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis`,F="select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis";r.einwohner_stand_data&&(r.einwohner_stand_data instanceof Error?me.initialError=r.einwohner_stand_data:me.initialData=r.einwohner_stand_data,r.einwohner_stand_columns&&(me.knownColumns=r.einwohner_stand_columns));let N,J=!1;const G=Ie.createReactive({callback:g=>{a(8,N=g)},execFn:M},{id:"einwohner_stand",...me});G(F,{noResolve:X,...me}),globalThis[Symbol.for("einwohner_stand")]={get value(){return N}};let K={initialData:void 0,initialError:void 0},I=fe`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${i.datenstand.value}'
  and ladepunktart = '${i.ladepunktart}'
  and kennzahl     = '${i.kennzahl}'
order by gruppe, datenanbieter, rang`,W=`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${i.datenstand.value}'
  and ladepunktart = '${i.ladepunktart}'
  and kennzahl     = '${i.kennzahl}'
order by gruppe, datenanbieter, rang`;r.rang_data&&(r.rang_data instanceof Error?K.initialError=r.rang_data:K.initialData=r.rang_data,r.rang_columns&&(K.knownColumns=r.rang_columns));let U,H=!1;const d=Ie.createReactive({callback:g=>{a(9,U=g)},execFn:M},{id:"rang",...K});d(W,{noResolve:I,...K}),globalThis[Symbol.for("rang")]={get value(){return U}};const h=(g,Qe)=>Qe==="anteilig"?Je=>Je.toLocaleString("de-DE",{maximumFractionDigits:1})+" %":g==="Ladeleistung"?Je=>Math.round(Je/1e3).toLocaleString("de-DE")+" MW":Je=>Math.round(Je).toLocaleString("de-DE");let q=null;const Ge=g=>a(10,q=g),Ue=g=>g.name+": "+h(i.kennzahl,i.ring_metrik)(g.value),He=g=>g.name+`
`+h(i.kennzahl,i.ring_metrik)(g.value),Oe=g=>({...g,itemStyle:{opacity:i.ladepunktart==="Gesamt"||i.ladepunktart===g.name?1:.3}}),ct=g=>g.toLocaleString("de-DE",i.karte_bezug==="absolut"?i.kennzahl==="Anzahl"?{maximumFractionDigits:0}:{maximumFractionDigits:1}:i.kennzahl==="Anzahl"?{minimumFractionDigits:1,maximumFractionDigits:1}:{maximumFractionDigits:0}),$t=g=>g.metrik===i.betreiber_metrik&&(q?g.gruppe==="Betreiber je Datenanbieter"&&g.datenanbieter===q:g.gruppe==="Betreiber"),wt=()=>a(10,q=null),zt=g=>g.metrik===i.anbieter_metrik&&g.gruppe==="Datenanbieter";return l.$$set=g=>{"data"in g&&a(13,e=g.data)},l.$$.update=()=>{l.$$.dirty[0]&8192&&a(14,{data:r={},customFormattingSettings:o,__db:u}=e,r),l.$$.dirty[0]&16384&&Ct.set(Object.keys(r).length>0),l.$$.dirty[1]&1048576&&t.params,l.$$.dirty[0]&491520&&(A||!V?A||(z(x,{noResolve:A,...j}),a(18,V=!0)):z(x,{noResolve:A})),l.$$.dirty[0]&7864320&&(O||!te?O||(ie(ee,{noResolve:O,...se}),a(22,te=!0)):ie(ee,{noResolve:O})),l.$$.dirty[0]&125829120&&(Z||!Me?Z||(ne(ke,{noResolve:Z,...he}),a(26,Me=!0)):ne(ke,{noResolve:Z})),l.$$.dirty[0]&2013265920&&(ve||!_e?ve||(we(pe,{noResolve:ve,...ue}),a(30,_e=!0)):we(pe,{noResolve:ve})),l.$$.dirty[0]&1&&a(32,re=fe`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
)
select
    max(case when kennzahl = 'Ladepunkte'    then txt end) as ladepunkte,
    max(case when kennzahl = 'Ladestationen' then txt end) as ladestationen,
    max(case when kennzahl = 'Ladestandorte' then txt end) as ladestandorte,
    max(case when kennzahl = 'Ladeleistung'  then txt end) as leistung,
    max(case when kennzahl = 'Ladeleistung je Ladepunkt' then txt end) as je_lp,
    max(case when kennzahl = 'Ladeleistung stationsbasiert' then txt end) as station
from (
    select kennzahl,
           case when kennzahl in ('Ladeleistung', 'Ladeleistung stationsbasiert') then translate(format('{:,.0f}', wert / 1000), ',.', '.,') || ' MW'
                when kennzahl = 'Ladeleistung je Ladepunkt' then translate(format('{:,.1f}', wert), ',.', '.,') || ' kW'
                else translate(format('{:,.0f}', wert), ',.', '.,') end as txt
    from k
    where metrik = 'absolut'
)`),l.$$.dirty[0]&1&&a(33,ze=`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
)
select
    max(case when kennzahl = 'Ladepunkte'    then txt end) as ladepunkte,
    max(case when kennzahl = 'Ladestationen' then txt end) as ladestationen,
    max(case when kennzahl = 'Ladestandorte' then txt end) as ladestandorte,
    max(case when kennzahl = 'Ladeleistung'  then txt end) as leistung,
    max(case when kennzahl = 'Ladeleistung je Ladepunkt' then txt end) as je_lp,
    max(case when kennzahl = 'Ladeleistung stationsbasiert' then txt end) as station
from (
    select kennzahl,
           case when kennzahl in ('Ladeleistung', 'Ladeleistung stationsbasiert') then translate(format('{:,.0f}', wert / 1000), ',.', '.,') || ' MW'
                when kennzahl = 'Ladeleistung je Ladepunkt' then translate(format('{:,.1f}', wert), ',.', '.,') || ' kW'
                else translate(format('{:,.0f}', wert), ',.', '.,') end as txt
    from k
    where metrik = 'absolut'
)`),l.$$.dirty[1]&15&&(re||!Le?re||(Q(ze,{noResolve:re,...ae}),a(34,Le=!0)):Q(ze,{noResolve:re})),l.$$.dirty[0]&1&&a(36,_=fe`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${i.datenstand.value}'
  and kennzahl   = '${i.kennzahl}'
  and metrik     = '${i.ring_metrik}'
order by sort`),l.$$.dirty[0]&1&&a(37,T=`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${i.datenstand.value}'
  and kennzahl   = '${i.kennzahl}'
  and metrik     = '${i.ring_metrik}'
order by sort`),l.$$.dirty[1]&240&&(_||!de?_||(Ae(T,{noResolve:_,...ge}),a(38,de=!0)):Ae(T,{noResolve:_})),l.$$.dirty[0]&1&&a(40,Y=fe`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
      and kennzahl     = '${i.kennzahl}'
      and metrik       = 'absolut'
),
g as (
    select 'Kreis' as ebene, kreis_id as id, kreis as name, sum(wert) as wert, sum(einwohner) as ew from k group by all
    union all
    select 'Bundesland', substr(kreis_id, 1, 3), bundesland, sum(wert), sum(einwohner) from k group by all
    union all
    select 'Deutschland', 'DE', 'Deutschland', sum(wert), sum(einwohner) from k
)
select id, name,
       case when '${i.karte_bezug}' = 'absolut'
            then case when '${i.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${i.karte_ebene}'
order by id`),l.$$.dirty[0]&1&&a(41,oe=`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${i.datenstand.value}'
      and ladepunktart = '${i.ladepunktart}'
      and kennzahl     = '${i.kennzahl}'
      and metrik       = 'absolut'
),
g as (
    select 'Kreis' as ebene, kreis_id as id, kreis as name, sum(wert) as wert, sum(einwohner) as ew from k group by all
    union all
    select 'Bundesland', substr(kreis_id, 1, 3), bundesland, sum(wert), sum(einwohner) from k group by all
    union all
    select 'Deutschland', 'DE', 'Deutschland', sum(wert), sum(einwohner) from k
)
select id, name,
       case when '${i.karte_bezug}' = 'absolut'
            then case when '${i.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${i.karte_ebene}'
order by id`),l.$$.dirty[1]&3840&&(Y||!xe?Y||(qe(oe,{noResolve:Y,...le}),a(42,xe=!0)):qe(oe,{noResolve:Y})),l.$$.dirty[1]&61440&&(X||!J?X||(G(F,{noResolve:X,...me}),a(46,J=!0)):G(F,{noResolve:X})),l.$$.dirty[0]&1&&a(48,I=fe`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${i.datenstand.value}'
  and ladepunktart = '${i.ladepunktart}'
  and kennzahl     = '${i.kennzahl}'
order by gruppe, datenanbieter, rang`),l.$$.dirty[0]&1&&a(49,W=`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${i.datenstand.value}'
  and ladepunktart = '${i.ladepunktart}'
  and kennzahl     = '${i.kennzahl}'
order by gruppe, datenanbieter, rang`),l.$$.dirty[1]&983040&&(I||!H?I||(d(W,{noResolve:I,...K}),a(50,H=!0)):d(W,{noResolve:I}))},a(16,A=fe`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
-- intern bleibt der Wert datenstand ('aktuell' bzw. 'MM-JJJJ')
with d as (
  select datenstand, any_value(datenstand_sort) as datenstand_sort, max(stand) as stand,
         case when datenstand = 'aktuell' then cast(max(stand) as date)
              else strptime('01-' || datenstand, '%d-%m-%Y')::date end as tag
  from mobilithek.v_ladepunkt
  group by datenstand
)
select datenstand, datenstand_sort,
       case month(tag)
         when 1 then 'Januar' when 2 then 'Februar' when 3 then 'März' when 4 then 'April' when 5 then 'Mai'
         when 6 then 'Juni' when 7 then 'Juli' when 8 then 'August' when 9 then 'September' when 10 then 'Oktober'
         when 11 then 'November' else 'Dezember' end || ' ' || year(tag)
       || case when datenstand = 'aktuell' then ' (bis ' || strftime(tag, '%d.%m.') || ')' else '' end as datenstand_txt
from d
order by datenstand_sort`),a(17,x=`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
-- intern bleibt der Wert datenstand ('aktuell' bzw. 'MM-JJJJ')
with d as (
  select datenstand, any_value(datenstand_sort) as datenstand_sort, max(stand) as stand,
         case when datenstand = 'aktuell' then cast(max(stand) as date)
              else strptime('01-' || datenstand, '%d-%m-%Y')::date end as tag
  from mobilithek.v_ladepunkt
  group by datenstand
)
select datenstand, datenstand_sort,
       case month(tag)
         when 1 then 'Januar' when 2 then 'Februar' when 3 then 'März' when 4 then 'April' when 5 then 'Mai'
         when 6 then 'Juni' when 7 then 'Juli' when 8 then 'August' when 9 then 'September' when 10 then 'Oktober'
         when 11 then 'November' else 'Dezember' end || ' ' || year(tag)
       || case when datenstand = 'aktuell' then ' (bis ' || strftime(tag, '%d.%m.') || ')' else '' end as datenstand_txt
from d
order by datenstand_sort`),a(20,O=fe`select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort`),a(21,ee="select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort"),a(24,Z=fe`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`),a(25,ke=`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`),a(28,ve=fe`select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt`),a(29,pe="select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt"),a(44,X=fe`select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis`),a(45,F="select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis"),[i,P,$e,R,ye,je,Ee,be,N,U,q,h,Ge,e,r,j,A,x,V,se,O,ee,te,he,Z,ke,Me,ue,ve,pe,_e,ae,re,ze,Le,ge,_,T,de,le,Y,oe,xe,me,X,F,J,K,I,W,H,t,Ue,He,Oe,ct,$t,wt,zt]}class Ln extends _t{constructor(n){super(),gt(this,n,kn,hn,ht,{data:13},null,[-1,-1,-1])}}export{Ln as component};
