import f from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const K=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v&&typeof v.e=='string',L=Math.floor,Z=x=>isFinite(x)?x:K[5],W=v=>e(v)?v:Math.trunc(v),k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const J=(y,m,q)=>{y-=m<=2?1:0;const a=L(y/400),o=y-a*400;return a*146097+o*365+L(o/4)-L(o/100)+L((153*(m+(m>2?-3:9))+2)/5)+q-1-719468};
const C=z=>{z+=719468;const a=L(z/146097),g=z-a*146097,o=L((g-L(g/1460)+L(g/36524)-L(g/146096))/365),y=g-(365*o+L(o/4)-L(o/100)),p=L((5*y+2)/153),m=p+(p<10?3:-9);return[o+a*400+(m<=2?1:0),m,y-L((153*p+2)/5)+1]};
const E=J(1899,12,30);
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:K[1]};
const S=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15)));
const B=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:K[1]};
const U=(a,b)=>{if(a==null){if(b==null)return 0;a=typeof b=='number'?0:typeof b=='string'?'':false}else if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const r=k(a),s=k(b);if(r!=s)return r<s?-1:1;if(r==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const G=(a,b)=>a!=null&&b!=null&&!e(a)&&!e(b)&&k(a)==k(b);
const D=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(!G(x,v))continue;const o=U(x,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)f=i;else break}return f};
function P(s){const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);let i=0;const o=v=>t[i]?.[5]==v;const n=(x,a)=>()=>{let b=x();while(t[i]&&a.includes(t[i][5]))b=['b',t[i++][5],b,x()];return b};const p=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];if(q[3]){const[a,c]=q[3].replaceAll('$','').split(':').map(v=>[v.charCodeAt(0)-64,+v.slice(1)]);return c?['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:['r',a[0],a[1]]}if(q[4]){const w=q[4].toUpperCase(),A=[];if(o('(')){for(i++;!o(')');o(',')&&i++)A.push(u());i++;return['f',w,A]}if(w=='TRUE')return['l',true];if(w=='FALSE')return['l',false];return['w',w]}const a=u();i++;return a};const h=()=>o('-')||o('+')?['u',t[i++][5],h()]:p();const y=()=>{let a=h();for(;o('%');i++)a=['p',a];return a};const u=n(n(n(n(n(y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return u()}
function w(s){const c=new Map,o=[];for(const l of s.split('\n')){if(!l)continue;const[r,v]=l.split('\t'),a=r.charCodeAt(0)-64,b=+r.slice(1),x={c:a,r:b,ref:r};if(v[0]=='='){x.f=true;x.ast=P(v.slice(1));o.push(x)}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;c.set(b*32+a,x)}const F=[...c.values()].filter(x=>x.f);
const k=(n,s)=>{const j=n[0];if(j=='r'){const x=c.get(n[2]*32+n[1]);if(x&&x.f)s.add(x)}else if(j=='g'){for(const f of F)if(f.c>=n[1]&&f.c<=n[3]&&f.r>=n[2]&&f.r<=n[4])s.add(f)}else if(j=='b'){k(n[2],s);k(n[3],s)}else if(j=='u')k(n[2],s);else if(j=='p')k(n[1],s);else if(j=='f')for(const a of n[2])k(a,s)};
const d=new Map(F.map(f=>{const s=new Set();k(f.ast,s);return[f,s]}));
const Y=new Set();for(const f of F){const s=new Set([f]),t=[...d.get(f)];while(t.length){const q=t.pop();if(q==f){Y.add(f);break}if(!s.has(q)){s.add(q);t.push(...d.get(q))}}}
const g=(a,b)=>{const x=c.get(b*32+a);if(!x)return null;if(!x.f)return x.v;if(Y.has(x))return K[6];if(x.v===undefined)x.v=V(x.ast)??0;return x.v};
const r=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let b=q[1];b<=q[3];b++)for(let a=q[0];a<=q[2];a++)o.push(g(a,b));return o};
const M=a=>{const o=[];for(const n of a){const q=r(n);if(q){for(const v of A(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(V(n));if(e(v))return v;o.push(v)}}return o};
const h=(a,f)=>{const x=M(a);return e(x)?x:f(x)};
const y=(a,l)=>{if(a.length<1||a.length>2)return K[1];const t=S(V(a[0]));if(e(t))return t;const n=a.length==2?W(N(V(a[1]))):1;if(e(n))return n;if(n<0)return K[1];return l?t.slice(0,n):n==0?'':t.slice(-n)};
const _=(a,k)=>{if(a.length!=1)return K[1];const v=N(V(a[0]));if(e(v))return v;const n=L(v);if(n<61||n>2958465)return K[5];return C(n+E)[k]};
const H={
SUM:a=>h(a,x=>Z(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>h(a,x=>x.length?Z(x.reduce((s,v)=>s+v,0)/x.length):K[0]),
MIN:a=>h(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m}),
MAX:a=>h(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m}),
COUNT:a=>{let n=0;for(const x of a){const q=r(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue}const v=V(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return K[1];const v=B(V(a[0]));if(e(v))return v;return v?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return K[1];const v=V(a[0]);if(e(v))return v;if(v==null)return K[4];const q=r(a[1]);if(!q)return K[1];const n=W(N(V(a[2])));if(e(n))return n;const p=a.length==4?B(V(a[3])):true;if(e(p))return p;if(n<1)return K[1];if(n>q[2]-q[0]+1)return K[2];const k=D(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return K[4];return g(q[0]+n-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return K[1];const q=r(a[0]);if(!q)return K[1];let n=W(N(V(a[1])));if(e(n))return n;let p=1;if(a.length==3){p=W(N(V(a[2])));if(e(p))return p}else if(q[1]==q[3]&&q[2]>q[0]){p=n;n=1}if(n<1||p<1)return K[1];if(n>q[3]-q[1]+1||p>q[2]-q[0]+1)return K[2];return g(q[0]+p-1,q[1]+n-1)},
MATCH:a=>{if(a.length<2||a.length>3)return K[1];const v=V(a[0]);if(e(v))return v;if(v==null)return K[4];const q=r(a[1]);if(!q)return K[1];let t=1;if(a.length==3){t=W(N(V(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return K[4];const k=D(v,A(q),t);return k<0?K[4]:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=r(x);for(const v of q?A(q):[V(x)]){const t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>y(a,true),RIGHT:a=>y(a,false),
LEN:a=>{if(a.length!=1)return K[1];const t=S(V(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return K[1];const p=[];for(const x of a){const v=W(N(V(x)));if(e(v))return v;p.push(v)}const[n,m,q]=p;if(n<1900||n>9999)return K[5];const s=n*12+m-1,o=L(s/12),v=J(o,s-o*12+1,1)+(q-1)-E;return v<61||v>2958465?K[5]:v},
YEAR:a=>_(a,0),MONTH:a=>_(a,1),DAY:a=>_(a,2)};
const b=(o,a,c)=>{if(o=='&'){const s=S(a),t=S(c);if(e(s))return s;if(e(t))return t;return s+t}if('<>= '.includes(o[0])){if(e(a))return a;if(e(c))return c;const v=U(a,c);return o=='='?v==0:o=='<>'?v!=0:o=='<'?v<0:o=='>'?v>0:o=='<='?v<=0:v>=0}const x=N(a),y=N(c);if(e(x))return x;if(e(y))return y;if(o=='+')return Z(x+y);if(o=='-')return Z(x-y);if(o=='*')return Z(x*y);if(o=='/')return y==0?K[0]:Z(x/y);if(x==0&&y==0)return K[5];if(x==0&&y<0)return K[0];const p=Math.pow(x,y);return p!=p?K[5]:Z(p)};
function V(n){switch(n[0]){case'l':return n[1];case'r':return g(n[1],n[2]);case'g':return K[1];case'w':return K[3];case'u':{const v=V(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:x==0?0:-x}case'p':{const x=N(V(n[1]));return e(x)?x:x/100}case'f':return Object.hasOwn(H,n[1])?H[n[1]](n[2]):K[3];case'b':return b(n[1],V(n[2]),V(n[3]))}}
const Q=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v==0?0:v);
return o.map(x=>x.ref+'\t'+Q(g(x.c,x.r))+'\n').join('')}
for(const i of f.readdirSync(I)){const a=O+'/'+i;f.mkdirSync(a,{recursive:true});f.writeFileSync(a+'/values.txt',w(f.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
