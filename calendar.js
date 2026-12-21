const {cls,def,build}=require('./dex'),fs=require('fs')
const pkg='ua.shift.workcalendar',L=n=>'L'+n+';',P=n=>L('ua/shift/workcalendar/'+n),A=n=>L('android/'+n)
const V='V',I='I',F='F',J='J',Z='Z',S=L('java/lang/String'),O=L('java/lang/Object'),K=L('java/lang/Class'),C=A('content/Context'),Act=A('app/Activity'),View=A('view/View'),Bundle=A('os/Bundle'),Web=A('webkit/WebView'),WS=A('webkit/WebSettings'),Chrome=A('webkit/WebChromeClient'),Prompt=A('webkit/JsPromptResult'),Prefs=A('content/SharedPreferences'),Ed=A('content/SharedPreferences$Editor'),Cal=L('java/util/Calendar'),Rec=A('content/BroadcastReceiver'),In=A('content/Intent'),Comp=A('content/ComponentName'),PI=A('app/PendingIntent'),AM=A('app/AlarmManager'),PM=A('content/pm/PackageManager'),WM=A('appwidget/AppWidgetManager'),RV=A('widget/RemoteViews'),Bmp=A('graphics/Bitmap'),Cfg=A('graphics/Bitmap$Config'),Can=A('graphics/Canvas'),Paint=A('graphics/Paint'),Align=A('graphics/Paint$Align'),Rect=A('graphics/RectF')
function create(n,s){let c=cls(P(n),s);def(c,'<init>',V,[],65537,1,({call,emit})=>{call('d',s,'<init>',V,[],[0]);emit(14)});return c}
const main=create('Main',Act),bridge=create('Bridge',Chrome),month=create('Month',Rec),tile=create('Tile',Rec),clock=create('Clock',Rec),M=main.c
function fn(c,n,r,args,fl,regs,f){def(c,n,r,args,fl,regs,x=>{
let {call,ref,emit,val,str,jump,branch}=x,init=(a,t,tt=[],rr=[])=>{ref(34,a,t);call('d',t,'<init>',V,tt,[a,...rr])}
let v=(...args)=>call('v',...args),t=(...args)=>call('t',...args),it=(...args)=>call('i',...args),use=(n,r,args,rr,d)=>t(M,n,r,args,rr,d)
let fp=(a,y)=>val(a,new Int32Array(new Float32Array([y]).buffer)[0])
let prefs=(a,b,d)=>{str(a,'calendar');val(b,0);v(C,'getSharedPreferences',Prefs,[S,I],[d,a,b],a)}
f({...x,init,v,t,it,use,fp,prefs,ret:a=>emit(a==null?14:17|a<<8),go:l=>jump(41,l),zero:(a,l)=>branch(56,a,0,l),nz:(a,l)=>branch(57,a,0,l),mov:(a,b)=>emit(7|a<<8|b<<12),add:(a,b,k)=>emit(0xd8|a<<8,b|(k&255)<<8),conv:(a,b)=>emit(0x82|a<<8|b<<12)})})}
fn(main,'onCreate',V,[Bundle],1,8,({call,init,v,val,str,ret})=>{
call('s',Act,'onCreate',V,[Bundle],[6,7])
init(0,Web,[C],[6]);val(3,0x7f040000);v(View,'setId',V,[I],[0,3]);v(Web,'getSettings',WS,[],[0],1)
val(2,1);for(let m of ['setJavaScriptEnabled','setDomStorageEnabled'])v(WS,m,V,[Z],[1,2])
val(2,0);for(let m of ['setAllowFileAccess','setAllowContentAccess'])v(WS,m,V,[Z],[1,2])
init(2,bridge.c);v(Web,'setWebChromeClient',V,[Chrome],[0,2])
v(Act,'setContentView',V,[View],[6,0]);str(3,'file:///android_asset/Shift.html');v(Web,'loadUrl',V,[S],[0,3]);ret()})
fn(main,'onResume',V,[],1,2,({call,use,ret})=>{call('s',Act,'onResume',V,[],[1]);use('refresh',V,[C],[1]);ret()})
fn(bridge,'onJsPrompt',Z,[Web,S,S,S,Prompt],1,12,({v,it,str,val,emit,zero,prefs,use,label})=>{
str(0,'file:///android_asset/Shift.html');v(S,'equals',Z,[O],[0,8],1);zero(1,'end')
str(0,'wc_');v(S,'startsWith',Z,[S],[9,0],1);zero(1,'end')
v(View,'getContext',C,[],[7],2);
str(0,'wc_system');v(S,'equals',Z,[O],[0,9],1);zero(1,'store')
use('systemMode',S,[C],[2],0);v(Prompt,'confirm',V,[S],[11,0]);val(0,1);emit(15)
label('store');prefs(0,1,2)
// Keep launcher choice on this phone, independent of exported shifts and themes.
str(1,'wc_read_icon');v(S,'equals',Z,[O],[1,9],1);zero(1,'write')
str(1,'wc_icon_mode');str(3,'dynamic');it(Prefs,'getString',S,[S,S],[0,1,3],0)
v(Prompt,'confirm',V,[S],[11,0]);val(0,1);emit(15)
label('write')
it(Prefs,'edit',Ed,[],[0],0);it(Ed,'putString',Ed,[S,S],[0,9,10],0);it(Ed,'apply',V,[],[0])
str(1,'wc_icon_mode');v(S,'equals',Z,[O],[1,9],1);zero(1,'checkWidgets')
use('refresh',V,[C],[2])
label('checkWidgets');str(1,'wc_refresh');v(S,'equals',Z,[O],[1,9],1);zero(1,'end');use('widgets',V,[C],[2])
label('end');str(0,'ok');v(Prompt,'confirm',V,[S],[11,0]);val(0,1);emit(15)
})

for(let c of [month,tile,clock])fn(c,'onReceive',V,[C,In],1,3,({use,ret})=>{use('refresh',V,[C],[1]);ret()})
fn(main,'refresh',V,[C],9,16,({ref,use,v,t,init,str,val,add,branch,go,zero,label,ret,prefs,it})=>{
t(Cal,'getInstance',Cal,[],[],0);val(1,5);v(Cal,'get',I,[I],[0,1],2)
// Date32 is the permanent shortcut. Keep the actual Calendar for alarms and widgets.
prefs(3,4,15);str(4,'wc_icon_mode');str(5,'dynamic')
it(Prefs,'getString',S,[S,S],[3,4,5],3);str(4,'static')
v(S,'equals',Z,[O],[4,3],3);zero(3,'launcherReady');val(2,32)
label('launcherReady');v(C,'getPackageManager',PM,[],[15],3)
val(4,1);val(5,2);val(6,33);str(7,pkg+'.Date')
t(S,'valueOf',S,[I],[2],8);v(S,'concat',S,[S],[7,8],8);init(9,Comp,[C,S],[15,8])
v(PM,'getComponentEnabledSetting',I,[Comp],[3,9],10);branch(50,10,4,'ready')
v(PM,'setComponentEnabledSetting',V,[Comp,I,I],[3,9,4,4]);label('ready')
val(12,0);val(11,1);label('loop');branch(50,11,2,'next')
t(S,'valueOf',S,[I],[11],8);v(S,'concat',S,[S],[7,8],8);init(9,Comp,[C,S],[15,8])
v(PM,'getComponentEnabledSetting',I,[Comp],[3,9],10);branch(50,10,4,'disable')
branch(51,11,4,'next');branch(51,10,12,'next')
label('disable');v(PM,'setComponentEnabledSetting',V,[Comp,I,I],[3,9,5,4])
label('next');add(11,11,1);branch(52,11,6,'loop')
v(Cal,'add',V,[I,I],[0,1,4]);val(3,0)
for(let i of [11,12,13,14]){val(5,i);v(Cal,'set',V,[I,I],[0,5,3])}
v(Cal,'getTimeInMillis',J,[],[0],6);str(5,'alarm');v(C,'getSystemService',O,[S],[15,5],5);ref(31,5,AM)
ref(28,9,clock.c);init(10,In,[C,K],[15,9]);val(9,0x0c000000);t(PI,'getBroadcast',PI,[C,I,In,I],[15,3,10,9],8)
v(AM,'set',V,[I,J,PI],[5,4,6,7,8]);use('widgets',V,[C],[15]);ret()})
fn(main,'widgets',V,[C],9,12,({ref,v,t,use,val,str,init,zero,label,ret,emit})=>{
t(WM,'getInstance',WM,[C],[11],0);zero(0,'done')
ref(28,1,M);init(2,In,[C,K],[11,1]);val(1,0x14000000);v(In,'addFlags',In,[I],[2,1]);val(3,0);val(4,0x0c000000);t(PI,'getActivity',PI,[C,I,In,I],[11,3,2,4],1)
for(let i of [0,1]){
ref(28,2,i?tile.c:month.c);init(3,Comp,[C,K],[11,2])
v(WM,'getAppWidgetIds','[I',[Comp],[0,3],4);emit(0x4421);zero(4,'skip'+i)
val(4,0x7f020000);str(5,pkg);init(6,RV,[S,I],[5,4]);val(7,0x7f040000);val(8,i);use('render',Bmp,[C,I],[11,8],9)
v(RV,'setImageViewBitmap',V,[I,Bmp],[6,7,9]);v(RV,'setOnClickPendingIntent',V,[I,PI],[6,7,1]);v(WM,'updateAppWidget',V,[Comp,RV],[0,3,6]);label('skip'+i)
}
label('done');ret()})

const Res=A('content/res/Resources'),Configuration=A('content/res/Configuration')
fn(main,'systemMode',S,[C],9,4,({v,field,emit,val,str,branch,label,ret})=>{
v(C,'getResources',Res,[],[3],0);v(Res,'getConfiguration',Configuration,[],[0],0)
field(0,Configuration,'uiMode',I,0)
emit(0xdd,0x3000);val(1,32);branch(51,0,1,'light');str(0,'dark');ret(0);label('light');str(0,'light');ret(0)
})
fn(main,'onConfigurationChanged',V,[Configuration],1,6,({call,v,ref,val,zero,str,label,ret,use})=>{
call('s',Act,'onConfigurationChanged',V,[Configuration],[4,5])
val(1,0x7f040000);v(Act,'findViewById',View,[I],[4,1],0);zero(0,'skip');ref(31,0,Web)
str(1,"window.dispatchEvent(new Event('androidtheme'))");val(2,0);v(Web,'evaluateJavascript',V,[S,A('webkit/ValueCallback')],[0,1,2])
label('skip');use('widgets',V,[C],[4]);ret()
})
fn(main,'render',Bmp,[C,I],9,7,({v,it,prefs,str,zero,label,use,ret})=>{
prefs(0,1,5);str(1,'wc_appearance');str(2,'auto');it(Prefs,'getString',S,[S,S],[0,1,2],0)
v(S,'equals',Z,[O],[2,0],1);zero(1,'chosen');use('systemMode',S,[C],[5],0)
label('chosen');str(2,'dark');v(S,'equals',Z,[O],[2,0],1);zero(1,'bright')
use('renderDark',Bmp,[C,I],[5,6],0);ret(0)
label('bright');use('renderLight',Bmp,[C,I],[5,6],0);ret(0)
})

const Path=A('graphics/Path'),Dir=A('graphics/Path$Direction')
fn(main,'tint',I,[C,S,I],9,7,({prefs,t,it,emit})=>{
  prefs(0,1,4);t(S,'valueOf',S,[I],[6],1)
  it(Prefs,'getString',S,[S,S],[0,5,1],1)
  t(L('java/lang/Integer'),'parseInt',I,[S],[1],0);emit(15)
})
function monthDesign(dark){
 const theme=dark?'Dark':'Light'
 const bg=dark?0xff141318:0xfff4eff4, surface=dark?0xff212027:0xfffffbfe, lines=dark?0xff34313e:0xffe7e0ec
 const fg=dark?0xfff2eef8:0xff1c1b1f,muted=dark?0xffc5bfd0:0xff5f5967,danger=dark?0xffffafa6:0xffb3261e
 const palette=dark?[
 [0xff123a2a,0xffa4f4c5,0xff74dba0],[0xff242d55,0xffc6d1ff,0xff9daeff],[0xff0f383c,0xff97f6f6,0xff61dce1],[0xff392c21,danger,0xffffb300]]:
 [[0xffe8f5e9,0xff1b5e20,0xff2e7d32],[0xffe8eaf6,0xff1a237e,0xff303f9f],[0xffe0f7fa,0xff006064,0xff00838f],[0xfffff8e1,danger,0xffffb300]]
 const primary=['wc_primary',0xff6750a4],onPrimary=['wc_onPrimary',0xffffffff]
 const head=dark?['wc_containerDark',0xff423369]:['wc_containerLight',0xffded8eb]
 const headText=dark?['wc_inkDark',0xffeae6f2]:['wc_inkLight',0xff1d162e]
 const edge=dark?['wc_highlight',0xffbeB4d8]:primary
 function draw(x,cv,p,context){
   const {v,fp,str,val,init,use}=x
   function color(c){
     if(Array.isArray(c)){str(2,c[0]);val(3,c[1]);use('tint',I,[C,S,I],[context,2,3],2)}
     else val(2,c)
     v(Paint,'setColor',V,[I],[p,2])
   }
   function shape(l,t,r,b){
     init(4,Rect);[l,t,r,b].forEach((a,i)=>fp(5+i,a));v(Rect,'set',V,[F,F,F,F],[4,5,6,7,8])
   }
   function rect(l,t,r,b,radius,c){color(c);shape(l,t,r,b);fp(2,radius);v(Can,'drawRoundRect',V,[Rect,F,F,Paint],[cv,4,2,2,p])}
   function text(s,a,b,size,c){
     color(c);fp(2,size);v(Paint,'setTextSize',V,[F],[p,2])
     if(typeof s==='string'){str(2,s);s=2}
     fp(3,a);fp(4,b);v(Can,'drawText',V,[S,F,F,Paint],[cv,s,3,4,p])
   }
   function circle(x,y,r,c){color(c);fp(2,x);fp(3,y);fp(4,r);v(Can,'drawCircle',V,[F,F,F,Paint],[cv,2,3,4,p])}
   return {rect,text,color,shape,circle}
 }
 fn(main,'frame'+theme,V,[Can,Paint,C,S],9,16,x=>{
   let {v,init,fp,field,ret}=x,{rect,text,shape}=draw(x,12,13,14)

   init(9,Path);shape(1,0,699,719);fp(2,34);field(3,Dir,'CW',Dir)
   v(Path,'addRoundRect',V,[Rect,F,F,Dir],[9,4,2,2,3])
   v(Can,'clipPath',Z,[Path],[12,9])
   rect(0,0,700,72,0,primary)
   text(15,350,49,37,onPrimary)
   rect(0,72,700,121,0,head)
   ;['ПН','ВТ','СР','ЧТ','ПТ','СБ','НД'].forEach((s,i)=>text(s,50+i*100,105,24,i>=5?danger:headText))
   rect(0,121,700,720,0,lines)
   ret()
 })
 fn(main,'cell'+theme,V,[Can,Paint,I,I,I],9,16,x=>{
   const {v,t,ret,val,str,branch,zero,label,go}=x,{rect,text}=draw(x,11,12,null)
   function halfHeight(fn){
     for(let half of [50,60,75]){
       val(9,half);branch(51,15,9,'not'+half);fn(half);go('painted');label('not'+half)
     }
     label('painted')
   }
   val(10,surface)
   for(let j=0;j<4;j++){val(9,49+j);branch(51,14,9,'skip'+j);val(10,palette[j][0]);go('fill');label('skip'+j)}
   label('fill');v(Paint,'setColor',V,[I],[12,10])
   halfHeight(h=>{
     draw(x,11,12,null).shape(-49,1-h,49,h-1);x.fp(2,0);v(Can,'drawRoundRect',V,[Rect,F,F,Paint],[11,4,2,2,12])
   })
   t(S,'valueOf',S,[I],[13],10)
   for(let j=0;j<4;j++){
     val(9,49+j);branch(51,14,9,'else'+j)
     if(j<3)text(['День','Ніч','Відп.'][j],0,33,22,palette[j][1])
     zero(13,'end');text(10,0,1,31,palette[j][1]);go('end');label('else'+j)
   }
   zero(13,'end');text(10,0,1,31,fg);label('end');ret()
 })
 fn(main,'today'+theme,V,[Can,Paint,C,I,I],9,16,x=>{
   const {t,val,branch,go,label,ret}=x,{rect,circle,text}=draw(x,11,12,13)
   for(let h of [50,60,75]){
     val(10,h);branch(51,15,10,'skip'+h)
     rect(-50,-h,50,-h+4,0,edge);rect(-50,h-4,50,h,0,edge)
     rect(-50,4-h,-46,h-4,0,edge);rect(46,4-h,50,h-4,0,edge);go('center');label('skip'+h)
   }
   label('center');circle(0,-11,24,primary);t(S,'valueOf',S,[I],[14],10);text(10,0,0,30,onPrimary);ret()
 })
}
monthDesign(false);monthDesign(true)


function roundedEdge(dark){
 const title=dark?'Dark':'Light',style=A('graphics/Paint$Style')
 fn(main,'corner'+title,V,[Can,Paint,C,I,I],9,16,({v,field,fp,str,val,use,go,label,branch,ret,add})=>{
 for(let [h,start] of [[50,35],[60,28],[75,21]]){
   val(0,h);branch(51,15,0,'n'+h)
   fp(5,h-35);fp(6,h-1);val(7,start);go('side');label('n'+h)
 }
 ret()
 label('side');branch(51,14,7,'right')
 fp(0,-49);fp(1,-15);fp(2,-15);go('arc')
 label('right');add(7,7,6);branch(51,14,7,'done');fp(0,15);fp(1,49);fp(2,15)
 label('arc')
 v(Can,'clipRect',Z,[F,F,F,F],[11,0,5,1,6])
 str(3,dark?'wc_highlight':'wc_primary');val(4,dark?0xffbeb4d8:0xff6750a4);use('tint',I,[C,S,I],[13,3,4],3)
 v(Paint,'setColor',V,[I],[12,3])
 fp(0,4);v(Paint,'setStrokeWidth',V,[F],[12,0]);field(0,style,'STROKE',style);v(Paint,'setStyle',V,[style],[12,0])
 fp(0,32);v(Can,'drawCircle',V,[F,F,F,Paint],[11,2,5,0,12])
 field(0,style,'FILL',style);v(Paint,'setStyle',V,[style],[12,0])
 label('done');ret()
 })
}
roundedEdge(false);roundedEdge(true)

const months='Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень'.split(' ')
fn(main,'renderLight',Bmp,[C,I],9,16,x=>{
let {v,t,init,field,str,val,fp,ret,zero,go,label,branch,add,emit,conv,use,prefs}=x
val(0,700);val(1,720);zero(15,'size');val(0,192);val(1,192);label('size')
field(2,Cfg,'ARGB_8888',Cfg);t(Bmp,'createBitmap',Bmp,[I,I,Cfg],[0,1,2],13);init(0,Can,[Bmp],[13]);val(2,1);init(1,Paint,[I],[2])
field(2,Align,'CENTER',Align);v(Paint,'setTextAlign',V,[Align],[1,2]);val(2,1);v(Paint,'setFakeBoldText',V,[Z],[1,2])
t(Cal,'getInstance',Cal,[],[],2);val(10,5);v(Cal,'get',I,[I],[2,10],3);val(10,2);v(Cal,'get',I,[I],[2,10],4)
let color=k=>{val(10,k);v(Paint,'setColor',V,[I],[1,10])},size=k=>{fp(10,k);v(Paint,'setTextSize',V,[F],[1,10])}
function text(a,b,c){if(typeof a==='string'){str(10,a);a=10}fp(11,b);fp(12,c);v(Can,'drawText',V,[S,F,F,Paint],[0,a,11,12,1])}
function rect(l,y,r,b,rr,col){color(col);init(9,Rect);[l,y,r,b].forEach((k,i)=>fp(5+i,k));v(Rect,'set',V,[F,F,F,F],[9,5,6,7,8]);fp(10,rr);v(Can,'drawRoundRect',V,[Rect,F,F,Paint],[0,9,10,10,1])}
for(let i=0;i<12;i++){str(5,months[i]);val(6,i);branch(50,4,6,'haveMonth')}
label('haveMonth');zero(15,'big')
emit(0x5407|0) // v4 = month name
rect(0,0,192,192,44,0xfffffbfe);rect(0,0,192,64,32,0xff6750a4);rect(0,32,192,64,0,0xff6750a4)
color(0xffffffff);size(28);text(4,96,44);color(0xff261942);size(101);t(S,'valueOf',S,[I],[3],5);text(5,96,160);ret(13)
label('big');emit(0x5f07)

val(10,1);v(Cal,'get',I,[I],[2,10],5)
t(S,'valueOf',S,[I],[5],5);str(6,' ');v(S,'concat',S,[S],[15,6],15);v(S,'concat',S,[S],[15,5],15)
use('frameLight',V,[Can,Paint,C,S],[0,1,14,15]);prefs(6,7,14);str(7,'wc_');v(S,'concat',S,[S],[7,5],7);str(8,'_');v(S,'concat',S,[S],[7,8],7)
t(S,'valueOf',S,[I],[4],8);v(S,'concat',S,[S],[7,8],7);str(8,'00000000000000000000000000000000')
itGet();function itGet(){x.it(Prefs,'getString',S,[S,S],[6,7,8],6)}
v(S,'concat',S,[S],[6,8],6)
val(10,5);v(Cal,'getActualMaximum',I,[I],[2,10],4);val(11,1);v(Cal,'set',V,[I,I],[2,10,11]);val(10,7);v(Cal,'get',I,[I],[2,10],5)
add(5,5,5);emit(0xdc|5<<8,5|7<<8);val(7,1)

emit(0x90|15<<8,5|4<<8)
val(10,35);branch(52,10,15,'six')
val(10,28);branch(52,10,15,'five')
val(15,75);go('day')
label('six');val(15,50);go('day')
label('five');val(15,60)
label('day');emit(0xdc|8<<8,5|7<<8);emit(0xdb|9<<8,5|7<<8)
v(S,'charAt','C',[I],[6,7],10)
val(11,48);branch(51,10,11,'shifted')
val(11,5);branch(52,8,11,'shifted');val(10,52)
label('shifted')
emit(0xda|8<<8,8|100<<8);add(8,8,50)
emit(0xda|9<<8,9|2<<8);add(9,9,1);emit(0x92|9<<8,9|15<<8);add(9,9,120);conv(8,8);conv(9,9)
v(Can,'save',I,[],[0]);v(Can,'translate',V,[F,F],[0,8,9])
branch(51,7,3,'other')
val(11,0);use('cellLight',V,[Can,Paint,I,I,I],[0,1,11,10,15])
use('todayLight',V,[Can,Paint,C,I,I],[0,1,14,7,15]);use('cornerLight',V,[Can,Paint,C,I,I],[0,1,14,5,15]);go('restore')
label('other');use('cellLight',V,[Can,Paint,I,I,I],[0,1,7,10,15])
label('restore');v(Can,'restore',V,[],[0]);add(7,7,1);add(5,5,1);branch(55,7,4,'day')
ret(13)})
const monthsDark='Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень'.split(' ')
fn(main,'renderDark',Bmp,[C,I],9,16,x=>{
let {v,t,init,field,str,val,fp,ret,zero,go,label,branch,add,emit,conv,use,prefs}=x
val(0,700);val(1,720);zero(15,'size');val(0,192);val(1,192);label('size')
field(2,Cfg,'ARGB_8888',Cfg);t(Bmp,'createBitmap',Bmp,[I,I,Cfg],[0,1,2],13);init(0,Can,[Bmp],[13]);val(2,1);init(1,Paint,[I],[2])
field(2,Align,'CENTER',Align);v(Paint,'setTextAlign',V,[Align],[1,2]);val(2,1);v(Paint,'setFakeBoldText',V,[Z],[1,2])
t(Cal,'getInstance',Cal,[],[],2);val(10,5);v(Cal,'get',I,[I],[2,10],3);val(10,2);v(Cal,'get',I,[I],[2,10],4)
let color=k=>{val(10,k);v(Paint,'setColor',V,[I],[1,10])},size=k=>{fp(10,k);v(Paint,'setTextSize',V,[F],[1,10])}
function text(a,b,c){if(typeof a==='string'){str(10,a);a=10}fp(11,b);fp(12,c);v(Can,'drawText',V,[S,F,F,Paint],[0,a,11,12,1])}
function rect(l,y,r,b,rr,col){color(col);init(9,Rect);[l,y,r,b].forEach((k,i)=>fp(5+i,k));v(Rect,'set',V,[F,F,F,F],[9,5,6,7,8]);fp(10,rr);v(Can,'drawRoundRect',V,[Rect,F,F,Paint],[0,9,10,10,1])}
for(let i=0;i<12;i++){str(5,monthsDark[i]);val(6,i);branch(50,4,6,'haveMonth')}
label('haveMonth');zero(15,'big')
emit(0x5407|0) // v4 = month name
rect(0,0,192,192,44,0xff201e28);rect(0,0,192,64,32,0xff6750a4);rect(0,32,192,64,0,0xff6750a4)
color(0xffffffff);size(28);text(4,96,44);color(0xfff5efff);size(101);t(S,'valueOf',S,[I],[3],5);text(5,96,160);ret(13)
label('big');emit(0x5f07)

val(10,1);v(Cal,'get',I,[I],[2,10],5)
t(S,'valueOf',S,[I],[5],5);str(6,' ');v(S,'concat',S,[S],[15,6],15);v(S,'concat',S,[S],[15,5],15)
use('frameDark',V,[Can,Paint,C,S],[0,1,14,15]);prefs(6,7,14);str(7,'wc_');v(S,'concat',S,[S],[7,5],7);str(8,'_');v(S,'concat',S,[S],[7,8],7)
t(S,'valueOf',S,[I],[4],8);v(S,'concat',S,[S],[7,8],7);str(8,'00000000000000000000000000000000')
itGet();function itGet(){x.it(Prefs,'getString',S,[S,S],[6,7,8],6)}
v(S,'concat',S,[S],[6,8],6)
val(10,5);v(Cal,'getActualMaximum',I,[I],[2,10],4);val(11,1);v(Cal,'set',V,[I,I],[2,10,11]);val(10,7);v(Cal,'get',I,[I],[2,10],5)
add(5,5,5);emit(0xdc|5<<8,5|7<<8);val(7,1)

emit(0x90|15<<8,5|4<<8)
val(10,35);branch(52,10,15,'six')
val(10,28);branch(52,10,15,'five')
val(15,75);go('day')
label('six');val(15,50);go('day')
label('five');val(15,60)
label('day');emit(0xdc|8<<8,5|7<<8);emit(0xdb|9<<8,5|7<<8)
v(S,'charAt','C',[I],[6,7],10)
val(11,48);branch(51,10,11,'shifted')
val(11,5);branch(52,8,11,'shifted');val(10,52)
label('shifted')
emit(0xda|8<<8,8|100<<8);add(8,8,50)
emit(0xda|9<<8,9|2<<8);add(9,9,1);emit(0x92|9<<8,9|15<<8);add(9,9,120);conv(8,8);conv(9,9)
v(Can,'save',I,[],[0]);v(Can,'translate',V,[F,F],[0,8,9])
branch(51,7,3,'other')
val(11,0);use('cellDark',V,[Can,Paint,I,I,I],[0,1,11,10,15])
use('todayDark',V,[Can,Paint,C,I,I],[0,1,14,7,15]);use('cornerDark',V,[Can,Paint,C,I,I],[0,1,14,5,15]);go('restore')
label('other');use('cellDark',V,[Can,Paint,I,I,I],[0,1,7,10,15])
label('restore');v(Can,'restore',V,[],[0]);add(7,7,1);add(5,5,1);branch(55,7,4,'day')
ret(13)})
build()
