const {cat,B,U,H,Z}=require('./dex'),fs=require('fs')
const str=s=>Buffer.from(s,'utf16le'),chunk=(id,h,b,hs=h.length+8)=>cat(H(id),H(hs),U(h.length+b.length+8),h,b)
function pool(a){let o=0,offsets=[],parts=[]
for(let s of a){offsets.push(U(o));let b=cat(H(s.length),str(s),H(0));parts.push(b);o+=b.length}
return chunk(1,cat(U(a.length),U(0),U(0),U(28+4*a.length),U(0)),cat(offsets,parts,Z((-o)&3)))}
let pkg='ua.shift.workcalendar'
const ids={theme:0,label:1,icon:2,name:3,enabled:14,exported:16,launchMode:29,configChanges:31,resource:37,id:0xd0,layout_width:0xf4,layout_height:0xf5,scaleType:0x11d,minWidth:0x13f,minHeight:0x140,targetActivity:0x202,minSdkVersion:0x20c,versionCode:0x21b,versionName:0x21c,windowSoftInputMode:0x22b,allowBackup:0x280,targetSdkVersion:0x270,updatePeriodMillis:0x250,initialLayout:0x251,resizeMode:0x363,minResizeWidth:0x395,minResizeHeight:0x396,widgetCategory:0x3c4,targetCellWidth:0x634,targetCellHeight:0x635}
let R=i=>[1,i],dp=i=>[5,i*256+1],N=(tag,attrs={},...kids)=>({tag,attrs,kids}),val=(t,d)=>cat(H(8),B(0,t),U(d))
function xml(root){
let keys=new Set()
function gather(n){for(let k in n.attrs)if(k!=='package'){if(!(k in ids))throw Error(k);keys.add(k)}n.kids.forEach(gather)}
gather(root)
let a=[...keys].sort((u,v)=>ids[u]-ids[v]),rm=chunk(0x180,Z(0),cat(a.map(k=>U(0x1010000+ids[k]))))
function ix(s){let i=a.indexOf(s);if(i<0){i=a.length;a.push(s)}return i}
let p=ix('android'),uri=ix('http://schemas.android.com/apk/res/android'),nodes=[]
function node(t,b){nodes.push(chunk(t,cat(U(1),U(-1)),b))}
function visit({tag,attrs,kids}){
let n=ix(tag),pairs=Object.entries(attrs).sort(([x],[y])=>(ids[x]??-1)-(ids[y]??-1))
let attr=pairs.map(([k,v])=>{let raw=-1,d;if(Array.isArray(v))d=val(...v);else if(typeof v==='string'){raw=ix(v);d=val(3,raw)}else if(typeof v==='boolean')d=val(18,v?-1:0);else d=val(16,v)
return cat(U(k==='package'?-1:uri),U(ix(k)),U(raw),d)})
node(0x102,cat(U(-1),U(n),H(20),H(20),H(attr.length),H(pairs.findIndex(([k])=>k==='id')+1),U(0),attr));kids.forEach(visit);node(0x103,cat(U(-1),U(n)))}
node(0x100,cat(U(p),U(uri)));visit(root);node(0x101,cat(U(p),U(uri)))
return chunk(3,Z(0),cat(pool(a),rm,nodes))}
const icons=Array.from({length:31},(_,i)=>'day'+(i+1)).concat('calendar')
const types=['drawable','layout','xml','id'],groups=[icons,['widget'],['month','tile'],['picture']],all=groups.flat(),paths=groups.slice(0,3).flatMap((g,i)=>g.map(n=>'res/'+types[i]+'/'+n+(i?'.xml':'.png')))
const tp=pool(types),kp=pool(all),bl=[]
let ix=0
groups.forEach((g,i)=>{
let n=g.length
bl.push(chunk(0x202,cat(U(i+1),U(n)),Z(4*n)))
let cfg=cat(U(64),Z(60));if(i===0)cfg.writeUInt16LE(480,14)
let hdr=cat(U(i+1),U(n),U(20+cfg.length+4*n),cfg)
bl.push(chunk(0x201,hdr,cat(g.map((_,j)=>U(j*16)),g.map(()=>cat(H(8),H(0),U(ix),i===3?val(18,0):val(3,ix++))))))
})
let ph=cat(U(127),str(pkg),Z(256-pkg.length*2),U(288),U(types.length),U(288+tp.length),U(all.length),U(0))
fs.writeFileSync('resources.arsc',chunk(2,U(1),cat(pool(paths),chunk(0x200,ph,cat(tp,kp,bl)))))
let action=name=>N('action',{name}),launch=N('intent-filter',{},action('android.intent.action.MAIN'),N('category',{name:'android.intent.category.LAUNCHER'}))
let app=N('application',{label:'Календар змін',theme:R(0x01030241),icon:R(0x7f01001f),allowBackup:false},
N('activity',{name:'.Main',exported:false,launchMode:2,windowSoftInputMode:16,configChanges:0x6a0}),
...icons.map((_,i)=>N('activity-alias',{name:'.Date'+(i+1),targetActivity:'.Main',icon:R(0x7f010000+i),enabled:i===0,exported:true},launch)),
...['Month','Tile'].map((n,i)=>N('receiver',{name:'.'+n,exported:false,label:i?'Дата':'Календар змін'},N('intent-filter',{},action('android.appwidget.action.APPWIDGET_UPDATE')),N('meta-data',{name:'android.appwidget.provider',resource:R(0x7f030000+i)}))),
N('receiver',{name:'.Clock',exported:false},N('intent-filter',{},...['BOOT_COMPLETED','CONFIGURATION_CHANGED','DATE_CHANGED','TIME_SET','TIMEZONE_CHANGED','MY_PACKAGE_REPLACED'].map(n=>action('android.intent.action.'+n)))))
let manifest=N('manifest',{package:pkg,versionCode:5,versionName:'1.4'},N('uses-sdk',{minSdkVersion:26,targetSdkVersion:34}),N('uses-permission',{name:'android.permission.RECEIVE_BOOT_COMPLETED'}),app)
fs.writeFileSync('AndroidManifest.xml',xml(manifest))
fs.writeFileSync('manifest.json',JSON.stringify(manifest,null,2))
for(let n of ['layout','xml','drawable'])fs.mkdirSync('res/'+n,{recursive:true})
fs.writeFileSync('res/drawable/calendar.png',require('./static-icon'))
fs.writeFileSync(paths[icons.length],xml(N('ImageView',{id:R(0x7f040000),layout_width:-1,layout_height:-1,scaleType:3})))
for(let i of [0,1])fs.writeFileSync(paths[icons.length+1+i],xml(N('appwidget-provider',{minWidth:dp(i?40:250),minHeight:dp(i?40:220),minResizeWidth:dp(i?40:180),minResizeHeight:dp(i?40:165),targetCellWidth:i?1:4,targetCellHeight:i?1:4,resizeMode:i?0:3,updatePeriodMillis:3600000,initialLayout:R(0x7f020000),widgetCategory:1})))
module.exports=['AndroidManifest.xml','resources.arsc','classes.dex',...paths]
