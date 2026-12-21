const {d,meth,ss,ms,h,u,vals}=require('./verify'),assert=require('assert/strict')
let changes=0,updates=0,answer
let ops=[],now,log=[],pos=[0,0],active={1:1}
function invoke(n,args){
let loc=meth[n],r=Array(h(d,loc)-args.length).fill(null).concat(args),pc=loc+16,res,limit=10000
while(--limit){
let start=pc,w=h(d,pc),op=w&255,k=w>>8,a=k&15,b=k>>4;pc+=2
function read(){let x=h(d,pc);pc+=2;return x}
if(op===82){read();r[a]=r[b].uiMode}
else if(op===221){let y=read();r[k]=r[y&255]&(y>>8)}
else if(op===0x90||op===0x92){let x=read(),l=r[x&255],y=r[x>>8];r[k]=op===144?l+y:l*y}
else if(op===7)r[a]=r[b]
else if(op===14)return
else if(op===15)return r[k]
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
case 'set':if(o instanceof Date){if(p===5)o.setDate(q)}else o.rect=[fl(p)+pos[0],fl(q)+pos[1],fl(s)+pos[0],fl(t)+pos[1]];break
case 'getActualMaximum':res=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();break
case 'getString':res=vals[p]||q;break
case 'valueOf':res=String(o);break
case 'concat':res=o.concat(p);break
case 'charAt':res=o.charCodeAt(p);break
case 'createBitmap':res=[o,p];break
case 'setColor':o.color=p>>>0;break
case 'clipRect':ops.push(['corner',fl(p)+pos[0],fl(q)+pos[1],fl(s)+pos[0],fl(t)+pos[1]]);break;case 'setStrokeWidth':case 'setStyle':break;case 'parseInt':res=Number(o);assert(Number.isInteger(res));break
case 'setTextSize':o.size=fl(p);break
case 'drawRoundRect':ops.push(['rect',...p.rect,fl(q),t.color]);break
case 'addRoundRect':o.clip=[...p.rect,fl(q)];break
case 'clipPath':ops.push(['clip',...p.clip]);break
case 'drawText':ops.push(['text',p,fl(q)+pos[0],fl(s)+pos[1],t.size,t.color]);log.push([p,fl(q)+pos[0],fl(s)+pos[1],t.color]);break
case 'drawCircle':ops.push(['circle',fl(p)+pos[0],fl(q)+pos[1],fl(s),t.color]);log.push(['circle',fl(p)+pos[0],fl(q)+pos[1],fl(s),t.color]);break
case 'translate':pos=[fl(p),fl(q)];break
case 'restore':pos=[0,0];break
case 'cornerDark':case 'cornerLight':case 'cellLight':case 'frameLight':case 'frameDark':case 'tint':case 'todayLight':case 'todayDark':case 'cellDark':case 'systemMode':case 'renderLight':case 'renderDark':res=invoke(name,arr);break
case 'equals':res=Number(o===p);break
case 'getResources':case 'getConfiguration':res={uiMode:vals.night?0x21:0x11};break
case '<init>':if(c.includes('ComponentName'))o.day=+q.split('.Date')[1];break
case 'getComponentEnabledSetting':res=active[p.day]||0;break
case 'setComponentEnabledSetting':changes++;active[p.day]=q;break
case 'startsWith':res=Number(o.startsWith(p));break
case 'getContext':case 'edit':res={};break
case 'putString':vals[p]=q;res=o;break
case 'apply':break
case 'confirm':answer=p;break
case 'refresh':invoke(name,arr);break
case 'widgets':updates++;break
case 'add':case 'getSystemService':case 'getTimeInMillis':case 'getBroadcast':case 'getPackageManager':case 'setTextAlign':case 'setFakeBoldText':case 'getSharedPreferences':case 'save':break
default:throw Error(name)
}
}
else throw Error('op '+op+' at '+start)
}
throw Error('loop')
}
const fs=require('fs')
let cases=0,n=0,sizes=new Set()
for(let opt of ['auto','dark','light'])for(let night of [true,false]){
vals.night=night;vals.wc_appearance=opt;let isDark=opt==='dark'||(opt==='auto'&&night)
for(let year=2024;year<=2032;year++)for(let m=0;m<12;m++){
let count=new Date(year,m+1,0).getDate(),day=m===11?19:count
now=new Date(year,m,day);log=[];ops=[]
let records='0'+Array.from({length:31},(_,i)=>'11220000333000'[i%14]).join('')
if(year===2026&&m===11) records=records.slice(0,19)+'2'+records.slice(20);vals['wc_'+year+'_'+m]=records
assert.deepEqual(invoke('render',[{},0]),[700,720])
let digits=log.filter(x=>/^\d+$/.test(x[0]))
assert.equal(digits.length,count)
let start=(new Date(year,m,1).getDay()+6)%7,rows=Math.ceil((start+count)/7),step=600/rows
sizes.add(rows)
for(let i=0;i<count;i++){
 let [num,x,y,color]=digits[i],col=(start+i)%7,row=Math.floor((start+i)/7)
 assert.equal(x,50+100*col);assert.equal(y,121+step*(row+.5)-(i+1===day?1:0));assert.equal(num,String(i+1))
 let badge=log.find(v=>v[1]===x&&v[2]===y+32+(i+1===day?1:0))
 assert.equal(badge?.[0],[undefined,'День','Ніч','Відп.'][Number(records[i+1])])
 assert(ops.some(v=>v[0]==='rect'&&v[1]===x-49&&v[2]===y-step/2+(i+1===day?1:0)&&v[3]===x+49&&v[4]===y+step/2-2+(i+1===day?1:0)))
 assert(y+40<720);n++
}
let today=log.filter(x=>x[0]==='circle'&&x[3]===24)
assert.equal(today.length,1);assert.equal(today[0][1],digits[day-1][1]);assert.equal(today[0][2]+11,digits[day-1][2])
assert.deepEqual(ops[0],['clip',1,0,699,719,34])
assert(!log.some(v=>v[0]==='Вихідний'||v[0]==='Відпустка'))
assert(!log.some(v=>v[0]==='День'&&v[1]%100!==50))
assert.equal(log.filter(v=>typeof v[0]==='string'&&v[0]!=='circle').length,8+count+records.slice(1,count+1).replaceAll('0','').length)
assert.equal(ops[3][2],ops[1][4])
assert.equal(ops[3][4],121)
assert(ops.some(v=>v[0]==='rect'&&v[1]===1&&v[2]===121&&v[3]===99)||start!==0)
assert.equal(ops[1][6],0xff6750a4)

log=[];ops=[];assert.deepEqual(invoke('render',[{},1]),[192,192]);assert.equal(log[1][0],String(day))
invoke('refresh',[{}]);assert.deepEqual(Object.keys(active).filter(k=>active[k]===1),[String(day)])
cases++
}}
vals.wc_primary=String(0xff236478|0);ops=[];log=[];invoke('render',[{},0]);assert.equal(ops[1][6],0xff236478)
assert.equal(ops.find(a=>a[0]==='circle')[4],0xff236478)
console.log('verified',cases,'monthly grids,',n,'dates. Row counts:',Array.from(sizes),'custom accent OK')


// Exercise the settings UI through the actual WebChromeClient DEX bridge.
const {ctx}=require('./verify')
const buttons=['dynamic','static'].map(icon=>({dataset:{icon},setAttribute(k,v){this[k]=v}}))
ctx.document={querySelectorAll:()=>buttons,getElementById:()=>({})}
ctx.window.prompt=(key,value)=>{
 answer=null
 assert.equal(invoke('onJsPrompt',[{},{},'file:///android_asset/Shift.html',key,value,{}]),1)
 return answer
}
function only(id){assert.deepEqual(Object.keys(active).filter(k=>active[k]===1),[String(id)])}
function select(mode,id){
 ctx.selectIcon(mode)
 assert.equal(ctx.window.prompt('wc_read_icon',''),mode)
 assert.equal(buttons.find(b=>b['aria-pressed']==='true').dataset.icon,mode)
 only(id)
}
assert.equal(ctx.window.prompt('wc_read_icon',''),'dynamic')
now=new Date(2026,11,31,23,59)
invoke('refresh',[{}]);only(31)
select('static',32)
const pinned=changes
select('static',32)
for(const date of [new Date(2027,0,1),new Date(2027,0,2),new Date(2028,1,29),new Date(2028,2,1)]){
 now=date
 const before=updates
 invoke('onReceive',[{},{},{}]);only(32)
 assert.equal(updates,before+1)
 assert.equal(changes,pinned)
 log=[];ops=[];invoke('render',[{},1]);assert.equal(log[1][0],String(now.getDate()))
 log=[];ops=[];invoke('render',[{},0])
 const digit=log.find(a=>a[0]===String(now.getDate()))
 assert(log.some(a=>a[0]==='circle'&&a[1]===digit[1]&&a[2]+11===digit[2]))
}
select('dynamic',1)
now=new Date(2028,2,2);invoke('refresh',[{}]);only(2)
active={};select('static',32);assert.equal(active[1],2)
console.log('Static icon stable across midnight, year and leap day. Both widgets update. Dynamic mode restored.')
