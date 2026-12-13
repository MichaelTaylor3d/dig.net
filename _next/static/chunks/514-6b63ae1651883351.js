"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[514],{143:(e,t,r)=>{r.d(t,{RK:()=>a,TT:()=>n,hN:()=>function e(t,r,s,l,c,u,h){if(1===t.length&&(0,i.eW)(t[0]))return[{type:n.literal,value:t[0].value}];for(var d=[],p=0;p<t.length;p++){var g=t[p];if((0,i.eW)(g)){d.push({type:n.literal,value:g.value});continue}if((0,i.jA)(g)){"number"==typeof u&&d.push({type:n.literal,value:s.getNumberFormat(r).format(u)});continue}var f=g.value;if(!(c&&f in c))throw new o.Ei(f,h);var b=c[f];if((0,i.Im)(g)){b&&"string"!=typeof b&&"number"!=typeof b||(b="string"==typeof b||"number"==typeof b?String(b):""),d.push({type:"string"==typeof b?n.literal:n.object,value:b});continue}if((0,i.tv)(g)){var m="string"==typeof g.style?l.date[g.style]:(0,i.Tu)(g.style)?g.style.parsedOptions:void 0;d.push({type:n.literal,value:s.getDateTimeFormat(r,m).format(b)});continue}if((0,i.Qh)(g)){var m="string"==typeof g.style?l.time[g.style]:(0,i.Tu)(g.style)?g.style.parsedOptions:l.time.medium;d.push({type:n.literal,value:s.getDateTimeFormat(r,m).format(b)});continue}if((0,i.oF)(g)){var m="string"==typeof g.style?l.number[g.style]:(0,i.N1)(g.style)?g.style.parsedOptions:void 0;m&&m.scale&&(b*=m.scale||1),d.push({type:n.literal,value:s.getNumberFormat(r,m).format(b)});continue}if((0,i.xm)(g)){var y=g.children,v=g.value,E=c[v];if(!a(E))throw new o.Zo(v,"function",h);var x=E(e(y,r,s,l,c,u).map(function(e){return e.value}));Array.isArray(x)||(x=[x]),d.push.apply(d,x.map(function(e){return{type:"string"==typeof e?n.literal:n.object,value:e}}))}if((0,i.Jp)(g)){var T=g.options[b]||g.options.other;if(!T)throw new o.$x(g.value,b,Object.keys(g.options),h);d.push.apply(d,e(T.value,r,s,l,c));continue}if((0,i.N6)(g)){var T=g.options["=".concat(b)];if(!T){if(!Intl.PluralRules)throw new o.IF('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',o.O4.MISSING_INTL_API,h);var w=s.getPluralRules(r,{type:g.pluralType}).select(b-(g.offset||0));T=g.options[w]||g.options.other}if(!T)throw new o.$x(g.value,b,Object.keys(g.options),h);d.push.apply(d,e(T.value,r,s,l,c,b-(g.offset||0)));continue}}return d.length<2?d:d.reduce(function(e,t){var r=e[e.length-1];return r&&r.type===n.literal&&t.type===n.literal?r.value+=t.value:e.push(t),e},[])}});var n,i=r(2850),o=r(6382);function a(e){return"function"==typeof e}!function(e){e[e.literal=0]="literal",e[e.object=1]="object"}(n||(n={}))},2850:(e,t,r)=>{r.d(t,{ZE:()=>i,Im:()=>u,tv:()=>d,Tu:()=>v,eW:()=>c,oF:()=>h,N1:()=>y,N6:()=>f,jA:()=>b,Jp:()=>g,xm:()=>m,Qh:()=>p,qg:()=>Q});var n,i,o,a,s,l=r(4902);function c(e){return e.type===i.literal}function u(e){return e.type===i.argument}function h(e){return e.type===i.number}function d(e){return e.type===i.date}function p(e){return e.type===i.time}function g(e){return e.type===i.select}function f(e){return e.type===i.plural}function b(e){return e.type===i.pound}function m(e){return e.type===i.tag}function y(e){return!!(e&&"object"==typeof e&&e.type===o.number)}function v(e){return!!(e&&"object"==typeof e&&e.type===o.dateTime)}!function(e){e[e.EXPECT_ARGUMENT_CLOSING_BRACE=1]="EXPECT_ARGUMENT_CLOSING_BRACE",e[e.EMPTY_ARGUMENT=2]="EMPTY_ARGUMENT",e[e.MALFORMED_ARGUMENT=3]="MALFORMED_ARGUMENT",e[e.EXPECT_ARGUMENT_TYPE=4]="EXPECT_ARGUMENT_TYPE",e[e.INVALID_ARGUMENT_TYPE=5]="INVALID_ARGUMENT_TYPE",e[e.EXPECT_ARGUMENT_STYLE=6]="EXPECT_ARGUMENT_STYLE",e[e.INVALID_NUMBER_SKELETON=7]="INVALID_NUMBER_SKELETON",e[e.INVALID_DATE_TIME_SKELETON=8]="INVALID_DATE_TIME_SKELETON",e[e.EXPECT_NUMBER_SKELETON=9]="EXPECT_NUMBER_SKELETON",e[e.EXPECT_DATE_TIME_SKELETON=10]="EXPECT_DATE_TIME_SKELETON",e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE=11]="UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",e[e.EXPECT_SELECT_ARGUMENT_OPTIONS=12]="EXPECT_SELECT_ARGUMENT_OPTIONS",e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE=13]="EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE=14]="INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR=15]="EXPECT_SELECT_ARGUMENT_SELECTOR",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR=16]="EXPECT_PLURAL_ARGUMENT_SELECTOR",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT=17]="EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT=18]="EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",e[e.INVALID_PLURAL_ARGUMENT_SELECTOR=19]="INVALID_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR=20]="DUPLICATE_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR=21]="DUPLICATE_SELECT_ARGUMENT_SELECTOR",e[e.MISSING_OTHER_CLAUSE=22]="MISSING_OTHER_CLAUSE",e[e.INVALID_TAG=23]="INVALID_TAG",e[e.INVALID_TAG_NAME=25]="INVALID_TAG_NAME",e[e.UNMATCHED_CLOSING_TAG=26]="UNMATCHED_CLOSING_TAG",e[e.UNCLOSED_TAG=27]="UNCLOSED_TAG"}(n||(n={})),function(e){e[e.literal=0]="literal",e[e.argument=1]="argument",e[e.number=2]="number",e[e.date=3]="date",e[e.time=4]="time",e[e.select=5]="select",e[e.plural=6]="plural",e[e.pound=7]="pound",e[e.tag=8]="tag"}(i||(i={})),function(e){e[e.number=0]="number",e[e.dateTime=1]="dateTime"}(o||(o={}));var E=/[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,x=/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g,T=/[\t-\r \x85\u200E\u200F\u2028\u2029]/i,w=/^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,S=/^(@+)?(\+|#+)?[rs]?$/g,C=/(\*)(0+)|(#+)(0+)|(0+)/g,N=/^(0+)$/;function A(e){var t={};return"r"===e[e.length-1]?t.roundingPriority="morePrecision":"s"===e[e.length-1]&&(t.roundingPriority="lessPrecision"),e.replace(S,function(e,r,n){return"string"!=typeof n?(t.minimumSignificantDigits=r.length,t.maximumSignificantDigits=r.length):"+"===n?t.minimumSignificantDigits=r.length:"#"===r[0]?t.maximumSignificantDigits=r.length:(t.minimumSignificantDigits=r.length,t.maximumSignificantDigits=r.length+("string"==typeof n?n.length:0)),""}),t}function _(e){switch(e){case"sign-auto":return{signDisplay:"auto"};case"sign-accounting":case"()":return{currencySign:"accounting"};case"sign-always":case"+!":return{signDisplay:"always"};case"sign-accounting-always":case"()!":return{signDisplay:"always",currencySign:"accounting"};case"sign-except-zero":case"+?":return{signDisplay:"exceptZero"};case"sign-accounting-except-zero":case"()?":return{signDisplay:"exceptZero",currencySign:"accounting"};case"sign-never":case"+_":return{signDisplay:"never"}}}function H(e){var t=_(e);return t||{}}var B={"001":["H","h"],419:["h","H","hB","hb"],AC:["H","h","hb","hB"],AD:["H","hB"],AE:["h","hB","hb","H"],AF:["H","hb","hB","h"],AG:["h","hb","H","hB"],AI:["H","h","hb","hB"],AL:["h","H","hB"],AM:["H","hB"],AO:["H","hB"],AR:["h","H","hB","hb"],AS:["h","H"],AT:["H","hB"],AU:["h","hb","H","hB"],AW:["H","hB"],AX:["H"],AZ:["H","hB","h"],BA:["H","hB","h"],BB:["h","hb","H","hB"],BD:["h","hB","H"],BE:["H","hB"],BF:["H","hB"],BG:["H","hB","h"],BH:["h","hB","hb","H"],BI:["H","h"],BJ:["H","hB"],BL:["H","hB"],BM:["h","hb","H","hB"],BN:["hb","hB","h","H"],BO:["h","H","hB","hb"],BQ:["H"],BR:["H","hB"],BS:["h","hb","H","hB"],BT:["h","H"],BW:["H","h","hb","hB"],BY:["H","h"],BZ:["H","h","hb","hB"],CA:["h","hb","H","hB"],CC:["H","h","hb","hB"],CD:["hB","H"],CF:["H","h","hB"],CG:["H","hB"],CH:["H","hB","h"],CI:["H","hB"],CK:["H","h","hb","hB"],CL:["h","H","hB","hb"],CM:["H","h","hB"],CN:["H","hB","hb","h"],CO:["h","H","hB","hb"],CP:["H"],CR:["h","H","hB","hb"],CU:["h","H","hB","hb"],CV:["H","hB"],CW:["H","hB"],CX:["H","h","hb","hB"],CY:["h","H","hb","hB"],CZ:["H"],DE:["H","hB"],DG:["H","h","hb","hB"],DJ:["h","H"],DK:["H"],DM:["h","hb","H","hB"],DO:["h","H","hB","hb"],DZ:["h","hB","hb","H"],EA:["H","h","hB","hb"],EC:["h","H","hB","hb"],EE:["H","hB"],EG:["h","hB","hb","H"],EH:["h","hB","hb","H"],ER:["h","H"],ES:["H","hB","h","hb"],ET:["hB","hb","h","H"],FI:["H"],FJ:["h","hb","H","hB"],FK:["H","h","hb","hB"],FM:["h","hb","H","hB"],FO:["H","h"],FR:["H","hB"],GA:["H","hB"],GB:["H","h","hb","hB"],GD:["h","hb","H","hB"],GE:["H","hB","h"],GF:["H","hB"],GG:["H","h","hb","hB"],GH:["h","H"],GI:["H","h","hb","hB"],GL:["H","h"],GM:["h","hb","H","hB"],GN:["H","hB"],GP:["H","hB"],GQ:["H","hB","h","hb"],GR:["h","H","hb","hB"],GT:["h","H","hB","hb"],GU:["h","hb","H","hB"],GW:["H","hB"],GY:["h","hb","H","hB"],HK:["h","hB","hb","H"],HN:["h","H","hB","hb"],HR:["H","hB"],HU:["H","h"],IC:["H","h","hB","hb"],ID:["H"],IE:["H","h","hb","hB"],IL:["H","hB"],IM:["H","h","hb","hB"],IN:["h","H"],IO:["H","h","hb","hB"],IQ:["h","hB","hb","H"],IR:["hB","H"],IS:["H"],IT:["H","hB"],JE:["H","h","hb","hB"],JM:["h","hb","H","hB"],JO:["h","hB","hb","H"],JP:["H","K","h"],KE:["hB","hb","H","h"],KG:["H","h","hB","hb"],KH:["hB","h","H","hb"],KI:["h","hb","H","hB"],KM:["H","h","hB","hb"],KN:["h","hb","H","hB"],KP:["h","H","hB","hb"],KR:["h","H","hB","hb"],KW:["h","hB","hb","H"],KY:["h","hb","H","hB"],KZ:["H","hB"],LA:["H","hb","hB","h"],LB:["h","hB","hb","H"],LC:["h","hb","H","hB"],LI:["H","hB","h"],LK:["H","h","hB","hb"],LR:["h","hb","H","hB"],LS:["h","H"],LT:["H","h","hb","hB"],LU:["H","h","hB"],LV:["H","hB","hb","h"],LY:["h","hB","hb","H"],MA:["H","h","hB","hb"],MC:["H","hB"],MD:["H","hB"],ME:["H","hB","h"],MF:["H","hB"],MG:["H","h"],MH:["h","hb","H","hB"],MK:["H","h","hb","hB"],ML:["H"],MM:["hB","hb","H","h"],MN:["H","h","hb","hB"],MO:["h","hB","hb","H"],MP:["h","hb","H","hB"],MQ:["H","hB"],MR:["h","hB","hb","H"],MS:["H","h","hb","hB"],MT:["H","h"],MU:["H","h"],MV:["H","h"],MW:["h","hb","H","hB"],MX:["h","H","hB","hb"],MY:["hb","hB","h","H"],MZ:["H","hB"],NA:["h","H","hB","hb"],NC:["H","hB"],NE:["H"],NF:["H","h","hb","hB"],NG:["H","h","hb","hB"],NI:["h","H","hB","hb"],NL:["H","hB"],NO:["H","h"],NP:["H","h","hB"],NR:["H","h","hb","hB"],NU:["H","h","hb","hB"],NZ:["h","hb","H","hB"],OM:["h","hB","hb","H"],PA:["h","H","hB","hb"],PE:["h","H","hB","hb"],PF:["H","h","hB"],PG:["h","H"],PH:["h","hB","hb","H"],PK:["h","hB","H"],PL:["H","h"],PM:["H","hB"],PN:["H","h","hb","hB"],PR:["h","H","hB","hb"],PS:["h","hB","hb","H"],PT:["H","hB"],PW:["h","H"],PY:["h","H","hB","hb"],QA:["h","hB","hb","H"],RE:["H","hB"],RO:["H","hB"],RS:["H","hB","h"],RU:["H"],RW:["H","h"],SA:["h","hB","hb","H"],SB:["h","hb","H","hB"],SC:["H","h","hB"],SD:["h","hB","hb","H"],SE:["H"],SG:["h","hb","H","hB"],SH:["H","h","hb","hB"],SI:["H","hB"],SJ:["H"],SK:["H"],SL:["h","hb","H","hB"],SM:["H","h","hB"],SN:["H","h","hB"],SO:["h","H"],SR:["H","hB"],SS:["h","hb","H","hB"],ST:["H","hB"],SV:["h","H","hB","hb"],SX:["H","h","hb","hB"],SY:["h","hB","hb","H"],SZ:["h","hb","H","hB"],TA:["H","h","hb","hB"],TC:["h","hb","H","hB"],TD:["h","H","hB"],TF:["H","h","hB"],TG:["H","hB"],TH:["H","h"],TJ:["H","h"],TL:["H","hB","hb","h"],TM:["H","h"],TN:["h","hB","hb","H"],TO:["h","H"],TR:["H","hB"],TT:["h","hb","H","hB"],TW:["hB","hb","h","H"],TZ:["hB","hb","H","h"],UA:["H","hB","h"],UG:["hB","hb","H","h"],UM:["h","hb","H","hB"],US:["h","hb","H","hB"],UY:["h","H","hB","hb"],UZ:["H","hB","h"],VA:["H","h","hB"],VC:["h","hb","H","hB"],VE:["h","H","hB","hb"],VG:["h","hb","H","hB"],VI:["h","hb","H","hB"],VN:["H","h"],VU:["h","H"],WF:["H","hB"],WS:["h","H"],XK:["H","hB","h"],YE:["h","hB","hb","H"],YT:["H","hB"],ZA:["H","h","hb","hB"],ZM:["h","hb","H","hB"],ZW:["H","h"],"af-ZA":["H","h","hB","hb"],"ar-001":["h","hB","hb","H"],"ca-ES":["H","h","hB"],"en-001":["h","hb","H","hB"],"en-HK":["h","hb","H","hB"],"en-IL":["H","h","hb","hB"],"en-MY":["h","hb","H","hB"],"es-BR":["H","h","hB","hb"],"es-ES":["H","h","hB","hb"],"es-GQ":["H","h","hB","hb"],"fr-CA":["H","h","hB"],"gl-ES":["H","h","hB"],"gu-IN":["hB","hb","h","H"],"hi-IN":["hB","h","H"],"it-CH":["H","h","hB"],"it-IT":["H","h","hB"],"kn-IN":["hB","h","H"],"ml-IN":["hB","h","H"],"mr-IN":["hB","hb","h","H"],"pa-IN":["hB","hb","h","H"],"ta-IN":["hB","h","hb","H"],"te-IN":["hB","h","H"],"zu-ZA":["H","hB","hb","h"]},L=new RegExp("^".concat(E.source,"*")),I=new RegExp("".concat(E.source,"*$"));function P(e,t){return{start:e,end:t}}var R=!!String.prototype.startsWith&&"_a".startsWith("a",1),M=!!String.fromCodePoint,k=!!Object.fromEntries,O=!!String.prototype.codePointAt,F=!!String.prototype.trimStart,j=!!String.prototype.trimEnd,D=Number.isSafeInteger?Number.isSafeInteger:function(e){return"number"==typeof e&&isFinite(e)&&Math.floor(e)===e&&0x1fffffffffffff>=Math.abs(e)},U=!0;try{U=(null==(a=K("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu").exec("a"))?void 0:a[0])==="a"}catch(e){U=!1}var G=R?function(e,t,r){return e.startsWith(t,r)}:function(e,t,r){return e.slice(r,r+t.length)===t},$=M?String.fromCodePoint:function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];for(var n="",i=t.length,o=0;i>o;){if((e=t[o++])>1114111)throw RangeError(e+" is not a valid code point");n+=e<65536?String.fromCharCode(e):String.fromCharCode(((e-=65536)>>10)+55296,e%1024+56320)}return n},X=k?Object.fromEntries:function(e){for(var t={},r=0;r<e.length;r++){var n=e[r],i=n[0],o=n[1];t[i]=o}return t},V=O?function(e,t){return e.codePointAt(t)}:function(e,t){var r,n=e.length;if(!(t<0)&&!(t>=n)){var i=e.charCodeAt(t);return i<55296||i>56319||t+1===n||(r=e.charCodeAt(t+1))<56320||r>57343?i:(i-55296<<10)+(r-56320)+65536}},W=F?function(e){return e.trimStart()}:function(e){return e.replace(L,"")},z=j?function(e){return e.trimEnd()}:function(e){return e.replace(I,"")};function K(e,t){return new RegExp(e,t)}if(U){var Z=K("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu");s=function(e,t){var r;return Z.lastIndex=t,null!=(r=Z.exec(e)[1])?r:""}}else s=function(e,t){for(var r=[];;){var n,i=V(e,t);if(void 0===i||J(i)||(n=i)>=33&&n<=35||36===n||n>=37&&n<=39||40===n||41===n||42===n||43===n||44===n||45===n||n>=46&&n<=47||n>=58&&n<=59||n>=60&&n<=62||n>=63&&n<=64||91===n||92===n||93===n||94===n||96===n||123===n||124===n||125===n||126===n||161===n||n>=162&&n<=165||166===n||167===n||169===n||171===n||172===n||174===n||176===n||177===n||182===n||187===n||191===n||215===n||247===n||n>=8208&&n<=8213||n>=8214&&n<=8215||8216===n||8217===n||8218===n||n>=8219&&n<=8220||8221===n||8222===n||8223===n||n>=8224&&n<=8231||n>=8240&&n<=8248||8249===n||8250===n||n>=8251&&n<=8254||n>=8257&&n<=8259||8260===n||8261===n||8262===n||n>=8263&&n<=8273||8274===n||8275===n||n>=8277&&n<=8286||n>=8592&&n<=8596||n>=8597&&n<=8601||n>=8602&&n<=8603||n>=8604&&n<=8607||8608===n||n>=8609&&n<=8610||8611===n||n>=8612&&n<=8613||8614===n||n>=8615&&n<=8621||8622===n||n>=8623&&n<=8653||n>=8654&&n<=8655||n>=8656&&n<=8657||8658===n||8659===n||8660===n||n>=8661&&n<=8691||n>=8692&&n<=8959||n>=8960&&n<=8967||8968===n||8969===n||8970===n||8971===n||n>=8972&&n<=8991||n>=8992&&n<=8993||n>=8994&&n<=9e3||9001===n||9002===n||n>=9003&&n<=9083||9084===n||n>=9085&&n<=9114||n>=9115&&n<=9139||n>=9140&&n<=9179||n>=9180&&n<=9185||n>=9186&&n<=9254||n>=9255&&n<=9279||n>=9280&&n<=9290||n>=9291&&n<=9311||n>=9472&&n<=9654||9655===n||n>=9656&&n<=9664||9665===n||n>=9666&&n<=9719||n>=9720&&n<=9727||n>=9728&&n<=9838||9839===n||n>=9840&&n<=10087||10088===n||10089===n||10090===n||10091===n||10092===n||10093===n||10094===n||10095===n||10096===n||10097===n||10098===n||10099===n||10100===n||10101===n||n>=10132&&n<=10175||n>=10176&&n<=10180||10181===n||10182===n||n>=10183&&n<=10213||10214===n||10215===n||10216===n||10217===n||10218===n||10219===n||10220===n||10221===n||10222===n||10223===n||n>=10224&&n<=10239||n>=10240&&n<=10495||n>=10496&&n<=10626||10627===n||10628===n||10629===n||10630===n||10631===n||10632===n||10633===n||10634===n||10635===n||10636===n||10637===n||10638===n||10639===n||10640===n||10641===n||10642===n||10643===n||10644===n||10645===n||10646===n||10647===n||10648===n||n>=10649&&n<=10711||10712===n||10713===n||10714===n||10715===n||n>=10716&&n<=10747||10748===n||10749===n||n>=10750&&n<=11007||n>=11008&&n<=11055||n>=11056&&n<=11076||n>=11077&&n<=11078||n>=11079&&n<=11084||n>=11085&&n<=11123||n>=11124&&n<=11125||n>=11126&&n<=11157||11158===n||n>=11159&&n<=11263||n>=11776&&n<=11777||11778===n||11779===n||11780===n||11781===n||n>=11782&&n<=11784||11785===n||11786===n||11787===n||11788===n||11789===n||n>=11790&&n<=11798||11799===n||n>=11800&&n<=11801||11802===n||11803===n||11804===n||11805===n||n>=11806&&n<=11807||11808===n||11809===n||11810===n||11811===n||11812===n||11813===n||11814===n||11815===n||11816===n||11817===n||n>=11818&&n<=11822||11823===n||n>=11824&&n<=11833||n>=11834&&n<=11835||n>=11836&&n<=11839||11840===n||11841===n||11842===n||n>=11843&&n<=11855||n>=11856&&n<=11857||11858===n||n>=11859&&n<=11903||n>=12289&&n<=12291||12296===n||12297===n||12298===n||12299===n||12300===n||12301===n||12302===n||12303===n||12304===n||12305===n||n>=12306&&n<=12307||12308===n||12309===n||12310===n||12311===n||12312===n||12313===n||12314===n||12315===n||12316===n||12317===n||n>=12318&&n<=12319||12320===n||12336===n||64830===n||64831===n||n>=65093&&n<=65094)break;r.push(i),t+=i>=65536?2:1}return $.apply(void 0,r)};var Y=function(){function e(e,t){void 0===t&&(t={}),this.message=e,this.position={offset:0,line:1,column:1},this.ignoreTag=!!t.ignoreTag,this.locale=t.locale,this.requiresOtherClause=!!t.requiresOtherClause,this.shouldParseSkeletons=!!t.shouldParseSkeletons}return e.prototype.parse=function(){if(0!==this.offset())throw Error("parser can only be used once");return this.parseMessage(0,"",!1)},e.prototype.parseMessage=function(e,t,r){for(var o=[];!this.isEOF();){var a=this.char();if(123===a){var s=this.parseArgument(e,r);if(s.err)return s;o.push(s.val)}else if(125===a&&e>0)break;else if(35===a&&("plural"===t||"selectordinal"===t)){var l=this.clonePosition();this.bump(),o.push({type:i.pound,location:P(l,this.clonePosition())})}else if(60!==a||this.ignoreTag||47!==this.peek())if(60===a&&!this.ignoreTag&&q(this.peek()||0)){var s=this.parseTag(e,t);if(s.err)return s;o.push(s.val)}else{var s=this.parseLiteral(e,t);if(s.err)return s;o.push(s.val)}else if(!r)return this.error(n.UNMATCHED_CLOSING_TAG,P(this.clonePosition(),this.clonePosition()));else break}return{val:o,err:null}},e.prototype.parseTag=function(e,t){var r=this.clonePosition();this.bump();var o=this.parseTagName();if(this.bumpSpace(),this.bumpIf("/>"))return{val:{type:i.literal,value:"<".concat(o,"/>"),location:P(r,this.clonePosition())},err:null};if(!this.bumpIf(">"))return this.error(n.INVALID_TAG,P(r,this.clonePosition()));var a=this.parseMessage(e+1,t,!0);if(a.err)return a;var s=a.val,l=this.clonePosition();if(!this.bumpIf("</"))return this.error(n.UNCLOSED_TAG,P(r,this.clonePosition()));if(this.isEOF()||!q(this.char()))return this.error(n.INVALID_TAG,P(l,this.clonePosition()));var c=this.clonePosition();return o!==this.parseTagName()?this.error(n.UNMATCHED_CLOSING_TAG,P(c,this.clonePosition())):(this.bumpSpace(),this.bumpIf(">"))?{val:{type:i.tag,value:o,children:s,location:P(r,this.clonePosition())},err:null}:this.error(n.INVALID_TAG,P(l,this.clonePosition()))},e.prototype.parseTagName=function(){var e,t=this.offset();for(this.bump();!this.isEOF()&&(45===(e=this.char())||46===e||e>=48&&e<=57||95===e||e>=97&&e<=122||e>=65&&e<=90||183==e||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8255&&e<=8256||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039);)this.bump();return this.message.slice(t,this.offset())},e.prototype.parseLiteral=function(e,t){for(var r=this.clonePosition(),n="";;){var o=this.tryParseQuote(t);if(o){n+=o;continue}var a=this.tryParseUnquoted(e,t);if(a){n+=a;continue}var s=this.tryParseLeftAngleBracket();if(s){n+=s;continue}break}var l=P(r,this.clonePosition());return{val:{type:i.literal,value:n,location:l},err:null}},e.prototype.tryParseLeftAngleBracket=function(){var e;return this.isEOF()||60!==this.char()||!this.ignoreTag&&(q(e=this.peek()||0)||47===e)?null:(this.bump(),"<")},e.prototype.tryParseQuote=function(e){if(this.isEOF()||39!==this.char())return null;switch(this.peek()){case 39:return this.bump(),this.bump(),"'";case 123:case 60:case 62:case 125:break;case 35:if("plural"===e||"selectordinal"===e)break;return null;default:return null}this.bump();var t=[this.char()];for(this.bump();!this.isEOF();){var r=this.char();if(39===r)if(39===this.peek())t.push(39),this.bump();else{this.bump();break}else t.push(r);this.bump()}return $.apply(void 0,t)},e.prototype.tryParseUnquoted=function(e,t){if(this.isEOF())return null;var r=this.char();return 60===r||123===r||35===r&&("plural"===t||"selectordinal"===t)||125===r&&e>0?null:(this.bump(),$(r))},e.prototype.parseArgument=function(e,t){var r=this.clonePosition();if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(n.EXPECT_ARGUMENT_CLOSING_BRACE,P(r,this.clonePosition()));if(125===this.char())return this.bump(),this.error(n.EMPTY_ARGUMENT,P(r,this.clonePosition()));var o=this.parseIdentifierIfPossible().value;if(!o)return this.error(n.MALFORMED_ARGUMENT,P(r,this.clonePosition()));if(this.bumpSpace(),this.isEOF())return this.error(n.EXPECT_ARGUMENT_CLOSING_BRACE,P(r,this.clonePosition()));switch(this.char()){case 125:return this.bump(),{val:{type:i.argument,value:o,location:P(r,this.clonePosition())},err:null};case 44:if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(n.EXPECT_ARGUMENT_CLOSING_BRACE,P(r,this.clonePosition()));return this.parseArgumentOptions(e,t,o,r);default:return this.error(n.MALFORMED_ARGUMENT,P(r,this.clonePosition()))}},e.prototype.parseIdentifierIfPossible=function(){var e=this.clonePosition(),t=this.offset(),r=s(this.message,t),n=t+r.length;return this.bumpTo(n),{value:r,location:P(e,this.clonePosition())}},e.prototype.parseArgumentOptions=function(e,t,r,a){var s,c=this.clonePosition(),u=this.parseIdentifierIfPossible().value,h=this.clonePosition();switch(u){case"":return this.error(n.EXPECT_ARGUMENT_TYPE,P(c,h));case"number":case"date":case"time":this.bumpSpace();var d=null;if(this.bumpIf(",")){this.bumpSpace();var p=this.clonePosition(),g=this.parseSimpleArgStyleIfPossible();if(g.err)return g;var f=z(g.val);if(0===f.length)return this.error(n.EXPECT_ARGUMENT_STYLE,P(this.clonePosition(),this.clonePosition()));d={style:f,styleLocation:P(p,this.clonePosition())}}var b=this.tryParseArgumentClose(a);if(b.err)return b;var m=P(a,this.clonePosition());if(d&&G(null==d?void 0:d.style,"::",0)){var y=W(d.style.slice(2));if("number"===u){var g=this.parseNumberSkeletonFromString(y,d.styleLocation);if(g.err)return g;return{val:{type:i.number,value:r,location:m,style:g.val},err:null}}if(0===y.length)return this.error(n.EXPECT_DATE_TIME_SKELETON,m);var v,E=y;this.locale&&(E=function(e,t){for(var r="",n=0;n<e.length;n++){var i=e.charAt(n);if("j"===i){for(var o=0;n+1<e.length&&e.charAt(n+1)===i;)o++,n++;var a=1+(1&o),s=o<2?1:3+(o>>1),l=function(e){var t,r=e.hourCycle;if(void 0===r&&e.hourCycles&&e.hourCycles.length&&(r=e.hourCycles[0]),r)switch(r){case"h24":return"k";case"h23":return"H";case"h12":return"h";case"h11":return"K";default:throw Error("Invalid hourCycle")}var n=e.language;return"root"!==n&&(t=e.maximize().region),(B[t||""]||B[n||""]||B["".concat(n,"-001")]||B["001"])[0]}(t);for(("H"==l||"k"==l)&&(s=0);s-- >0;)r+="a";for(;a-- >0;)r=l+r}else"J"===i?r+="H":r+=i}return r}(y,this.locale));var f={type:o.dateTime,pattern:E,location:d.styleLocation,parsedOptions:this.shouldParseSkeletons?(v={},E.replace(x,function(e){var t=e.length;switch(e[0]){case"G":v.era=4===t?"long":5===t?"narrow":"short";break;case"y":v.year=2===t?"2-digit":"numeric";break;case"Y":case"u":case"U":case"r":throw RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");case"q":case"Q":throw RangeError("`q/Q` (quarter) patterns are not supported");case"M":case"L":v.month=["numeric","2-digit","short","long","narrow"][t-1];break;case"w":case"W":throw RangeError("`w/W` (week) patterns are not supported");case"d":v.day=["numeric","2-digit"][t-1];break;case"D":case"F":case"g":throw RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");case"E":v.weekday=4===t?"long":5===t?"narrow":"short";break;case"e":if(t<4)throw RangeError("`e..eee` (weekday) patterns are not supported");v.weekday=["short","long","narrow","short"][t-4];break;case"c":if(t<4)throw RangeError("`c..ccc` (weekday) patterns are not supported");v.weekday=["short","long","narrow","short"][t-4];break;case"a":v.hour12=!0;break;case"b":case"B":throw RangeError("`b/B` (period) patterns are not supported, use `a` instead");case"h":v.hourCycle="h12",v.hour=["numeric","2-digit"][t-1];break;case"H":v.hourCycle="h23",v.hour=["numeric","2-digit"][t-1];break;case"K":v.hourCycle="h11",v.hour=["numeric","2-digit"][t-1];break;case"k":v.hourCycle="h24",v.hour=["numeric","2-digit"][t-1];break;case"j":case"J":case"C":throw RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");case"m":v.minute=["numeric","2-digit"][t-1];break;case"s":v.second=["numeric","2-digit"][t-1];break;case"S":case"A":throw RangeError("`S/A` (second) patterns are not supported, use `s` instead");case"z":v.timeZoneName=t<4?"short":"long";break;case"Z":case"O":case"v":case"V":case"X":case"x":throw RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")}return""}),v):{}};return{val:{type:"date"===u?i.date:i.time,value:r,location:m,style:f},err:null}}return{val:{type:"number"===u?i.number:"date"===u?i.date:i.time,value:r,location:m,style:null!=(s=null==d?void 0:d.style)?s:null},err:null};case"plural":case"selectordinal":case"select":var T=this.clonePosition();if(this.bumpSpace(),!this.bumpIf(","))return this.error(n.EXPECT_SELECT_ARGUMENT_OPTIONS,P(T,(0,l.Cl)({},T)));this.bumpSpace();var w=this.parseIdentifierIfPossible(),S=0;if("select"!==u&&"offset"===w.value){if(!this.bumpIf(":"))return this.error(n.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,P(this.clonePosition(),this.clonePosition()));this.bumpSpace();var g=this.tryParseDecimalInteger(n.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,n.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);if(g.err)return g;this.bumpSpace(),w=this.parseIdentifierIfPossible(),S=g.val}var C=this.tryParsePluralOrSelectOptions(e,u,t,w);if(C.err)return C;var b=this.tryParseArgumentClose(a);if(b.err)return b;var N=P(a,this.clonePosition());if("select"===u)return{val:{type:i.select,value:r,options:X(C.val),location:N},err:null};return{val:{type:i.plural,value:r,options:X(C.val),offset:S,pluralType:"plural"===u?"cardinal":"ordinal",location:N},err:null};default:return this.error(n.INVALID_ARGUMENT_TYPE,P(c,h))}},e.prototype.tryParseArgumentClose=function(e){return this.isEOF()||125!==this.char()?this.error(n.EXPECT_ARGUMENT_CLOSING_BRACE,P(e,this.clonePosition())):(this.bump(),{val:!0,err:null})},e.prototype.parseSimpleArgStyleIfPossible=function(){for(var e=0,t=this.clonePosition();!this.isEOF();)switch(this.char()){case 39:this.bump();var r=this.clonePosition();if(!this.bumpUntil("'"))return this.error(n.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE,P(r,this.clonePosition()));this.bump();break;case 123:e+=1,this.bump();break;case 125:if(!(e>0))return{val:this.message.slice(t.offset,this.offset()),err:null};e-=1;break;default:this.bump()}return{val:this.message.slice(t.offset,this.offset()),err:null}},e.prototype.parseNumberSkeletonFromString=function(e,t){var r=[];try{r=function(e){if(0===e.length)throw Error("Number skeleton cannot be empty");for(var t=e.split(T).filter(function(e){return e.length>0}),r=[],n=0;n<t.length;n++){var i=t[n].split("/");if(0===i.length)throw Error("Invalid number skeleton");for(var o=i[0],a=i.slice(1),s=0;s<a.length;s++)if(0===a[s].length)throw Error("Invalid number skeleton");r.push({stem:o,options:a})}return r}(e)}catch(e){return this.error(n.INVALID_NUMBER_SKELETON,t)}return{val:{type:o.number,tokens:r,location:t,parsedOptions:this.shouldParseSkeletons?function(e){for(var t={},r=0;r<e.length;r++){var n=e[r];switch(n.stem){case"percent":case"%":t.style="percent";continue;case"%x100":t.style="percent",t.scale=100;continue;case"currency":t.style="currency",t.currency=n.options[0];continue;case"group-off":case",_":t.useGrouping=!1;continue;case"precision-integer":case".":t.maximumFractionDigits=0;continue;case"measure-unit":case"unit":t.style="unit",t.unit=n.options[0].replace(/^(.*?)-/,"");continue;case"compact-short":case"K":t.notation="compact",t.compactDisplay="short";continue;case"compact-long":case"KK":t.notation="compact",t.compactDisplay="long";continue;case"scientific":t=(0,l.Cl)((0,l.Cl)((0,l.Cl)({},t),{notation:"scientific"}),n.options.reduce(function(e,t){return(0,l.Cl)((0,l.Cl)({},e),H(t))},{}));continue;case"engineering":t=(0,l.Cl)((0,l.Cl)((0,l.Cl)({},t),{notation:"engineering"}),n.options.reduce(function(e,t){return(0,l.Cl)((0,l.Cl)({},e),H(t))},{}));continue;case"notation-simple":t.notation="standard";continue;case"unit-width-narrow":t.currencyDisplay="narrowSymbol",t.unitDisplay="narrow";continue;case"unit-width-short":t.currencyDisplay="code",t.unitDisplay="short";continue;case"unit-width-full-name":t.currencyDisplay="name",t.unitDisplay="long";continue;case"unit-width-iso-code":t.currencyDisplay="symbol";continue;case"scale":t.scale=parseFloat(n.options[0]);continue;case"rounding-mode-floor":t.roundingMode="floor";continue;case"rounding-mode-ceiling":t.roundingMode="ceil";continue;case"rounding-mode-down":t.roundingMode="trunc";continue;case"rounding-mode-up":t.roundingMode="expand";continue;case"rounding-mode-half-even":t.roundingMode="halfEven";continue;case"rounding-mode-half-down":t.roundingMode="halfTrunc";continue;case"rounding-mode-half-up":t.roundingMode="halfExpand";continue;case"integer-width":if(n.options.length>1)throw RangeError("integer-width stems only accept a single optional option");n.options[0].replace(C,function(e,r,n,i,o,a){if(r)t.minimumIntegerDigits=n.length;else if(i&&o)throw Error("We currently do not support maximum integer digits");else if(a)throw Error("We currently do not support exact integer digits");return""});continue}if(N.test(n.stem)){t.minimumIntegerDigits=n.stem.length;continue}if(w.test(n.stem)){if(n.options.length>1)throw RangeError("Fraction-precision stems only accept a single optional option");n.stem.replace(w,function(e,r,n,i,o,a){return"*"===n?t.minimumFractionDigits=r.length:i&&"#"===i[0]?t.maximumFractionDigits=i.length:o&&a?(t.minimumFractionDigits=o.length,t.maximumFractionDigits=o.length+a.length):(t.minimumFractionDigits=r.length,t.maximumFractionDigits=r.length),""});var i=n.options[0];"w"===i?t=(0,l.Cl)((0,l.Cl)({},t),{trailingZeroDisplay:"stripIfInteger"}):i&&(t=(0,l.Cl)((0,l.Cl)({},t),A(i)));continue}if(S.test(n.stem)){t=(0,l.Cl)((0,l.Cl)({},t),A(n.stem));continue}var o=_(n.stem);o&&(t=(0,l.Cl)((0,l.Cl)({},t),o));var a=function(e){var t;if("E"===e[0]&&"E"===e[1]?(t={notation:"engineering"},e=e.slice(2)):"E"===e[0]&&(t={notation:"scientific"},e=e.slice(1)),t){var r=e.slice(0,2);if("+!"===r?(t.signDisplay="always",e=e.slice(2)):"+?"===r&&(t.signDisplay="exceptZero",e=e.slice(2)),!N.test(e))throw Error("Malformed concise eng/scientific notation");t.minimumIntegerDigits=e.length}return t}(n.stem);a&&(t=(0,l.Cl)((0,l.Cl)({},t),a))}return t}(r):{}},err:null}},e.prototype.tryParsePluralOrSelectOptions=function(e,t,r,i){for(var o,a=!1,s=[],l=new Set,c=i.value,u=i.location;;){if(0===c.length){var h=this.clonePosition();if("select"!==t&&this.bumpIf("=")){var d=this.tryParseDecimalInteger(n.EXPECT_PLURAL_ARGUMENT_SELECTOR,n.INVALID_PLURAL_ARGUMENT_SELECTOR);if(d.err)return d;u=P(h,this.clonePosition()),c=this.message.slice(h.offset,this.offset())}else break}if(l.has(c))return this.error("select"===t?n.DUPLICATE_SELECT_ARGUMENT_SELECTOR:n.DUPLICATE_PLURAL_ARGUMENT_SELECTOR,u);"other"===c&&(a=!0),this.bumpSpace();var p=this.clonePosition();if(!this.bumpIf("{"))return this.error("select"===t?n.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT:n.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT,P(this.clonePosition(),this.clonePosition()));var g=this.parseMessage(e+1,t,r);if(g.err)return g;var f=this.tryParseArgumentClose(p);if(f.err)return f;s.push([c,{value:g.val,location:P(p,this.clonePosition())}]),l.add(c),this.bumpSpace(),c=(o=this.parseIdentifierIfPossible()).value,u=o.location}return 0===s.length?this.error("select"===t?n.EXPECT_SELECT_ARGUMENT_SELECTOR:n.EXPECT_PLURAL_ARGUMENT_SELECTOR,P(this.clonePosition(),this.clonePosition())):this.requiresOtherClause&&!a?this.error(n.MISSING_OTHER_CLAUSE,P(this.clonePosition(),this.clonePosition())):{val:s,err:null}},e.prototype.tryParseDecimalInteger=function(e,t){var r=1,n=this.clonePosition();this.bumpIf("+")||this.bumpIf("-")&&(r=-1);for(var i=!1,o=0;!this.isEOF();){var a=this.char();if(a>=48&&a<=57)i=!0,o=10*o+(a-48),this.bump();else break}var s=P(n,this.clonePosition());return i?D(o*=r)?{val:o,err:null}:this.error(t,s):this.error(e,s)},e.prototype.offset=function(){return this.position.offset},e.prototype.isEOF=function(){return this.offset()===this.message.length},e.prototype.clonePosition=function(){return{offset:this.position.offset,line:this.position.line,column:this.position.column}},e.prototype.char=function(){var e=this.position.offset;if(e>=this.message.length)throw Error("out of bound");var t=V(this.message,e);if(void 0===t)throw Error("Offset ".concat(e," is at invalid UTF-16 code unit boundary"));return t},e.prototype.error=function(e,t){return{val:null,err:{kind:e,message:this.message,location:t}}},e.prototype.bump=function(){if(!this.isEOF()){var e=this.char();10===e?(this.position.line+=1,this.position.column=1,this.position.offset+=1):(this.position.column+=1,this.position.offset+=e<65536?1:2)}},e.prototype.bumpIf=function(e){if(G(this.message,e,this.offset())){for(var t=0;t<e.length;t++)this.bump();return!0}return!1},e.prototype.bumpUntil=function(e){var t=this.offset(),r=this.message.indexOf(e,t);return r>=0?(this.bumpTo(r),!0):(this.bumpTo(this.message.length),!1)},e.prototype.bumpTo=function(e){if(this.offset()>e)throw Error("targetOffset ".concat(e," must be greater than or equal to the current offset ").concat(this.offset()));for(e=Math.min(e,this.message.length);;){var t=this.offset();if(t===e)break;if(t>e)throw Error("targetOffset ".concat(e," is at invalid UTF-16 code unit boundary"));if(this.bump(),this.isEOF())break}},e.prototype.bumpSpace=function(){for(;!this.isEOF()&&J(this.char());)this.bump()},e.prototype.peek=function(){if(this.isEOF())return null;var e=this.char(),t=this.offset(),r=this.message.charCodeAt(t+(e>=65536?2:1));return null!=r?r:null},e}();function q(e){return e>=97&&e<=122||e>=65&&e<=90}function J(e){return e>=9&&e<=13||32===e||133===e||e>=8206&&e<=8207||8232===e||8233===e}function Q(e,t){void 0===t&&(t={});var r=new Y(e,t=(0,l.Cl)({shouldParseSkeletons:!0,requiresOtherClause:!0},t)).parse();if(r.err){var i=SyntaxError(n[r.err.kind]);throw i.location=r.err.location,i.originalMessage=r.err.message,i}return(null==t?void 0:t.captureLocation)||function e(t){t.forEach(function(t){if(delete t.location,g(t)||f(t))for(var r in t.options)delete t.options[r].location,e(t.options[r].value);else h(t)&&y(t.style)||(d(t)||p(t))&&v(t.style)?delete t.style.location:m(t)&&e(t.children)})}(r.val),r.val}},3279:(e,t,r)=>{r.d(t,{S:()=>l});var n=r(4902),i=r(8149),o=r(2850),a=r(143);function s(e){return{create:function(){return{get:function(t){return e[t]},set:function(t,r){e[t]=r}}}}}var l=function(){function e(t,r,o,l){void 0===r&&(r=e.defaultLocale);var c,u,h=this;if(this.formatterCache={number:{},dateTime:{},pluralRules:{}},this.format=function(e){var t=h.formatToParts(e);if(1===t.length)return t[0].value;var r=t.reduce(function(e,t){return e.length&&t.type===a.TT.literal&&"string"==typeof e[e.length-1]?e[e.length-1]+=t.value:e.push(t.value),e},[]);return r.length<=1?r[0]||"":r},this.formatToParts=function(e){return(0,a.hN)(h.ast,h.locales,h.formatters,h.formats,e,void 0,h.message)},this.resolvedOptions=function(){var e;return{locale:(null==(e=h.resolvedLocale)?void 0:e.toString())||Intl.NumberFormat.supportedLocalesOf(h.locales)[0]}},this.getAst=function(){return h.ast},this.locales=r,this.resolvedLocale=e.resolveLocale(r),"string"==typeof t){if(this.message=t,!e.__parse)throw TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");var d=l||{},p=(d.formatters,(0,n.Tt)(d,["formatters"]));this.ast=e.__parse(t,(0,n.Cl)((0,n.Cl)({},p),{locale:this.resolvedLocale}))}else this.ast=t;if(!Array.isArray(this.ast))throw TypeError("A message must be provided as a String or AST.");this.formats=(c=e.formats,o?Object.keys(c).reduce(function(e,t){var r,i;return e[t]=(r=c[t],(i=o[t])?(0,n.Cl)((0,n.Cl)((0,n.Cl)({},r||{}),i||{}),Object.keys(r).reduce(function(e,t){return e[t]=(0,n.Cl)((0,n.Cl)({},r[t]),i[t]||{}),e},{})):r),e},(0,n.Cl)({},c)):c),this.formatters=l&&l.formatters||(void 0===(u=this.formatterCache)&&(u={number:{},dateTime:{},pluralRules:{}}),{getNumberFormat:(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.NumberFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:s(u.number),strategy:i.W.variadic}),getDateTimeFormat:(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.DateTimeFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:s(u.dateTime),strategy:i.W.variadic}),getPluralRules:(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.PluralRules).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:s(u.pluralRules),strategy:i.W.variadic})})}return Object.defineProperty(e,"defaultLocale",{get:function(){return e.memoizedDefaultLocale||(e.memoizedDefaultLocale=new Intl.NumberFormat().resolvedOptions().locale),e.memoizedDefaultLocale},enumerable:!1,configurable:!0}),e.memoizedDefaultLocale=null,e.resolveLocale=function(e){if(void 0!==Intl.Locale){var t=Intl.NumberFormat.supportedLocalesOf(e);return new Intl.Locale(t.length>0?t[0]:"string"==typeof e?e:e[0])}},e.__parse=o.qg,e.formats={number:{integer:{maximumFractionDigits:0},currency:{style:"currency"},percent:{style:"percent"}},date:{short:{month:"numeric",day:"numeric",year:"2-digit"},medium:{month:"short",day:"numeric",year:"numeric"},long:{month:"long",day:"numeric",year:"numeric"},full:{weekday:"long",month:"long",day:"numeric",year:"numeric"}},time:{short:{hour:"numeric",minute:"numeric"},medium:{hour:"numeric",minute:"numeric",second:"numeric"},long:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"},full:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"}}},e}()},3520:(e,t,r)=>{var n=r(8128),i={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},o={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};function l(e){return n.isMemo(e)?a:s[e.$$typeof]||i}s[n.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s[n.Memo]=a;var c=Object.defineProperty,u=Object.getOwnPropertyNames,h=Object.getOwnPropertySymbols,d=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,g=Object.prototype;e.exports=function e(t,r,n){if("string"!=typeof r){if(g){var i=p(r);i&&i!==g&&e(t,i,n)}var a=u(r);h&&(a=a.concat(h(r)));for(var s=l(t),f=l(r),b=0;b<a.length;++b){var m=a[b];if(!o[m]&&!(n&&n[m])&&!(f&&f[m])&&!(s&&s[m])){var y=d(r,m);try{c(t,m,y)}catch(e){}}}}return t}},3906:(e,t,r)=>{r.d(t,{V1:()=>o});var n=r(4902),i=r(8149);function o(e,t,r){if(void 0===r&&(r=Error),!e)throw new r(t)}(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.NumberFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{strategy:i.W.variadic}),(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.DateTimeFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{strategy:i.W.variadic}),(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.PluralRules).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{strategy:i.W.variadic}),(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.Locale).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{strategy:i.W.variadic}),(0,i.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.ListFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{strategy:i.W.variadic})},3933:(e,t,r)=>{r.d(t,{F3:()=>d,GT:()=>h,J9:()=>s,JF:()=>l,MT:()=>c});var n=r(4902),i=r(3279),o=r(8149),a=r(6186);function s(e,t,r){return void 0===r&&(r={}),t.reduce(function(t,n){return n in e?t[n]=e[n]:n in r&&(t[n]=r[n]),t},{})}var l={formats:{},messages:{},timeZone:void 0,defaultLocale:"en",defaultFormats:{},fallbackOnEmptyString:!0,onError:function(e){},onWarn:function(e){}};function c(){return{dateTime:{},number:{},message:{},relativeTime:{},pluralRules:{},list:{},displayNames:{}}}function u(e){return{create:function(){return{get:function(t){return e[t]},set:function(t,r){e[t]=r}}}}}function h(e){void 0===e&&(e=c());var t=Intl.RelativeTimeFormat,r=Intl.ListFormat,a=Intl.DisplayNames,s=(0,o.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.DateTimeFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:u(e.dateTime),strategy:o.W.variadic}),l=(0,o.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.NumberFormat).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:u(e.number),strategy:o.W.variadic}),h=(0,o.B)(function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return new((e=Intl.PluralRules).bind.apply(e,(0,n.fX)([void 0],t,!1)))},{cache:u(e.pluralRules),strategy:o.W.variadic});return{getDateTimeFormat:s,getNumberFormat:l,getMessageFormat:(0,o.B)(function(e,t,r,o){return new i.S(e,t,r,(0,n.Cl)({formatters:{getNumberFormat:l,getDateTimeFormat:s,getPluralRules:h}},o||{}))},{cache:u(e.message),strategy:o.W.variadic}),getRelativeTimeFormat:(0,o.B)(function(){for(var e=[],r=0;r<arguments.length;r++)e[r]=arguments[r];return new(t.bind.apply(t,(0,n.fX)([void 0],e,!1)))},{cache:u(e.relativeTime),strategy:o.W.variadic}),getPluralRules:h,getListFormat:(0,o.B)(function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new(r.bind.apply(r,(0,n.fX)([void 0],e,!1)))},{cache:u(e.list),strategy:o.W.variadic}),getDisplayNames:(0,o.B)(function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new(a.bind.apply(a,(0,n.fX)([void 0],e,!1)))},{cache:u(e.displayNames),strategy:o.W.variadic})}}function d(e,t,r,n){var i,o=e&&e[t];if(o&&(i=o[r]),i)return i;n(new a.OC("No ".concat(t," format named: ").concat(r)))}},4902:(e,t,r)=>{r.d(t,{C6:()=>i,Cl:()=>o,Tt:()=>a,fX:()=>s});var n=function(e,t){return(n=Object.setPrototypeOf||({__proto__:[]})instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])})(e,t)};function i(e,t){if("function"!=typeof t&&null!==t)throw TypeError("Class extends value "+String(t)+" is not a constructor or null");function r(){this.constructor=e}n(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r)}var o=function(){return(o=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<n;r++)for(var i in t=arguments[r])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function a(e,t){var r={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols)for(var i=0,n=Object.getOwnPropertySymbols(e);i<n.length;i++)0>t.indexOf(n[i])&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(r[n[i]]=e[n[i]]);return r}Object.create;function s(e,t,r){if(r||2==arguments.length)for(var n,i=0,o=t.length;i<o;i++)!n&&i in t||(n||(n=Array.prototype.slice.call(t,0,i)),n[i]=t[i]);return e.concat(n||Array.prototype.slice.call(t))}Object.create,"function"==typeof SuppressedError&&SuppressedError},5200:(e,t,r)=>{r.d(t,{A:()=>$});var n=r(4902),i=r(3933),o=r(4232),a=r(7154),s=r(7672),l=r(3906),c=r(3279),u=r(6186),h=r(2850);function d(e,t){return Object.keys(e).reduce(function(r,i){return r[i]=(0,n.Cl)({timeZone:t},e[i]),r},{})}function p(e,t){return Object.keys((0,n.Cl)((0,n.Cl)({},e),t)).reduce(function(r,i){return r[i]=(0,n.Cl)((0,n.Cl)({},e[i]||{}),t[i]||{}),r},{})}function g(e,t){if(!t)return e;var r=c.S.formats;return(0,n.Cl)((0,n.Cl)((0,n.Cl)({},r),e),{date:p(d(r.date,t),d(e.date||{},t)),time:p(d(r.time,t),d(e.time||{},t))})}var f=function(e,t,r,i,o){var a=e.locale,s=e.formats,c=e.messages,d=e.defaultLocale,p=e.defaultFormats,f=e.fallbackOnEmptyString,b=e.onError,m=e.timeZone,y=e.defaultRichTextElements;void 0===r&&(r={id:""});var v=r.id,E=r.defaultMessage;(0,l.V1)(!!v,"[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.io/docs/tooling/linter#enforce-id)\nto autofix this issue");var x=String(v),T=c&&Object.prototype.hasOwnProperty.call(c,x)&&c[x];if(Array.isArray(T)&&1===T.length&&T[0].type===h.ZE.literal)return T[0].value;if(!i&&T&&"string"==typeof T&&!y)return T.replace(/'\{(.*?)\}'/gi,"{$1}");if(i=(0,n.Cl)((0,n.Cl)({},y),i||{}),s=g(s,m),p=g(p,m),!T){if(!1===f&&""===T)return T;if((!E||a&&a.toLowerCase()!==d.toLowerCase())&&b(new u.sb(r,a)),E)try{var w=t.getMessageFormat(E,d,p,o);return w.format(i)}catch(e){return b(new u.Ho('Error formatting default message for: "'.concat(x,'", rendering default message verbatim'),a,r,e)),"string"==typeof E?E:x}return x}try{var w=t.getMessageFormat(T,a,s,(0,n.Cl)({formatters:t},o||{}));return w.format(i)}catch(e){b(new u.Ho('Error formatting message: "'.concat(x,'", using ').concat(E?"default message":"id"," as fallback."),a,r,e))}if(E)try{var w=t.getMessageFormat(E,d,p,o);return w.format(i)}catch(e){b(new u.Ho('Error formatting the default message for: "'.concat(x,'", rendering message verbatim'),a,r,e))}return"string"==typeof T?T:"string"==typeof E?E:x},b=["style","currency","unit","unitDisplay","useGrouping","minimumIntegerDigits","minimumFractionDigits","maximumFractionDigits","minimumSignificantDigits","maximumSignificantDigits","compactDisplay","currencyDisplay","currencySign","notation","signDisplay","unit","unitDisplay","numberingSystem","trailingZeroDisplay","roundingPriority","roundingIncrement","roundingMode"];function m(e,t,r){var n=e.locale,o=e.formats,a=e.onError;void 0===r&&(r={});var s=r.format,l=s&&(0,i.F3)(o,"number",s,a)||{};return t(n,(0,i.J9)(r,b,l))}function y(e,t,r,n){void 0===n&&(n={});try{return m(e,t,n).format(r)}catch(t){e.onError(new u.pg("Error formatting number.",e.locale,t))}return String(r)}function v(e,t,r,n){void 0===n&&(n={});try{return m(e,t,n).formatToParts(r)}catch(t){e.onError(new u.pg("Error formatting number.",e.locale,t))}return[]}var E=r(6382),x=["numeric","style"];function T(e,t,r,n,o){void 0===o&&(o={}),n||(n="second"),Intl.RelativeTimeFormat||e.onError(new E.IF('Intl.RelativeTimeFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-relativetimeformat"\n',E.O4.MISSING_INTL_API));try{var a,s,l,c,h,d;return(a=o,s=e.locale,l=e.formats,c=e.onError,void 0===a&&(a={}),d=!!(h=a.format)&&(0,i.F3)(l,"relative",h,c)||{},t(s,(0,i.J9)(a,x,d))).format(r,n)}catch(t){e.onError(new u.pg("Error formatting relative time.",e.locale,t))}return String(r)}var w=["formatMatcher","timeZone","hour12","weekday","era","year","month","day","hour","minute","second","timeZoneName","hourCycle","dateStyle","timeStyle","calendar","numberingSystem","fractionalSecondDigits"];function S(e,t,r,o){var a=e.locale,s=e.formats,l=e.onError,c=e.timeZone;void 0===o&&(o={});var u=o.format,h=(0,n.Cl)((0,n.Cl)({},c&&{timeZone:c}),u&&(0,i.F3)(s,t,u,l)),d=(0,i.J9)(o,w,h);return"time"!==t||d.hour||d.minute||d.second||d.timeStyle||d.dateStyle||(d=(0,n.Cl)((0,n.Cl)({},d),{hour:"numeric",minute:"numeric"})),r(a,d)}function C(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var i=r[0],o=r[1],a="string"==typeof i?new Date(i||0):i;try{return S(e,"date",t,void 0===o?{}:o).format(a)}catch(t){e.onError(new u.pg("Error formatting date.",e.locale,t))}return String(a)}function N(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var i=r[0],o=r[1],a="string"==typeof i?new Date(i||0):i;try{return S(e,"time",t,void 0===o?{}:o).format(a)}catch(t){e.onError(new u.pg("Error formatting time.",e.locale,t))}return String(a)}function A(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var o=r[0],a=r[1],s=r[2],l=e.timeZone,c=e.locale,h=e.onError,d=(0,i.J9)(void 0===s?{}:s,w,l?{timeZone:l}:{});try{return t(c,d).formatRange(o,a)}catch(t){h(new u.pg("Error formatting date time range.",e.locale,t))}return String(o)}function _(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var i=r[0],o=r[1],a="string"==typeof i?new Date(i||0):i;try{return S(e,"date",t,void 0===o?{}:o).formatToParts(a)}catch(t){e.onError(new u.pg("Error formatting date.",e.locale,t))}return[]}function H(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var i=r[0],o=r[1],a="string"==typeof i?new Date(i||0):i;try{return S(e,"time",t,void 0===o?{}:o).formatToParts(a)}catch(t){e.onError(new u.pg("Error formatting time.",e.locale,t))}return[]}var B=["type"];function L(e,t,r,n){var o=e.locale,a=e.onError;void 0===n&&(n={}),Intl.PluralRules||a(new E.IF('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',E.O4.MISSING_INTL_API));var s=(0,i.J9)(n,B);try{return t(o,s).select(r)}catch(e){a(new u.pg("Error formatting plural.",o,e))}return"other"}var I=["type","style"],P=Date.now();function R(e,t,r,n){void 0===n&&(n={});var i=M(e,t,r,n).reduce(function(e,t){var r=t.value;return"string"!=typeof r?e.push(r):"string"==typeof e[e.length-1]?e[e.length-1]+=r:e.push(r),e},[]);return 1===i.length?i[0]:0===i.length?"":i}function M(e,t,r,o){var a=e.locale,s=e.onError;void 0===o&&(o={}),Intl.ListFormat||s(new E.IF('Intl.ListFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-listformat"\n',E.O4.MISSING_INTL_API));var l=(0,i.J9)(o,I);try{var c={},h=r.map(function(e,t){if("object"==typeof e){var r="".concat(P,"_").concat(t,"_").concat(P);return c[r]=e,r}return String(e)});return t(a,l).formatToParts(h).map(function(e){return"literal"===e.type?e:(0,n.Cl)((0,n.Cl)({},e),{value:c[e.value]||e.value})})}catch(e){s(new u.pg("Error formatting list.",a,e))}return r}var k=["style","type","fallback","languageDisplay"];function O(e,t,r,n){var o=e.locale,a=e.onError;Intl.DisplayNames||a(new E.IF('Intl.DisplayNames is not available in this environment.\nTry polyfilling it using "@formatjs/intl-displaynames"\n',E.O4.MISSING_INTL_API));var s=(0,i.J9)(n,k);try{return t(o,s).of(r)}catch(e){a(new u.pg("Error formatting display name.",o,e))}}var F=r(143);function j(e){return e?Object.keys(e).reduce(function(t,r){var n=e[r];return t[r]=(0,F.RK)(n)?(0,a.yU)(n):n,t},{}):e}var D=function(e,t,r,i){for(var a=[],s=4;s<arguments.length;s++)a[s-4]=arguments[s];var l=j(i),c=f.apply(void 0,(0,n.fX)([e,t,r,l],a,!1));return Array.isArray(c)?o.Children.toArray(c):c},U=function(e,t){var r,o,s,l,c,h,d,p=e.defaultRichTextElements,g=(0,n.Tt)(e,["defaultRichTextElements"]),b=j(p),m=(r=(0,n.Cl)((0,n.Cl)((0,n.Cl)({},a.JF),g),{defaultRichTextElements:b}),o=(0,i.GT)(t),l=(s=(0,n.Cl)((0,n.Cl)({},i.JF),r)).locale,c=s.defaultLocale,h=s.onError,l?!Intl.NumberFormat.supportedLocalesOf(l).length&&h?h(new u.hr('Missing locale data for locale: "'.concat(l,'" in Intl.NumberFormat. Using default locale: "').concat(c,'" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))):!Intl.DateTimeFormat.supportedLocalesOf(l).length&&h&&h(new u.hr('Missing locale data for locale: "'.concat(l,'" in Intl.DateTimeFormat. Using default locale: "').concat(c,'" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))):(h&&h(new u.uo('"locale" was not configured, using "'.concat(c,'" as fallback. See https://formatjs.io/docs/react-intl/api#intlshape for more details'))),s.locale=s.defaultLocale||"en"),s.onWarn&&s.defaultRichTextElements&&"string"==typeof(d=s.messages||{})[Object.keys(d)[0]]&&s.onWarn('[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. \nPlease consider using "@formatjs/cli" to pre-compile your messages for performance.\nFor more details see https://formatjs.io/docs/getting-started/message-distribution'),(0,n.Cl)((0,n.Cl)({},s),{formatters:o,formatNumber:y.bind(null,s,o.getNumberFormat),formatNumberToParts:v.bind(null,s,o.getNumberFormat),formatRelativeTime:T.bind(null,s,o.getRelativeTimeFormat),formatDate:C.bind(null,s,o.getDateTimeFormat),formatDateToParts:_.bind(null,s,o.getDateTimeFormat),formatTime:N.bind(null,s,o.getDateTimeFormat),formatDateTimeRange:A.bind(null,s,o.getDateTimeFormat),formatTimeToParts:H.bind(null,s,o.getDateTimeFormat),formatPlural:L.bind(null,s,o.getPluralRules),formatMessage:f.bind(null,s,o),$t:f.bind(null,s,o),formatList:R.bind(null,s,o.getListFormat),formatListToParts:M.bind(null,s,o.getListFormat),formatDisplayName:O.bind(null,s,o.getDisplayNames)})),E={locale:m.locale,timeZone:m.timeZone,fallbackOnEmptyString:m.fallbackOnEmptyString,formats:m.formats,defaultLocale:m.defaultLocale,defaultFormats:m.defaultFormats,messages:m.messages,onError:m.onError,defaultRichTextElements:b};return(0,n.Cl)((0,n.Cl)({},m),{formatMessage:D.bind(null,E,m.formatters),$t:D.bind(null,E,m.formatters)})};function G(e){return{locale:e.locale,timeZone:e.timeZone,fallbackOnEmptyString:e.fallbackOnEmptyString,formats:e.formats,textComponent:e.textComponent,messages:e.messages,defaultLocale:e.defaultLocale,defaultFormats:e.defaultFormats,onError:e.onError,onWarn:e.onWarn,wrapRichTextChunksInFragment:e.wrapRichTextChunksInFragment,defaultRichTextElements:e.defaultRichTextElements}}let $=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.cache=(0,i.MT)(),t.state={cache:t.cache,intl:U(G(t.props),t.cache),prevConfig:G(t.props)},t}return(0,n.C6)(t,e),t.getDerivedStateFromProps=function(e,t){var r=t.prevConfig,n=t.cache,i=G(e);return(0,a.bN)(r,i)?null:{intl:U(i,n),prevConfig:i}},t.prototype.render=function(){return(0,a.HM)(this.state.intl),o.createElement(s.Kq,{value:this.state.intl},this.props.children)},t.displayName="IntlProvider",t.defaultProps=a.JF,t}(o.PureComponent)},5277:(e,t,r)=>{r.d(t,{Hq:()=>x,xB:()=>k});var n=r(4232),i=r(7876),o=["debug","log","info","warn","error"];function a(e){return e.map(e=>{if("string"==typeof e)return e;if(e instanceof Error)return`${e.name}: ${e.message}`;if("object"==typeof e&&null!==e)try{return JSON.stringify(e)}catch{}return String(e)}).join(" ")}function s(e){return{level:"network",ts_ms:e.ts_ms,text:`${e.method} ${e.url} \u2192 ${e.status} (${e.duration_ms}ms)`}}var l="data-dig-bugreport",c=new Set(["script","noscript","style","link","meta","title","base","iframe","object","embed","template","audio","video","source","track"]);function u(e,t,r){let n=r.getComputedStyle(e),i="";for(let e=0;e<n.length;e+=1){let t=n.item(e);i+=`${t}:${n.getPropertyValue(t)};`}i&&t.setAttribute("style",i)}async function h(e,t){try{let n="undefined"!=typeof AbortController?new AbortController:null,i=n?setTimeout(()=>n.abort(),t):null;try{var r;let t=await fetch(e,{signal:n?.signal});if(!t.ok)return null;return await (r=await t.blob(),new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error??Error("Failed to read blob")),n.readAsDataURL(r)}))}finally{i&&clearTimeout(i)}}catch{return null}}var d=/url\(\s*(?!["']?data:)[^)]*\)/gi;async function p(e,t=1500){let r=Array.from(e.querySelectorAll("img"));for(let n of(await Promise.all(r.map(async e=>{e.removeAttribute("srcset");let r=e.getAttribute("src");if(!r||r.startsWith("data:"))return;let n=await h(r,t);n?e.setAttribute("src",n):e.removeAttribute("src")})),[e,...Array.from(e.querySelectorAll("[style]"))])){let e=n.getAttribute?.("style");e&&d.test(e)&&n.setAttribute("style",e.replace(d,"none")),d.lastIndex=0}}async function g(){let e=navigator.mediaDevices;if(!e?.getDisplayMedia)return null;let t=null;try{t=await e.getDisplayMedia({video:!0});let r=document.createElement("video");r.srcObject=t,r.muted=!0,await r.play().catch(()=>void 0);let n=document.createElement("canvas");n.width=r.videoWidth||1,n.height=r.videoHeight||1;let i=n.getContext("2d");if(!i)return null;return i.drawImage(r,0,0,n.width,n.height),n.toDataURL("image/png")}catch{return null}finally{t?.getTracks().forEach(e=>e.stop())}}function f(e){if("string"!=typeof e)return;let t=e.trim();return""===t?void 0:t}var b=class extends Error{constructor(e,t){super(e),this.name="ApiError",this.status=t?.status,this.cause=t?.cause}};async function m(e){let t;try{t=await fetch(`${e}/v1/challenge`,{method:"GET"})}catch(e){throw new b("Could not reach the bug-report service.",{cause:e})}if(!t.ok)throw new b(`Challenge request failed (${t.status}).`,{status:t.status});let r=await t.json();return{token:String(r.token??""),exp:Number(r.exp??0)}}async function y(e){try{let t=await e.json();return t.error?.message}catch{return}}var v={networkError:"Network error — could not send the report.",requestFailed:"Request failed"};async function E(e,t,r=v){let n;try{n=await fetch(`${e}/v1/reports`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}catch(e){return{status:"error",message:e instanceof Error?e.message:r.networkError}}if(403===n.status)return{status:"challenge_expired"};if(429===n.status)return{status:"rate_limited",message:await y(n)};if(!n.ok)return{status:"error",message:await y(n)??`${r.requestFailed} (${n.status}).`};let i=await n.json().catch(()=>({}));return{status:"accepted",id:i.id??"",issue:i.issue??null}}var x={launcherAriaLabel:"Report a bug",panelHeading:"Report a bug",panelSubtitle:"Goes straight to the team that builds this app.",closeAriaLabel:"Close report form",titleLabel:"Title",optionalSuffix:"(optional)",titlePlaceholder:"One-line summary",descriptionLabel:"What happened?",descriptionPlaceholder:"What did you do, what did you expect, and what went wrong?",contactLabel:"Contact",contactPlaceholder:"Email or handle, if you'd like a reply",screenshotLabel:"Screenshot",screenshotAlt:"Screenshot preview that will be sent with this report",removeButton:"Remove",screenshotAutoCaption:"Captured automatically — the report panel itself is never included. Remove or replace it if it isn't helpful.",screenshotEmptyCaption:"No screenshot attached. Add one below if it helps explain the problem.",replaceImageButton:"Replace image",attachImageButton:"Attach image",replaceImageAriaLabel:"Replace the screenshot image",attachImageAriaLabel:"Attach a screenshot image",captureScreenButton:"Capture screen",captureScreenCaption:`"Capture screen" opens your browser's share dialog \u2014 use it when the automatic shot misses something (embedded frames, 3D content).`,diagnosticsLabel:"Diagnostics",diagnosticsHintWithErrors:"Console and network errors are captured automatically. If you saw an error that isn't listed, describe it above.",diagnosticsHintNoErrors:"No console or network errors were captured on this page. If you saw an error message, please include it in your description.",consoleErrorsLabel:"Console errors",networkErrorsLabel:"Network errors",consoleListAriaLabel:"Captured console errors",networkListAriaLabel:"Captured network errors",logEmpty:"Nothing captured on this page.",removeFromReportButton:"Remove from report",submitButton:"Send report",submitButtonSending:"Sending…",submitButtonRetry:"Retry",submitFootnote:"Nothing is sent until you press Send report.",statusSending:"Sending report…",statusSuccess:"Report sent.",statusGenericError:"Something went wrong.",successHeading:"Report sent — thank you!",successNote:"The team will take a look. Keep this reference if you'd like to follow up:",doneButton:"Done",sessionStartError:"Could not start a report session. Please try again.",sessionExpiredError:"Your report session expired. Press Send report to try again.",rateLimitedFallback:"You're sending reports too quickly. Please wait a moment and try again.",networkErrorFallback:"Network error — could not send the report.",requestFailedFallback:"Request failed"};function T(e){return{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:"false"}}function w({size:e=26}){return(0,i.jsxs)("svg",{...T(e),children:[(0,i.jsx)("path",{d:"M9 7.5a3 3 0 0 1 6 0"}),(0,i.jsx)("rect",{x:"7.5",y:"7.5",width:"9",height:"11",rx:"4.5"}),(0,i.jsx)("path",{d:"M12 7.5v11"}),(0,i.jsx)("path",{d:"M7.5 11 4.5 9.5"}),(0,i.jsx)("path",{d:"M7.5 15l-3 1.5"}),(0,i.jsx)("path",{d:"M16.5 11l3-1.5"}),(0,i.jsx)("path",{d:"M16.5 15l3 1.5"}),(0,i.jsx)("path",{d:"M9.5 5 8 3.5"}),(0,i.jsx)("path",{d:"M14.5 5 16 3.5"})]})}function S({size:e=18}){return(0,i.jsxs)("svg",{...T(e),strokeWidth:2,children:[(0,i.jsx)("path",{d:"M6 6l12 12"}),(0,i.jsx)("path",{d:"M18 6 6 18"})]})}function C({size:e=26}){return(0,i.jsx)("svg",{...T(e),strokeWidth:2.4,children:(0,i.jsx)("path",{d:"M5 12.5l4.5 4.5L19 7.5"})})}function N({size:e=15}){return(0,i.jsxs)("svg",{...T(e),children:[(0,i.jsx)("path",{d:"M12 3.5 2.5 20h19L12 3.5Z"}),(0,i.jsx)("path",{d:"M12 10v4.5"}),(0,i.jsx)("path",{d:"M12 17.4v.1"})]})}function A({size:e=16}){return(0,i.jsx)("svg",{...T(e),children:(0,i.jsx)("path",{d:"M6 9.5l6 6 6-6"})})}function _(e){let{label:t,count:r,expanded:n,onToggle:o,regionId:a,containerTestId:s,toggleTestId:l,children:c}=e;return(0,i.jsxs)("section",{className:"digbr-disclosure","data-testid":s,"aria-label":t,children:[(0,i.jsxs)("button",{type:"button",className:"digbr-disclosure-toggle","aria-expanded":n,"aria-controls":a,"data-testid":l,onClick:o,children:[(0,i.jsx)("span",{children:t}),(0,i.jsx)("span",{className:`digbr-count${r>0?" digbr-count-hot":""}`,children:r}),(0,i.jsx)("span",{className:`digbr-chevron${n?" digbr-chevron-open":""}`,children:(0,i.jsx)(A,{})})]}),(0,i.jsx)("div",{id:a,className:"digbr-disclosure-body",hidden:!n,children:c})]})}var H="#7a3dff",B="#c13de0",L=0,I=null,P={[l]:""},R="undefined"!=typeof window?n.useLayoutEffect:n.useEffect;async function M(){let e=()=>new Promise(e=>{"function"==typeof requestAnimationFrame?requestAnimationFrame(()=>e()):setTimeout(e,32)});await e(),await e()}function k(e){let{repo:t,apiBase:r="https://api.bugreport.dig.net",position:h="bottom-right",appVersion:d,theme:b,messages:y}=e,v=(0,n.useMemo)(()=>({...x,...y}),[y]),T=b?.accentColor??H,A=b?.accentColorSecondary??(b?.accentColor?b.accentColor:B),[k,O]=(0,n.useState)(!1),[F,j]=(0,n.useState)(""),[D,U]=(0,n.useState)(""),[G,$]=(0,n.useState)(""),[X,V]=(0,n.useState)(""),[W,z]=(0,n.useState)(null),[K,Z]=(0,n.useState)("auto"),[Y,q]=(0,n.useState)([]),[J,Q]=(0,n.useState)([]),[ee,et]=(0,n.useState)(!1),[er,en]=(0,n.useState)(!1),[ei,eo]=(0,n.useState)(!1),[ea,es]=(0,n.useState)(null),[el,ec]=(0,n.useState)(null),[eu,eh]=(0,n.useState)("idle"),[ed,ep]=(0,n.useState)(null),[eg,ef]=(0,n.useState)(null),eb=(0,n.useRef)(null),em=(0,n.useRef)(null),ey=(0,n.useRef)(null),ev=(0,n.useRef)(0);R(()=>(function(e=document){L+=1,I&&I.isConnected||((I=e.createElement("style")).id="digbr-styles",I.textContent=`
/* == @dignetwork/components BugReportButton \u2014 scoped styles (digbr-*) ===================== */

.digbr-root {
  /* Brand accents \u2014 overridable per instance via inline custom properties. */
  --digbr-accent: ${H};
  --digbr-accent-2: ${B};
  /* Ink used where accent must meet AA contrast on tinted surfaces. */
  --digbr-accent-ink: #6b2bf0;
  /* Light-theme surface + ink tokens. */
  --digbr-surface: #ffffff;
  --digbr-surface-2: #f7f5fb;
  --digbr-surface-3: #eee9f6;
  --digbr-text: #1c1526;
  --digbr-text-2: #5f5570;
  --digbr-border: #e6e1ef;
  --digbr-border-2: #d5cde4;
  --digbr-ring: rgba(122, 61, 255, 0.28);
  /* Lighter than the focus ring: keeps the hot-count badge text at >=4.5:1 (WCAG AA). */
  --digbr-badge-hot: rgba(122, 61, 255, 0.12);
  --digbr-warn: #8a5800;
  --digbr-danger: #b3251c;
  --digbr-danger-bg: #fdeeec;
  --digbr-danger-border: #f2c1bc;
  --digbr-scrim: rgba(14, 9, 24, 0.5);
  --digbr-shadow:
    0 24px 64px -12px rgba(24, 8, 56, 0.4),
    0 6px 20px -6px rgba(24, 8, 56, 0.22);

  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}
.digbr-root *,
.digbr-root *::before,
.digbr-root *::after { box-sizing: inherit; }

@media (prefers-color-scheme: dark) {
  .digbr-root {
    --digbr-accent-ink: #b79bff;
    --digbr-surface: #171221;
    --digbr-surface-2: #201a2e;
    --digbr-surface-3: #2b2340;
    --digbr-text: #f0ecf7;
    --digbr-text-2: #a89fb8;
    --digbr-border: #322a44;
    --digbr-border-2: #463b5e;
    --digbr-ring: rgba(159, 116, 255, 0.38);
    --digbr-badge-hot: rgba(159, 116, 255, 0.2);
    --digbr-warn: #ffc266;
    --digbr-danger: #ff958c;
    --digbr-danger-bg: rgba(255, 99, 88, 0.12);
    --digbr-danger-border: rgba(255, 99, 88, 0.35);
    --digbr-scrim: rgba(8, 5, 15, 0.65);
    --digbr-shadow:
      0 24px 64px -12px rgba(0, 0, 0, 0.7),
      0 6px 20px -6px rgba(0, 0, 0, 0.5);
  }
}

/* -- Launcher (floating action button) ---------------------------------------------------- */

.digbr-launcher {
  position: fixed;
  bottom: 20px;
  z-index: 2147483000;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
  background: linear-gradient(135deg, var(--digbr-accent) 8%, var(--digbr-accent-2) 92%);
  box-shadow:
    0 2px 6px rgba(20, 8, 46, 0.22),
    0 10px 26px -6px rgba(122, 61, 255, 0.55);
  transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease;
}
.digbr-launcher.digbr-right { right: 20px; }
.digbr-launcher.digbr-left { left: 20px; }
.digbr-launcher:hover {
  transform: translateY(-2px) scale(1.04);
  filter: brightness(1.06);
  box-shadow:
    0 4px 10px rgba(20, 8, 46, 0.26),
    0 14px 32px -6px rgba(122, 61, 255, 0.6);
}
.digbr-launcher:active { transform: translateY(0) scale(0.96); filter: brightness(0.97); }
.digbr-launcher:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 3px var(--digbr-surface),
    0 0 0 6px var(--digbr-ring),
    0 10px 26px -6px rgba(122, 61, 255, 0.55);
}

/* -- Overlay + panel ----------------------------------------------------------------------- */

.digbr-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483001;
  display: flex;
  align-items: flex-end;
  padding: 16px;
  background: var(--digbr-scrim);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}
.digbr-overlay.digbr-right { justify-content: flex-end; }
.digbr-overlay.digbr-left { justify-content: flex-start; }

/* Hidden (both widget roots) while the user drives the opt-in screen-capture picker. */
.digbr-capturing { visibility: hidden; }

.digbr-panel {
  position: relative;
  width: min(400px, 100%);
  max-height: min(720px, calc(100vh - 24px));
  display: flex;
  flex-direction: column;
  color: var(--digbr-text);
  background: var(--digbr-surface);
  border: 1px solid var(--digbr-border);
  border-radius: 16px;
  box-shadow: var(--digbr-shadow);
  overflow: hidden;
  animation: digbr-panel-in 220ms cubic-bezier(0.21, 1.02, 0.55, 1);
}
.digbr-panel::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--digbr-accent), var(--digbr-accent-2));
}
@keyframes digbr-panel-in {
  from { opacity: 0; transform: translateY(14px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.digbr-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 20px 14px;
  border-bottom: 1px solid var(--digbr-border);
}
.digbr-header-icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, var(--digbr-accent), var(--digbr-accent-2));
  box-shadow: 0 4px 12px -2px rgba(122, 61, 255, 0.45);
}
.digbr-header-text { flex: 1; min-width: 0; }
.digbr-title {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
  line-height: 1.25;
}
.digbr-subtitle { margin: 3px 0 0; font-size: 12.5px; color: var(--digbr-text-2); }
.digbr-close {
  flex: none;
  width: 36px;
  height: 36px;
  margin: -6px -8px 0 0;
  padding: 0;
  border: none;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--digbr-text-2);
  background: transparent;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.digbr-close:hover { background: var(--digbr-surface-2); color: var(--digbr-text); }
.digbr-close:focus-visible { outline: 2px solid var(--digbr-accent); outline-offset: 1px; }

.digbr-body {
  overflow-y: auto;
  padding: 16px 20px 20px;
}
.digbr-form,
.digbr-stack { display: flex; flex-direction: column; gap: 14px; }

/* -- Fields --------------------------------------------------------------------------------- */

.digbr-field { display: flex; flex-direction: column; gap: 6px; }
.digbr-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--digbr-text-2);
}
.digbr-optional { font-weight: 500; opacity: 0.85; }
.digbr-req { color: var(--digbr-accent-ink); }

.digbr-input,
.digbr-textarea {
  font: inherit;
  font-size: 14px;
  width: 100%;
  padding: 10px 12px;
  color: var(--digbr-text);
  background: var(--digbr-surface-2);
  border: 1px solid var(--digbr-border);
  border-radius: 10px;
  transition: border-color 120ms ease, box-shadow 120ms ease, background 120ms ease;
}
.digbr-input::placeholder,
.digbr-textarea::placeholder { color: var(--digbr-text-2); opacity: 0.72; }
.digbr-input:focus,
.digbr-textarea:focus {
  outline: none;
  border-color: var(--digbr-accent);
  background: var(--digbr-surface);
  box-shadow: 0 0 0 3px var(--digbr-ring);
}
.digbr-input:disabled,
.digbr-textarea:disabled { opacity: 0.6; cursor: not-allowed; }
.digbr-textarea { min-height: 88px; resize: vertical; }

/* -- Buttons -------------------------------------------------------------------------------- */

.digbr-btn-primary {
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  width: 100%;
  min-height: 44px; /* WCAG 2.5.8 with headroom: primary action gets the ~44px comfort size */
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  color: #ffffff;
  cursor: pointer;
  background: linear-gradient(135deg, var(--digbr-accent), var(--digbr-accent-2));
  box-shadow: 0 6px 18px -6px rgba(122, 61, 255, 0.55);
  transition: transform 140ms ease, filter 140ms ease, box-shadow 140ms ease;
}
.digbr-btn-primary:hover:not(:disabled) { filter: brightness(1.07); transform: translateY(-1px); }
.digbr-btn-primary:active:not(:disabled) { transform: translateY(0); filter: brightness(0.98); }
.digbr-btn-primary:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--digbr-surface), 0 0 0 6px var(--digbr-ring);
}
.digbr-btn-primary:disabled {
  background: var(--digbr-surface-3);
  color: var(--digbr-text-2);
  box-shadow: none;
  cursor: not-allowed;
}

.digbr-btn-secondary {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px; /* comfortably above the 24px WCAG 2.5.8 floor */
  padding: 7px 12px;
  border: 1px solid var(--digbr-border-2);
  border-radius: 10px;
  color: var(--digbr-text);
  background: var(--digbr-surface);
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease;
}
.digbr-btn-secondary:hover { background: var(--digbr-surface-2); border-color: var(--digbr-accent); }
.digbr-btn-secondary:focus-visible { outline: 2px solid var(--digbr-accent); outline-offset: 1px; }

.digbr-btn-ghost {
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px; /* >= 24px WCAG 2.5.8 floor */
  padding: 4px 10px;
  border: none;
  border-radius: 8px;
  color: var(--digbr-text-2);
  background: transparent;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.digbr-btn-ghost:hover:not(:disabled) { background: var(--digbr-surface-3); color: var(--digbr-text); }
.digbr-btn-ghost:focus-visible { outline: 2px solid var(--digbr-accent); outline-offset: 1px; }
.digbr-btn-ghost:disabled,
.digbr-btn-secondary:disabled { opacity: 0.55; cursor: not-allowed; }

/* -- Screenshot ------------------------------------------------------------------------------ */

.digbr-shot {
  position: relative;
  border: 1px solid var(--digbr-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--digbr-surface-2);
}
.digbr-shot-img { display: block; width: 100%; max-height: 170px; object-fit: contain; }
.digbr-shot-remove {
  position: absolute;
  top: 8px;
  right: 8px;
  min-height: 26px; /* >= 24px WCAG 2.5.8 floor */
  padding: 4px 12px;
  border: none;
  border-radius: 999px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
  background: rgba(18, 10, 34, 0.66);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  cursor: pointer;
  transition: background 120ms ease;
}
.digbr-shot-remove:hover { background: rgba(18, 10, 34, 0.85); }
.digbr-shot-remove:focus-visible { outline: 2px solid #ffffff; outline-offset: 1px; }
.digbr-shot-caption { margin: 0; font-size: 11.5px; line-height: 1.5; color: var(--digbr-text-2); }

.digbr-attach-row { display: flex; gap: 8px; flex-wrap: wrap; }

/* File attach: the real (focusable) input invisibly COVERS its styled twin, so the visible
   button IS the input's hit target \u2014 native semantics, full-size WCAG 2.5.8 target. */
.digbr-filebtn { position: relative; display: inline-flex; }
.digbr-filebtn .digbr-file-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  opacity: 0;
  cursor: pointer;
}
.digbr-filebtn .digbr-file-input:disabled { cursor: not-allowed; }
.digbr-filebtn:focus-within .digbr-btn-secondary {
  border-color: var(--digbr-accent);
  box-shadow: 0 0 0 3px var(--digbr-ring);
}
.digbr-filebtn:hover .digbr-btn-secondary {
  background: var(--digbr-surface-2);
  border-color: var(--digbr-accent);
}

/* -- Diagnostics disclosures ------------------------------------------------------------------ */

.digbr-diagnostics { display: flex; flex-direction: column; gap: 8px; }
.digbr-hint { margin: 0; font-size: 12px; line-height: 1.5; color: var(--digbr-text-2); }

.digbr-disclosure {
  border: 1px solid var(--digbr-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--digbr-surface);
}
.digbr-disclosure-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 40px; /* well above the 24px WCAG 2.5.8 floor (was the flagged <summary>) */
  padding: 9px 12px;
  border: none;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  color: var(--digbr-text);
  background: transparent;
  cursor: pointer;
  transition: background 120ms ease;
}
.digbr-disclosure-toggle:hover { background: var(--digbr-surface-2); }
.digbr-disclosure-toggle:focus-visible { outline: 2px solid var(--digbr-accent); outline-offset: -2px; }

.digbr-count {
  min-width: 22px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 650;
  text-align: center;
  color: var(--digbr-text-2);
  background: var(--digbr-surface-3);
}
.digbr-count-hot { color: var(--digbr-accent-ink); background: var(--digbr-badge-hot); }

.digbr-chevron { margin-left: auto; flex: none; color: var(--digbr-text-2); transition: transform 160ms ease; }
.digbr-chevron-open { transform: rotate(180deg); }

.digbr-disclosure-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid var(--digbr-border);
  background: var(--digbr-surface-2);
}
/* display:flex above would defeat the UA's [hidden] rule \u2014 re-assert it. */
.digbr-disclosure-body[hidden] { display: none; }
.digbr-log {
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 150px;
  overflow: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.6;
  color: var(--digbr-text-2);
  overflow-wrap: anywhere;
}
.digbr-log-level { font-weight: 650; margin-right: 6px; }
.digbr-log-error .digbr-log-level { color: var(--digbr-danger); }
.digbr-log-warn .digbr-log-level { color: var(--digbr-warn); }
.digbr-log-network .digbr-log-level { color: var(--digbr-accent-ink); }
.digbr-log-empty { margin: 0; font-size: 12px; font-style: italic; color: var(--digbr-text-2); }
.digbr-disclosure-actions { display: flex; justify-content: flex-end; }

/* -- Status banners + success ------------------------------------------------------------------ */

.digbr-error {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--digbr-danger-border);
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.45;
  color: var(--digbr-danger);
  background: var(--digbr-danger-bg);
}
.digbr-error svg { flex: none; margin-top: 1px; }

.digbr-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 14px 4px 4px;
}
.digbr-success-check {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, var(--digbr-accent), var(--digbr-accent-2));
  box-shadow: 0 10px 28px -8px rgba(122, 61, 255, 0.6);
  animation: digbr-pop 260ms cubic-bezier(0.2, 1.4, 0.5, 1);
}
@keyframes digbr-pop {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.digbr-success-title { margin: 2px 0 0; font-size: 15px; font-weight: 650; }
.digbr-success-note { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--digbr-text-2); }
.digbr-ref {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border: 1px solid var(--digbr-border);
  border-radius: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  color: var(--digbr-text-2);
  background: var(--digbr-surface-2);
}
.digbr-success .digbr-btn-primary { margin-top: 6px; }

.digbr-footnote { margin: 0; text-align: center; font-size: 11.5px; color: var(--digbr-text-2); }

/* -- Hidden helpers ----------------------------------------------------------------------------- */

/* Visually hidden, still in the accessibility tree (aria-live status region). */
.digbr-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* Honeypot: invisible to sighted users; ALSO aria-hidden + tabIndex=-1 in the markup. */
.digbr-honeypot {
  position: absolute;
  left: -9999px;
  top: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
}

/* -- Responsive + motion preferences ------------------------------------------------------------ */

@media (max-width: 520px) {
  .digbr-overlay { padding: 0; }
  .digbr-panel {
    width: 100%;
    max-height: 92vh;
    border-radius: 16px 16px 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .digbr-root,
  .digbr-root *,
  .digbr-root *::before,
  .digbr-root *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`,e.head.appendChild(I));let t=!1;return()=>{!t&&(t=!0,(L-=1)<=0&&(L=0,I?.remove(),I=null))}})(),[]),(0,n.useEffect)(()=>{let e=function(e=300){let t=[],r=new Set,n=()=>{for(let e of r)e()},i=(r,i)=>{t.push({level:r,ts_ms:Date.now(),text:i}),t.length>e&&t.splice(0,t.length-e),n()},s={};for(let e of o){let t=console[e];s[e]=t,console[e]=(...r)=>{t(...r),i(e,a(r))}}let l=e=>{let t=e.filename?` (${e.filename}:${e.lineno}:${e.colno})`:"";i("error",`${e.message}${t}`)},c=e=>{let t=e.reason,r=t instanceof Error?`${t.name}: ${t.message}`:a([t]);i("error",`Unhandled rejection: ${r}`)};window.addEventListener("error",l),window.addEventListener("unhandledrejection",c);let u=!1;return{getEntries:()=>t.slice(),clear:()=>{t.length=0,n()},subscribe:e=>(r.add(e),()=>r.delete(e)),uninstall:()=>{if(!u){for(let e of(u=!0,o)){let t=s[e];t&&(console[e]=t)}window.removeEventListener("error",l),window.removeEventListener("unhandledrejection",c),r.clear()}}}}(300),t=function(e=100){let t=[],r=new Set,n=()=>{for(let e of r)e()},i=(r,i,o,a)=>{try{let s=Date.now();t.push({method:r,url:function(e){let t;try{let r="undefined"!=typeof window?window.location.href:void 0,n=new URL(e,r);t=`${n.origin}${n.pathname}`}catch{t=e.split(/[?#]/,1)[0]??e}return t.length>200?`${t.slice(0,200)}\u2026`:t}(i),status:o,duration_ms:Math.max(0,s-a),ts_ms:a}),t.length>e&&t.splice(0,t.length-e),n()}catch{}},o="function"==typeof window.fetch?window.fetch:null;o&&(window.fetch=function(e,t){let r="GET",n="",a=0;try{a=Date.now(),"string"==typeof e?n=e:e instanceof URL?n=e.href:e&&"object"==typeof e&&(n=e.url,r=e.method||"GET"),t?.method&&(r=t.method),r=r.toUpperCase()}catch{}return o.call(this??window,e,t).then(e=>(e&&"number"==typeof e.status&&e.status>=400&&i(r,n,e.status,a),e),e=>{throw i(r,n,"failed",a),e})});let a="function"==typeof window.XMLHttpRequest?window.XMLHttpRequest:null,s=a?.prototype.open??null,l=a?.prototype.send??null,c=new WeakMap;a&&s&&l&&(a.prototype.open=function(e,t,...r){try{c.set(this,{method:String(e).toUpperCase(),url:"string"==typeof t?t:t.href,startedAt:0})}catch{}return s.apply(this,[e,t,...r])},a.prototype.send=function(...e){try{let e=c.get(this);e&&(e.startedAt=Date.now(),this.addEventListener("loadend",()=>{try{0===this.status?i(e.method,e.url,"failed",e.startedAt):this.status>=400&&i(e.method,e.url,this.status,e.startedAt)}catch{}}))}catch{}return l.apply(this,e)});let u=!1;return{getEntries:()=>t.slice(),clear:()=>{t.length=0,n()},subscribe:e=>(r.add(e),()=>r.delete(e)),uninstall:()=>{u||(u=!0,o&&(window.fetch=o),a&&s&&l&&(a.prototype.open=s,a.prototype.send=l),r.clear())}}}(100);em.current=e,ey.current=t;let r=e.subscribe(()=>q(e.getEntries())),n=t.subscribe(()=>Q(t.getEntries()));return()=>{r(),n(),e.uninstall(),t.uninstall(),em.current=null,ey.current=null}},[]);let eE=(0,n.useCallback)(async()=>{try{let e=await m(r);return es(e.token),e.token}catch{return es(null),null}},[r]),ex=(0,n.useCallback)(()=>{ev.current+=1,O(!1)},[]),eT=(0,n.useCallback)(()=>{let e=ev.current+1;ev.current=e;let t=function(e=document){try{let t=function(e=document){try{let t=e.defaultView,r=e.documentElement;if(!t||!r)return null;let n=Math.max(1,t.innerWidth||r.clientWidth||1),i=Math.max(1,t.innerHeight||r.clientHeight||1),o=function e(t,r,n,i){if(t.nodeType===Node.TEXT_NODE)return t.cloneNode(!1);if(t.nodeType!==Node.ELEMENT_NODE||t.hasAttribute(l))return null;let o=t.tagName.toLowerCase();if(c.has(o)||i.remaining<=0)return null;if(i.remaining-=1,t instanceof HTMLCanvasElement){try{let e=r.createElement("img");return e.setAttribute("src",t.toDataURL("image/png")),u(t,e,n),e}catch{return null}}let a=t.cloneNode(!1);if(u(t,a,n),t instanceof HTMLInputElement?"checkbox"===t.type||"radio"===t.type?t.checked?a.setAttribute("checked",""):a.removeAttribute("checked"):"password"!==t.type&&"file"!==t.type&&a.setAttribute("value",t.value):t instanceof HTMLOptionElement&&(t.selected?a.setAttribute("selected",""):a.removeAttribute("selected")),t instanceof HTMLTextAreaElement)return a.textContent=t.value,a;for(let o=t.firstChild;o;o=o.nextSibling){let t=e(o,r,n,i);t&&a.appendChild(t)}return a}(r,e,t,{remaining:6e3});if(!o)return null;let a=t.scrollX||0,s=t.scrollY||0;if(a||s){let e=o.getAttribute("style")??"";o.setAttribute("style",`${e}transform:translate(${-a}px, ${-s}px);transform-origin:0 0;`)}return{root:o,width:n,height:i,background:function(e,t){let r=e=>e&&"transparent"!==e&&"rgba(0, 0, 0, 0)"!==e?e:null;try{return r(e.body?t.getComputedStyle(e.body).backgroundColor:void 0)??r(t.getComputedStyle(e.documentElement).backgroundColor)}catch{return null}}(e,t)}}catch{return null}}(e);if(!t)return Promise.resolve(null);return(async()=>{await p(t.root);let e=function(e,t,r){e.setAttribute("xmlns","http://www.w3.org/1999/xhtml");let n=new XMLSerializer().serializeToString(e);return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${r}" viewBox="0 0 ${t} ${r}"><foreignObject width="100%" height="100%">${n}</foreignObject></svg>`}(t.root,t.width,t.height);return await function(e,t,r,n=4e3,i=null){return new Promise(o=>{try{let a=new Image,s=setTimeout(()=>o(null),n);a.onload=()=>{clearTimeout(s);try{let e=document.createElement("canvas");e.width=t,e.height=r;let n=e.getContext("2d");if(!n)return void o(null);i&&(n.fillStyle=i,n.fillRect(0,0,t,r)),n.drawImage(a,0,0,t,r),o(e.toDataURL("image/png"))}catch{o(null)}},a.onerror=()=>{clearTimeout(s),o(null)},a.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}catch{o(null)}})}(e,t.width,t.height,4e3,t.background)})().catch(()=>null)}catch{return Promise.resolve(null)}}();j(""),U(""),$(""),V(""),z(null),Z("auto"),et(!1),en(!1),eh("idle"),ep(null),ef(null),ec(Date.now()),q(em.current?.getEntries()??[]),Q(ey.current?.getEntries()??[]),O(!0),eE(),t.then(t=>{t&&ev.current===e&&z(e=>e??t)})},[eE]),ew=(0,n.useCallback)(()=>{k?ex():eT()},[k,ex,eT]);(0,n.useEffect)(()=>{if(!k)return;let e=eb.current;if(!e)return;let t=document.activeElement,r=()=>Array.from(e.querySelectorAll('a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(e=>-1!==e.tabIndex);(r()[0]??e).focus();let n=t=>{if("Escape"===t.key){t.stopPropagation(),ex();return}if("Tab"!==t.key)return;let n=r();if(0===n.length)return void t.preventDefault();let i=n[0],o=n[n.length-1],a=document.activeElement;t.shiftKey?a!==i&&e.contains(a)||(t.preventDefault(),o.focus()):a!==o&&e.contains(a)||(t.preventDefault(),i.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n),t?.focus()}},[k,eb]);let eS=(0,n.useCallback)(e=>{let t=e.target.files?.[0];t&&new Promise((e,r)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>r(n.error??Error("Failed to read file")),n.readAsDataURL(t)}).then(e=>{z(e),Z("user")})},[]),eC=(0,n.useCallback)(async()=>{eo(!0);try{await M();let e=await g();e&&(z(e),Z("user"))}finally{eo(!1)}},[]),eN=(0,n.useCallback)(()=>z(null),[]),eA=(0,n.useCallback)(()=>{em.current?.clear(),q([])},[]),e_=(0,n.useCallback)(()=>{ey.current?.clear(),Q([])},[]),eH=(0,n.useCallback)(async e=>{if(e.preventDefault(),""===D.trim()||"sending"===eu)return;eh("sending"),ep(null);let n=ea??await eE();if(!n){eh("error"),ep(v.sessionStartError);return}let i=[...Y,...J.map(s)].sort((e,t)=>e.ts_ms-t.ts_ms),o=await E(r,{repo:t,title:F.trim()||void 0,description:D.trim(),reporter_contact:G.trim()||void 0,url:"undefined"!=typeof window?window.location.href:void 0,user_agent:"undefined"!=typeof navigator?navigator.userAgent:void 0,app_version:function(e){let t=f(e);if(t)return t;if("undefined"!=typeof document){let e=f(document.querySelector('meta[name="app-version"]')?.getAttribute("content"));if(e)return e}if("undefined"!=typeof window){let e=f(window.__APP_VERSION__);if(e)return e}}(d),console_logs:i.length>0?i:void 0,screenshot:W??void 0,challenge_token:n,hp:X,opened_at_ms:el??Date.now()},{networkError:v.networkErrorFallback,requestFailed:v.requestFailedFallback});if("accepted"===o.status){eh("success"),ef({id:o.id});return}if("challenge_expired"===o.status){await eE(),eh("error"),ep(v.sessionExpiredError);return}if("rate_limited"===o.status){eh("error"),ep(o.message??v.rateLimitedFallback);return}eh("error"),ep(o.message)},[r,d,ea,Y,D,X,v,J,el,eE,t,G,W,eu,F]),eB="sending"===eu?v.statusSending:"success"===eu?v.statusSuccess:"error"===eu?ed??v.statusGenericError:"",eL="sending"===eu,eI=eL||""===D.trim(),eP=eL?v.submitButtonSending:"error"===eu?v.submitButtonRetry:v.submitButton,eR=Y.length>0||J.length>0?v.diagnosticsHintWithErrors:v.diagnosticsHintNoErrors,eM={"--digbr-accent":T,"--digbr-accent-2":A},ek="bottom-left"===h?"digbr-left":"digbr-right",eO=ei?" digbr-capturing":"";return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("button",{type:"button",className:`digbr-root digbr-launcher ${ek}${eO}`,"data-testid":"bugreport-launcher","aria-haspopup":"dialog","aria-expanded":k,"aria-label":v.launcherAriaLabel,onClick:ew,style:eM,...P,children:(0,i.jsx)(w,{})}),k&&(0,i.jsx)("div",{className:`digbr-root digbr-overlay ${ek}${eO}`,"data-testid":"bugreport-overlay",style:eM,...P,children:(0,i.jsxs)("div",{ref:eb,role:"dialog","aria-modal":"true","aria-labelledby":"bugreport-heading","data-testid":"bugreport-panel",className:"digbr-panel",children:[(0,i.jsxs)("div",{className:"digbr-header",children:[(0,i.jsx)("span",{className:"digbr-header-icon","aria-hidden":"true",children:(0,i.jsx)(w,{size:20})}),(0,i.jsxs)("div",{className:"digbr-header-text",children:[(0,i.jsx)("h2",{id:"bugreport-heading",className:"digbr-title",children:v.panelHeading}),(0,i.jsx)("p",{className:"digbr-subtitle",children:v.panelSubtitle})]}),(0,i.jsx)("button",{type:"button",className:"digbr-close","data-testid":"bugreport-cancel","aria-label":v.closeAriaLabel,onClick:ex,children:(0,i.jsx)(S,{})})]}),(0,i.jsx)("div",{role:"status","aria-live":"polite","data-testid":"bugreport-status",className:"digbr-sr-only",children:eB}),(0,i.jsx)("div",{className:"digbr-body",children:"success"===eu&&eg?(0,i.jsxs)("div",{"data-testid":"bugreport-success",className:"digbr-success",children:[(0,i.jsx)("span",{className:"digbr-success-check","aria-hidden":"true",children:(0,i.jsx)(C,{})}),(0,i.jsx)("h3",{className:"digbr-success-title",children:v.successHeading}),(0,i.jsx)("p",{className:"digbr-success-note",children:v.successNote}),(0,i.jsx)("code",{className:"digbr-ref","data-testid":"bugreport-report-id",children:eg.id}),(0,i.jsx)("button",{type:"button",className:"digbr-btn-primary","data-testid":"bugreport-done",onClick:ex,children:v.doneButton})]}):(0,i.jsxs)("form",{className:"digbr-form",onSubmit:e=>void eH(e),noValidate:!0,children:[(0,i.jsx)("input",{type:"text",name:"email_confirm",value:X,onChange:e=>V(e.target.value),tabIndex:-1,autoComplete:"off","aria-hidden":"true","data-testid":"bugreport-honeypot",className:"digbr-honeypot"}),(0,i.jsxs)("div",{className:"digbr-field",children:[(0,i.jsxs)("label",{htmlFor:"bugreport-title",className:"digbr-label",children:[v.titleLabel," ",(0,i.jsx)("span",{className:"digbr-optional",children:v.optionalSuffix})]}),(0,i.jsx)("input",{id:"bugreport-title",className:"digbr-input","data-testid":"bugreport-title-input",placeholder:v.titlePlaceholder,value:F,onChange:e=>j(e.target.value),disabled:eL})]}),(0,i.jsxs)("div",{className:"digbr-field",children:[(0,i.jsxs)("label",{htmlFor:"bugreport-description",className:"digbr-label",children:[v.descriptionLabel," ",(0,i.jsx)("span",{className:"digbr-req","aria-hidden":"true",children:"*"})]}),(0,i.jsx)("textarea",{id:"bugreport-description",className:"digbr-textarea","data-testid":"bugreport-description-input",placeholder:v.descriptionPlaceholder,value:D,onChange:e=>U(e.target.value),disabled:eL,required:!0})]}),(0,i.jsxs)("div",{className:"digbr-field",children:[(0,i.jsxs)("label",{htmlFor:"bugreport-contact",className:"digbr-label",children:[v.contactLabel," ",(0,i.jsx)("span",{className:"digbr-optional",children:v.optionalSuffix})]}),(0,i.jsx)("input",{id:"bugreport-contact",className:"digbr-input","data-testid":"bugreport-contact-input",placeholder:v.contactPlaceholder,value:G,onChange:e=>$(e.target.value),disabled:eL})]}),(0,i.jsxs)("div",{className:"digbr-field",children:[(0,i.jsx)("span",{className:"digbr-label",id:"bugreport-screenshot-label",children:v.screenshotLabel}),W?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"digbr-shot",children:[(0,i.jsx)("img",{src:W,alt:v.screenshotAlt,"data-testid":"bugreport-screenshot-preview",className:"digbr-shot-img"}),(0,i.jsx)("button",{type:"button",className:"digbr-shot-remove","data-testid":"bugreport-screenshot-remove",onClick:eN,disabled:eL,children:v.removeButton})]}),"auto"===K&&(0,i.jsx)("p",{className:"digbr-shot-caption",children:v.screenshotAutoCaption})]}):(0,i.jsx)("p",{className:"digbr-shot-caption",children:v.screenshotEmptyCaption}),(0,i.jsxs)("div",{className:"digbr-attach-row",children:[(0,i.jsxs)("span",{className:"digbr-filebtn",children:[(0,i.jsx)("span",{className:"digbr-btn-secondary","aria-hidden":"true",children:W?v.replaceImageButton:v.attachImageButton}),(0,i.jsx)("input",{type:"file",accept:"image/png,image/jpeg",className:"digbr-file-input","aria-label":W?v.replaceImageAriaLabel:v.attachImageAriaLabel,"data-testid":"bugreport-screenshot-file-input",onChange:eS,disabled:eL})]}),(0,i.jsx)("button",{type:"button",className:"digbr-btn-secondary","data-testid":"bugreport-screen-capture",onClick:()=>void eC(),disabled:eL||ei,children:v.captureScreenButton})]}),(0,i.jsx)("p",{className:"digbr-shot-caption",children:v.captureScreenCaption})]}),(0,i.jsxs)("div",{className:"digbr-diagnostics",children:[(0,i.jsx)("span",{className:"digbr-label",children:v.diagnosticsLabel}),(0,i.jsx)("p",{className:"digbr-hint","data-testid":"bugreport-diagnostics-hint",children:eR}),(0,i.jsxs)(_,{label:v.consoleErrorsLabel,count:Y.length,expanded:ee,onToggle:()=>et(e=>!e),regionId:"bugreport-console-region",containerTestId:"bugreport-console-details",toggleTestId:"bugreport-console-toggle",children:[Y.length>0?(0,i.jsx)("ul",{"data-testid":"bugreport-console-list",className:"digbr-log",tabIndex:0,"aria-label":v.consoleListAriaLabel,children:Y.map((e,t)=>(0,i.jsxs)("li",{className:`digbr-log-${e.level}`,children:[(0,i.jsxs)("span",{className:"digbr-log-level",children:["[",e.level,"]"]}),e.text]},t))}):(0,i.jsx)("p",{className:"digbr-log-empty",children:v.logEmpty}),(0,i.jsx)("div",{className:"digbr-disclosure-actions",children:(0,i.jsx)("button",{type:"button",className:"digbr-btn-ghost","data-testid":"bugreport-console-remove",onClick:eA,disabled:eL,children:v.removeFromReportButton})})]}),(0,i.jsxs)(_,{label:v.networkErrorsLabel,count:J.length,expanded:er,onToggle:()=>en(e=>!e),regionId:"bugreport-network-region",containerTestId:"bugreport-network-details",toggleTestId:"bugreport-network-toggle",children:[J.length>0?(0,i.jsx)("ul",{"data-testid":"bugreport-network-list",className:"digbr-log",tabIndex:0,"aria-label":v.networkListAriaLabel,children:J.map((e,t)=>(0,i.jsxs)("li",{className:"digbr-log-network",children:[(0,i.jsxs)("span",{className:"digbr-log-level",children:["[",e.status,"]"]}),e.method," ",e.url," (",e.duration_ms,"ms)"]},t))}):(0,i.jsx)("p",{className:"digbr-log-empty",children:v.logEmpty}),(0,i.jsx)("div",{className:"digbr-disclosure-actions",children:(0,i.jsx)("button",{type:"button",className:"digbr-btn-ghost","data-testid":"bugreport-network-remove",onClick:e_,disabled:eL,children:v.removeFromReportButton})})]})]}),"error"===eu&&(0,i.jsxs)("div",{"data-testid":"bugreport-error",role:"alert",className:"digbr-error",children:[(0,i.jsx)(N,{}),(0,i.jsx)("span",{children:ed})]}),(0,i.jsx)("button",{type:"submit",className:"digbr-btn-primary","data-testid":"bugreport-submit",disabled:eI,children:eP}),(0,i.jsx)("p",{className:"digbr-footnote",children:v.submitFootnote})]})})]})})]})}},6186:(e,t,r)=>{r.d(t,{Ho:()=>u,OC:()=>a,hr:()=>l,pg:()=>c,sb:()=>h,uo:()=>s});var n,i=r(4902);!function(e){e.FORMAT_ERROR="FORMAT_ERROR",e.UNSUPPORTED_FORMATTER="UNSUPPORTED_FORMATTER",e.INVALID_CONFIG="INVALID_CONFIG",e.MISSING_DATA="MISSING_DATA",e.MISSING_TRANSLATION="MISSING_TRANSLATION"}(n||(n={}));var o=function(e){function t(r,n,i){var o=this,a=i?i instanceof Error?i:Error(String(i)):void 0;return(o=e.call(this,"[@formatjs/intl Error ".concat(r,"] ").concat(n,"\n").concat(a?"\n".concat(a.message,"\n").concat(a.stack):""))||this).code=r,"function"==typeof Error.captureStackTrace&&Error.captureStackTrace(o,t),o}return(0,i.C6)(t,e),t}(Error),a=function(e){function t(t,r){return e.call(this,n.UNSUPPORTED_FORMATTER,t,r)||this}return(0,i.C6)(t,e),t}(o),s=function(e){function t(t,r){return e.call(this,n.INVALID_CONFIG,t,r)||this}return(0,i.C6)(t,e),t}(o),l=function(e){function t(t,r){return e.call(this,n.MISSING_DATA,t,r)||this}return(0,i.C6)(t,e),t}(o),c=function(e){function t(t,r,i){var o=e.call(this,n.FORMAT_ERROR,"".concat(t,"\nLocale: ").concat(r,"\n"),i)||this;return o.locale=r,o}return(0,i.C6)(t,e),t}(o),u=function(e){function t(t,r,n,i){var o=e.call(this,"".concat(t,"\nMessageID: ").concat(null==n?void 0:n.id,"\nDefault Message: ").concat(null==n?void 0:n.defaultMessage,"\nDescription: ").concat(null==n?void 0:n.description,"\n"),r,i)||this;return o.descriptor=n,o.locale=r,o}return(0,i.C6)(t,e),t}(c),h=function(e){function t(t,r){var i=e.call(this,n.MISSING_TRANSLATION,'Missing message: "'.concat(t.id,'" for locale "').concat(r,'", using ').concat(t.defaultMessage?"default message (".concat("string"==typeof t.defaultMessage?t.defaultMessage:t.defaultMessage.map(function(e){var t;return null!=(t=e.value)?t:JSON.stringify(e)}).join(),")"):"id"," as fallback."))||this;return i.descriptor=t,i}return(0,i.C6)(t,e),t}(o)},6382:(e,t,r)=>{r.d(t,{$x:()=>a,Ei:()=>l,IF:()=>o,O4:()=>n,Zo:()=>s});var n,i=r(4902);!function(e){e.MISSING_VALUE="MISSING_VALUE",e.INVALID_VALUE="INVALID_VALUE",e.MISSING_INTL_API="MISSING_INTL_API"}(n||(n={}));var o=function(e){function t(t,r,n){var i=e.call(this,t)||this;return i.code=r,i.originalMessage=n,i}return(0,i.C6)(t,e),t.prototype.toString=function(){return"[formatjs Error: ".concat(this.code,"] ").concat(this.message)},t}(Error),a=function(e){function t(t,r,i,o){return e.call(this,'Invalid values for "'.concat(t,'": "').concat(r,'". Options are "').concat(Object.keys(i).join('", "'),'"'),n.INVALID_VALUE,o)||this}return(0,i.C6)(t,e),t}(o),s=function(e){function t(t,r,i){return e.call(this,'Value for "'.concat(t,'" must be of type ').concat(r),n.INVALID_VALUE,i)||this}return(0,i.C6)(t,e),t}(o),l=function(e){function t(t,r){return e.call(this,'The intl string context variable "'.concat(t,'" was not provided to the string "').concat(r,'"'),n.MISSING_VALUE,r)||this}return(0,i.C6)(t,e),t}(o)},7154:(e,t,r)=>{r.d(t,{HM:()=>s,JF:()=>l,bN:()=>u,yU:()=>c});var n=r(4902),i=r(4232),o=r(3906),a=r(3933);function s(e){(0,o.V1)(e,"[React Intl] Could not find required `intl` object. <IntlProvider> needs to exist in the component ancestry.")}var l=(0,n.Cl)((0,n.Cl)({},a.JF),{textComponent:i.Fragment});function c(e){return function(t){return e(i.Children.toArray(t))}}function u(e,t){if(e===t)return!0;if(!e||!t)return!1;var r=Object.keys(e),n=Object.keys(t),i=r.length;if(n.length!==i)return!1;for(var o=0;o<i;o++){var a=r[o];if(e[a]!==t[a]||!Object.prototype.hasOwnProperty.call(t,a))return!1}return!0}},7672:(e,t,r)=>{r.d(t,{Kq:()=>o,ob:()=>a}),r(3520);var n=r(4232),i="undefined"==typeof window||window.__REACT_INTL_BYPASS_GLOBAL_CONTEXT__?n.createContext(null):window.__REACT_INTL_CONTEXT__||(window.__REACT_INTL_CONTEXT__=n.createContext(null));i.Consumer;var o=i.Provider,a=i},7742:(e,t,r)=>{r.d(t,{A:()=>a});var n=r(4232),i=r(7154),o=r(7672);function a(){var e=n.useContext(o.ob);return(0,i.HM)(e),e}},8128:(e,t,r)=>{e.exports=r(9044)},8149:(e,t,r)=>{function n(e,t){var r=t&&t.cache?t.cache:l,n=t&&t.serializer?t.serializer:a;return(t&&t.strategy?t.strategy:function(e,t){var r,n,a=1===e.length?i:o;return r=t.cache.create(),n=t.serializer,a.bind(this,e,r,n)})(e,{cache:r,serializer:n})}function i(e,t,r,n){var i=null==n||"number"==typeof n||"boolean"==typeof n?n:r(n),o=t.get(i);return void 0===o&&(o=e.call(this,n),t.set(i,o)),o}function o(e,t,r){var n=Array.prototype.slice.call(arguments,3),i=r(n),o=t.get(i);return void 0===o&&(o=e.apply(this,n),t.set(i,o)),o}r.d(t,{B:()=>n,W:()=>c});var a=function(){return JSON.stringify(arguments)};function s(){this.cache=Object.create(null)}s.prototype.get=function(e){return this.cache[e]},s.prototype.set=function(e,t){this.cache[e]=t};var l={create:function(){return new s}},c={variadic:function(e,t){var r,n;return r=t.cache.create(),n=t.serializer,o.bind(this,e,r,n)},monadic:function(e,t){var r,n;return r=t.cache.create(),n=t.serializer,i.bind(this,e,r,n)}}},8733:(e,t,r)=>{r.d(t,{A:()=>c});var n=r(4902),i=r(4232),o=r(7154),a=r(7742);function s(e){var t=(0,a.A)(),r=t.formatMessage,n=t.textComponent,o=void 0===n?i.Fragment:n,s=e.id,l=e.description,c=e.defaultMessage,u=e.values,h=e.children,d=e.tagName,p=void 0===d?o:d,g=r({id:s,description:l,defaultMessage:c},u,{ignoreTag:e.ignoreTag});return"function"==typeof h?h(Array.isArray(g)?g:[g]):p?i.createElement(p,null,i.Children.toArray(g)):i.createElement(i.Fragment,null,g)}s.displayName="FormattedMessage";var l=i.memo(s,function(e,t){var r=e.values,i=(0,n.Tt)(e,["values"]),a=t.values,s=(0,n.Tt)(t,["values"]);return(0,o.bN)(a,r)&&(0,o.bN)(i,s)});l.displayName="MemoizedFormattedMessage";let c=l},9044:(e,t)=>{var r="function"==typeof Symbol&&Symbol.for,n=r?Symbol.for("react.element"):60103,i=r?Symbol.for("react.portal"):60106,o=r?Symbol.for("react.fragment"):60107,a=r?Symbol.for("react.strict_mode"):60108,s=r?Symbol.for("react.profiler"):60114,l=r?Symbol.for("react.provider"):60109,c=r?Symbol.for("react.context"):60110,u=r?Symbol.for("react.async_mode"):60111,h=r?Symbol.for("react.concurrent_mode"):60111,d=r?Symbol.for("react.forward_ref"):60112,p=r?Symbol.for("react.suspense"):60113,g=r?Symbol.for("react.suspense_list"):60120,f=r?Symbol.for("react.memo"):60115,b=r?Symbol.for("react.lazy"):60116,m=r?Symbol.for("react.block"):60121,y=r?Symbol.for("react.fundamental"):60117,v=r?Symbol.for("react.responder"):60118,E=r?Symbol.for("react.scope"):60119;function x(e){if("object"==typeof e&&null!==e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case u:case h:case o:case s:case a:case p:return e;default:switch(e=e&&e.$$typeof){case c:case d:case b:case f:case l:return e;default:return t}}case i:return t}}}function T(e){return x(e)===h}t.AsyncMode=u,t.ConcurrentMode=h,t.ContextConsumer=c,t.ContextProvider=l,t.Element=n,t.ForwardRef=d,t.Fragment=o,t.Lazy=b,t.Memo=f,t.Portal=i,t.Profiler=s,t.StrictMode=a,t.Suspense=p,t.isAsyncMode=function(e){return T(e)||x(e)===u},t.isConcurrentMode=T,t.isContextConsumer=function(e){return x(e)===c},t.isContextProvider=function(e){return x(e)===l},t.isElement=function(e){return"object"==typeof e&&null!==e&&e.$$typeof===n},t.isForwardRef=function(e){return x(e)===d},t.isFragment=function(e){return x(e)===o},t.isLazy=function(e){return x(e)===b},t.isMemo=function(e){return x(e)===f},t.isPortal=function(e){return x(e)===i},t.isProfiler=function(e){return x(e)===s},t.isStrictMode=function(e){return x(e)===a},t.isSuspense=function(e){return x(e)===p},t.isValidElementType=function(e){return"string"==typeof e||"function"==typeof e||e===o||e===h||e===s||e===a||e===p||e===g||"object"==typeof e&&null!==e&&(e.$$typeof===b||e.$$typeof===f||e.$$typeof===l||e.$$typeof===c||e.$$typeof===d||e.$$typeof===y||e.$$typeof===v||e.$$typeof===E||e.$$typeof===m)},t.typeOf=x}}]);