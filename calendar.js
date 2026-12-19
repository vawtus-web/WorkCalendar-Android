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
it(Prefs,'edit',Ed,[],[0],0);it(Ed,'putString',Ed,[S,S],[0,9,10],0);it(Ed,'apply',V,[],[0])
str(1,'wc_refresh');v(S,'equals',Z,[O],[1,9],1);zero(1,'end');use('widgets',V,[C],[2])
label('end');str(0,'ok');v(Prompt,'confirm',V,[S],[11,0]);val(0,1);emit(15)
})

for(let c of [month,tile,clock])fn(c,'onReceive',V,[C,In],1,3,({use,ret})=>{use('refresh',V,[C],[1]);ret()})
fn(main,'refresh',V,[C],9,16,({ref,use,v,t,init,str,val,add,branch,go,zero,label,ret})=>{
t(Cal,'getInstance',Cal,[],[],0);val(1,5);v(Cal,'get',I,[I],[0,1],2)
v(C,'getPackageManager',PM,[],[15],3)
val(4,1);val(5,2);val(6,32);str(7,pkg+'.Date')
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

const months='Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень'.split(' ')
fn(main,'renderLight',Bmp,[C,I],9,16,x=>{
let {v,t,init,field,str,val,fp,ret,zero,go,label,branch,add,emit,conv,use,prefs}=x
val(0,700);val(1,670);zero(15,'size');val(0,192);val(1,192);label('size')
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
rect(0,0,700,670,44,0xfffffbfe)
val(10,1);v(Cal,'get',I,[I],[2,10],5)
t(S,'valueOf',S,[I],[5],5);str(6,' ');v(S,'concat',S,[S],[15,6],15);v(S,'concat',S,[S],[15,5],15)
color(0xff412c72);size(40);text(15,350,55)
size(25);['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].forEach((d,i)=>{if(i===0||i===5)color(i?0xff9d571c:0xff655e72);text(d,62+i*96,106)})
prefs(6,7,14);str(7,'wc_');v(S,'concat',S,[S],[7,5],7);str(8,'_');v(S,'concat',S,[S],[7,8],7)
t(S,'valueOf',S,[I],[4],8);v(S,'concat',S,[S],[7,8],7);str(8,'00000000000000000000000000000000')
itGet();function itGet(){x.it(Prefs,'getString',S,[S,S],[6,7,8],6)}
v(S,'concat',S,[S],[6,8],6)
val(10,5);v(Cal,'getActualMaximum',I,[I],[2,10],4);val(11,1);v(Cal,'set',V,[I,I],[2,10,11]);val(10,7);v(Cal,'get',I,[I],[2,10],5)
add(5,5,5);emit(0xdc|5<<8,5|7<<8);val(7,1)
label('day');emit(0xdc|8<<8,5|7<<8);emit(0xdb|9<<8,5|7<<8)
emit(0xda|8<<8,8|96<<8);add(8,8,62);emit(0xda|9<<8,9|80<<8);add(9,9,100);add(9,9,57);conv(8,8);conv(9,9)
v(Can,'save',I,[],[0]);v(Can,'translate',V,[F,F],[0,8,9])
v(S,'charAt','C',[I],[6,7],10);val(11,0);branch(51,7,3,'other');val(11,1);label('other')
use('cell',V,[Can,Paint,I,I,I],[0,1,7,10,11]);v(Can,'restore',V,[],[0]);add(7,7,1);add(5,5,1);branch(55,7,4,'day')
size(23);for(let [s,b,col] of [['●  День',105,0xff197246],['●  Ніч',250,0xff3449ab],['●  Відпустка',420,0xff087b87],['◯  Сьогодні',600,0xff6746a9]]){color(col);text(s,b,641)}
ret(13)})
fn(main,'cell',V,[Can,Paint,I,I,I],9,12,({v,t,val,fp,zero,branch,label,go,ret})=>{
function color(k){val(0,k);v(Paint,'setColor',V,[I],[8,0])}
function circle(radius){fp(1,0);fp(2,radius);v(Can,'drawCircle',V,[F,F,F,Paint],[7,1,1,2,8])}
zero(11,'shift');color(0xff6746a9);circle(39);color(0xfffffbfe);circle(34)
label('shift')
for(let [j,c] of [[49,0xff197246],[50,0xff3449ab],[51,0xff087b87]]){
val(0,j);branch(51,10,0,'next'+j);color(c);circle(30);color(0xffffffff);go('num');label('next'+j)}
color(0xff262232)
label('num');fp(0,32);v(Paint,'setTextSize',V,[F],[8,0]);t(S,'valueOf',S,[I],[9],0);fp(1,0);fp(2,11);v(Can,'drawText',V,[S,F,F,Paint],[7,0,1,2,8]);ret()})



const monthsDark='Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень'.split(' ')
fn(main,'renderDark',Bmp,[C,I],9,16,x=>{
let {v,t,init,field,str,val,fp,ret,zero,go,label,branch,add,emit,conv,use,prefs}=x
val(0,700);val(1,670);zero(15,'size');val(0,192);val(1,192);label('size')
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
rect(0,0,700,670,44,0xff201e28)
val(10,1);v(Cal,'get',I,[I],[2,10],5)
t(S,'valueOf',S,[I],[5],5);str(6,' ');v(S,'concat',S,[S],[15,6],15);v(S,'concat',S,[S],[15,5],15)
color(0xffdac5ff);size(40);text(15,350,55)
size(25);['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].forEach((d,i)=>{if(i===0||i===5)color(i?0xfff7bc92:0xffc3bdce);text(d,62+i*96,106)})
prefs(6,7,14);str(7,'wc_');v(S,'concat',S,[S],[7,5],7);str(8,'_');v(S,'concat',S,[S],[7,8],7)
t(S,'valueOf',S,[I],[4],8);v(S,'concat',S,[S],[7,8],7);str(8,'00000000000000000000000000000000')
itGet();function itGet(){x.it(Prefs,'getString',S,[S,S],[6,7,8],6)}
v(S,'concat',S,[S],[6,8],6)
val(10,5);v(Cal,'getActualMaximum',I,[I],[2,10],4);val(11,1);v(Cal,'set',V,[I,I],[2,10,11]);val(10,7);v(Cal,'get',I,[I],[2,10],5)
add(5,5,5);emit(0xdc|5<<8,5|7<<8);val(7,1)
label('day');emit(0xdc|8<<8,5|7<<8);emit(0xdb|9<<8,5|7<<8)
emit(0xda|8<<8,8|96<<8);add(8,8,62);emit(0xda|9<<8,9|80<<8);add(9,9,100);add(9,9,57);conv(8,8);conv(9,9)
v(Can,'save',I,[],[0]);v(Can,'translate',V,[F,F],[0,8,9])
v(S,'charAt','C',[I],[6,7],10);val(11,0);branch(51,7,3,'other');val(11,1);label('other')
use('cellDark',V,[Can,Paint,I,I,I],[0,1,7,10,11]);v(Can,'restore',V,[],[0]);add(7,7,1);add(5,5,1);branch(55,7,4,'day')
size(23);for(let [s,b,col] of [['●  День',105,0xff226d4a],['●  Ніч',250,0xff4056ac],['●  Відпустка',420,0xff006e7a],['◯  Сьогодні',600,0xffccaaff]]){color(({0xff226d4a:0xff84dfae,0xff4056ac:0xffaabaff,0xff006e7a:0xff70dee7})[col]||col);text(s,b,641)}
ret(13)})
fn(main,'cellDark',V,[Can,Paint,I,I,I],9,12,({v,t,val,fp,zero,branch,label,go,ret})=>{
function color(k){val(0,k);v(Paint,'setColor',V,[I],[8,0])}
function circle(radius){fp(1,0);fp(2,radius);v(Can,'drawCircle',V,[F,F,F,Paint],[7,1,1,2,8])}
zero(11,'shift');color(0xffccaaff);circle(39);color(0xff201e28);circle(34)
label('shift')
for(let [j,c] of [[49,0xff226d4a],[50,0xff4056ac],[51,0xff006e7a]]){
val(0,j);branch(51,10,0,'next'+j);color(c);circle(30);color(0xffffffff);go('num');label('next'+j)}
color(0xffefebf6)
label('num');fp(0,32);v(Paint,'setTextSize',V,[F],[8,0]);t(S,'valueOf',S,[I],[9],0);fp(1,0);fp(2,11);v(Can,'drawText',V,[S,F,F,Paint],[7,0,1,2,8]);ret()})



build()