import{s as dt,u as $e,d as m,F as Ve,i as _,e as B,j as me,m as I,r as ot,p as mt,G as vt,a as x,b as M,c as L,h as Lt,f as We,g as Ae,k as Ie,l as y,t as Te,n as Oe,o as yt,q as Dt,w as Et,B as St}from"../chunks/scheduler.DcBmII01.js";import{S as ft,i as ht,d as c,t as p,a as h,c as ze,m as $,b as w,e as z,g as ve}from"../chunks/index.DVPDpKJq.js";import{d as Mt,e as At,s as Kt,Q as Le,p as jt,a as Ye,r as Qe,C as Rt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CT8pyZoV.js";import{w as Bt}from"../chunks/entry.DOEVXIYP.js";import{h as le,p as It}from"../chunks/button.Dn0YjFM7.js";import{D as Tt,V as Ee,Q as ye,K as xe}from"../chunks/Kachel.Vni8QChv.js";import{B as Ke,G as Ze,K as Pe,E as Wt,a as Ft,b as we}from"../chunks/Karte.Bonvs_Tc.js";import{p as qt}from"../chunks/stores.DhfJhe2U.js";function Ct(l){let n;return{c(){n=I("div"),this.h()},l(a){n=B(a,"DIV",{style:!0}),me(n).forEach(m),this.h()},h(){Ve(n,"width","100%"),Ve(n,"height",l[0]+"px")},m(a,t){_(a,n,t),l[12](n)},p(a,[t]){t&1&&Ve(n,"height",a[0]+"px")},i:$e,o:$e,d(a){a&&m(n),l[12](null)}}}function xt(l,n,a){let t,s,{rows:e=[]}=n,{title:r=""}=n,{subtitle:d=""}=n,{format:o=v=>v.toLocaleString("de-DE")}=n,{color:u="#4e79a7"}=n,{selected:D=null}=n,{onClick:A=void 0}=n,{height:P=340}=n,E,K,U;ot(()=>{a(9,K=Mt(E,null,{renderer:"svg"})),K.setOption(s,!0),K.on("click",v=>{A&&A(v.name===D?null:v.name)}),U=new ResizeObserver(()=>K&&K.resize()),U.observe(E)}),mt(()=>{U&&U.disconnect(),K&&K.dispose()});function J(v){vt[v?"unshift":"push"](()=>{E=v,a(1,E)})}return l.$$set=v=>{"rows"in v&&a(2,e=v.rows),"title"in v&&a(3,r=v.title),"subtitle"in v&&a(4,d=v.subtitle),"format"in v&&a(5,o=v.format),"color"in v&&a(6,u=v.color),"selected"in v&&a(7,D=v.selected),"onClick"in v&&a(8,A=v.onClick),"height"in v&&a(0,P=v.height)},l.$$.update=()=>{l.$$.dirty&4&&a(11,t=[...e].reverse()),l.$$.dirty&2552&&a(10,s={animation:!1,title:r||d?{text:r,subtext:d,left:0,textStyle:{fontSize:14}}:void 0,grid:{left:190,right:70,top:r||d?56:8,bottom:8},tooltip:{trigger:"item",formatter:v=>v.name+": "+o(v.value)},xAxis:{type:"value",show:!1},yAxis:{type:"category",data:t.map(v=>v.name),axisTick:{show:!1},axisLine:{show:!1},axisLabel:{width:180,overflow:"truncate",formatter:v=>v===D?"{b|"+v+"}":v,rich:{b:{fontWeight:"bold"}}}},series:[{type:"bar",barMaxWidth:22,cursor:A?"pointer":"default",data:t.map(v=>({value:v.wert,itemStyle:{color:u,opacity:D&&v.name!==D?.35:1}})),label:{show:!0,position:"right",formatter:v=>o(v.value)}}]}),l.$$.dirty&1536&&K&&s&&K.setOption(s,!0)},[P,E,e,r,d,o,u,D,A,K,s,t,J]}class kt extends ft{constructor(n){super(),ht(this,n,xt,Ct,dt,{rows:2,title:3,subtitle:4,format:5,color:6,selected:7,onClick:8,height:0})}}function Pt(l){let n,a=F.title+"",t;return{c(){n=I("h1"),t=Te(a),this.h()},l(s){n=B(s,"H1",{class:!0});var e=me(n);t=Ie(e,a),e.forEach(m),this.h()},h(){M(n,"class","title")},m(s,e){_(s,n,e),x(n,t)},p:$e,d(s){s&&m(n)}}}function Nt(l){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:$e,p:$e,d:$e}}function Jt(l){let n,a,t,s,e;return document.title=n=F.title,{c(){a=y(),t=I("meta"),s=y(),e=I("meta"),this.h()},l(r){a=L(r),t=B(r,"META",{property:!0,content:!0}),s=L(r),e=B(r,"META",{name:!0,content:!0}),this.h()},h(){var r,d;M(t,"property","og:title"),M(t,"content",((r=F.og)==null?void 0:r.title)??F.title),M(e,"name","twitter:title"),M(e,"content",((d=F.og)==null?void 0:d.title)??F.title)},m(r,d){_(r,a,d),_(r,t,d),_(r,s,d),_(r,e,d)},p(r,d){d&0&&n!==(n=F.title)&&(document.title=n)},d(r){r&&(m(a),m(t),m(s),m(e))}}}function Ut(l){var e,r;let n,a,t=(F.description||((e=F.og)==null?void 0:e.description))&&Ht(),s=((r=F.og)==null?void 0:r.image)&&Gt();return{c(){t&&t.c(),n=y(),s&&s.c(),a=We()},l(d){t&&t.l(d),n=L(d),s&&s.l(d),a=We()},m(d,o){t&&t.m(d,o),_(d,n,o),s&&s.m(d,o),_(d,a,o)},p(d,o){var u,D;(F.description||(u=F.og)!=null&&u.description)&&t.p(d,o),(D=F.og)!=null&&D.image&&s.p(d,o)},d(d){d&&(m(n),m(a)),t&&t.d(d),s&&s.d(d)}}}function Ht(l){let n,a,t,s,e;return{c(){n=I("meta"),a=y(),t=I("meta"),s=y(),e=I("meta"),this.h()},l(r){n=B(r,"META",{name:!0,content:!0}),a=L(r),t=B(r,"META",{property:!0,content:!0}),s=L(r),e=B(r,"META",{name:!0,content:!0}),this.h()},h(){var r,d,o;M(n,"name","description"),M(n,"content",F.description??((r=F.og)==null?void 0:r.description)),M(t,"property","og:description"),M(t,"content",((d=F.og)==null?void 0:d.description)??F.description),M(e,"name","twitter:description"),M(e,"content",((o=F.og)==null?void 0:o.description)??F.description)},m(r,d){_(r,n,d),_(r,a,d),_(r,t,d),_(r,s,d),_(r,e,d)},p:$e,d(r){r&&(m(n),m(a),m(t),m(s),m(e))}}}function Gt(l){let n,a,t;return{c(){n=I("meta"),a=y(),t=I("meta"),this.h()},l(s){n=B(s,"META",{property:!0,content:!0}),a=L(s),t=B(s,"META",{name:!0,content:!0}),this.h()},h(){var s,e;M(n,"property","og:image"),M(n,"content",Ye((s=F.og)==null?void 0:s.image)),M(t,"name","twitter:image"),M(t,"content",Ye((e=F.og)==null?void 0:e.image))},m(s,e){_(s,n,e),_(s,a,e),_(s,t,e)},p:$e,d(s){s&&(m(n),m(a),m(t))}}}function Xe(l){let n,a;return n=new ye({props:{queryID:"opt_datenstand",queryResult:l[1]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&2&&(e.queryResult=t[1]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function et(l){let n,a;return n=new ye({props:{queryID:"opt_ladepunktart",queryResult:l[2]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&4&&(e.queryResult=t[2]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function tt(l){let n,a;return n=new ye({props:{queryID:"opt_kennzahl",queryResult:l[3]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&8&&(e.queryResult=t[3]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function nt(l){let n,a;return n=new ye({props:{queryID:"stand",queryResult:l[4]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&16&&(e.queryResult=t[4]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function at(l){let n,a;return n=new ye({props:{queryID:"kpi_text",queryResult:l[5]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&32&&(e.queryResult=t[5]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function Vt(l){let n,a,t="Ladepunkte",s,e,r,d,o,u,D="Ladestationen",A,P,E,K,U,J,v="Ladestandorte",V,O,H,se,ie,ee,ue="Ladeleistung",te,Y,G,ge,N,Q,Z="Ø Ladeleistung je Ladepunkt",be,X,de,ne,ae,fe,_e="Ladeleistung lt. Ladestationen",oe,W,j,R;return r=new Ee({props:{data:l[5],column:"ladepunkte"}}),E=new Ee({props:{data:l[5],column:"ladestationen"}}),H=new Ee({props:{data:l[5],column:"ladestandorte"}}),G=new Ee({props:{data:l[5],column:"leistung"}}),de=new Ee({props:{data:l[5],column:"je_lp"}}),j=new Ee({props:{data:l[5],column:"station"}}),{c(){n=I("div"),a=I("p"),a.textContent=t,s=y(),e=I("p"),z(r.$$.fragment),d=y(),o=I("div"),u=I("p"),u.textContent=D,A=y(),P=I("p"),z(E.$$.fragment),K=y(),U=I("div"),J=I("p"),J.textContent=v,V=y(),O=I("p"),z(H.$$.fragment),se=y(),ie=I("div"),ee=I("p"),ee.textContent=ue,te=y(),Y=I("p"),z(G.$$.fragment),ge=y(),N=I("div"),Q=I("p"),Q.textContent=Z,be=y(),X=I("p"),z(de.$$.fragment),ne=y(),ae=I("div"),fe=I("p"),fe.textContent=_e,oe=y(),W=I("p"),z(j.$$.fragment),this.h()},l(k){n=B(k,"DIV",{});var b=me(n);a=B(b,"P",{class:!0,"data-svelte-h":!0}),Ae(a)!=="svelte-skxhid"&&(a.textContent=t),s=L(b),e=B(b,"P",{class:!0});var q=me(e);w(r.$$.fragment,q),q.forEach(m),b.forEach(m),d=L(k),o=B(k,"DIV",{});var T=me(o);u=B(T,"P",{class:!0,"data-svelte-h":!0}),Ae(u)!=="svelte-11xpawn"&&(u.textContent=D),A=L(T),P=B(T,"P",{class:!0});var C=me(P);w(E.$$.fragment,C),C.forEach(m),T.forEach(m),K=L(k),U=B(k,"DIV",{});var S=me(U);J=B(S,"P",{class:!0,"data-svelte-h":!0}),Ae(J)!=="svelte-1mslz4u"&&(J.textContent=v),V=L(S),O=B(S,"P",{class:!0});var he=me(O);w(H.$$.fragment,he),he.forEach(m),S.forEach(m),se=L(k),ie=B(k,"DIV",{});var i=me(ie);ee=B(i,"P",{class:!0,"data-svelte-h":!0}),Ae(ee)!=="svelte-1tsf5nl"&&(ee.textContent=ue),te=L(i),Y=B(i,"P",{class:!0});var f=me(Y);w(G.$$.fragment,f),f.forEach(m),i.forEach(m),ge=L(k),N=B(k,"DIV",{});var re=me(N);Q=B(re,"P",{class:!0,"data-svelte-h":!0}),Ae(Q)!=="svelte-3ckho"&&(Q.textContent=Z),be=L(re),X=B(re,"P",{class:!0});var pe=me(X);w(de.$$.fragment,pe),pe.forEach(m),re.forEach(m),ne=L(k),ae=B(k,"DIV",{});var ke=me(ae);fe=B(ke,"P",{class:!0,"data-svelte-h":!0}),Ae(fe)!=="svelte-14mquwi"&&(fe.textContent=_e),oe=L(ke),W=B(ke,"P",{class:!0});var ce=me(W);w(j.$$.fragment,ce),ce.forEach(m),ke.forEach(m),this.h()},h(){M(a,"class","text-sm text-base-content-muted"),M(e,"class","text-xl font-medium"),M(u,"class","text-sm text-base-content-muted"),M(P,"class","text-xl font-medium"),M(J,"class","text-sm text-base-content-muted"),M(O,"class","text-xl font-medium"),M(ee,"class","text-sm text-base-content-muted"),M(Y,"class","text-xl font-medium"),M(Q,"class","text-sm text-base-content-muted"),M(X,"class","text-xl font-medium"),M(fe,"class","text-sm text-base-content-muted"),M(W,"class","text-xl font-medium")},m(k,b){_(k,n,b),x(n,a),x(n,s),x(n,e),$(r,e,null),_(k,d,b),_(k,o,b),x(o,u),x(o,A),x(o,P),$(E,P,null),_(k,K,b),_(k,U,b),x(U,J),x(U,V),x(U,O),$(H,O,null),_(k,se,b),_(k,ie,b),x(ie,ee),x(ie,te),x(ie,Y),$(G,Y,null),_(k,ge,b),_(k,N,b),x(N,Q),x(N,be),x(N,X),$(de,X,null),_(k,ne,b),_(k,ae,b),x(ae,fe),x(ae,oe),x(ae,W),$(j,W,null),R=!0},p(k,b){const q={};b[0]&32&&(q.data=k[5]),r.$set(q);const T={};b[0]&32&&(T.data=k[5]),E.$set(T);const C={};b[0]&32&&(C.data=k[5]),H.$set(C);const S={};b[0]&32&&(S.data=k[5]),G.$set(S);const he={};b[0]&32&&(he.data=k[5]),de.$set(he);const i={};b[0]&32&&(i.data=k[5]),j.$set(i)},i(k){R||(h(r.$$.fragment,k),h(E.$$.fragment,k),h(H.$$.fragment,k),h(G.$$.fragment,k),h(de.$$.fragment,k),h(j.$$.fragment,k),R=!0)},o(k){p(r.$$.fragment,k),p(E.$$.fragment,k),p(H.$$.fragment,k),p(G.$$.fragment,k),p(de.$$.fragment,k),p(j.$$.fragment,k),R=!1},d(k){k&&(m(n),m(d),m(o),m(K),m(U),m(se),m(ie),m(ge),m(N),m(ne),m(ae)),c(r),c(E),c(H),c(G),c(de),c(j)}}}function rt(l){let n,a;return n=new ye({props:{queryID:"ring",queryResult:l[6]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&64&&(e.queryResult=t[6]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function lt(l){let n,a;return n=new ye({props:{queryID:"karte",queryResult:l[7]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&128&&(e.queryResult=t[7]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function st(l){let n,a;return n=new ye({props:{queryID:"einwohner_stand",queryResult:l[8]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&256&&(e.queryResult=t[8]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function it(l){let n,a;return n=new ye({props:{queryID:"rang",queryResult:l[9]}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[0]&512&&(e.queryResult=t[9]),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function Ot(l){let n,a,t,s;return n=new we({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new we({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p:$e,i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function Yt(l){let n,a;return n=new Ke({props:{name:"ring_metrik",$$slots:{default:[Ot]},$$scope:{ctx:l}}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function Qt(l){let n,a,t,s;return n=new Pe({props:{title:"Anteile nach Ladepunktart",subtitle:(l[0].ring_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"allen Ladepunkten":"der gesamten Ladeleistung"):l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].datenstand.label,$$slots:{default:[Yt]},$$scope:{ctx:l}}}),t=new Wt({props:{config:{animation:!1,backgroundColor:"transparent",tooltip:{trigger:"item",formatter:l[52]},legend:{bottom:0},color:["#4e79a7","#f28e2b","#e15759","#bab0ac"],series:[{type:"pie",radius:["40%","68%"],center:["50%","48%"],avoidLabelOverlap:!0,itemStyle:{borderColor:"#fff",borderWidth:2},label:{formatter:l[53]},data:[...l[6]].map(l[54])}]},height:"400px"}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p(e,r){const d={};r[0]&1&&(d.subtitle=(e[0].ring_metrik==="anteilig"?"Anteil an "+(e[0].kennzahl==="Anzahl"?"allen Ladepunkten":"der gesamten Ladeleistung"):e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+e[0].datenstand.label),r[2]&16384&&(d.$$scope={dirty:r,ctx:e}),n.$set(d);const o={};r[0]&65&&(o.config={animation:!1,backgroundColor:"transparent",tooltip:{trigger:"item",formatter:e[52]},legend:{bottom:0},color:["#4e79a7","#f28e2b","#e15759","#bab0ac"],series:[{type:"pie",radius:["40%","68%"],center:["50%","48%"],avoidLabelOverlap:!0,itemStyle:{borderColor:"#fff",borderWidth:2},label:{formatter:e[53]},data:[...e[6]].map(e[54])}]}),t.$set(o)},i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function Zt(l){let n,a,t,s,e,r;return n=new we({props:{valueLabel:"Deutschland",value:"Deutschland"}}),t=new we({props:{valueLabel:"Bundesland",value:"Bundesland"}}),e=new we({props:{valueLabel:"Kreis",value:"Kreis",default:!0}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment),s=y(),z(e.$$.fragment)},l(d){w(n.$$.fragment,d),a=L(d),w(t.$$.fragment,d),s=L(d),w(e.$$.fragment,d)},m(d,o){$(n,d,o),_(d,a,o),$(t,d,o),_(d,s,o),$(e,d,o),r=!0},p:$e,i(d){r||(h(n.$$.fragment,d),h(t.$$.fragment,d),h(e.$$.fragment,d),r=!0)},o(d){p(n.$$.fragment,d),p(t.$$.fragment,d),p(e.$$.fragment,d),r=!1},d(d){d&&(m(a),m(s)),c(n,d),c(t,d),c(e,d)}}}function Xt(l){let n,a,t,s;return n=new we({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new we({props:{valueLabel:"je 10.000 Einwohner",value:"je 10.000 Einwohner"}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p:$e,i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function en(l){let n,a,t,s;return n=new Ke({props:{name:"karte_ebene",$$slots:{default:[Zt]},$$scope:{ctx:l}}}),t=new Ke({props:{name:"karte_bezug",$$slots:{default:[Xt]},$$scope:{ctx:l}}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p(e,r){const d={};r[2]&16384&&(d.$$scope={dirty:r,ctx:e}),n.$set(d);const o={};r[2]&16384&&(o.$$scope={dirty:r,ctx:e}),t.$set(o)},i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function tn(l){let n,a,t,s;return n=new Pe({props:{title:(l[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung")+" "+(l[0].karte_ebene==="Kreis"?"je Kreis":l[0].karte_ebene==="Bundesland"?"je Bundesland":"in Deutschland"),subtitle:(l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW":(l[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung in kW")+" je 10.000 Einwohner")+" · "+l[0].ladepunktart+" · "+l[0].datenstand.label,$$slots:{default:[en]},$$scope:{ctx:l}}}),t=new Ft({props:{geo:l[0].karte_ebene==="Bundesland"?"laender":l[0].karte_ebene==="Deutschland"?"deutschland":"kreise",rows:[...l[7]],stellen:l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?0:1:l[0].kennzahl==="Anzahl"?1:0,zahl:l[55],einheit:l[0].karte_bezug==="absolut"?l[0].kennzahl==="Anzahl"?"Ladepunkte":"MW":(l[0].kennzahl==="Anzahl"?"Ladepunkte":"kW")+" je 10.000 Einwohner",height:400}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p(e,r){const d={};r[0]&1&&(d.title=(e[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung")+" "+(e[0].karte_ebene==="Kreis"?"je Kreis":e[0].karte_ebene==="Bundesland"?"je Bundesland":"in Deutschland")),r[0]&1&&(d.subtitle=(e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW":(e[0].kennzahl==="Anzahl"?"Ladepunkte":"Ladeleistung in kW")+" je 10.000 Einwohner")+" · "+e[0].ladepunktart+" · "+e[0].datenstand.label),r[2]&16384&&(d.$$scope={dirty:r,ctx:e}),n.$set(d);const o={};r[0]&1&&(o.geo=e[0].karte_ebene==="Bundesland"?"laender":e[0].karte_ebene==="Deutschland"?"deutschland":"kreise"),r[0]&128&&(o.rows=[...e[7]]),r[0]&1&&(o.stellen=e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?0:1:e[0].kennzahl==="Anzahl"?1:0),r[0]&1&&(o.zahl=e[55]),r[0]&1&&(o.einheit=e[0].karte_bezug==="absolut"?e[0].kennzahl==="Anzahl"?"Ladepunkte":"MW":(e[0].kennzahl==="Anzahl"?"Ladepunkte":"kW")+" je 10.000 Einwohner"),t.$set(o)},i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function nn(l){let n,a,t,s;return n=new we({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new we({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p:$e,i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function an(l){let n,a;return n=new Ke({props:{name:"betreiber_metrik",$$slots:{default:[nn]},$$scope:{ctx:l}}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function ut(l){let n,a,t,s,e,r;return{c(){n=I("button"),a=Te("Auswahl "),t=Te(l[10]),s=Te(" aufheben – alle Betreiber zeigen"),this.h()},l(d){n=B(d,"BUTTON",{class:!0});var o=me(n);a=Ie(o,"Auswahl "),t=Ie(o,l[10]),s=Ie(o," aufheben – alle Betreiber zeigen"),o.forEach(m),this.h()},h(){M(n,"class","text-xs text-primary hover:underline")},m(d,o){_(d,n,o),x(n,a),x(n,t),x(n,s),e||(r=St(n,"click",l[57]),e=!0)},p(d,o){o[0]&1024&&Et(t,d[10])},d(d){d&&m(n),e=!1,r()}}}function rn(l){let n,a,t,s,e,r;n=new Pe({props:{title:"Top 10 Betreiber"+(l[10]?" bei "+l[10]:""),subtitle:(l[0].betreiber_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+(l[10]?" des Datenanbieters":" aller Betreiber"):l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].ladepunktart,$$slots:{default:[an]},$$scope:{ctx:l}}}),t=new kt({props:{rows:[...l[9]].filter(l[56]),format:l[11](l[0].kennzahl,l[0].betreiber_metrik),color:"#4e79a7",height:300}});let d=l[10]&&ut(l);return{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment),s=y(),d&&d.c(),e=We()},l(o){w(n.$$.fragment,o),a=L(o),w(t.$$.fragment,o),s=L(o),d&&d.l(o),e=We()},m(o,u){$(n,o,u),_(o,a,u),$(t,o,u),_(o,s,u),d&&d.m(o,u),_(o,e,u),r=!0},p(o,u){const D={};u[0]&1024&&(D.title="Top 10 Betreiber"+(o[10]?" bei "+o[10]:"")),u[0]&1025&&(D.subtitle=(o[0].betreiber_metrik==="anteilig"?"Anteil an "+(o[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+(o[10]?" des Datenanbieters":" aller Betreiber"):o[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+o[0].ladepunktart),u[2]&16384&&(D.$$scope={dirty:u,ctx:o}),n.$set(D);const A={};u[0]&1537&&(A.rows=[...o[9]].filter(o[56])),u[0]&1&&(A.format=o[11](o[0].kennzahl,o[0].betreiber_metrik)),t.$set(A),o[10]?d?d.p(o,u):(d=ut(o),d.c(),d.m(e.parentNode,e)):d&&(d.d(1),d=null)},i(o){r||(h(n.$$.fragment,o),h(t.$$.fragment,o),r=!0)},o(o){p(n.$$.fragment,o),p(t.$$.fragment,o),r=!1},d(o){o&&(m(a),m(s),m(e)),c(n,o),c(t,o),d&&d.d(o)}}}function ln(l){let n,a,t,s;return n=new we({props:{valueLabel:"absolut",value:"absolut",default:!0}}),t=new we({props:{valueLabel:"anteilig",value:"anteilig"}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p:$e,i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function sn(l){let n,a;return n=new Ke({props:{name:"anbieter_metrik",$$slots:{default:[ln]},$$scope:{ctx:l}}}),{c(){z(n.$$.fragment)},l(t){w(n.$$.fragment,t)},m(t,s){$(n,t,s),a=!0},p(t,s){const e={};s[2]&16384&&(e.$$scope={dirty:s,ctx:t}),n.$set(e)},i(t){a||(h(n.$$.fragment,t),a=!0)},o(t){p(n.$$.fragment,t),a=!1},d(t){c(n,t)}}}function un(l){let n,a,t,s;return n=new Pe({props:{title:"Top 10 Datenanbieter",subtitle:(l[0].anbieter_metrik==="anteilig"?"Anteil an "+(l[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+" aller Datenanbieter":l[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+l[0].ladepunktart+" · Balken anklicken: Betreiber dieses Anbieters",$$slots:{default:[sn]},$$scope:{ctx:l}}}),t=new kt({props:{rows:[...l[9]].filter(l[58]),format:l[11](l[0].kennzahl,l[0].anbieter_metrik),color:"#76b7b2",selected:l[10],onClick:l[12],height:300}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment)},l(e){w(n.$$.fragment,e),a=L(e),w(t.$$.fragment,e)},m(e,r){$(n,e,r),_(e,a,r),$(t,e,r),s=!0},p(e,r){const d={};r[0]&1&&(d.subtitle=(e[0].anbieter_metrik==="anteilig"?"Anteil an "+(e[0].kennzahl==="Anzahl"?"den Ladepunkten":"der Ladeleistung")+" aller Datenanbieter":e[0].kennzahl==="Anzahl"?"Anzahl Ladepunkte":"Ladeleistung in MW")+" · "+e[0].ladepunktart+" · Balken anklicken: Betreiber dieses Anbieters"),r[2]&16384&&(d.$$scope={dirty:r,ctx:e}),n.$set(d);const o={};r[0]&513&&(o.rows=[...e[9]].filter(e[58])),r[0]&1&&(o.format=e[11](e[0].kennzahl,e[0].anbieter_metrik)),r[0]&1024&&(o.selected=e[10]),t.$set(o)},i(e){s||(h(n.$$.fragment,e),h(t.$$.fragment,e),s=!0)},o(e){p(n.$$.fragment,e),p(t.$$.fragment,e),s=!1},d(e){e&&m(a),c(n,e),c(t,e)}}}function dn(l){let n,a,t,s,e,r,d,o;return n=new xe({props:{$$slots:{default:[Qt]},$$scope:{ctx:l}}}),t=new xe({props:{$$slots:{default:[tn]},$$scope:{ctx:l}}}),e=new xe({props:{$$slots:{default:[rn]},$$scope:{ctx:l}}}),d=new xe({props:{$$slots:{default:[un]},$$scope:{ctx:l}}}),{c(){z(n.$$.fragment),a=y(),z(t.$$.fragment),s=y(),z(e.$$.fragment),r=y(),z(d.$$.fragment)},l(u){w(n.$$.fragment,u),a=L(u),w(t.$$.fragment,u),s=L(u),w(e.$$.fragment,u),r=L(u),w(d.$$.fragment,u)},m(u,D){$(n,u,D),_(u,a,D),$(t,u,D),_(u,s,D),$(e,u,D),_(u,r,D),$(d,u,D),o=!0},p(u,D){const A={};D[0]&65|D[2]&16384&&(A.$$scope={dirty:D,ctx:u}),n.$set(A);const P={};D[0]&129|D[2]&16384&&(P.$$scope={dirty:D,ctx:u}),t.$set(P);const E={};D[0]&1537|D[2]&16384&&(E.$$scope={dirty:D,ctx:u}),e.$set(E);const K={};D[0]&1537|D[2]&16384&&(K.$$scope={dirty:D,ctx:u}),d.$set(K)},i(u){o||(h(n.$$.fragment,u),h(t.$$.fragment,u),h(e.$$.fragment,u),h(d.$$.fragment,u),o=!0)},o(u){p(n.$$.fragment,u),p(t.$$.fragment,u),p(e.$$.fragment,u),p(d.$$.fragment,u),o=!1},d(u){u&&(m(a),m(s),m(r)),c(n,u),c(t,u),c(e,u),c(d,u)}}}function on(l){var he;let n,a,t,s,e,r,d='<span class="font-semibold">Ladepunkte</span> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./status">Status</a> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./ladevorgaenge">Ladevorgänge</a> <a class="text-primary hover:underline" href="/mobilithek-dashboard/./datenqualitaet">Datenqualität</a>',o,u,D,A,P,E,K,U,J,v,V,O,H,se,ie,ee,ue,te,Y,G,ge,N,Q,Z,be,X,de,ne=typeof F<"u"&&F.title&&F.hide_title!==!0&&Pt();function ae(i,f){return typeof F<"u"&&F.title?Jt:Nt}let _e=ae()(l),oe=typeof F=="object"&&Ut(),W=l[1]&&Xe(l),j=l[2]&&et(l),R=l[3]&&tt(l),k=l[4]&&nt(l);K=new Ke({props:{data:l[2],name:"ladepunktart",value:"ladepunktart",order:"ladepunktart_sort",title:"Ladepunktart",defaultValue:"Gesamt"}}),J=new Ke({props:{data:l[3],name:"kennzahl",value:"kennzahl",label:"kennzahl_label",order:"kennzahl",title:"Kennzahl",defaultValue:"Anzahl"}}),V=new Tt({props:{data:l[1],name:"datenstand",value:"datenstand",label:"datenstand_txt",order:"datenstand_sort",title:"Monat",defaultValue:(he=l[1][0])==null?void 0:he.datenstand}});let b=l[5]&&at(l);se=new Ze({props:{cols:"6",class:"mb-6",$$slots:{default:[Vt]},$$scope:{ctx:l}}});let q=l[6]&&rt(l),T=l[7]&&lt(l),C=l[8]&&st(l),S=l[9]&&it(l);return G=new Ze({props:{cols:"2",$$slots:{default:[dn]},$$scope:{ctx:l}}}),Z=new Ee({props:{data:l[8],column:"txt"}}),X=new Ee({props:{data:l[4],column:"txt"}}),{c(){ne&&ne.c(),n=y(),_e.c(),a=I("meta"),t=I("meta"),oe&&oe.c(),s=We(),e=y(),r=I("nav"),r.innerHTML=d,o=y(),W&&W.c(),u=y(),j&&j.c(),D=y(),R&&R.c(),A=y(),k&&k.c(),P=y(),E=I("div"),z(K.$$.fragment),U=y(),z(J.$$.fragment),v=y(),z(V.$$.fragment),O=y(),b&&b.c(),H=y(),z(se.$$.fragment),ie=y(),q&&q.c(),ee=y(),T&&T.c(),ue=y(),C&&C.c(),te=y(),S&&S.c(),Y=y(),z(G.$$.fragment),ge=y(),N=I("p"),Q=Te(`NLP bis 22 kW, SLP über 22 bis 149 kW, HPC ab 150 kW (nach Nennleistung des Ladepunkts), unbekannt = ohne Leistungsangabe (nur im Ring bei Anzahl).
Ladeleistung = Summe der Nennleistung der Ladepunkte (höchste Leistung je Ladepunkt laut Stammdaten); teilen sich Ladepunkte die Leistung ihrer Ladestation, ist die tatsächlich gleichzeitig verfügbare Leistung geringer.
Ladeleistung lt. Ladestationen = Summe der von den Ladestationen gemeldeten Gesamtleistung, ungeprüft (auch unplausible Angaben); ohne Angabe der Station zählt die Leistung ihrer Ladepunkte. Immer für alle Ladepunkte, der Filter Ladepunktart wirkt darauf nicht.
Ladepunktart-Filter: KPIs, Karte und Ranglisten zeigen nur Ladepunkte dieser Art; bei anteilig den Anteil an allen.
Schalter absolut/anteilig oben rechts gelten nur für das jeweilige Visual.
Ladestationen und Ladestandorte mit mindestens einem Ladepunkt der Art, laut Stammquelle des Ladepunkts.
Datenanbieter = Angebot der Mobilithek, aus dem die Stammdaten des Ladepunkts stammen (jeder Ladepunkt zählt einmal).
Monat: im laufenden Monat der aktuelle Bestand (Stand des letzten Abrufs), sonst der Bestand am Monatsende.
Karte: Farbstufen nach Quintilen (je Stufe etwa ein Fünftel der Kreise bzw. Bundesländer); Bundesländer und Deutschland als Summe der Kreise, ohne Ladepunkte ohne Koordinaten.
Karte je 10.000 Einwohner: Bevölkerung am `),z(Z.$$.fragment),be=Te(` laut Eurostat (demo_r_pjanaggr3, Fortschreibung der statistischen Ämter des Bundes und der Länder).
Grenzen: © EuroGeographics. Daten: Mobilithek, Stand `),z(X.$$.fragment),this.h()},l(i){ne&&ne.l(i),n=L(i);const f=Lt("svelte-2igo1p",document.head);_e.l(f),a=B(f,"META",{name:!0,content:!0}),t=B(f,"META",{name:!0,content:!0}),oe&&oe.l(f),s=We(),f.forEach(m),e=L(i),r=B(i,"NAV",{class:!0,"data-svelte-h":!0}),Ae(r)!=="svelte-1p76w17"&&(r.innerHTML=d),o=L(i),W&&W.l(i),u=L(i),j&&j.l(i),D=L(i),R&&R.l(i),A=L(i),k&&k.l(i),P=L(i),E=B(i,"DIV",{class:!0});var re=me(E);w(K.$$.fragment,re),U=L(re),w(J.$$.fragment,re),v=L(re),w(V.$$.fragment,re),re.forEach(m),O=L(i),b&&b.l(i),H=L(i),w(se.$$.fragment,i),ie=L(i),q&&q.l(i),ee=L(i),T&&T.l(i),ue=L(i),C&&C.l(i),te=L(i),S&&S.l(i),Y=L(i),w(G.$$.fragment,i),ge=L(i),N=B(i,"P",{class:!0});var pe=me(N);Q=Ie(pe,`NLP bis 22 kW, SLP über 22 bis 149 kW, HPC ab 150 kW (nach Nennleistung des Ladepunkts), unbekannt = ohne Leistungsangabe (nur im Ring bei Anzahl).
Ladeleistung = Summe der Nennleistung der Ladepunkte (höchste Leistung je Ladepunkt laut Stammdaten); teilen sich Ladepunkte die Leistung ihrer Ladestation, ist die tatsächlich gleichzeitig verfügbare Leistung geringer.
Ladeleistung lt. Ladestationen = Summe der von den Ladestationen gemeldeten Gesamtleistung, ungeprüft (auch unplausible Angaben); ohne Angabe der Station zählt die Leistung ihrer Ladepunkte. Immer für alle Ladepunkte, der Filter Ladepunktart wirkt darauf nicht.
Ladepunktart-Filter: KPIs, Karte und Ranglisten zeigen nur Ladepunkte dieser Art; bei anteilig den Anteil an allen.
Schalter absolut/anteilig oben rechts gelten nur für das jeweilige Visual.
Ladestationen und Ladestandorte mit mindestens einem Ladepunkt der Art, laut Stammquelle des Ladepunkts.
Datenanbieter = Angebot der Mobilithek, aus dem die Stammdaten des Ladepunkts stammen (jeder Ladepunkt zählt einmal).
Monat: im laufenden Monat der aktuelle Bestand (Stand des letzten Abrufs), sonst der Bestand am Monatsende.
Karte: Farbstufen nach Quintilen (je Stufe etwa ein Fünftel der Kreise bzw. Bundesländer); Bundesländer und Deutschland als Summe der Kreise, ohne Ladepunkte ohne Koordinaten.
Karte je 10.000 Einwohner: Bevölkerung am `),w(Z.$$.fragment,pe),be=Ie(pe,` laut Eurostat (demo_r_pjanaggr3, Fortschreibung der statistischen Ämter des Bundes und der Länder).
Grenzen: © EuroGeographics. Daten: Mobilithek, Stand `),w(X.$$.fragment,pe),pe.forEach(m),this.h()},h(){M(a,"name","twitter:card"),M(a,"content","summary_large_image"),M(t,"name","twitter:site"),M(t,"content","@evidence_dev"),M(r,"class","flex gap-6 text-sm mb-4 border-b border-base-300 pb-2"),M(E,"class","flex flex-wrap gap-x-8 gap-y-2 items-end my-4"),M(N,"class","text-xs text-base-content-muted mt-4")},m(i,f){ne&&ne.m(i,f),_(i,n,f),_e.m(document.head,null),x(document.head,a),x(document.head,t),oe&&oe.m(document.head,null),x(document.head,s),_(i,e,f),_(i,r,f),_(i,o,f),W&&W.m(i,f),_(i,u,f),j&&j.m(i,f),_(i,D,f),R&&R.m(i,f),_(i,A,f),k&&k.m(i,f),_(i,P,f),_(i,E,f),$(K,E,null),x(E,U),$(J,E,null),x(E,v),$(V,E,null),_(i,O,f),b&&b.m(i,f),_(i,H,f),$(se,i,f),_(i,ie,f),q&&q.m(i,f),_(i,ee,f),T&&T.m(i,f),_(i,ue,f),C&&C.m(i,f),_(i,te,f),S&&S.m(i,f),_(i,Y,f),$(G,i,f),_(i,ge,f),_(i,N,f),x(N,Q),$(Z,N,null),x(N,be),$(X,N,null),de=!0},p(i,f){var Be;typeof F<"u"&&F.title&&F.hide_title!==!0&&ne.p(i,f),_e.p(i,f),typeof F=="object"&&oe.p(i,f),i[1]?W?(W.p(i,f),f[0]&2&&h(W,1)):(W=Xe(i),W.c(),h(W,1),W.m(u.parentNode,u)):W&&(ve(),p(W,1,1,()=>{W=null}),ze()),i[2]?j?(j.p(i,f),f[0]&4&&h(j,1)):(j=et(i),j.c(),h(j,1),j.m(D.parentNode,D)):j&&(ve(),p(j,1,1,()=>{j=null}),ze()),i[3]?R?(R.p(i,f),f[0]&8&&h(R,1)):(R=tt(i),R.c(),h(R,1),R.m(A.parentNode,A)):R&&(ve(),p(R,1,1,()=>{R=null}),ze()),i[4]?k?(k.p(i,f),f[0]&16&&h(k,1)):(k=nt(i),k.c(),h(k,1),k.m(P.parentNode,P)):k&&(ve(),p(k,1,1,()=>{k=null}),ze());const re={};f[0]&4&&(re.data=i[2]),K.$set(re);const pe={};f[0]&8&&(pe.data=i[3]),J.$set(pe);const ke={};f[0]&2&&(ke.data=i[1]),f[0]&2&&(ke.defaultValue=(Be=i[1][0])==null?void 0:Be.datenstand),V.$set(ke),i[5]?b?(b.p(i,f),f[0]&32&&h(b,1)):(b=at(i),b.c(),h(b,1),b.m(H.parentNode,H)):b&&(ve(),p(b,1,1,()=>{b=null}),ze());const ce={};f[0]&32|f[2]&16384&&(ce.$$scope={dirty:f,ctx:i}),se.$set(ce),i[6]?q?(q.p(i,f),f[0]&64&&h(q,1)):(q=rt(i),q.c(),h(q,1),q.m(ee.parentNode,ee)):q&&(ve(),p(q,1,1,()=>{q=null}),ze()),i[7]?T?(T.p(i,f),f[0]&128&&h(T,1)):(T=lt(i),T.c(),h(T,1),T.m(ue.parentNode,ue)):T&&(ve(),p(T,1,1,()=>{T=null}),ze()),i[8]?C?(C.p(i,f),f[0]&256&&h(C,1)):(C=st(i),C.c(),h(C,1),C.m(te.parentNode,te)):C&&(ve(),p(C,1,1,()=>{C=null}),ze()),i[9]?S?(S.p(i,f),f[0]&512&&h(S,1)):(S=it(i),S.c(),h(S,1),S.m(Y.parentNode,Y)):S&&(ve(),p(S,1,1,()=>{S=null}),ze());const De={};f[0]&1729|f[2]&16384&&(De.$$scope={dirty:f,ctx:i}),G.$set(De);const je={};f[0]&256&&(je.data=i[8]),Z.$set(je);const Re={};f[0]&16&&(Re.data=i[4]),X.$set(Re)},i(i){de||(h(W),h(j),h(R),h(k),h(K.$$.fragment,i),h(J.$$.fragment,i),h(V.$$.fragment,i),h(b),h(se.$$.fragment,i),h(q),h(T),h(C),h(S),h(G.$$.fragment,i),h(Z.$$.fragment,i),h(X.$$.fragment,i),de=!0)},o(i){p(W),p(j),p(R),p(k),p(K.$$.fragment,i),p(J.$$.fragment,i),p(V.$$.fragment,i),p(b),p(se.$$.fragment,i),p(q),p(T),p(C),p(S),p(G.$$.fragment,i),p(Z.$$.fragment,i),p(X.$$.fragment,i),de=!1},d(i){i&&(m(n),m(e),m(r),m(o),m(u),m(D),m(A),m(P),m(E),m(O),m(H),m(ie),m(ee),m(ue),m(te),m(Y),m(ge),m(N)),ne&&ne.d(i),_e.d(i),m(a),m(t),oe&&oe.d(i),m(s),W&&W.d(i),j&&j.d(i),R&&R.d(i),k&&k.d(i),c(K),c(J),c(V),b&&b.d(i),c(se,i),q&&q.d(i),T&&T.d(i),C&&C.d(i),S&&S.d(i),c(G,i),c(Z),c(X)}}}const F={title:"Ladepunkte"};function mn(l,n,a){let t,s;Oe(l,qt,g=>a(51,t=g)),Oe(l,Qe,g=>a(63,s=g));let{data:e}=n,{data:r={},customFormattingSettings:d,__db:o,inputs:u}=e;yt(Qe,s="6666cd76f96956469e7be39d750cc7d9",s);let D=At(Bt(u));mt(D.subscribe(g=>a(0,u=g))),Dt(Rt,{getCustomFormats:()=>d.customFormats||[]});const A=(g,Ge)=>It(o.query,g,{query_name:Ge});Kt(A),t.params,ot(()=>!0);let P={initialData:void 0,initialError:void 0},E=le`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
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
order by datenstand_sort`,K=`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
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
order by datenstand_sort`;r.opt_datenstand_data&&(r.opt_datenstand_data instanceof Error?P.initialError=r.opt_datenstand_data:P.initialData=r.opt_datenstand_data,r.opt_datenstand_columns&&(P.knownColumns=r.opt_datenstand_columns));let U,J=!1;const v=Le.createReactive({callback:g=>{a(1,U=g)},execFn:A},{id:"opt_datenstand",...P});v(K,{noResolve:E,...P}),globalThis[Symbol.for("opt_datenstand")]={get value(){return U}};let V={initialData:void 0,initialError:void 0},O=le`select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort`,H="select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort";r.opt_ladepunktart_data&&(r.opt_ladepunktart_data instanceof Error?V.initialError=r.opt_ladepunktart_data:V.initialData=r.opt_ladepunktart_data,r.opt_ladepunktart_columns&&(V.knownColumns=r.opt_ladepunktart_columns));let se,ie=!1;const ee=Le.createReactive({callback:g=>{a(2,se=g)},execFn:A},{id:"opt_ladepunktart",...V});ee(H,{noResolve:O,...V}),globalThis[Symbol.for("opt_ladepunktart")]={get value(){return se}};let ue={initialData:void 0,initialError:void 0},te=le`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`,Y=`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`;r.opt_kennzahl_data&&(r.opt_kennzahl_data instanceof Error?ue.initialError=r.opt_kennzahl_data:ue.initialData=r.opt_kennzahl_data,r.opt_kennzahl_columns&&(ue.knownColumns=r.opt_kennzahl_columns));let G,ge=!1;const N=Le.createReactive({callback:g=>{a(3,G=g)},execFn:A},{id:"opt_kennzahl",...ue});N(Y,{noResolve:te,...ue}),globalThis[Symbol.for("opt_kennzahl")]={get value(){return G}};let Q={initialData:void 0,initialError:void 0},Z=le`select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt`,be="select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt";r.stand_data&&(r.stand_data instanceof Error?Q.initialError=r.stand_data:Q.initialData=r.stand_data,r.stand_columns&&(Q.knownColumns=r.stand_columns));let X,de=!1;const ne=Le.createReactive({callback:g=>{a(4,X=g)},execFn:A},{id:"stand",...Q});ne(be,{noResolve:Z,...Q}),globalThis[Symbol.for("stand")]={get value(){return X}};let ae={initialData:void 0,initialError:void 0},fe=le`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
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
)`,_e=`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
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
)`;r.kpi_text_data&&(r.kpi_text_data instanceof Error?ae.initialError=r.kpi_text_data:ae.initialData=r.kpi_text_data,r.kpi_text_columns&&(ae.knownColumns=r.kpi_text_columns));let oe,W=!1;const j=Le.createReactive({callback:g=>{a(5,oe=g)},execFn:A},{id:"kpi_text",...ae});j(_e,{noResolve:fe,...ae}),globalThis[Symbol.for("kpi_text")]={get value(){return oe}};let R={initialData:void 0,initialError:void 0},k=le`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${u.datenstand.value}'
  and kennzahl   = '${u.kennzahl}'
  and metrik     = '${u.ring_metrik}'
order by sort`,b=`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${u.datenstand.value}'
  and kennzahl   = '${u.kennzahl}'
  and metrik     = '${u.ring_metrik}'
order by sort`;r.ring_data&&(r.ring_data instanceof Error?R.initialError=r.ring_data:R.initialData=r.ring_data,r.ring_columns&&(R.knownColumns=r.ring_columns));let q,T=!1;const C=Le.createReactive({callback:g=>{a(6,q=g)},execFn:A},{id:"ring",...R});C(b,{noResolve:k,...R}),globalThis[Symbol.for("ring")]={get value(){return q}};let S={initialData:void 0,initialError:void 0},he=le`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
      and kennzahl     = '${u.kennzahl}'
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
       case when '${u.karte_bezug}' = 'absolut'
            then case when '${u.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${u.karte_ebene}'
order by id`,i=`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
      and kennzahl     = '${u.kennzahl}'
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
       case when '${u.karte_bezug}' = 'absolut'
            then case when '${u.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${u.karte_ebene}'
order by id`;r.karte_data&&(r.karte_data instanceof Error?S.initialError=r.karte_data:S.initialData=r.karte_data,r.karte_columns&&(S.knownColumns=r.karte_columns));let f,re=!1;const pe=Le.createReactive({callback:g=>{a(7,f=g)},execFn:A},{id:"karte",...S});pe(i,{noResolve:he,...S}),globalThis[Symbol.for("karte")]={get value(){return f}};let ke={initialData:void 0,initialError:void 0},ce=le`select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis`,De="select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis";r.einwohner_stand_data&&(r.einwohner_stand_data instanceof Error?ke.initialError=r.einwohner_stand_data:ke.initialData=r.einwohner_stand_data,r.einwohner_stand_columns&&(ke.knownColumns=r.einwohner_stand_columns));let je,Re=!1;const Be=Le.createReactive({callback:g=>{a(8,je=g)},execFn:A},{id:"einwohner_stand",...ke});Be(De,{noResolve:ce,...ke}),globalThis[Symbol.for("einwohner_stand")]={get value(){return je}};let Se={initialData:void 0,initialError:void 0},Me=le`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${u.datenstand.value}'
  and ladepunktart = '${u.ladepunktart}'
  and kennzahl     = '${u.kennzahl}'
order by gruppe, datenanbieter, rang`,Fe=`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${u.datenstand.value}'
  and ladepunktart = '${u.ladepunktart}'
  and kennzahl     = '${u.kennzahl}'
order by gruppe, datenanbieter, rang`;r.rang_data&&(r.rang_data instanceof Error?Se.initialError=r.rang_data:Se.initialData=r.rang_data,r.rang_columns&&(Se.knownColumns=r.rang_columns));let Ne,Je=!1;const Ue=Le.createReactive({callback:g=>{a(9,Ne=g)},execFn:A},{id:"rang",...Se});Ue(Fe,{noResolve:Me,...Se}),globalThis[Symbol.for("rang")]={get value(){return Ne}};const He=(g,Ge)=>Ge==="anteilig"?Ce=>Ce.toLocaleString("de-DE",{maximumFractionDigits:1})+" %":g==="Ladeleistung"?Ce=>Math.round(Ce/1e3).toLocaleString("de-DE")+" MW":Ce=>Math.round(Ce).toLocaleString("de-DE");let qe=null;const pt=g=>a(10,qe=g),_t=g=>g.name+": "+He(u.kennzahl,u.ring_metrik)(g.value),gt=g=>g.name+`
`+He(u.kennzahl,u.ring_metrik)(g.value),bt=g=>({...g,itemStyle:{opacity:u.ladepunktart==="Gesamt"||u.ladepunktart===g.name?1:.3}}),ct=g=>g.toLocaleString("de-DE",u.karte_bezug==="absolut"?u.kennzahl==="Anzahl"?{maximumFractionDigits:0}:{maximumFractionDigits:1}:u.kennzahl==="Anzahl"?{minimumFractionDigits:1,maximumFractionDigits:1}:{maximumFractionDigits:0}),$t=g=>g.metrik===u.betreiber_metrik&&(qe?g.gruppe==="Betreiber je Datenanbieter"&&g.datenanbieter===qe:g.gruppe==="Betreiber"),wt=()=>a(10,qe=null),zt=g=>g.metrik===u.anbieter_metrik&&g.gruppe==="Datenanbieter";return l.$$set=g=>{"data"in g&&a(13,e=g.data)},l.$$.update=()=>{l.$$.dirty[0]&8192&&a(14,{data:r={},customFormattingSettings:d,__db:o}=e,r),l.$$.dirty[0]&16384&&jt.set(Object.keys(r).length>0),l.$$.dirty[1]&1048576&&t.params,l.$$.dirty[0]&491520&&(E||!J?E||(v(K,{noResolve:E,...P}),a(18,J=!0)):v(K,{noResolve:E})),l.$$.dirty[0]&7864320&&(O||!ie?O||(ee(H,{noResolve:O,...V}),a(22,ie=!0)):ee(H,{noResolve:O})),l.$$.dirty[0]&125829120&&(te||!ge?te||(N(Y,{noResolve:te,...ue}),a(26,ge=!0)):N(Y,{noResolve:te})),l.$$.dirty[0]&2013265920&&(Z||!de?Z||(ne(be,{noResolve:Z,...Q}),a(30,de=!0)):ne(be,{noResolve:Z})),l.$$.dirty[0]&1&&a(32,fe=le`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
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
)`),l.$$.dirty[0]&1&&a(33,_e=`-- KPIs folgen Datenstand und Ladepunktart (nicht der Kennzahl), immer absolut (seit 06.12.2026 kein Schalter).
-- Deutsches Zahlenformat, Ladeleistung in MW.
with k as (
    select kennzahl, metrik, wert
    from mobilithek.v_ladepunkt
    where anzeige = 'KPI'
      and datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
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
)`),l.$$.dirty[1]&15&&(fe||!W?fe||(j(_e,{noResolve:fe,...ae}),a(34,W=!0)):j(_e,{noResolve:fe})),l.$$.dirty[0]&1&&a(36,k=le`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${u.datenstand.value}'
  and kennzahl   = '${u.kennzahl}'
  and metrik     = '${u.ring_metrik}'
order by sort`),l.$$.dirty[0]&1&&a(37,b=`select ladepunktart as name, wert as value, ladepunktart_sort as sort
from mobilithek.v_ladepunkt
where anzeige = 'nach Ladepunktart'
  and ladepunktart <> 'Gesamt'
  and datenstand = '${u.datenstand.value}'
  and kennzahl   = '${u.kennzahl}'
  and metrik     = '${u.ring_metrik}'
order by sort`),l.$$.dirty[1]&240&&(k||!T?k||(C(b,{noResolve:k,...R}),a(38,T=!0)):C(b,{noResolve:k})),l.$$.dirty[0]&1&&a(40,he=le`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
      and kennzahl     = '${u.kennzahl}'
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
       case when '${u.karte_bezug}' = 'absolut'
            then case when '${u.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${u.karte_ebene}'
order by id`),l.$$.dirty[0]&1&&a(41,i=`-- Karte je Ebene (Kreis, Bundesland, Deutschland), absolut oder je 10.000 Einwohner (eigener Umschalter, kein
-- anteilig). Bundesländer (NUTS 1 = erste 3 Zeichen der Kreis-ID) und Deutschland als Summe der Kreise,
-- je Einwohner = Summe Wert / Summe Einwohner. Ladeleistung absolut in MW, je Einwohner in kW.
with k as (
    select kreis_id, kreis, bundesland, einwohner, wert
    from mobilithek.v_ladepunkt_kreis
    where datenstand   = '${u.datenstand.value}'
      and ladepunktart = '${u.ladepunktart}'
      and kennzahl     = '${u.kennzahl}'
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
       case when '${u.karte_bezug}' = 'absolut'
            then case when '${u.kennzahl}' = 'Ladeleistung' then wert / 1000 else wert end
            else wert * 10000 / ew end as wert
from g
where ebene = '${u.karte_ebene}'
order by id`),l.$$.dirty[1]&3840&&(he||!re?he||(pe(i,{noResolve:he,...S}),a(42,re=!0)):pe(i,{noResolve:he})),l.$$.dirty[1]&61440&&(ce||!Re?ce||(Be(De,{noResolve:ce,...ke}),a(46,Re=!0)):Be(De,{noResolve:ce})),l.$$.dirty[0]&1&&a(48,Me=le`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${u.datenstand.value}'
  and ladepunktart = '${u.ladepunktart}'
  and kennzahl     = '${u.kennzahl}'
order by gruppe, datenanbieter, rang`),l.$$.dirty[0]&1&&a(49,Fe=`-- beide Metriken: Betreiber und Datenanbieter haben je einen eigenen Schalter absolut/anteilig
select gruppe, datenanbieter, name, rang, wert, metrik
from mobilithek.v_ladepunkt_rang
where datenstand   = '${u.datenstand.value}'
  and ladepunktart = '${u.ladepunktart}'
  and kennzahl     = '${u.kennzahl}'
order by gruppe, datenanbieter, rang`),l.$$.dirty[1]&983040&&(Me||!Je?Me||(Ue(Fe,{noResolve:Me,...Se}),a(50,Je=!0)):Ue(Fe,{noResolve:Me}))},a(16,E=le`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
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
order by datenstand_sort`),a(17,K=`-- Monatsauswahl wie auf den anderen Seiten: aktuell = laufender Monat „(bis TT.MM.)“, sonst Bestand am Monatsende;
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
order by datenstand_sort`),a(20,O=le`select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort`),a(21,H="select distinct ladepunktart, ladepunktart_sort from mobilithek.v_ladepunkt where anzeige = 'KPI' order by ladepunktart_sort"),a(24,te=le`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`),a(25,Y=`-- interner Wert bleibt 'Anzahl' (Spalte kennzahl in den dash_-Tabellen), angezeigt als 'Ladepunkte'
select distinct kennzahl, case when kennzahl = 'Anzahl' then 'Ladepunkte' else kennzahl end as kennzahl_label
from mobilithek.v_ladepunkt where anzeige = 'nach Ladepunktart' order by kennzahl`),a(28,Z=le`select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt`),a(29,be="select strftime(max(stand), '%d.%m.%Y, %H:%M Uhr') as txt from mobilithek.v_ladepunkt"),a(44,ce=le`select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis`),a(45,De="select strftime(max(einwohner_stichtag), '%-d.%-m.%Y') as txt from mobilithek.v_ladepunkt_kreis"),[u,U,se,G,X,oe,q,f,je,Ne,qe,He,pt,e,r,P,E,K,J,V,O,H,ie,ue,te,Y,ge,Q,Z,be,de,ae,fe,_e,W,R,k,b,T,S,he,i,re,ke,ce,De,Re,Se,Me,Fe,Je,t,_t,gt,bt,ct,$t,wt,zt]}class $n extends ft{constructor(n){super(),ht(this,n,mn,on,dt,{data:13},null,[-1,-1,-1])}}export{$n as component};
