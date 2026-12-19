const {d,meth,ss,ms,h,u,vals}=require('./verify'),assert=require('assert/strict')
let now,log=[],pos=[0,0],active={1:1}
function invoke(n,args){
let loc=meth[n],r=Array(h(d,loc)-args.length).fill(null).concat(args),pc=loc+16,res,limit=10000
while(--limit){
let start=pc,w=h(d,pc),op=w&255,k=w>>8,a=k&15,b=k>>4;pc+=2
function read(){let x=h(d,pc);pc+=2;return x}
if(op===82){read();r[a]=r[b].uiMode}
else if(op===221){let y=read();r[k]=r[y&255]&(y>>8)}
else if(op===7)r[a]=r[b]
else if(op===14)return
else if(op===17)return r[k]
else if(op===19)r[k]=read()<<16>>16
else if(op===20){r[k]=d.readInt32LE(pc);pc+=4}
else if(op===26)r[k]=ss[read()]
else if(op===28||op===34||op===98)r[k]={id:read()}
else if(op===31)read()
else if(op===0x82)r[a]=new Int32Array(new Float32Array([r[b]]).buffer)[0]
else if(op>=10&&op<=12)r[k]=res
else if(op===41||op>=50&&op<=57){
let jump=read()<<16>>16
if(op===41||[r[a]===r[b],r[a]!==r[b],r[a]<r[b],r[a]>=r[b],r[a]>r[b],r[a]<=r[b],!r[k],!!r[k]][op-50])pc=start+jump*2
}
else if(op>=216&&op<=220){
let x=read(),v=r[x&255],m=(x<<16)>>24;r[k]=[v+m,m-v,v*m,Math.trunc(v/m),v%m][op-216]
}
else if(op>=110&&op<=114){
let [c,name]=ms[read()],x=read(),arr=[x&15,(x>>4)&15,(x>>8)&15,x>>12,a].slice(0,b).map(i=>r[i])
let [o,p,q,s,t]=arr
function fl(v){return new Float32Array(new Int32Array([v]).buffer)[0]}
switch(name){
case 'getInstance': res=c.includes('Calendar')?new Date(now):{};break
case 'get':res=({1:o.getFullYear(),2:o.getMonth(),5:o.getDate(),7:o.getDay()+1})[p];break
case 'set':if(o instanceof Date&&p===5)o.setDate(q);break
case 'getActualMaximum':res=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();break
case 'getString':res=vals[p]||q;break
case 'valueOf':res=String(o);break
case 'concat':res=o.concat(p);break
case 'charAt':res=o.charCodeAt(p);break
case 'createBitmap':res=[o,p];break
case 'setColor':o.color=p>>>0;break
case 'drawText':log.push([p,fl(q)+pos[0],fl(s)+pos[1],t.color]);break
case 'drawCircle':log.push(['circle',...pos,fl(s),t.color]);break
case 'translate':pos=[fl(p),fl(q)];break
case 'restore':pos=[0,0];break
case 'cell':case 'cellDark':case 'systemMode':case 'renderLight':case 'renderDark':res=invoke(name,arr);break
case 'equals':res=Number(o===p);break
case 'getResources':case 'getConfiguration':res={uiMode:vals.night?0x21:0x11};break
case '<init>':if(c.includes('ComponentName'))o.day=+q.split('.Date')[1];break
case 'getComponentEnabledSetting':res=active[p.day]||0;break
case 'setComponentEnabledSetting':active[p.day]=q;break
case 'add':case 'getSystemService':case 'getTimeInMillis':case 'getBroadcast':case 'widgets':case 'getPackageManager':case 'setTextAlign':case 'setFakeBoldText':case 'drawRoundRect':case 'setTextSize':case 'getSharedPreferences':case 'save':break
default:throw Error(name)
}
}
else throw Error('op '+op+' at '+start)
}
throw Error('loop')
}
for(let opt of ['auto','dark','light'])for(let night of [true,false]){
vals.night=night;vals.wc_appearance=opt;let isDark=opt==='dark'||(opt==='auto'&&night)
let cnt=0,six=0
for(let year=2024;year<=2032;year++)for(let m=0;m<12;m++){
let count=new Date(year,m+1,0).getDate(),day=m===11?19:count
now=new Date(year,m,day);log=[]
assert.deepEqual(invoke('render',[{},0]),[700,670]);let digits=log.filter(x=>/^\d+$/.test(x[0]))
assert.equal(digits.length,count);let row=0
for(let i=0;i<count;i++){
let [n,x,y,color]=digits[i],col=(new Date(year,m,i+1).getDay()+6)%7
if(i&&col===0)row++
assert.equal(x,62+col*96);assert.equal(y,168+row*80);assert.equal(n,''+(i+1));cnt++}
if(row===5)six++
let rings=log.filter(x=>x[0]==='circle'&&x[3]===39)
assert.equal(rings.length,1);assert.equal(rings[0][1],digits[day-1][1]);assert.equal(rings[0][2]+11,digits[day-1][2])
if(year===2026&&m===11){assert.deepEqual(log.filter(x=>x[0]==='circle'&&x[3]===30).map(x=>x[4]),isDark?[0xff226d4a,0xff4056ac,0xff006e7a]:[0xff197246,0xff3449ab,0xff087b87]);console.log('December',log[0],digits[18],rings)}
log=[];assert.deepEqual(invoke('render',[{},1]),[192,192]);assert.equal(log[1][0],String(day))
invoke('refresh',[{}]);assert.deepEqual(Object.keys(active).filter(k=>active[k]===1),[String(day)])
}
console.log('DEX simulation passed',cnt,'dates',six,'six-week layouts')

}