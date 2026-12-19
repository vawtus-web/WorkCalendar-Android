const {cat,B,U,H,Z}=require('./dex'),fs=require('fs'),crypto=require('crypto'),zlib=require('zlib')
const files=require('./resources'),local=[],central=[]
let offset=0
for(let name of [...files,'assets/Shift.html']){
let data=fs.readFileSync(name==='assets/Shift.html'?'Shift.html':name),nm=Buffer.from(name),isHtml=name.endsWith('html'),body=isHtml?zlib.deflateRawSync(data):data
let header=cat(H(20),H(0),H(isHtml?8:0),H(0),H(0x5d01),U(zlib.crc32(data)),U(body.length),U(data.length),H(nm.length))
let pad=(-(offset+30+nm.length))&3
let extra=pad?cat(H(0xcafe),H(pad),Z(pad)):Z(0)
let f=cat(U(0x04034b50),header,H(extra.length),nm,extra,body)
local.push(f);central.push(cat(U(0x02014b50),H(20),header,H(0),H(0),H(0),H(0),U(0),U(offset),nm))
offset+=f.length}
const contents=cat(local),cd=cat(central),end=o=>cat(U(0x06054b50),U(0),H(central.length),H(central.length),U(cd.length),U(o),H(0))
const sha=b=>crypto.createHash('sha256').update(b).digest(),lp=b=>cat(U(b.length),b),long=n=>cat(U(n),U(0))
const chunks=[contents,cd,end(offset)].map(b=>sha(cat(B(0xa5),lp(b))))
const digest=sha(cat(B(0x5a),U(chunks.length),chunks))
const cert=fs.readFileSync(process.env.WC_CERT),priv=crypto.createPrivateKey({key:fs.readFileSync(process.env.WC_KEY),format:'der',type:'pkcs8'}),pub=new crypto.X509Certificate(cert).publicKey.export({type:'spki',format:'der'})
const algo=U(0x0103),signed=cat(lp(lp(cat(algo,lp(digest)))),lp(lp(cert)),U(0))
let sig=crypto.sign('sha256',signed,priv)
const signer=cat(lp(signed),lp(lp(cat(algo,lp(sig)))),lp(pub))
let v2=cat(U(0x7109871a),lp(lp(signer))),pair=cat(long(v2.length),v2),size=long(pair.length+24)
let block=cat(size,pair,size,Buffer.from('APK Sig Block 42'))
let out=cat(contents,block,cd,end(offset+block.length))
fs.writeFileSync('WorkCalendar.apk',out)
console.log('APK',out.length,sha(out).toString('hex'))
