// Draw a date-free calendar in the same 192 px frame as the numbered icons.
const zlib=require('node:zlib')
const size=192, samples=4, row=1+size*4
const pixels=Buffer.alloc(size*row)
const paper=[255,251,254], purple=[103,80,164], ink=[38,25,66]
function color(x,y){
    const dx=Math.max(0,Math.abs(x-96)-54),dy=Math.max(0,Math.abs(y-96)-54)
    if(dx*dx+dy*dy>42*42)return null
    if(y<56)return ((Math.abs(x-96)-40)/8)**2+((y-30)/11)**2<=1?paper:purple
    const i=Math.round((x-96)/40),j=Math.round((y-122)/36)
    if(Math.abs(i)>1||Math.abs(j)>1)return paper
    const a=Math.abs(x-96-i*40),b=Math.abs(y-122-j*36)
    if(!i&&!j)return a*a+b*b<16*16?purple:paper
    return Math.max(a-6,0)**2+Math.max(b-5,0)**2<=25?ink:paper
}
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let sum=[0,0,0],alpha=0
    for(let i=0;i<samples;i++)for(let j=0;j<samples;j++){
        const c=color(x+(i+.5)/samples,y+(j+.5)/samples)
        if(!c)continue
        alpha++
        for(let k=0;k<3;k++)sum[k]+=c[k]
    }
    if(!alpha)continue
    const offset=y*row+1+x*4
    for(let k=0;k<3;k++)pixels[offset+k]=Math.round(sum[k]/alpha)
    pixels[offset+3]=Math.round(255*alpha/(samples*samples))
}
function uint(n){const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(name,data=Buffer.alloc(0)){
    const body=Buffer.concat([Buffer.from(name),data])
    return Buffer.concat([uint(data.length),body,uint(zlib.crc32(body))])
}
module.exports=Buffer.concat([
    Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([uint(size),uint(size),Buffer.from([8,6,0,0,0])])),
    chunk('IDAT',zlib.deflateSync(pixels)),chunk('IEND')
])
