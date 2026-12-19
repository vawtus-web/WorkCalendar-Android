const fs=require('fs'),crypto=require('crypto'),zlib=require('zlib')
const cat=(...a)=>Buffer.concat(a.flat(Infinity)),B=(...v)=>Buffer.from(v),U=x=>{let b=Buffer.alloc(4);b.writeUInt32LE(x>>>0);return b},H=x=>{let b=Buffer.alloc(2);b.writeUInt16LE(x&65535);return b},Z=n=>Buffer.alloc(n)
function leb(x){return x<128?B(x):cat(B((x&127)|128),leb(x>>>7))}
function mutf(s){let a=[];for(let i=0;i<s.length;i++){let x=s.charCodeAt(i);if(x>0&&x<128)a.push(x);else if(x<2048)a.push(192|(x>>6),128|(x&63));else a.push(224|(x>>12),128|((x>>6)&63),128|(x&63))}return cat(leb(s.length),B(...a,0))}
const strings=new Set(),types=new Set(),protos=new Map(),methods=new Map(),fields=new Map(),classes=[]
function typ(t){types.add(t);strings.add(t);return t}
function met(c,n,r,args){let p=r+'('+args.join('')+')',id=c+' '+n+' '+p;[c,r,...args].forEach(typ);let sh=[r,...args].map(a=>a.length>1?'L':a).join('');strings.add(n);strings.add(sh);protos.set(p,{r,args,sh,p});if(!methods.has(id))methods.set(id,{c,n,p,id});return methods.get(id)}
function cls(c,s){let cl={c:typ(c),s:typ(s),defs:[]};classes.push(cl);return cl}
function def(cl,n,r,args,flags,regs,body){
let m=met(cl.c,n,r,args),ins=args.reduce((a,t)=>a+(['J','D'].includes(t)?2:1),flags&8?0:1),outs=0,code=[],labels={},fix=[]
function emit(...v){code.push(...v)}
function label(l){labels[l]=code.length}
function jump(op,l){fix.push([code.length,l]);emit(op,0)}
function branch(op,a,b,l){jump(op|(a<<8)|(b<<12),l)}
function val(a,v){if(v>=-32768&&v<=32767)emit(0x13|a<<8,v);else emit(0x14|a<<8,v,v>>>16)}
function str(a,v){strings.add(v);emit(0x1a|a<<8,()=>si(v))}
function ref(op,a,t){typ(t);emit(op|a<<8,()=>ti(t))}
function field(a,c,n,t,src){let id=c+' '+n;fields.set(id,{c:typ(c),n,t:typ(t),id});strings.add(n);emit(src==null?(0x62|a<<8):(0x52|a<<8|src<<12),()=>fi(id))}
function call(kind,c,n,r,args,rr,dest){
let meth=met(c,n,r,args);let op={v:110,s:111,d:112,t:113,i:114}[kind];let [a,b,e,f,g]=rr
if(args.reduce((i,t)=>i+(t==='J'?2:1),kind==='t'?0:1)!==rr.length)throw Error(n+' count')
outs=Math.max(outs,rr.length)
if(rr.length>5||rr.some(x=>x>15)){if(rr.some((x,i)=>x!=a+i))throw Error(n+' range');emit(op+6|rr.length<<8,()=>mi(meth.id),a)}
else emit(op|rr.length<<12|g<<8,()=>mi(meth.id),a|b<<4|e<<8|f<<12)
if(dest!=null)emit((r.length>1?12:r==='J'?11:10)|dest<<8)
}
body({emit,label,jump,branch,val,str,ref,field,call})
for(let [i,l] of fix){if(!(l in labels)||Math.abs(labels[l]-i)>32767)throw Error(l);code[i+1]=labels[l]-i}
cl.defs.push({m,flags,code,regs,ins,outs})}
let si,ti,pi,mi,fi
function build(){
let ss=[...strings].sort(),ts=[...types].sort();si=s=>ss.indexOf(s);ti=t=>ts.indexOf(t)
let cmp=(a,b)=>a<b?-1:a>b?1:0
let ps=[...protos.values()].sort((a,b)=>cmp(a.r,b.r)||cmp(a.args.join(' '),b.args.join(' ')));pi=p=>ps.findIndex(x=>x.p===p)
let ms=[...methods.values()].sort((a,b)=>cmp(a.c,b.c)||cmp(a.n,b.n)||pi(a.p)-pi(b.p));mi=id=>ms.findIndex(x=>x.id===id)
let ff=[...fields.values()].sort((a,b)=>cmp(a.id,b.id));fi=id=>ff.findIndex(x=>x.id===id)
classes.sort((a,b)=>cmp(a.c,b.c));let off=112,maps=[[0,1,0]],tabs=[]
for(let [i,list,w] of [[1,ss,4],[2,ts,4],[3,ps,12],[4,ff,8],[5,ms,8],[6,classes,32]]){tabs.push(U(list.length),U(list.length?off:0));if(list.length)maps.push([i,list.length,off]);off+=list.length*w}
let start=off,data=[],push=b=>{let at=off;data.push(b);off+=b.length;return at},align=()=>push(Z((-off)&3))
maps.push([0x2002,ss.length,off]);let so=ss.map(x=>push(mutf(x)));align()
let lists=new Map();for(let {args} of ps){let k=args.join('');if(k&&!lists.has(k)){lists.set(k,push(cat(U(args.length),args.map(x=>H(ti(x))))));align()}}
if(lists.size)maps.push([0x1001,lists.size,[...lists.values()][0]])
let dd=classes.flatMap(c=>c.defs);maps.push([0x2001,dd.length,off])
for(let d of dd){align();d.at=push(cat(H(d.regs),H(d.ins),H(d.outs),H(0),U(0),U(d.code.length),d.code.map(x=>H(typeof x==='function'?x():x))))}
maps.push([0x2000,classes.length,off])
for(let c of classes){let parts=[true,false].map(direct=>c.defs.filter(d=>!!(d.flags&0x1000a)===direct).sort((a,b)=>mi(a.m.id)-mi(b.m.id)))
c.at=push(cat(B(0,0),parts.map(a=>leb(a.length)),parts.map(a=>a.map((d,i)=>cat(leb(mi(d.m.id)-(i?mi(a[i-1].m.id):0)),leb(d.flags),leb(d.at))))))}
align();let mapoff=off;maps.push([0x1000,1,off]);push(cat(U(maps.length),maps.map(([t,n,o])=>cat(U(t),U(n),U(o)))))
let dex=cat(Buffer.from('dex\n035\0'),Z(24),U(off),U(112),U(0x12345678),Z(8),U(mapoff),tabs,U(off-start),U(start),so.map(U),ts.map(x=>U(si(x))),ps.map(x=>cat(U(si(x.sh)),U(ti(x.r)),U(lists.get(x.args.join(''))||0))),ff.map(x=>cat(H(ti(x.c)),H(ti(x.t)),U(si(x.n)))),ms.map(x=>cat(H(ti(x.c)),H(pi(x.p)),U(si(x.n)))),classes.map(c=>cat(U(ti(c.c)),U(1),U(ti(c.s)),U(0),U(-1),U(0),U(c.at),U(0))),data)
if(dex.length!==off)throw Error('offset')
crypto.createHash('sha1').update(dex.subarray(32)).digest().copy(dex,12)
let a=1,b=0;for(let v of dex.subarray(12)){a=(a+v)%65521;b=(b+a)%65521}dex.writeUInt32LE((b*65536+a)>>>0,8)
fs.writeFileSync('classes.dex',dex);fs.writeFileSync('symbols.json',JSON.stringify({ss,ts,ms,ps,ff,classes},null,1)); console.log('DEX',dex.length,ms.length)}
module.exports={cls,def,build,cat,B,U,H,Z}
