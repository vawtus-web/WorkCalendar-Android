const assert=require('assert/strict'),fs=require('fs'),cr=require('crypto'),z=require('zlib'),vm=require('vm')
let apk=fs.readFileSync(process.argv[2] || 'WorkCalendar.apk')
let u=(b,i=0)=>b.readUInt32LE(i),h=(b,i=0)=>b.readUInt16LE(i),eocd=Buffer.from(apk.subarray(-22)),cd=u(eocd,16),block=cd-Number(apk.readBigUInt64LE(cd-24))-8
assert.equal(apk.toString('ascii',cd-16,cd),'APK Sig Block 42');assert.equal(u(apk,block+16),0x7109871a)
function split(b){let l=[];while(b.length){let n=u(b);assert(n+4<=b.length);l.push(b.subarray(4,n+4));b=b.subarray(n+4)}return l}
let [seq]=split(apk.subarray(block+20,cd-24)),[sg]=split(seq),[sd,sigs,pk]=split(sg),[ds,certs,attr]=split(sd),[cert]=split(certs),pub=new cr.X509Certificate(cert).publicKey
assert.deepEqual(pub.export({format:'der',type:'spki'}),pk)
let [signature]=split(sigs);assert.equal(u(signature),0x103);assert(cr.verify('RSA-SHA256',sd,pub,split(signature.subarray(4))[0]))
let sha=b=>cr.createHash('sha256').update(b).digest(),prefix=(x,n)=>{let b=Buffer.alloc(5);b[0]=x;b.writeUInt32LE(n,1);return b}
eocd.writeUInt32LE(block,16);let chunks=[]
for(let sect of [apk.subarray(0,block),apk.subarray(cd,-22),eocd])for(let i=0;i<sect.length;i+=1048576){let c=sect.subarray(i,i+1048576);chunks.push(sha(Buffer.concat([prefix(165,c.length),c])))}
assert.deepEqual(sha(Buffer.concat([prefix(90,chunks.length),...chunks])),split(split(ds)[0].subarray(4))[0])
let files={}
for(let p=cd;p<apk.length-22;){assert.equal(u(apk,p),0x2014b50);let n=h(apk,p+28),name=apk.toString('utf8',p+46,p+46+n),o=u(apk,p+42)
assert.equal(u(apk,o),0x4034b50);let b=o+30+h(apk,o+26)+h(apk,o+28);assert.equal(b%4,0);let data=apk.subarray(b,b+u(apk,p+20));if(h(apk,p+10))data=z.inflateRawSync(data);assert.equal(z.crc32(data),u(apk,p+16));files[name]=data;p+=46+n+h(apk,p+30)+h(apk,p+32)}
console.log('APK v2 signature, content digest, alignment, ZIP CRC passed:',Object.keys(files).length)
function pool(b,o){return Array.from({length:u(b,o+8)},(_,k)=>{let i=o+u(b,o+20)+u(b,o+28+4*k);return b.toString('utf16le',i+2,i+2+h(b,i)*2)})}
let res=files['resources.arsc'],paths=pool(res,12);assert.equal(paths.length,35);paths.forEach(n=>assert(files[n]))
let p=12+u(res,16);assert.equal(u(res,p+8),127);let count=0
for(let j=p+h(res,p+2);j<res.length;j+=u(res,j+4)){assert(u(res,j+4)>0);if(h(res,j)===513)for(let i=0;i<u(res,j+12);i++){let d=j+u(res,j+16)+u(res,j+h(res,j+2)+i*4);assert.equal(u(res,d+4),count);if(count<35)assert.equal(u(res,d+12),count);count++}}
assert.equal(count,36)
for(let [name,b] of Object.entries(files).filter(([k])=>k.endsWith('.xml'))){
assert.equal(u(b,4),b.length);let s=pool(b,8),stack=[],tags=[]
for(let j=8;j<b.length;j+=u(b,j+4)){assert(u(b,j+4)>0);if(h(b,j)===258){let tag=s[u(b,j+20)],a={};stack.push(tag);for(let i=0;i<h(b,j+28);i++){let k=j+36+20*i;a[s[u(b,k+4)]]=b[k+15]===3?s[u(b,k+16)]:u(b,k+16)}tags.push({tag,a})}if(h(b,j)===259)assert.equal(stack.pop(),s[u(b,j+20)])}
assert(!stack.length);if(name==='AndroidManifest.xml'){let al=tags.filter(t=>t.tag==='activity-alias');assert.equal(al.length,32)
assert.equal(tags[0].a.versionCode,5);assert.equal(tags[0].a.versionName,'1.4')
al.forEach(({a},i)=>{
 assert.equal(a.name,'.Date'+(i+1));assert.equal(a.targetActivity,'.Main')
 assert.equal(a.icon,0x7f010000+i);assert.equal(!!a.enabled,i===0)
 assert.equal(paths[i],'res/drawable/'+(i===31?'calendar':'day'+(i+1))+'.png')
})
assert.equal(al.filter(t=>t.a.enabled).length,1);assert.equal(tags.filter(t=>t.tag==='receiver').length,3);assert.equal(tags[0].a.package,'ua.shift.workcalendar');console.log('Manifest parsed',tags.length,'tags and',al.length,'icons')}else console.log(name,tags[0])}
const src=files['assets/Shift.html'].toString().split('<script>')[1].split('</script>')[0]
let vals={},cache={},ctx={NodeList:Array,localStorage:{getItem:k=>cache[k],setItem:(k,v)=>cache[k]=v},window:{prompt:(k,v)=>vals[k]=v}}
vm.createContext(ctx);vm.runInContext(src.slice(0,src.lastIndexOf('\nloadSettings();')),ctx)
Object.assign(ctx,{renderCalendar:()=>ctx.loadData(),closeModalDirect:()=>{},showToast:()=>{},loadSettings:()=>{},syncAndroidSettings:()=>{},applyLanguage:()=>{},curYear:2026,curMonth:11})
for(let [day,type] of [[1,'day'],[19,'night'],[31,'vacation']]){ctx.selectedDay=day;ctx.selectedShift=type;ctx.confirmShift()}
assert.equal(vals.wc_2026_11[19],2+'');assert.equal(ctx.statsForMonth().pay,2240)
ctx.changeMonth(1);assert.equal(ctx.curYear,2027);assert.equal(ctx.curMonth,0);assert.equal(ctx.statsForMonth().pay,0);ctx.changeMonth(-1);assert.equal(ctx.statsForMonth().vacDays,1)
let data;ctx.dataDialog=(_,txt,ro,label,cb)=>ro?data=txt:cb(data,{},{remove(){}});ctx.exportAllData();ctx.removeShift();assert.equal(vals.wc_2026_11[31],'0');ctx.importAllData();assert.equal(vals.wc_2026_11[31],'3');console.log('Edit, delete, pay, import/export and year rollover passed')
let d=files['classes.dex'];assert.equal(u(d,32),d.length);assert.deepEqual(cr.createHash('sha1').update(d.subarray(32)).digest(),d.subarray(12,32))
let off=0;function leb(){let v=0,b=0;do{v|=(d[off]&127)<<b;b+=7}while(d[off++]&128);return v}
let array=(p,stride,f)=>Array.from({length:u(d,p)},(_,i)=>f(u(d,p+4)+i*stride))
let ss=array(56,4,j=>{off=u(d,j);leb();return d.toString('utf8',off,d.indexOf(0,off))}),ts=array(64,4,j=>ss[u(d,j)]),ms=array(88,8,j=>[ts[h(d,j)],ss[u(d,j+4)]]),meth={}
assert.deepEqual(ss,[...ss].sort());array(96,32,j=>{off=u(d,j+24);assert.equal(leb()+leb(),0);for(let n of [leb(),leb()]){let idx=0;for(let k=0;k<n;k++){idx+=leb();leb();let a=leb();assert.equal(a%4,0);assert.equal(ms[idx][0],ts[u(d,j)]);meth[ms[idx][1]]=a}}})
module.exports={src,ctx,cert,files,d,meth,ss,ms,h,u,vals}

