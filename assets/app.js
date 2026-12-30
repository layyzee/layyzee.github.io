"use strict";
var IMG_PROFILE="assets/profile.webp";
var IMG_APEX_SHOT="assets/shot-apex.webp";
var IMG_SPEC_SHOT="assets/shot-spec.webp";
var IMG_SPRINT_SHOT="assets/shot-sprint.webp";
var IMG_DEP_SHOT="assets/shot-dep.webp";
var IMG_INC_SHOT="assets/shot-inc.webp";
var IMG_STAND_SHOT="assets/shot-stand.webp";
var IMG_LOCALMIND_SHOT="assets/shot-localmind.webp";
var $=function(s,r){return(r||document).querySelector(s)};
var thumbOf=function(src,suffix){return src?src.replace(/\.webp$/,suffix+".webp"):src};
var shotSrcset=function(src){return thumbOf(src,"-512")+" 512w,"+src+" 1024w"};
var photoSrcset=function(src){return thumbOf(src,"-480")+" 480w,"+src+" 960w"};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var isMobile=function(){return window.matchMedia("(max-width:760px)").matches};var isTablet=function(){return window.matchMedia("(min-width:761px) and (max-width:1180px)").matches};var isTouch=function(){return isMobile()||isTablet()};var osMode=function(){return isMobile()?"phone":(isTablet()?"tablet":"desktop")};
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
var PREFS_KEY="balaji-os-prefs-v1";
var prefs=(window.__prefs&&typeof window.__prefs==="object")?window.__prefs:{};
function savePrefs(){
try{
prefs.dark=document.body.classList.contains("dark");
prefs.wp=(typeof wpIndex==="number")?wpIndex:(prefs.wp||0); if(typeof WALLPAPERS!=="undefined"&&WALLPAPERS[wpIndex])prefs.wpName=WALLPAPERS[wpIndex].id;
if(!isTouch()&&typeof WINDOWS!=="undefined"){
prefs.windows={};
WINDOWS.forEach(function(w){
var st=winState[w.id];if(!st)return;
prefs.windows[w.id]={open:!!st.open,min:!!st.min,
x:parseInt(w.el.style.left,10)||w.x,y:parseInt(w.el.style.top,10)||w.y,
w:w.el.offsetWidth||w.w,h:w.el.offsetHeight||w.h,
z:parseInt(w.el.style.zIndex,10)||0};
});
prefs.active=activeId;
}
localStorage.setItem(PREFS_KEY,JSON.stringify(prefs));
}catch(e){}
}
function resetPrefs(){
try{localStorage.removeItem(PREFS_KEY)}catch(e){}
prefs={};toast("Saved settings cleared — reloading fresh.");
setTimeout(function(){location.reload()},650);
}
var GLYPHS={
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
chevL:'<path d="M14.5 5L8 12l6.5 7"/>',chevR:'<path d="M9.5 5L16 12l-6.5 7"/>',
sidebar:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M9.5 5v14"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r="1.15" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.15" fill="currentColor" stroke="none"/><circle cx="5" cy="18" r="1.15" fill="currentColor" stroke="none"/>',
share:'<path d="M12 3.5v11M8 7l4-3.5L16 7"/><path d="M5.5 11v8a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19v-8"/>',
folder:'<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4.6l2 2.4H19A1.5 1.5 0 0 1 20.5 9.9v7.6A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
doc:'<path d="M6.5 3.5h7L18 8v12.5H6.5z"/><path d="M13.5 3.5V8H18"/><path d="M9 12.5h6.5M9 16h6.5"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
home:'<path d="M4.5 11L12 4l7.5 7"/><path d="M6.5 9.5V20h11V9.5"/>',
download:'<path d="M12 4v10M7.5 10L12 14.5 16.5 10"/><path d="M4.5 19.5h15"/>',
appgrid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/>',
moon:'<path d="M19.5 15.5A8 8 0 1 1 8.5 4.5a6.5 6.5 0 0 0 11 11z"/>',
wifi:'<path d="M3 9.5a13.5 13.5 0 0 1 18 0M5.8 13a9.4 9.4 0 0 1 12.4 0M8.6 16.4a5.2 5.2 0 0 1 6.8 0"/><circle cx="12" cy="19.4" r="1.25" fill="currentColor" stroke="none"/>',
bt:'<path d="M7 8l10 8-5 4V4l5 4L7 16"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
gamepad:'<rect x="2.8" y="8" width="18.4" height="9.5" rx="4.7"/><path d="M8 11v3.5M6.25 12.75h3.5"/><circle cx="15.8" cy="11.4" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="14" r="1" fill="currentColor" stroke="none"/>',
film:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.5M16 14.5h4.5"/>',
pin:'<path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
castle:'<path d="M5 21V9M19 21V9M5 9h14M5 9V5.5h3V8h3V5.5h2V8h3V5.5h3V9"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
board:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.2 4.5v15M14.8 4.5v15"/><rect x="5.4" y="7" width="2.2" height="2.6" rx=".5" fill="currentColor" stroke="none"/><rect x="11" y="10.5" width="2.2" height="2.6" rx=".5" fill="currentColor" stroke="none"/><rect x="16.6" y="7.8" width="2.2" height="2.6" rx=".5" fill="currentColor" stroke="none"/>',
spark:'<path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
pulse:'<path d="M3 12h4.5l2.2-6 4 11 2.4-5H21"/>',
loop:'<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20.2 3.8v4h-4"/>',
chart:'<path d="M4 4v15.5h16.5"/><path d="M7.5 15.5l3.8-4.5 3 2.6 4.7-6"/>',
radar:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><path d="M12 12L18.5 5.5"/><circle cx="16.4" cy="14.8" r="1.15" fill="currentColor" stroke="none"/>',
siren:'<path d="M6.5 16v-3a5.5 5.5 0 0 1 11 0v3"/><path d="M4.5 16h15M5.5 20h13"/><path d="M12 3.2v2M4.6 5.6l1.4 1.4M19.4 5.6L18 7"/>',
mic:'<rect x="9.5" y="3.5" width="5" height="10.5" rx="2.5"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5M8.5 20.5h7"/>',
chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
ticket:'<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2.5 2.5 0 0 0 0-5z"/><path d="M14.5 7v2M14.5 11v2M14.5 15v2"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
person:'<circle cx="12" cy="8.2" r="3.7"/><path d="M5 20a7 7 0 0 1 14 0"/>',
shield:'<path d="M12 3.5l7 2.6v5.4c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6.1z"/><path d="M9 11.8l2.2 2.2L15.4 9.8"/>',
layers:'<path d="M12 4l8.5 4.3L12 12.6 3.5 8.3z"/><path d="M4.8 12.6L12 16.2l7.2-3.6M4.8 16.4L12 20l7.2-3.6"/>',
code:'<path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5"/>',
sliders:'<path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1"/><circle cx="16" cy="7" r="2.1"/><circle cx="10" cy="12" r="2.1"/><circle cx="18" cy="17" r="2.1"/>',
bell:'<path d="M6 16.5v-5a6 6 0 0 1 12 0v5l1.6 3H4.4z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
trash:'<path d="M4.5 6.5h15M9.5 6V4h5v2M6.5 6.5l1 13.5h9l1-13.5"/><path d="M10 10v6.5M14 10v6.5"/>',
photo:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4.5 17.5l4.8-4.8 3.4 3.4 2.8-2.8 4 4.2"/>',
music:'<path d="M9 18.5V6l10-2v11.5"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
play:'<path d="M8.5 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
pause:'<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
tv:'<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M9 21h6"/>',
headphones:'<path d="M4.5 15.5v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="14" width="4" height="6.5" rx="2"/><rect x="16.5" y="14" width="4" height="6.5" rx="2"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
bolt:'<path d="M13 2.5L4.5 13.5H11L9.5 21.5 19 10h-6.5z"/>',
disc:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/>',
book:'<path d="M12 6.5C10.5 5 8.4 4.3 5.5 4.3c-.6 0-1.2.1-1.7.2v14c.5-.1 1.1-.2 1.7-.2 2.9 0 5 .7 6.5 2.2 1.5-1.5 3.6-2.2 6.5-2.2.6 0 1.2.1 1.7.2v-14c-.5-.1-1.1-.2-1.7-.2-2.9 0-5 .7-6.5 2.2z"/><path d="M12 6.5v14"/>'
};
function glyph(name,size,sw){
return '<svg width="'+(size||18)+'" height="'+(size||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(GLYPHS[name]||"")+'</svg>';
}
var gid=0;
function squircle(size,inner,grad){
gid++;
var g=grad?'<defs><linearGradient id="g'+gid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+grad[0]+'"/><stop offset="1" stop-color="'+grad[1]+'"/></linearGradient></defs>':"";
var fill=grad?'url(#g'+gid+')':"#fff";
return '<svg class="ic" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" aria-hidden="true">'+g+
'<rect x="2" y="2" width="96" height="96" rx="22.5" fill="'+fill+'"/>'+
'<rect x="2" y="2" width="96" height="96" rx="22.5" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="1"/>'+inner+'</svg>';
}
function whiteGlyph(name,scale,sw){
var s=scale||2.35,off=(100-24*s)/2;
return '<g transform="translate('+off+','+off+')scale('+s+')" fill="none" stroke="#fff" stroke-width="'+(sw||1.9)+'" stroke-linecap="round" stroke-linejoin="round">'+GLYPHS[name]+'</g>';
}
function appIcon(kind,size){
size=size||52;
switch(kind){
case "finder":
return squircle(size,
'<path d="M2 24.5A22.5 22.5 0 0 1 24.5 2H50v96H24.5A22.5 22.5 0 0 1 2 75.5z" fill="#5ac8fa"/>'+
'<path d="M50 2h25.5A22.5 22.5 0 0 1 98 24.5v51A22.5 22.5 0 0 1 75.5 98H50z" fill="#0a84ff"/>'+
'<path d="M50 2v96" stroke="rgba(0,0,0,.22)" stroke-width="1.6"/>'+
'<path d="M35 32v13M65 32v13" stroke="#1c2b3a" stroke-width="4.6" stroke-linecap="round"/>'+
'<path d="M50 38v13a6 6 0 0 1-6 6" fill="none" stroke="#1c2b3a" stroke-width="4.2" stroke-linecap="round"/>'+
'<path d="M27 66c7 8 15 12 23 12s16-4 23-12" fill="none" stroke="#1c2b3a" stroke-width="4.6" stroke-linecap="round"/>');
case "launchpad":{
var cols=["#ff6961","#ffd60a","#30d158","#64d2ff","#bf5af2","#ff9f0a","#0a84ff","#ff375f","#66d4cf"],cells="";
for(var i=0;i<9;i++){cells+='<rect x="'+(20+(i%3)*22)+'" y="'+(20+Math.floor(i/3)*22)+'" width="16" height="16" rx="4.5" fill="'+cols[i]+'"/>'}
return squircle(size,cells,["#5a5a5e","#2c2c2e"]);
}
case "mission":
return squircle(size,'<rect x="16" y="20" width="40" height="30" rx="5" fill="#64d2ff" opacity=".85"/>' +
'<rect x="46" y="20" width="38" height="30" rx="5" fill="#bf5af2" opacity=".85"/>' +
'<rect x="29" y="44" width="44" height="34" rx="5" fill="#f5f5f7"/>' +
'<path d="M29 49a5 5 0 0 1 5-5h34a5 5 0 0 1 5 5v4H29z" fill="#d1d1d6"/>' +
'<circle cx="35" cy="48.5" r="2.1" fill="#ff5f57"/><circle cx="41.5" cy="48.5" r="2.1" fill="#febc2e"/><circle cx="48" cy="48.5" r="2.1" fill="#28c840"/>' +
'<path d="M36 62h30M36 69h20" stroke="#aeaeb2" stroke-width="3.6" stroke-linecap="round"/>',["#3a3a5e","#14142b"]);
case "stickies":
return squircle(size,'<path d="M26 24h48v34l-18 18H26z" fill="#ffe873"/>'+
'<path d="M56 76V58h18z" fill="#e8cf4d"/>'+
'<path d="M35 38h30M35 49h22" stroke="#8a7a1e" stroke-width="4.5" stroke-linecap="round"/>',["#fff7c2","#ffedb0"]);
case "notes":
return squircle(size,'<path d="M2 24.5A22.5 22.5 0 0 1 24.5 2h51A22.5 22.5 0 0 1 98 24.5V35H2z" fill="#ffd60a"/>'+
'<path d="M22 55h56M22 70h56M22 85h34" stroke="#c7c7cc" stroke-width="4.5" stroke-linecap="round"/>',["#ffffff","#f2f2f7"]);
case "terminal":
return squircle(size,'<path d="M24 34l17 15-17 15" fill="none" stroke="#30d158" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>'+
'<path d="M50 67h27" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>',["#3a3a3c","#141416"]);
case "settings":{
var teeth="";for(var t=0;t<8;t++){var a=t*Math.PI/4;teeth+='<rect x="45.5" y="14" width="9" height="15" rx="3" fill="#48484a" transform="rotate('+(t*45)+' 50 50)"/>'}
return squircle(size,teeth+'<circle cx="50" cy="50" r="23" fill="#636366"/><circle cx="50" cy="50" r="10.5" fill="#e5e5ea"/>',["#f2f2f7","#c7c7cc"]);
}
case "photos":{
var petals="",pc=["#ff6961","#ff9f0a","#ffd60a","#30d158","#66d4cf","#64d2ff","#0a84ff","#bf5af2"];
for(var p=0;p<8;p++){petals+='<ellipse cx="50" cy="31" rx="9.5" ry="19" fill="'+pc[p]+'" opacity=".82" transform="rotate('+(p*45)+' 50 50)"/>'}
return squircle(size,petals,["#ffffff","#f2f2f7"]);
}
case "music":
return squircle(size,whiteGlyph("music",2.55,2),["#fc5c7d","#fa2d48"]);
case "twitch":
return squircle(size,'<path d="M25 19h51v37l-14 14H47l-11 11V70H25z" fill="#fff"/>'+
'<path d="M43 34v15M61 34v15" stroke="#9146ff" stroke-width="6.5" stroke-linecap="round"/>',["#a970ff","#772ce8"]);
case "mail":
return squircle(size,'<rect x="17" y="29" width="66" height="44" rx="6" fill="#fff"/>'+
'<path d="M19 33l31 24 31-24" fill="none" stroke="#0a84ff" stroke-width="4.5" stroke-linejoin="round"/>',["#64d2ff","#0a5cff"]);
case "messages":
return squircle(size,'<path d="M50 22c17 0 30 11.6 30 26S67 74 50 74c-3.6 0-7-.5-10.2-1.5L24 80l4.4-11.6C22.4 63.4 20 56 20 48c0-14.4 13-26 30-26z" fill="#fff"/>',["#67e07a","#12b76a"]);
case "safari":
return squircle(size,'<circle cx="50" cy="50" r="35" fill="#fff" stroke="#d1d1d6" stroke-width="1.5"/>'+
'<path d="M50 19v6M50 75v6M19 50h6M75 50h6M28 28l4.2 4.2M67.8 67.8L72 72M72 28l-4.2 4.2M32.2 67.8L28 72" stroke="#aeaeb2" stroke-width="2.6" stroke-linecap="round"/>'+
'<path d="M65 35L55 55 35 65l10-20z" fill="#ff3b30"/><path d="M65 35L45 45l10 10z" fill="#f2f2f7"/>',["#ffffff","#ececf0"]);
case "calendar":{
var day=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",day:"numeric"}).format(new Date());
var dow=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short"}).format(new Date()).toUpperCase();
return squircle(size,'<text x="50" y="33" text-anchor="middle" font-size="15" font-weight="700" fill="#ff3b30" font-family="-apple-system,sans-serif" letter-spacing="2">'+dow+'</text>'+
'<text x="50" y="80" text-anchor="middle" font-size="46" font-weight="300" fill="#1d1d1f" font-family="-apple-system,sans-serif">'+day+'</text>',["#ffffff","#f2f2f7"]);
}
case "reminders":
return squircle(size,
'<circle cx="28" cy="30" r="6" fill="#ff9f0a"/><path d="M43 30h32" stroke="#c7c7cc" stroke-width="5" stroke-linecap="round"/>'+
'<circle cx="28" cy="50" r="6" fill="#0a84ff"/><path d="M43 50h32" stroke="#c7c7cc" stroke-width="5" stroke-linecap="round"/>'+
'<circle cx="28" cy="70" r="6" fill="#30d158"/><path d="M43 70h22" stroke="#c7c7cc" stroke-width="5" stroke-linecap="round"/>',["#ffffff","#f2f2f7"]);
case "about":
gid++;
return '<svg class="ic" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="clip'+gid+'"><rect x="2" y="2" width="96" height="96" rx="22.5"/></clipPath></defs>'+
'<image href="'+IMG_PROFILE+'" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip'+gid+')"/>'+
'<rect x="2" y="2" width="96" height="96" rx="22.5" fill="none" stroke="rgba(0,0,0,.16)"/></svg>';
case "folder":
return '<svg class="ic" width="'+size+'" height="'+(size*0.82)+'" viewBox="0 0 100 82" aria-hidden="true"><defs><linearGradient id="fld'+(++gid)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>'+
'<path d="M4 16a6 6 0 0 1 6-6h26l9 10h45a6 6 0 0 1 6 6v6H4z" fill="#5ac8fa"/>'+
'<path d="M4 30h92l-5 40a7 7 0 0 1-7 6H11a7 7 0 0 1-7-6z" fill="url(#fld'+gid+')" stroke="rgba(0,0,0,.1)"/></svg>';
case "doc":
return '<svg class="ic" width="'+(size*0.78)+'" height="'+size+'" viewBox="0 0 78 100" aria-hidden="true">'+
'<path d="M8 3h42l20 20v70a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill="#fff" stroke="rgba(0,0,0,.16)"/>'+
'<path d="M50 3l20 20H54a4 4 0 0 1-4-4z" fill="#e5e5ea"/>'+
'<path d="M15 42h48M15 55h48M15 68h32" stroke="#c7c7cc" stroke-width="4.5" stroke-linecap="round"/></svg>';
case "hd":
return '<svg class="ic" width="'+size+'" height="'+(size*0.78)+'" viewBox="0 0 100 78" aria-hidden="true"><defs><linearGradient id="hd'+(++gid)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f7"/><stop offset=".5" stop-color="#c7c7cc"/><stop offset="1" stop-color="#8e8e93"/></linearGradient></defs>'+
'<rect x="4" y="8" width="92" height="58" rx="10" fill="url(#hd'+gid+')" stroke="rgba(0,0,0,.2)"/>'+
'<rect x="4" y="8" width="92" height="16" rx="8" fill="rgba(255,255,255,.55)"/>'+
'<circle cx="84" cy="52" r="4" fill="#30d158"/></svg>';
case "trash":
return '<svg class="ic" width="'+(size*0.8)+'" height="'+size+'" viewBox="0 0 80 100" aria-hidden="true">'+
'<path d="M14 22h52l-4.5 68a6 6 0 0 1-6 5.5h-31A6 6 0 0 1 18.5 90z" fill="rgba(235,235,240,.92)" stroke="rgba(0,0,0,.22)"/>'+
'<path d="M26 34l2.4 50M40 34v50M54 34l-2.4 50" stroke="rgba(0,0,0,.2)" stroke-width="3.4" stroke-linecap="round"/>'+
'<rect x="8" y="14" width="64" height="8" rx="4" fill="#d1d1d6" stroke="rgba(0,0,0,.2)"/>'+
'<rect x="30" y="6" width="20" height="8" rx="4" fill="#d1d1d6" stroke="rgba(0,0,0,.2)"/></svg>';
default:{
var tool=TOOLS_BY_ICON[kind];
if(tool)return squircle(size,whiteGlyph(tool.glyph),tool.grad);
return squircle(size,whiteGlyph("appgrid"),["#8e8e93","#48484a"]);
}
}
}
var TOOLS=[
{id:"apex",status:"In production",shipped:"28 Dec 2026",seq:1,repo:"https://github.com/layyzee/apex-agile",name:"Apex Agile",icon:"tool-apex",glyph:"board",grad:["#5e5ce6","#3634a3"],kind:"Sprint board · live workspace",featured:true,shot:IMG_APEX_SHOT,live:"https://apex-agile.vercel.app",
desc:"My flagship,revamped. A production-style sprint workspace:sign in and your board syncs to your own workspace — create,move and block issues and they persist. Boards,backlog and flow analytics in one calm place,because tab-hopping was eating my squads' mornings.",
meta:[["Stack","Next.js · Neon Postgres"],["Live","apex-agile.vercel.app"],["Status","In production"]]},
{id:"specforge",status:"In production",shipped:"28 Dec 2026",seq:2,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/specforge",name:"SpecForge",icon:"tool-specforge",glyph:"spark",grad:["#ff9f0a","#ff5e3a"],kind:"Story quality,scored",featured:true,shot:IMG_SPEC_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/specforge/",
desc:"Catches ambiguous user stories before sprint planning by scoring INVEST readiness,surfacing missing negative edge cases,and generating clean Gherkin BDD test suites. Boring acceptance criteria are my love language.",
meta:[["Stack","Vanilla JS"],["Scores","INVEST readiness"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"flowpulse",status:"In production",shipped:"29 Dec 2026",seq:5,repo:"https://github.com/layyzee/flow-pulse",name:"Flow Pulse",icon:"tool-flowpulse",glyph:"pulse",grad:["#30d158","#0a7d4f"],kind:"DORA & flow metrics",live:"https://flow-pulse-one.vercel.app",
desc:"DORA and flow metrics that reconcile:deployment frequency,lead time,change failure rate and MTTR from one dataset,every number badged with where it came from — demo seed,GitHub,Apex,or your own CSV import.",
meta:[["Shows","DORA + flow"],["Import","Your CSV"],["Live","flow-pulse-one.vercel.app"],["Status","In production"]]},
{id:"cadence",status:"In production",shipped:"29 Dec 2026",seq:3,repo:"https://github.com/layyzee/cadence",name:"Cadence",icon:"tool-cadence",glyph:"loop",grad:["#64d2ff","#0a84ff"],kind:"Retro whiteboard · live rooms",live:"https://balaboard.onrender.com",
desc:"A retrospective whiteboard with live rooms:create a room,share the invite link,and the squad joins in real time. Reflect privately,then Reveal,Vote and agree Actions — facilitator-led,12 templates,presence included. Because \u201Cwhat went well / what didn't\u201D for the ninth sprint in a row helps nobody.",
meta:[["Templates","12 boards"],["Rooms","Live multi-user sync"],["Live","balaboard.onrender.com"],["Status","In production"]]},
{id:"sprintflight",status:"In production",shipped:"29 Dec 2026",seq:7,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/sprintflight",name:"SprintFlight",icon:"tool-sprintflight",glyph:"chart",grad:["#bf5af2","#7d2ae8"],kind:"Monte Carlo forecaster",shot:IMG_SPRINT_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/sprintflight/",
desc:"Monte Carlo sprint forecasting from your throughput history(opens on a labelled example squad — replace it with yours),so \u201Cwhen will it be done?\u201D gets a probability instead of a shrug dressed as a date.",
meta:[["Method","Monte Carlo"],["Input","Your throughput history"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"depradar",status:"In production",shipped:"29 Dec 2026",seq:8,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/dependency-radar",name:"Dependency Radar",icon:"tool-depradar",glyph:"radar",grad:["#ff375f","#c81e4e"],kind:"Cross-team ROAM graph",shot:IMG_DEP_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/dependency-radar/",
desc:"A ROAM-style graph of cross-team dependencies,so the blocker you discover in week three was visible in week one.",
meta:[["View","ROAM graph"],["For","Multi-squad delivery"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"incidentops",status:"In production",shipped:"29 Dec 2026",seq:9,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/incidentops",name:"IncidentOps",icon:"tool-incidentops",glyph:"siren",grad:["#ff6961","#d92d20"],kind:"Post-mortems & MTTR",shot:IMG_INC_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/incidentops/",
desc:"Incident timelines,blameless post-mortems and MTTR tracking — for when production has opinions at 2am.",
meta:[["Tracks","MTTR"],["Culture","Blameless"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"standup",status:"In production",shipped:"29 Dec 2026",seq:10,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/standupcopilot",name:"StandupCopilot",icon:"tool-standup",glyph:"mic",grad:["#66d4cf","#0e9594"],kind:"Async check-in board",shot:IMG_STAND_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/standupcopilot/",
desc:"Async standups on one board:yesterday,today,blockers per person,blockers routed to owners with their age,and a digest generated for the team channel. Sixty-second guide timer,voice dictation where your browser supports it. The meeting can be a message;this makes it a good one.",
meta:[["Board","Check-ins + blockers"],["Digest","Markdown / plain text"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"localmind",status:"In production",shipped:"29 Dec 2026",seq:4,repo:"https://github.com/layyzee/localmind-ai",name:"LocalMind AI",icon:"tool-localmind",glyph:"chip",grad:["#2f5cff","#1b3fae"],kind:"AI workspace · cloud + local",shot:IMG_LOCALMIND_SHOT,live:"https://balagpt.onrender.com",
desc:"A quiet,premium AI assistant that labels its models honestly:Groq models run in the cloud on my Render backend,Ollama runs local when it is available — the app always says which one you are talking to. Conversations,folders,prompt library and memory notes,persisted.",
meta:[["Models","Groq cloud · Ollama local"],["Labels","Honest cloud / local"],["Live","balagpt.onrender.com"],["Status","In production"]]},
{id:"saireader",status:"In production",shipped:"29 Dec 2026",seq:6,repo:"https://github.com/layyzee/sai-satcharitra-reader",name:"Sai Satcharitra Reader",icon:"tool-saireader",glyph:"book",grad:["#ff9f0a","#c75000"],kind:"Daily reader",live:"https://layyzee.github.io/sai-satcharitra-reader/",
desc:"My daily Sai Satcharitra reader:today\u2019s chapter with streak and bookmarks,daily darshan with real archival photographs of Baba,his quotes and aarti times. Pairing-code sync is built for my Mac and tablet;re-pairing the tablet is still on my list,so treat exact continue-where-I-left-off as in progress,not proven.",
meta:[["Reads","A chapter a day"],["Darshan","Archival photographs"],["Sync","Pairing code · re-pair pending"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"slotcraft",status:"In production",shipped:"Dec 2026",seq:0,repo:"https://github.com/layyzee/slotcraft",name:"SlotCraft Queue SaaS",icon:"tool-slotcraft",glyph:"ticket",grad:["#ffd60a","#ff9f0a"],kind:"Clinic queues,thermal slips",live:"https://slotcraft-eight.vercel.app",
desc:"Queue management for clinics,thermal-printer slips and all — live on Vercel. Proof my tools escape the sprint board and go touch the real world.",
meta:[["For","Clinics"],["Prints","Thermal slips"],["Live","slotcraft-eight.vercel.app"],["Status","In production"]]}
];
var TOOLS_BY_ICON={};TOOLS.forEach(function(t){TOOLS_BY_ICON[t.icon]=t});
var TOOLS_BY_ID={};TOOLS.forEach(function(t){TOOLS_BY_ID[t.id]=t});
var CHAPTERS=[
{id:"mits",title:"Three squads,UK banking,no drama",when:"Jul 2024 – Mar 2026 · MITS Global · UK BFSI & FinTech",preview:"Predictability 68% → 88%+,impediments down 40%.",
body:"<p>Senior Scrum Master for<b>3 concurrent squads — 25+ engineers,QA,DevOps and UI/UX</b>— shipping regulated UK digital banking and payments releases.</p><p>Sprint predictability climbed from<b>68% to 88%+</b>. Mid-sprint impediments fell<b>40%</b>,with<b>95%+ of blockers cleared inside a 48-hour SLA</b>— as a rule,not a hope.</p><p>Automated Jira Definition of Ready / Definition of Done rules cut planning overhead by 30%. I also mentored two junior Scrum Masters,who now run tighter standups than me. Allegedly.</p>"},
{id:"verizon",title:"A train,ten teams,one me",when:"Sep 2023 – Mar 2024 · Incedo · Verizon",preview:"One team within a 10-team Agile Release Train.",
body:"<p>I had the opportunity to work in a SAFe setup for a PI cycle,managing one team within Verizon's 10-team Agile Release Train. SAFe® 6 Scrum Master certified along the way.</p><p>Dependencies mapped early in Scrum of Scrums,a rolling two-sprint backlog of<b>20+ INVEST-ready stories</b>,and metrics reported to 10+ stakeholders. The lesson that stuck:in a train,the dependency you surface early is the delay you never explain later.</p>"},
{id:"cdp",title:"First board,first spillover problem",when:"Jun 2022 – Jul 2023 · CDP360",preview:"Spillover from 10 stories a sprint to under 3.",
body:"<p>Eight engineers and QA across timezones — e-commerce,EdTech and FinTech clients,<b>six international releases on schedule</b>.</p><p>Spillover went from 10 stories a sprint to under 3,mostly by making acceptance criteria boring in the best possible way. Standardised Jira/Trello workflows and acceptance-criteria templates cut mid-sprint scope creep by 30%.</p>"},
{id:"azure",title:"First,I shipped the code myself",when:"Dec 2018 – May 2022 · Azure Soft Tech",preview:"15+ React apps,10+ AWS pipelines.",
body:"<p><b>15+ React and React Native apps</b>shipped,<b>10+ AWS CI/CD pipelines</b>automated. B.E. Computer Science,Anna University — the degree is real,the sleep schedule during it was not.</p><p>Somewhere in there I noticed the tickets were the bottleneck,not the typing. That observation quietly became a career. It's also why I still read the ticket before facilitating the meeting about the ticket.</p>"},
{id:"now",title:"The gap year that isn't",when:"Mar 2026 – now · Mumbai",preview:"11 tools,ACP-120,Agile Coach ropes.",
body:"<p>Since March 2026 I've been building tools for squad problems — eleven in the Applications folder,ten of them live — deepening Jira administration toward<b>ACP-120</b>,and developing Agile Coach skills.</p><p>Available immediately,0 days' notice. Mumbai-based;happy with Pune,Bengaluru,Chennai or remote. The board has an empty column with your name on it.</p>"}
];
var SETTINGS=[
{id:"general",name:"General",icon:"settings",color:"#8e8e93",sub:"This device remembers your setup — nothing leaves the browser.",
rows:[["Remembered settings","Dark mode,wallpaper and window layout,saved on this device only.","button","Reset"],
["Lock Screen","Blurred wallpaper,clock and your photo. Click or any key to unlock.","button","Lock"]]},
{id:"certs",name:"Certifications",icon:"shield",color:"#0a84ff",sub:"The licences to ask \u201Cwhat's blocking you?\u201D professionally.",
rows:[["Certified ScrumMaster®","Scrum Alliance · CSM","toggle",true],["SAFe® 6 Scrum Master","Scaled Agile · SSM","toggle",true],["Jira Administration","ACP-120 track — in progress","pill","In progress"]]},
{id:"delivery",name:"Delivery",icon:"layers",color:"#30d158",sub:"How the 68% became 88%+.",
rows:[["Flow metrics & WIP limits","Start less,finish more. In daily use.","toggle",true],["Retros that fix one thing","One real fix per retro beats twelve sticky notes of feelings.","toggle",true],["48-hour blocker SLA","95%+ of impediments cleared inside it at MITS Global.","pill","95%+"],["Sprint predictability","Across 3 UK BFSI squads.","pill","68% → 88%+"]]},
{id:"jira",name:"Jira Admin",icon:"sliders",color:"#5e5ce6",sub:"Four years deep,going expert.",
rows:[["Workflows & automation rules","DoR/DoD gates that cut planning overhead 30%.","toggle",true],["JQL & dashboards","Boards people actually open twice.","toggle",true],["Confluence","Spaces linked two-way to issues.","toggle",true]]},
{id:"tooling",name:"Tooling",icon:"appgrid",color:"#ff9f0a",sub:"Installed and in regular use. No progress bars — a skill is either running or it isn't.",
rows:[["Miro · FigJam","Facilitation boards for planning and retros.","toggle",true],["Azure DevOps","Backlogs,pipelines,stakeholder reporting.","toggle",true],["Power BI","Metrics without the 40-slide deck.","toggle",true],["Microsoft Whiteboard","Quick sketches,shared live.","toggle",true]]},
{id:"engineering",name:"Engineering",icon:"code",color:"#48484a",sub:"Legacy,loved. Still speaks engineer.",
rows:[["React · React Native","15+ apps shipped,2018–2022.","toggle",true],["AWS CI/CD","10+ pipelines automated.","toggle",true],["REST APIs","Payload contracts checked before Day 1 of the sprint.","toggle",true]]}
];
var PHOTOS=[
{id:"vibe",title:"Vibe coding",when:"Off duty · ship it,then fix it",glyph:"code",bg:"linear-gradient(145deg,#12081f,#3b1470 55%,#9146ff)",img:"assets/photo-vibe.webp",credit:"Photo:Caspar Camille Rubin / Unsplash",alt:"Developer desk with code on a monitor",
body:"<p>Half my tools started as \u201Cthis should exist\u201D at a stupid hour. Prompt,build,break it,fix it,ship it. Eleven live tools later(and one parked clinic queue),the habit has a folder in Applications.</p><p>The Scrum Master in me writes the acceptance criteria. The other guy ignores them until QA-me shows up in the morning. Both of us are right,which is the annoying part.</p><p><button class=\"btn\" data-open=\"finder\">See what shipped</button></p>"},
{id:"gaming",title:"PS5 + BGMI",when:"Off duty · controller / four-finger claw",glyph:"gamepad",bg:"linear-gradient(145deg,#0b1026,#1c3a5e 55%,#0a84ff)",img:"assets/photo-gaming.webp",credit:"Photo:Kamil S / Unsplash",alt:"PlayStation 5 DualSense controllers",
body:"<p>PS5 when I want the big screen to do the work. BGMI when I want to be the problem — four-finger claw on the OnePlus Pad 2,full gyro,AUG and M416 for long range.</p><p>Hip-fire and car-chase connection are still the final boss. The goal was never literal zero recoil;it\u2019s a gun that doesn\u2019t shake,with bullets connecting scoped,hip-fired,and mid-chase. Sensitivity settings have been harmed in this research.</p>"},
{id:"docs",title:"Documentaries",when:"Off duty · real people,real mess",glyph:"film",bg:"linear-gradient(145deg,#1a1207,#7c4a12 55%,#ff9f0a)",img:"assets/photo-docs.webp",credit:"Photo:Kyle Loftus / Unsplash",alt:"Film crew operating a cinema camera",
body:"<p>Documentaries over everything. Real people,real mess,no script rescuing anyone in act three.</p><p>It\u2019s the same reason I like retros:the interesting part is never the plan,it\u2019s what actually happened and who\u2019s honest about it.</p>"},
{id:"beats",title:"Making beats",when:"Off duty · loop until it knocks",glyph:"music",bg:"linear-gradient(145deg,#2b0714,#a4133c 55%,#fa2d48)",img:"assets/photo-beats.webp",credit:"Photo:Troy T / Unsplash",alt:"Music producer at a studio desk with monitors and speakers",
body:"<p>I make beats. Drums first,ego second,melody when it behaves. A loop is finished when it knocks — not when it\u2019s long,not when it\u2019s clever.</p><p>The Music app has the rotation. Press play in there;the loop actually loops.</p><p><button class=\"btn\" data-open=\"music\">Open Music</button></p>"},
{id:"hiphop",title:"Old school + underground",when:"Off duty · SoundCloud digging",glyph:"headphones",bg:"linear-gradient(145deg,#101010,#3a3a3c 55%,#8e8e93)",img:"assets/photo-hiphop.webp",credit:"Photo:Ryan Arnst / Unsplash",alt:"Vinyl record spinning on a turntable",
body:"<p>Old-school hip hop for the blueprint. SoundCloud underground rappers for the hunger — 400 plays,no label,rapping like rent is due. That energy doesn\u2019t come from the charts.</p><p>Digging for a rapper nobody\u2019s heard of is just backlog refinement with better drums.</p><p><button class=\"btn secondary\" data-open=\"music\">The playlist</button></p>"},
{id:"streams",title:"Twitch rotation",when:"Off duty · following,not streaming",glyph:"tv",bg:"linear-gradient(145deg,#17082e,#6441a5 55%,#9146ff)",img:"assets/photo-streams.webp",credit:"Photo:Amr Taha / Unsplash",alt:"Streaming desk with microphone and monitors",
body:"<p>I watch Twitch the way other people watch sport.<b>PlaqueBoyMax</b>for the chaos,<b>FaZe</b>,<b>AMP</b>and<b>CORE</b>for the crew energy.</p><p>Chat moves faster than any standup I\u2019ve ever run and the content still ships daily. There\u2019s a delivery lesson in there. I choose to ignore it at 1am.</p><p><button class=\"btn\" data-open=\"twitch\">Open the following list</button></p>"},
{id:"clash",title:"Clash of Clans",when:"Smaller print · TH19 \u201CLayy Zee 2.0\u201D",glyph:"castle",bg:"linear-gradient(145deg,#14532d,#30d158 60%,#a3e635)",
body:"<p>Town Hall 19 as \u201CLayy Zee 2.0\u201D. The clan is quiet these days;the base is not. Ranked weeks start Mondays,10:30am IST sharp,and no farming base of mine is allowed to be an easy three-star.</p>"},
{id:"cinema",title:"Movies,all kinds",when:"Smaller print · film buff,no genre gatekeeping",glyph:"film",bg:"linear-gradient(145deg,#3b0764,#bf5af2 60%,#ff375f)",img:"assets/photo-cinema.webp",credit:"Photo:Felix Mooneeram / Unsplash",alt:"Empty cinema with rows of red seats",
body:"<p>Pretty much every movie,all kinds — thrillers,dramas,comedies,the weird ones nobody else will sit through. If it is on a screen,I am probably watching it.</p><p>A good film is just a sprint with better pacing:setup,escalation,and a reveal nobody had in the backlog.</p>"},
{id:"mumbai",title:"Mumbai",when:"Off duty · Marine Drive,sea link,local trains",glyph:"photo",bg:"linear-gradient(145deg,#082f3a,#0e7490 55%,#38bdf8)",img:"assets/photo-mumbai.webp",credit:"Photo:Satyajeet Mazumdar / Unsplash",alt:"Marine Drive promenade and Mumbai skyline by the sea",
body:"<p>Mumbai is home base — Dombivli side,Marine Drive when the city needs to slow down. Sea on one side,skyline on the other,and everyone walking like they have somewhere better to be. They do not.</p><p>Same energy as a good squad,honestly:crowded,loud,and somehow it ships every single day.</p>"},
{id:"apexshot",title:"Apex Agile — sprint board",when:"Screenshot · from layyzee.github.io",img:IMG_APEX_SHOT,
body:"<p>The Apex Agile active sprint board:JQL filter bar,Kanban columns,live flow analytics. One of the 11 live tools in the Applications folder.</p>"},
{id:"specshot",title:"SpecForge — INVEST scoring",when:"Screenshot · from layyzee.github.io",img:IMG_SPEC_SHOT,
body:"<p>SpecForge evaluating a user story against INVEST criteria before it reaches sprint planning.</p>"}
];
var TRASH_ITEMS=[
["standup_that_ran_45_minutes.rec","Recording","45 min"],
["status_meeting_about_the_status_meeting.ics","Calendar event","Recurring"],
["quick_sync_with_no_agenda.txt","Text document","3 KB"],
["velocity_as_a_performance_metric.pdf","PDF document","Burned"],
["well_fix_it_in_the_retro.docx","Document","Never opened"]
];
function sideRow(icon,label,attrs,extra){
return '<button class="side-row" '+attrs+'><span class="sic">'+glyph(icon,17)+'</span><span class="side-label">'+esc(label)+'</span>'+(extra||"")+'</button>';
}
var WINDOWS=[
{id:"finder",app:"Finder",title:"Applications",icon:"finder",dock:true,label:"Finder",w:980,h:626,x:190,y:34,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><span class="seg" role="group" aria-label="View"><button data-fview="grid" class="on" aria-label="Icon view">'+glyph("grid",16)+'</button><button data-fview="list" aria-label="List view">'+glyph("list",16)+'</button></span><label class="searchfield">'+glyph("search",14)+'<input id="finder-search" type="text" placeholder="Search" aria-label="Search tools"></label>',
body:'<aside class="sidebar" id="finder-sidebar">'+
'<div class="side-head">Favourites</div>'+
sideRow("clock","Recents",'data-fside="recents"')+
sideRow("appgrid","Applications",'data-fside="tools"','<span class="count">11</span>')+
sideRow("home","balaji",'data-fside="home"')+
sideRow("doc","Documents",'data-fside="documents"')+
sideRow("download","Downloads",'data-fside="downloads"')+
'<div class="side-head">Locations</div>'+
sideRow("home","Balaji HD",'data-fside="home"')+
sideRow("trash","Trash",'data-open="trash"')+
'</aside><div class="content" id="finder-content"></div><aside class="preview" id="finder-preview"></aside>',
status:'<span id="finder-status">11 items</span>'},
{id:"about",app:"About This Balaji",title:"About This Balaji",icon:"about",dock:true,label:"About",w:824,h:742,x:438,y:8,
body:'<div class="content"><div class="about-wrap">'+
'<img class="avatar" width="480" height="480" decoding="async" src="'+IMG_PROFILE+'" alt="Balaji Palani">'+
'<div><h1>Balaji Palani</h1><div class="role">Senior Scrum Master &amp;Agile Delivery Lead · Mumbai</div>'+
'<div class="pillrow"><span class="pill blue">CSM®</span><span class="pill blue">SAFe® 6 SSM</span><span class="pill">0 days\' notice</span><span class="pill">Ex-React / AWS</span></div>'+
'<dl class="spec">'+
'<dt>Experience</dt><dd>7.5+ years in IT · 4.5+ years as Scrum Master</dd>'+
'<dt>Memory</dt><dd>3 squads · 25+ engineers,concurrently</dd>'+
'<dt>Graphics</dt><dd>Flow metrics,CFD &amp;WIP limits</dd>'+
'<dt>Startup disk</dt><dd><a href="https://layyzee.github.io/" target="_blank" rel="noopener">layyzee.github.io</a></dd>'+
'<dt>Email</dt><dd><a href="mailto:balajinia@gmail.com">balajinia@gmail.com</a><button class="copy-chip" data-copy-email type="button">Copy</button></dd>'+
'<dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/balajipalani92" target="_blank" rel="noopener">linkedin.com/in/balajipalani92</a></dd>'+
'<dt>GitHub</dt><dd><a href="https://github.com/layyzee" target="_blank" rel="noopener">github.com/layyzee</a></dd>'+
'<dt>Résumé</dt><dd><a href="https://layyzee.github.io/resume.html" target="_blank" rel="noopener">Download PDF</a><span style="color:var(--text2)">(phone &amp;email blurred in the public copy — reach me via LinkedIn or Mail)</span></dd>'+
'</dl>'+
'<p>Hi,I\'m Balaji. I started out writing React and wrestling AWS pipelines,then noticed the tickets slowed us down more than the code did. Now I fix the tickets,the meetings and the blockers nobody owns.</p>'+
'<p>Last role:three UK banking squads at once,25+ people. We took sprint predictability from<b>68% to 88%+</b>and cut mid-sprint impediments by<b>40%</b>— mostly boring stuff done consistently:ready stories,WIP limits,blockers cleared inside 48 hours.</p>'+
'<p>When my tools weren\'t good enough,I built my own —<b>11 of them,all live</b>,in Applications. Poke around:this desktop works,and things are hidden in it.</p>'+
'<p>Off duty is less corporate:vibe coding,PS5 and BGMI,movies of every kind,documentaries,making beats,old-school hip hop and SoundCloud underground,and a Twitch rotation I defend like a roadmap.</p>'+
'<p><button class="btn" data-open="notes">More Info…</button><button class="btn secondary" data-open="finder">See the 11 tools</button><button class="btn secondary" data-open="photos">Off duty</button></p>'+
'</div></div></div>',
status:"BalajiOS 26.1 · Mumbai build"},
{id:"notes",app:"Notes",title:"Notes",icon:"notes",dock:true,label:"Notes",w:900,h:606,x:200,y:36,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><button class="tb-btn" data-open="mail" aria-label="Share story">'+glyph("share",17)+'</button>',
body:'<aside class="sidebar" style="width:238px"><div class="side-head">iCloud</div><div class="note-list" id="note-list"></div></aside>'+
'<div class="content"><article class="note-page" id="note-page"></article></div>',
status:'<span id="notes-status">5 notes</span>'},
{id:"terminal",app:"Terminal",title:"balaji — -zsh — 80×24",icon:"terminal",dock:true,label:"Terminal",w:680,h:472,x:400,y:150,
body:'<div class="term-body" id="term-body"><div id="term-out"></div>'+
'<div class="term-line"><span class="prompt"><span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>%</span>'+
'<input id="term-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"></div></div>',
status:"zsh · type \u201Chelp\u201D"},
{id:"settings",app:"System Settings",title:"System Settings",icon:"settings",dock:true,label:"Settings",w:900,h:616,x:230,y:34,sidebar:true,
body:'<aside class="sidebar" style="width:232px">'+
'<button class="user-card" data-open="about"><img width="480" height="480" loading="lazy" decoding="async" src="'+IMG_PROFILE+'" alt=""><span><b>Balaji Palani</b><span>Senior Scrum Master</span></span></button>'+
'<label class="searchfield" style="margin:0 2px 8px">'+glyph("search",14)+'<input id="settings-search" type="text" placeholder="Search" aria-label="Search settings"></label>'+
'<div id="settings-list"></div></aside>'+
'<div class="content"><div class="settings-pane" id="settings-pane"></div></div>',
status:"Skills · all installed,none decorative"},
{id:"photos",app:"Photos",title:"Library",icon:"photos",dock:true,label:"Photos",w:920,h:648,x:185,y:28,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><button class="tb-btn" id="photos-back" aria-label="Back to library" disabled>'+glyph("chevL",18)+'</button>',
body:'<aside class="sidebar">'+
'<div class="side-head">Library</div>'+
sideRow("photo","Library",'data-photo-home="1"')+
'<div class="side-head">Albums</div>'+
PHOTOS.map(function(p){return sideRow(p.glyph||"photo",p.title,'data-photo="'+p.id+'"')}).join("")+
'</aside><div class="content" id="photos-content"></div>',
status:'<span id="photos-status">11 items</span>'},
{id:"music",app:"Music",title:"beats + old school",icon:"music",dock:true,label:"Music",w:900,h:616,x:225,y:36,sidebar:true,
body:'<aside class="sidebar">'+
'<div class="side-head">Playlists</div>'+
sideRow("music","beats + old school",'data-playlist="beats"')+
sideRow("headphones","SoundCloud underground",'data-playlist="underground"')+
sideRow("disc","loop folder(mine)",'data-playlist="loops"')+
'<div class="side-head">Rotation</div>'+
sideRow("bolt","Old-school hip hop",'data-playlist="beats"')+
sideRow("mic","Underground rappers",'data-playlist="underground"')+
'</aside><div class="content" id="music-content"></div>',
status:'<span id="music-status">Press play — the loop actually loops</span>'},
{id:"twitch",app:"Twitch",title:"Following",icon:"twitch",dock:true,label:"Twitch",w:920,h:664,x:195,y:26,sidebar:true,
body:'<aside class="sidebar tw-side">'+
'<div class="side-head">Followed channels</div>'+
'<div id="tw-side-list"></div>'+
'<div class="side-head">Honesty box</div>'+
'<div style="padding:2px 8px;font-size:12px;color:#adadb8;line-height:1.55">I watch. I follow. I do not stream — the standup is my live show,and chat is muted.</div>'+
'</aside><div class="content tw-body"><div class="tw-main" id="tw-main"></div></div>',
status:"Following · PlaqueBoyMax · FaZe · AMP · CORE"},
{id:"messages",app:"Messages",title:"Messages",icon:"messages",dock:true,label:"Messages",w:800,h:586,x:270,y:48,sidebar:true,
body:'<aside class="sidebar" style="width:248px"><div class="side-head">Kind words</div>'+
'<button class="note-item on" data-msg="john"><b>John Waterhouse</b><span>He brought a deep,practical understanding of agile…</span></button>'+
'<button class="note-item" data-msg="jamie"><b>Jamie Kirk</b><span>…the best Scrum Master I\'ve worked with.</span></button>'+
'</aside><div class="content"><div class="msg-thread" id="msg-thread"></div></div>',
status:"2 conversations · quoted exactly"},
{id:"mail",app:"Mail",title:"New Message",icon:"mail",dock:true,label:"Mail",w:670,h:586,x:370,y:64,
toolbarExtra:'<span class="tb-spacer"></span><button class="btn secondary" data-copy-email style="padding:4px 14px">Copy email</button><button class="btn" id="mail-send" style="padding:4px 18px">Send</button>',
body:'<div class="content"><div class="mail-head">'+
'<div class="mail-field"><label>To:</label><span class="val"><a href="mailto:balajinia@gmail.com"><b>Balaji Palani</b>&lt;balajinia@gmail.com&gt;</a><button class="copy-chip" data-copy-email type="button">Copy</button></span></div>'+
'<div class="mail-field"><label>Cc:</label><span class="val"><a href="https://www.linkedin.com/in/balajipalani92" target="_blank" rel="noopener">linkedin.com/in/balajipalani92</a></span></div>'+
'<div class="mail-field"><label>Subject:</label><span class="val"><input type="text" id="mail-subject" value="Say hi — Balaji Palani,Senior Scrum Master" aria-label="Subject"></span></div>'+
'</div><div class="mail-body">'+
'<p>Hi — I\'m Balaji. Senior Scrum Master,Mumbai-based,available immediately(0 days\' notice,genuinely).</p>'+
'<p>Hit<b>Send</b>and your mail app opens with<a href="mailto:balajinia@gmail.com"><b>balajinia@gmail.com</b></a>filled in. Or copy the address and do it your way — I respect a custom workflow.</p>'+
'<p>Roles,tools,beats,BGMI sensitivity debates — all fair game. The first three get faster replies.</p>'+
'<p>Mumbai,Pune,Bengaluru,Chennai or remote all work for me. GMT/EST overlap is old habit from the UK squads.</p>'+
'<p>— Balaji</p></div></div>',
status:'<span id="mail-status">Draft · balajinia@gmail.com · LinkedIn linked</span>'},
{id:"stickies",app:"Stickies",title:"Stickies",icon:"stickies",dock:true,label:"Stickies",w:740,h:552,x:320,y:72,
body:'<div class="content"><div class="stickies-board">'+
'<button class="mini-sticky" data-open="notes"><b>Now</b>Building tools. Jira admin → ACP-120. Agile Coach ropes. Next squad:unblock it.</button>'+
'<button class="mini-sticky" data-open="finder"><b>Rule I run on</b>Start less,finish more. A board with 14 things in progress is just a guilt display.</button>'+
'<button class="mini-sticky" data-open="terminal"><b>Psst</b>The Terminal answers to more than \u201Chelp\u201D. Try typing \u201Csticky\u201D in there.</button>'+
'<button class="mini-sticky" data-open="photos"><b>Off duty</b>Vibe coding. PS5 + BGMI. Movies,all kinds. Documentaries. Beats,old school,SoundCloud underground. Twitch rotation:Max,FaZe,AMP,CORE.</button>'+
'<button class="mini-sticky" data-open="music"><b>Currently researching</b>AI agents + vibe-coding workflows. Jira admin → ACP-120. Streaming / creator culture — how chat ships daily.</button>'+
'</div></div>',
status:"5 stickies · the board lives on"},
{id:"trash",app:"Finder",title:"Trash",icon:"trash",dock:false,label:"Trash",w:720,h:506,x:330,y:88,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><button class="btn secondary" id="trash-empty">Empty</button>',
body:'<aside class="sidebar"><div class="side-head">Favourites</div>'+
sideRow("appgrid","Applications",'data-open="finder"')+
sideRow("home","balaji",'data-open="finder"')+
sideRow("trash","Trash",'data-open="trash"')+
'</aside><div class="content" id="trash-content"></div>',
status:'<span id="trash-status">5 items</span>'},
{id:"resume",app:"Preview",title:"Balaji_Palani_Resume.pdf",icon:"doc",dock:false,label:"Résumé",w:760,h:680,x:340,y:26,
toolbarExtra:'<span class="tb-spacer"></span><a class="btn secondary" href="https://layyzee.github.io/resume.html" target="_blank" rel="noopener" style="padding:4px 14px">Open in new tab</a>',
body:'<iframe class="resume-frame" id="resume-frame" data-src="resume.html" title="Balaji Palani résumé"></iframe>',
status:"Preview · phone &amp;email blurred in the public copy"},
{id:"tool",app:"Applications",title:"Tool",icon:"appgrid",dock:false,label:"Tool",w:600,h:648,x:450,y:40,
body:'<div class="content"><div class="photo-detail" id="tool-detail-page"></div></div>',
status:"Applications"}
];
var WIN_BY_ID={};WINDOWS.forEach(function(w){WIN_BY_ID[w.id]=w});
GLYPHS.photo='<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4.5 17.5l4.8-4.8 3.4 3.4 2.8-2.8 4 4.2"/>';
var stage=$("#stage"),winLayer=$("#windows");
var zTop=20,activeId=null,winState={};
WINDOWS.forEach(function(w){winState[w.id]={open:false,min:false,maxed:false,prev:null}});
function lightsHTML(w){
return '<span class="lights">'+
'<button class="light close" data-act="close" aria-label="Close '+esc(w.title)+'"><svg viewBox="0 0 10 10"><path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>'+
'<button class="light min" data-act="min" aria-label="Minimise '+esc(w.title)+'"><svg viewBox="0 0 10 10"><path d="M1.8 5h6.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>'+
'<button class="light max" data-act="max" aria-label="Zoom '+esc(w.title)+'"><svg viewBox="0 0 10 10"><path d="M5 1.8v6.4M1.8 5h6.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></span>';
}
WINDOWS.forEach(function(w){
var el=document.createElement("section");
el.className="win"+(w.sidebar?" has-sidebar":"");el.id="win-"+w.id;el.dataset.id=w.id;
el.setAttribute("aria-label",w.title);
el.style.width=w.w+"px";el.style.height=w.h+"px";el.style.left=w.x+"px";el.style.top=w.y+"px";
el.innerHTML='<button class="sheet-grab" data-act="close" aria-label="Close '+esc(w.title)+'"><i></i></button>'+
'<div class="toolbar">'+lightsHTML(w)+
'<span><span class="tb-title" id="tb-title-'+w.id+'">'+esc(w.title)+'</span></span>'+
(w.toolbarExtra||"")+'</div>'+
'<div class="winbody">'+w.body+'</div>'+
'<div class="statusbar">'+(w.status||"")+'</div>'+
'<div class="resize" aria-hidden="true"></div>';
winLayer.appendChild(el);
w.el=el;
});
if(!isTouch()&&prefs.windows){
WINDOWS.forEach(function(w){
var g=prefs.windows[w.id];if(!g)return;
if(g.w)w.el.style.width=Math.max(320,g.w)+"px";
if(g.h)w.el.style.height=Math.max(240,g.h)+"px";
if(typeof g.x==="number")w.el.style.left=g.x+"px";
if(typeof g.y==="number")w.el.style.top=g.y+"px";
if(g.z){w.el.style.zIndex=g.z;if(g.z>=zTop)zTop=g.z+1}
});
}
function setTitle(id,title){var t=$("#tb-title-"+id);if(t)t.textContent=title;WIN_BY_ID[id].title=title}
function focusWin(id){
activeId=id;
WINDOWS.forEach(function(w){
var on=w.id===id;
w.el.classList.toggle("inactive",!on);
if(on)w.el.style.zIndex=++zTop;
});
$("#menu-appname").textContent=WIN_BY_ID[id].app;
updateDock();
}
function dockReserve(){
var d=$("#dockwrap");
if(!d||isTouch())return 0;
var sr=stage.getBoundingClientRect(),dr=d.getBoundingClientRect();
return Math.max(0,Math.ceil(sr.bottom-dr.top))+10;
}
function clampWin(w){ if(isTouch()||winState[w.id].maxed)return;
var sw=stage.clientWidth,sh=stage.clientHeight,reserve=dockReserve();
var maxW=Math.max(320,sw-16),maxH=Math.max(240,sh-reserve-14);
if(w.el.offsetWidth>maxW)w.el.style.width=maxW+"px";
if(w.el.offsetHeight>maxH)w.el.style.height=maxH+"px";
var width=w.el.offsetWidth,height=w.el.offsetHeight;
var left=Math.min(Math.max(w.el.offsetLeft,8),Math.max(8,sw-width-8));
var top=Math.min(Math.max(w.el.offsetTop,6),Math.max(6,sh-reserve-height-6));
w.el.style.left=left+"px";w.el.style.top=top+"px";
}
function openWin(id){
var w=WIN_BY_ID[id];if(!w)return;
var wasOpen=winState[id].open;
winState[id].open=true;winState[id].min=false;
w.el.classList.remove("minimising");
w.el.style.transform="";w.el.style.opacity="";
w.el.classList.add("open");
if(!wasOpen){w.el.classList.remove("opening");void w.el.offsetWidth;w.el.classList.add("opening");bounceDock(id)}
clampWin(w);
focusWin(id);
document.body.classList.add("app-open");
if(id==="terminal")startTerminal();
if(id==="resume"){var rf=$("#resume-frame");if(rf&&!rf.getAttribute("src"))rf.src=rf.dataset.src}
syncHash(id==="tool"?currentToolId:id);
updateDock();savePrefs();
}
function closeWin(id){
if(id==="music"&&typeof stopMusic==="function")stopMusic();
winState[id].open=false;winState[id].min=false;winState[id].maxed=false;
WIN_BY_ID[id].el.classList.remove("open","maxed");
if(activeId===id){
var rest=WINDOWS.filter(function(w){return winState[w.id].open&&!winState[w.id].min})
.sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});
if(rest.length)focusWin(rest[0].id);
else{activeId=null;$("#menu-appname").textContent="Finder";document.body.classList.remove("app-open")}
}
clearHashIf(id==="tool"?currentToolId:id);
updateDock();savePrefs();
}
function minimiseWin(id){
var w=WIN_BY_ID[id];
if(isMobile()){closeWin(id);return}
if(isTablet()){winState[id].min=true;w.el.classList.remove("open");var restT=WINDOWS.filter(function(x){return x.id!==id&&winState[x.id].open&&!winState[x.id].min}).sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});if(restT.length)focusWin(restT[0].id);else{activeId=null;document.body.classList.remove("app-open")}updateDock();return}
var dockItem=$('.dock-item[data-id="'+id+'"]')||$('.dock-item[data-id="finder"]');
var r=w.el.getBoundingClientRect();
var dx=0,dy=320;
if(dockItem){var dr=dockItem.getBoundingClientRect();dx=(dr.left+dr.width/2)-(r.left+r.width/2);dy=(dr.top)-(r.top+r.height/2)}
w.el.classList.add("minimising");
w.el.style.transform="translate("+dx+"px,"+dy+"px)scale(.08,.28)";
w.el.style.opacity="0";
winState[id].min=true;
setTimeout(function(){
if(winState[id].min){w.el.classList.remove("open","minimising");w.el.style.transform="";w.el.style.opacity=""}
},430);
var rest=WINDOWS.filter(function(x){return x.id!==id&&winState[x.id].open&&!winState[x.id].min})
.sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});
if(rest.length)focusWin(rest[0].id);else{activeId=null;$("#menu-appname").textContent="Finder"}
updateDock();
}
function zoomWin(id){
var w=WIN_BY_ID[id],st=winState[id];
if(isMobile())return;
if(isTablet()){st.maxed=!st.maxed;w.el.classList.toggle("maxed",st.maxed);focusWin(id);return}
if(st.maxed){
st.maxed=false;w.el.classList.remove("maxed");
if(st.prev){w.el.style.left=st.prev.l;w.el.style.top=st.prev.t;w.el.style.width=st.prev.w;w.el.style.height=st.prev.h}
clampWin(w);
}else{
st.prev={l:w.el.style.left,t:w.el.style.top,w:w.el.style.width,h:w.el.style.height};
st.maxed=true;w.el.classList.add("maxed");
}
focusWin(id);
}
winLayer.addEventListener("pointerdown",function(e){
var win=e.target.closest(".win");if(win)focusWin(win.dataset.id);
});
winLayer.addEventListener("click",function(e){
var actBtn=e.target.closest("[data-act]");
if(actBtn){
var id=actBtn.closest(".win").dataset.id,act=actBtn.dataset.act;
if(act==="close")closeWin(id);
else if(act==="min")minimiseWin(id);
else if(act==="max")zoomWin(id);
return;
}
var opener=e.target.closest("[data-open]");
if(opener)openWin(opener.dataset.open);
});
$$(".win .toolbar").forEach(function(bar){
bar.addEventListener("pointerdown",function(e){
if(isTouch()||e.target.closest("button,input,.seg,.searchfield"))return;
var win=bar.closest(".win"),id=win.dataset.id;
if(winState[id].maxed)return;
var r=win.getBoundingClientRect(),sr=stage.getBoundingClientRect();
var dx=e.clientX-r.left,dy=e.clientY-r.top;
try{bar.setPointerCapture(e.pointerId)}catch(err){}
var reserve=dockReserve();
function move(ev){
var x=Math.min(Math.max(ev.clientX-sr.left-dx,8),Math.max(8,sr.width-r.width-8));
var y=Math.min(Math.max(ev.clientY-sr.top-dy,4),Math.max(4,sr.height-reserve-r.height));
win.style.left=x+"px";win.style.top=y+"px";
}
function up(){bar.removeEventListener("pointermove",move);bar.removeEventListener("pointerup",up);savePrefs()}
bar.addEventListener("pointermove",move);
bar.addEventListener("pointerup",up);
});
bar.addEventListener("dblclick",function(e){
if(e.target.closest("button,input"))return;
zoomWin(bar.closest(".win").dataset.id);
});
});
$$(".win .resize").forEach(function(handle){
handle.addEventListener("pointerdown",function(e){
if(isTouch())return;
e.preventDefault();
var win=handle.closest(".win");
if(winState[win.dataset.id].maxed)return;
var sx=e.clientX,sy=e.clientY,sw=win.offsetWidth,sh=win.offsetHeight;
var maxW=Math.max(280,stage.clientWidth-win.offsetLeft-8);
var maxH=Math.max(220,stage.clientHeight-dockReserve()-win.offsetTop);
try{handle.setPointerCapture(e.pointerId)}catch(err){}
function move(ev){
win.style.width=Math.min(maxW,Math.max(Math.min(380,maxW),sw+ev.clientX-sx))+"px";
win.style.height=Math.min(maxH,Math.max(Math.min(280,maxH),sh+ev.clientY-sy))+"px";
}
function up(){handle.removeEventListener("pointermove",move);handle.removeEventListener("pointerup",up);savePrefs()}
handle.addEventListener("pointermove",move);
handle.addEventListener("pointerup",up);
});
});
var DOCK=[
{id:"finder",icon:"finder",label:"Finder"},
{id:"launchpad",icon:"launchpad",label:"Launchpad"},
{id:"mission",icon:"mission",label:"Mission Control"},
{id:"about",icon:"about",label:"About Balaji"},
{id:"notes",icon:"notes",label:"Notes — Story"},
{id:"stickies",icon:"stickies",label:"Stickies"},
{id:"messages",icon:"messages",label:"Messages — Kind words"},
{id:"photos",icon:"photos",label:"Photos — Off duty"},
{id:"music",icon:"music",label:"Music — beats + old school"},
{id:"twitch",icon:"twitch",label:"Twitch — Following"},
{id:"settings",icon:"settings",label:"System Settings — Skills"},
{id:"terminal",icon:"terminal",label:"Terminal"},
{id:"mail",icon:"mail",label:"Mail — Say hi"},
{sep:true},
{id:"trash",icon:"trash",label:"Trash"}
];
var dockEl=$("#dock");
DOCK.forEach(function(d){
if(d.sep){var s=document.createElement("span");s.className="dock-sep";dockEl.appendChild(s);return}
var b=document.createElement("button");
b.className="dock-item";b.dataset.id=d.id;
b.setAttribute("aria-label",d.label);
b.innerHTML='<span class="tip">'+esc(d.label)+'</span>'+appIcon(d.icon,52)+'<span class="run"></span>';
b.addEventListener("click",function(){
if(d.id==="launchpad"){toggleLaunchpad(true);return}
if(d.id==="mission"){toggleMission();return}
if(winState[d.id]&&winState[d.id].open&&!winState[d.id].min&&activeId===d.id){minimiseWin(d.id);return}
openWin(d.id);
});
dockEl.appendChild(b);
});
function updateDock(){
$$(".dock-item").forEach(function(item){
var id=item.dataset.id;
item.classList.toggle("running",!!(winState[id]&&winState[id].open));
});
}
function bounceDock(id){
var item=$('.dock-item[data-id="'+id+'"]');if(!item)return;
item.classList.remove("bouncing");void item.offsetWidth;item.classList.add("bouncing");
setTimeout(function(){item.classList.remove("bouncing")},760);
}
var dockItems=$$(".dock-item");
var dockRaf=0,dockX=0;
dockEl.addEventListener("pointermove",function(e){
if(isTouch())return;
dockX=e.clientX;
if(dockRaf)return;
dockRaf=requestAnimationFrame(function(){
dockRaf=0;
dockItems.forEach(function(item){
var r=item.getBoundingClientRect(),cx=r.left+r.width/2;
var dist=Math.abs(dockX-cx);
var scale=1+0.44*Math.max(0,1-dist/110);
item.querySelector(".ic").style.transform="scale("+scale.toFixed(3)+")";
item.style.margin="0 "+((scale-1)*14).toFixed(1)+"px";
});
});
});
dockEl.addEventListener("pointerleave",function(){
dockItems.forEach(function(item){
item.querySelector(".ic").style.transform="";
item.style.margin="";
});
});
var DESK=[
{id:"finder",icon:"folder",label:"Tools(11)",size:62},
{id:"about",icon:"doc",label:"About Balaji.txt",size:52},
{id:"notes",icon:"doc",label:"Story.pages",size:52},
{id:"finder",icon:"hd",label:"Balaji HD",size:62}
];
var deskEl=$("#deskicons");
DESK.forEach(function(d,i){
var b=document.createElement("button");
b.className="dicon";b.dataset.open=d.id;
b.innerHTML=appIcon(d.icon,d.size)+"<span>"+esc(d.label)+"</span>";
b.setAttribute("aria-label",d.label+" — double-click to open");
b.addEventListener("click",function(){
$$(".dicon").forEach(function(x){x.classList.remove("sel")});
b.classList.add("sel");
});
b.addEventListener("dblclick",function(){openWin(d.id)});
deskEl.appendChild(b);
});
function istNow(){return new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}))}
/* ---- Widgets: unified system (desktop / iPad / phone) ---- */
var WIDGET_DEFS={
profile:{name:"Profile",desc:"Balaji, role and tools"},
calendar:{name:"Clock & Sprint",desc:"Analog clock, month, sprint day"},
weather:{name:"Mumbai Weather",desc:"Live conditions"},
now:{name:"Now",desc:"Current focus checklist"},
metrics:{name:"Metrics",desc:"Last squad, in numbers"},
music:{name:"Now Playing",desc:"Music app playback"},
availability:{name:"Availability",desc:"Open to work + links"},
photos:{name:"Photos",desc:"Rotating off-duty photos"},
github:{name:"GitHub",desc:"Recent public repos"}
};
var WIDGET_DEFAULTS={
desktop:[{id:"calendar",size:"m"},{id:"weather",size:"m"},{id:"now",size:"m"},{id:"metrics",size:"m"}],
tablet:[{id:"profile",size:"l"},{id:"weather",size:"m"},{id:"calendar",size:"m"},{id:"metrics",size:"m"}],
phone:[{id:"profile",size:"l"},{id:"metrics",size:"m"},{id:"weather",size:"m"}]
};
var widgetEditing=false,photoWidgetIdx=0,photoWidgetTimer=0;
function widgetLayout(mode){
  var saved=prefs.widgets&&prefs.widgets[mode];
  if(Array.isArray(saved)){
    var clean=saved.filter(function(w){return w&&WIDGET_DEFS[w.id]}).map(function(w){return{id:w.id,size:["s","m","l"].indexOf(w.size)>=0?w.size:"m"}});
    var seen={};clean=clean.filter(function(w){if(seen[w.id])return false;seen[w.id]=1;return true});
    return clean;
  }
  return WIDGET_DEFAULTS[mode].map(function(w){return{id:w.id,size:w.size}});
}
function saveWidgetLayout(mode,layout){
  if(!prefs.widgets||typeof prefs.widgets!=="object")prefs.widgets={};
  prefs.widgets[mode]=layout;savePrefs();
}
function sprintInfo(now){
  /* Epoch: Monday 29 Dec 2025. 10 working days per 14-day sprint. */
  var epoch=new Date(2025,11,29);epoch.setHours(0,0,0,0);
  var d=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var diff=Math.floor((d-epoch)/86400000);
  var cyc=((diff%14)+14)%14;
  var work=[0,1,2,3,4,7,8,9,10,11];
  var day=work.indexOf(cyc);
  var label=day>=0?("Sprint Day "+(day+1)+" of 10"):(cyc===5||cyc===6?"Sprint weekend · review Monday":"Sprint weekend · planning Monday");
  return{label:label,progress:day>=0?(day+1)/10:1};
}
function miniMonth(now){
  var y=now.getFullYear(),m=now.getMonth(),first=new Date(y,m,1);
  var start=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),cells="";
  ["M","T","W","T","F","S","S"].forEach(function(d){cells+="<span class=\"mm-h\">"+d+"</span>"});
  for(var i=0;i<start;i++)cells+="<span></span>";
  for(var d=1;d<=days;d++)cells+="<span"+(d===now.getDate()?" class=\"mm-today\"":"")+">"+d+"</span>";
  return "<div class=\"mini-month\" aria-hidden=\"true\">"+cells+"</div>";
}
function analogClock(now){
  var s=now.getSeconds(),mi=now.getMinutes()+s/60,h=(now.getHours()%12)+mi/60;
  var ticks="";for(var i=0;i<12;i++){var a=i*30*Math.PI/180,x1=50+40*Math.sin(a),y1=50-40*Math.cos(a),x2=50+45*Math.sin(a),y2=50-45*Math.cos(a);ticks+="<line x1=\""+x1.toFixed(1)+"\" y1=\""+y1.toFixed(1)+"\" x2=\""+x2.toFixed(1)+"\" y2=\""+y2.toFixed(1)+"\"/>"}
  return "<svg class=\"analog\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"50\" cy=\"50\" r=\"47\" class=\"ac-face\"/><g class=\"ac-ticks\">"+ticks+"</g>"+
  "<line class=\"ac-h\" x1=\"50\" y1=\"50\" x2=\"50\" y2=\"27\" transform=\"rotate("+(h*30).toFixed(1)+" 50 50)\"/>"+
  "<line class=\"ac-m\" x1=\"50\" y1=\"50\" x2=\"50\" y2=\"17\" transform=\"rotate("+(mi*6).toFixed(1)+" 50 50)\"/>"+
  "<line class=\"ac-s\" x1=\"50\" y1=\"56\" x2=\"50\" y2=\"15\" transform=\"rotate("+(s*6)+" 50 50)\"/><circle cx=\"50\" cy=\"50\" r=\"3\" class=\"ac-dot\"/></svg>";
}
function weatherLabel(code,isDay){
  var map={0:isDay?"Clear":"Clear night",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Fog",51:"Light drizzle",53:"Drizzle",55:"Drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",80:"Showers",81:"Showers",82:"Heavy showers",95:"Thunderstorm",96:"Thunderstorm",99:"Thunderstorm"};
  return map[code]||"Mumbai weather";
}
function weatherGlyph(code,isDay){
  if(code===0||code===1)return isDay?"☀️":"🌙";
  if(code===2)return "⛅";if(code===3||code===45||code===48)return "☁️";
  if(code>=95)return "⛈️";if(code>=51)return "🌧️";return "🌤️";
}
function relTime(iso){
  var t=new Date(iso).getTime();if(!t)return"";
  var mins=Math.max(1,Math.round((Date.now()-t)/60000));
  if(mins<60)return mins+"m ago";var hrs=Math.round(mins/60);
  if(hrs<24)return hrs+"h ago";var days=Math.round(hrs/24);
  if(days<30)return days+"d ago";return Math.round(days/30)+"mo ago";
}
function widgetInner(id,size){
  var now=istNow();
  var wday=new Intl.DateTimeFormat("en-IN",{weekday:"long"}).format(now);
  var dstr=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long"}).format(now);
  if(id==="profile")return "<button class=\"w-inner w-profile\" data-wopen=\"about\"><img width=\"480\" height=\"480\" loading=\"lazy\" decoding=\"async\" src=\""+IMG_PROFILE+"\" alt=\"\"><span><span class=\"wday\">"+wday+" "+dstr+"</span><span class=\"w-title\">Balaji Palani</span><span class=\"w-sub\">Senior Scrum Master &amp; Agile Delivery Lead · Mumbai · 11 tools live</span></span></button>";
  if(id==="calendar"){var sp=sprintInfo(now);
    return "<button class=\"w-inner w-cal\" data-wopen=\"notes\" aria-label=\"Clock and sprint calendar\">"+analogClock(now)+
    "<span class=\"w-cal-main\"><span class=\"wday\">"+wday+"</span><span class=\"w-date\">"+now.getDate()+"</span><span class=\"w-sub\">"+dstr+" · Mumbai</span>"+
    "<span class=\"w-sprint\">"+sp.label+"</span><span class=\"w-bar\"><i style=\"width:"+Math.round(sp.progress*100)+"%\"></i></span></span>"+
    (size==="s"?"":miniMonth(now))+"</button>";}
  if(id==="weather")return "<div class=\"w-inner w-weather\" data-weather><h4>Mumbai</h4><div class=\"w-temp w-skel\">--°</div><div class=\"w-sub\">Loading live weather…</div></div>";
  if(id==="now")return "<div class=\"w-inner\"><h4>Now</h4><ul>"+
    "<li class=\"done\"><i></i><span>Ship 11 tools live</span></li>"+
    "<li><i></i><span>Jira Admin → ACP-120</span></li>"+
    "<li><i></i><span>Agile Coach ropes</span></li>"+
    "<li><i></i><span>Next squad: unblock it</span></li></ul>"+
    (size==="s"?"":"<div class=\"whint\">Currently researching: AI agents + vibe-coding workflows · streaming / creator culture.</div>")+"</div>";
  if(id==="metrics")return "<button class=\"w-inner w-metrics\" data-wopen=\"about\"><h4>Last squad, in numbers</h4>"+
    "<span class=\"wmetric\">68% → 88%+<small>sprint predictability, 3 UK BFSI squads</small></span>"+
    "<span class=\"wmetric\">Impediments −40%<small>95%+ of blockers cleared inside 48 hours</small></span></button>";
  if(id==="music"){var has=typeof PLAYLISTS!=="undefined";
    var tr=has?curTrack():["Loop until it knocks","Making beats"],pl=has?PLAYLISTS[curPlaylist].title:"beats + old school";
    return "<div class=\"w-inner w-music\"><h4>Now Playing</h4><div class=\"w-track\" data-wtrack>"+esc(tr[0])+"</div>"+
    "<div class=\"w-sub\" data-wplaylist>"+esc(pl)+"</div>"+
    "<div class=\"w-music-row\"><button class=\"w-play\" data-wplay aria-label=\"Play or pause\">"+(typeof playing!=="undefined"&&playing?"❚❚":"▶")+"</button>"+
    "<button class=\"w-openlink\" data-wopen=\"music\">Open Music</button></div></div>";}
  if(id==="availability")return "<div class=\"w-inner w-avail\"><span class=\"w-open-dot\"></span><h4>Open to work</h4>"+
    "<div class=\"w-track\">Senior Scrum Master</div><div class=\"w-sub\">Mumbai · immediate joiner · CSM, SAFe 6.0 SSM</div>"+
    "<div class=\"w-links\"><a href=\"https://layyzee.github.io/resume.html\" target=\"_blank\" rel=\"noopener\">Résumé ↗</a>"+
    "<a href=\"https://www.linkedin.com/in/balajipalani92\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a></div></div>";
  if(id==="photos"){var p=PHOTOS[photoWidgetIdx%PHOTOS.length];
    var thumb=p.img.replace(".webp","-480.webp");
    return "<button class=\"w-inner w-photos\" data-wopen=\"photos\" aria-label=\"Open Photos\"><img data-wphoto loading=\"lazy\" decoding=\"async\" src=\""+thumb+"\" alt=\""+esc(p.alt||p.title)+"\">"+
    "<span class=\"w-photo-cap\" data-wphotocap>"+esc(p.title)+"</span></button>";}
  if(id==="github")return "<div class=\"w-inner w-github\" data-github><h4>GitHub · layyzee</h4><div class=\"w-sub\">Loading recent repos…</div></div>";
  return "";
}
function renderWidgetStack(el,mode){
  if(!el)return;
  var layout=widgetLayout(mode);
  el.innerHTML=layout.map(function(w){
    return "<div class=\"wwrap\" data-wid=\""+w.id+"\" data-size=\""+w.size+"\">"+
    "<div class=\"widget w-"+w.id+"\">"+widgetInner(w.id,w.size)+"</div>"+
    "<button class=\"w-remove\" data-wremove=\""+w.id+"\" aria-label=\"Remove "+WIDGET_DEFS[w.id].name+" widget\">×</button>"+
    "<button class=\"w-size\" data-wsize=\""+w.id+"\" aria-label=\"Resize "+WIDGET_DEFS[w.id].name+" widget\">"+w.size.toUpperCase()+"</button></div>";
  }).join("")+
  "<div class=\"w-editbar\"><button class=\"w-editbtn\" data-wedit>"+(widgetEditing?"Done":"Edit widgets")+"</button>"+
  (widgetEditing?"<button class=\"w-editbtn\" data-wadd>+ Add</button><button class=\"w-editbtn\" data-wreset>Reset</button>":"")+"</div>";
  bindWidgetStack(el,mode);
  hydrateWeather();hydrateGithub();updateMusicWidgets();
}
function renderWidgets(){renderWidgetStack($("#widgets"),"desktop")}
function renderTouchWidgets(){
  var el=$("#touch-widgets");if(!el)return;
  renderWidgetStack(el,osMode()==="tablet"?"tablet":"phone");
}
function renderAllWidgets(){renderWidgets();renderTouchWidgets()}
function setWidgetEditing(on){
  widgetEditing=!!on;document.body.classList.toggle("widget-editing",widgetEditing);
  if(!widgetEditing)closeWidgetGallery();
  renderAllWidgets();
}
function bindWidgetStack(el,mode){
  $$("[data-wopen]",el).forEach(function(b){b.addEventListener("click",function(){if(widgetEditing)return;openWin(b.dataset.wopen)})});
  $$("[data-wplay]",el).forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();if(widgetEditing)return;if(typeof setPlaying==="function")setPlaying(!playing)})});
  $$("[data-wedit]",el).forEach(function(b){b.addEventListener("click",function(){setWidgetEditing(!widgetEditing)})});
  $$("[data-wadd]",el).forEach(function(b){b.addEventListener("click",function(){openWidgetGallery(mode)})});
  $$("[data-wreset]",el).forEach(function(b){b.addEventListener("click",function(){saveWidgetLayout(mode,WIDGET_DEFAULTS[mode].map(function(w){return{id:w.id,size:w.size}}));renderAllWidgets();toast("Widget layout reset.")})});
  $$("[data-wremove]",el).forEach(function(b){b.addEventListener("click",function(){
    saveWidgetLayout(mode,widgetLayout(mode).filter(function(w){return w.id!==b.dataset.wremove}));renderAllWidgets();})});
  $$("[data-wsize]",el).forEach(function(b){b.addEventListener("click",function(){
    var order=["s","m","l"],layout=widgetLayout(mode);
    layout.forEach(function(w){if(w.id===b.dataset.wsize)w.size=order[(order.indexOf(w.size)+1)%3]});
    saveWidgetLayout(mode,layout);renderAllWidgets();})});
  $$(".wwrap",el).forEach(function(wrap){
    wrap.addEventListener("contextmenu",function(e){e.preventDefault();if(!widgetEditing)setWidgetEditing(true)});
    var timer=0;
    wrap.addEventListener("pointerdown",function(e){
      if(widgetEditing||e.target.closest("a,button.w-play"))return;
      timer=setTimeout(function(){setWidgetEditing(true)},550);
    });
    ["pointerup","pointerleave","pointercancel"].forEach(function(ev){wrap.addEventListener(ev,function(){clearTimeout(timer)})});
  });
}
function openWidgetGallery(mode){
  closeWidgetGallery();
  var have={};widgetLayout(mode).forEach(function(w){have[w.id]=1});
  var g=document.createElement("div");g.id="widget-gallery";g.setAttribute("role","dialog");g.setAttribute("aria-label","Add widget");
  g.innerHTML="<div class=\"wg-panel\"><div class=\"wg-head\"><b>Add widget</b><button data-wgclose aria-label=\"Close\">×</button></div>"+
  Object.keys(WIDGET_DEFS).map(function(id){
    return "<button class=\"wg-item\" data-wgadd=\""+id+"\""+(have[id]?" disabled":"")+"><span><b>"+WIDGET_DEFS[id].name+"</b><small>"+WIDGET_DEFS[id].desc+"</small></span><span>"+(have[id]?"Added":"+")+"</span></button>";
  }).join("")+"</div>";
  document.body.appendChild(g);
  g.addEventListener("click",function(e){if(e.target===g)closeWidgetGallery()});
  $("[data-wgclose]",g).addEventListener("click",closeWidgetGallery);
  $$("[data-wgadd]",g).forEach(function(b){b.addEventListener("click",function(){
    var layout=widgetLayout(mode);layout.push({id:b.dataset.wgadd,size:"m"});
    saveWidgetLayout(mode,layout);closeWidgetGallery();renderAllWidgets();})});
}
function closeWidgetGallery(){var g=$("#widget-gallery");if(g)g.remove()}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&widgetEditing){e.stopPropagation();setWidgetEditing(false)}
},true);
var lastWidgetMinute=-1;
function updateWidgetClocks(){
  var m=istNow().getMinutes();
  if(m===lastWidgetMinute||widgetEditing)return;
  lastWidgetMinute=m;
  if(document.querySelector(".w-cal"))renderAllWidgets();
}
function updateMusicWidgets(){
  if(typeof PLAYLISTS==="undefined")return;
  var tr=curTrack();
  $$("[data-wtrack]").forEach(function(el){el.textContent=tr[0]});
  $$("[data-wplaylist]").forEach(function(el){el.textContent=PLAYLISTS[curPlaylist].title});
  $$("[data-wplay]").forEach(function(el){el.textContent=playing?"❚❚":"▶"});
}
function cachedJSON(key,maxAge){
  try{var raw=localStorage.getItem(key);if(!raw)return null;var o=JSON.parse(raw);
  if(Date.now()-o.t<maxAge)return o.v;return{stale:o.v}}catch(e){return null}
}
function storeJSON(key,v){try{localStorage.setItem(key,JSON.stringify({t:Date.now(),v:v}))}catch(e){}}
function paintWeather(data,stale){
  $$("[data-weather]").forEach(function(el){
    el.innerHTML="<h4>Mumbai "+weatherGlyph(data.code,data.isDay)+"</h4>"+
    "<div class=\"w-temp\">"+Math.round(data.temp)+"°</div>"+
    "<div class=\"w-sub\">"+esc(weatherLabel(data.code,data.isDay))+" · H "+Math.round(data.hi)+"° L "+Math.round(data.lo)+"°"+(stale?" · last updated":"")+"</div>";
  });
}
function hydrateWeather(){
  if(!document.querySelector("[data-weather]"))return;
  var c=cachedJSON("balaji-os-weather",30*60000);
  if(c&&!c.stale){paintWeather(c,false);return}
  if(c&&c.stale)paintWeather(c.stale,true);
  fetch("https://api.open-meteo.com/v1/forecast?latitude=19.076&longitude=72.8777&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1")
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){
    var data={temp:j.current.temperature_2m,code:j.current.weather_code,isDay:j.current.is_day,hi:j.daily.temperature_2m_max[0],lo:j.daily.temperature_2m_min[0]};
    storeJSON("balaji-os-weather",data);paintWeather(data,false);
  }).catch(function(){
    if(c&&c.stale)return;
    $$("[data-weather]").forEach(function(el){el.innerHTML="<h4>Mumbai</h4><div class=\"w-temp\">--°</div><div class=\"w-sub\">Weather unavailable offline</div>"});
  });
}
function paintGithub(repos,stale){
  $$("[data-github]").forEach(function(el){
    el.innerHTML="<h4>GitHub · layyzee</h4>"+repos.map(function(r){
      return "<a class=\"w-repo\" href=\""+esc(r.url)+"\" target=\"_blank\" rel=\"noopener\"><span>"+esc(r.name)+"</span><small>"+esc(r.when)+"</small></a>";
    }).join("")+"<div class=\"w-sub\">"+(stale?"Showing saved activity":"Recently pushed")+"</div>";
  });
}
function hydrateGithub(){
  if(!document.querySelector("[data-github]"))return;
  var fallback=[{name:"apex-agile",url:"https://github.com/layyzee/apex-agile",when:"pinned"},{name:"localmind-ai",url:"https://github.com/layyzee/localmind-ai",when:"pinned"},{name:"cadence",url:"https://github.com/layyzee/cadence",when:"pinned"}];
  var c=cachedJSON("balaji-os-github",3600000);
  if(c&&!c.stale){paintGithub(c,false);return}
  if(c&&c.stale)paintGithub(c.stale,true);
  fetch("https://api.github.com/users/layyzee/repos?sort=pushed&per_page=3")
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(j){
    var repos=j.slice(0,3).map(function(r){return{name:String(r.name||"repo"),url:String(r.html_url||"https://github.com/layyzee"),when:relTime(r.pushed_at)}});
    storeJSON("balaji-os-github",repos);paintGithub(repos,false);
  }).catch(function(){if(!(c&&c.stale))paintGithub(fallback,true)});
}
function rotatePhotoWidgets(){
  if(document.hidden||widgetEditing)return;
  if(window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  if(!document.querySelector("[data-wphoto]"))return;
  photoWidgetIdx=(photoWidgetIdx+1)%PHOTOS.length;
  var p=PHOTOS[photoWidgetIdx];
  $$("[data-wphoto]").forEach(function(img){
    img.classList.add("w-fade");
    setTimeout(function(){img.src=p.img.replace(".webp","-480.webp");img.alt=p.alt||p.title;img.classList.remove("w-fade")},350);
  });
  $$("[data-wphotocap]").forEach(function(el){el.textContent=p.title});
}
clearInterval(photoWidgetTimer);photoWidgetTimer=setInterval(rotatePhotoWidgets,8000);
renderWidgets();

var IOS_APPS=[
{id:"about",icon:"about",label:"About"},
{id:"finder",icon:"finder",label:"Files"},
{id:"notes",icon:"notes",label:"Notes"},
{id:"stickies",icon:"stickies",label:"Stickies"},
{id:"messages",icon:"messages",label:"Messages"},
{id:"photos",icon:"photos",label:"Photos"},
{id:"music",icon:"music",label:"Music"},
{id:"twitch",icon:"twitch",label:"Twitch"},
{id:"settings",icon:"settings",label:"Settings"},
{id:"terminal",icon:"terminal",label:"Terminal"},
{id:"mail",icon:"mail",label:"Mail"},
{id:"launchpad",icon:"launchpad",label:"Launchpad"},
{id:"trash",icon:"trash",label:"Trash"}
];
function iosAppBtn(a,size){
return '<button class="ios-app" data-ios-open="'+(a.open||a.id)+'" aria-label="'+esc(a.label)+'">'+appIcon(a.icon,size||60)+"<span>"+esc(a.label)+"</span></button>";
}
function renderIOS(){
var now=istNow();
var wday=new Intl.DateTimeFormat("en-IN",{weekday:"long"}).format(now);
var dstr=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long"}).format(now);
$("#ios-home").innerHTML=
'<div id="touch-widgets"></div>'+
'<div class="ios-grid">'+IOS_APPS.map(function(a){return iosAppBtn(a,60)}).join("")+'</div>'+
'<div class="ios-spacer"></div>'+
'<div class="ios-dots" aria-hidden="true"><i class="on"></i><i></i></div>'+
'<div class="ios-bottom"><button class="ios-search" id="ios-search">'+glyph("search",13,2.2)+' Search</button>'+
'<div class="ios-dock">'+
iosAppBtn({id:"finder",icon:"finder",label:"Files"},60)+
iosAppBtn({id:"messages",icon:"messages",label:"Messages"},60)+
iosAppBtn({id:"photos",icon:"photos",label:"Photos"},60)+
iosAppBtn({id:"mail",icon:"mail",label:"Mail"},60)+
'</div></div>';
$$("#ios-home [data-ios-open]").forEach(function(b){
b.addEventListener("click",function(){
if(b.dataset.iosOpen==="launchpad"){toggleLaunchpad(true);return}
openWin(b.dataset.iosOpen);
});
});
$("#ios-search").addEventListener("click",function(){toggleSpotlight(true)});
renderTouchWidgets();
}
renderIOS();
$("#homebar").addEventListener("click",function(){
WINDOWS.forEach(function(w){if(winState[w.id].open)closeWin(w.id)});
toggleLaunchpad(false);toggleSpotlight(false);
});
function batterySVG(pct){
return '<svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x=".7" y=".7" width="21" height="11.6" rx="3.4" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.2" y="2.2" width="'+(18*pct/100)+'" height="8.6" rx="2" fill="currentColor"/><path d="M24.2 4.4v4.2a2.2 2.2 0 0 0 0-4.2z" fill="currentColor" opacity=".45"/></svg>';
}
$("#cc-battery").innerHTML=batterySVG(87);
$("#cc-wifi").innerHTML=glyph("wifi",17,1.9);
$("#cc-toggle").innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8.5h7M17.5 8.5H20"/><circle cx="14.2" cy="8.5" r="2.6" fill="currentColor" stroke="none"/><path d="M4 15.5h2.5M13 15.5h7"/><circle cx="9.8" cy="15.5" r="2.6" fill="currentColor" stroke="none"/></svg>';
$("#spot-btn").innerHTML=glyph("search",16,2);
$("#spot-mag").innerHTML=glyph("search",26,1.8);
$("#lp-mag").innerHTML=glyph("search",15,2);
$("#ios-sicons").innerHTML=
'<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="4.7" y="5" width="3" height="7" rx="1"/><rect x="9.4" y="2.8" width="3" height="9.2" rx="1"/><rect x="14.1" y=".6" width="3" height="11.4" rx="1" opacity=".4"/></svg>'+
glyph("wifi",16,2.1)+batterySVG(87);
function tickClock(){
var now=new Date();
var date=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short"}).format(now);
var time=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(now).toUpperCase();
$("#menu-clock").textContent=date.replace(/,/g,"")+" "+time;
var _ipd=$("#ipad-date");if(_ipd)_ipd.textContent=date.replace(/,/g,"");$("#ios-clock").textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(now).replace(/\s?[AaPp][Mm]\s*$/,"");
}
tickClock();setInterval(function(){tickClock();updateWidgetClocks();if($("#sleep").classList.contains("on"))updateLockClock()},10000);
var finderView="grid",finderSide="tools",finderSel="specforge",finderQuery="";
function repoLinkHTML(t,cls){return t.repo?'<a class="'+(cls||"btn secondary")+'" data-live href="'+t.repo+'" target="_blank" rel="noopener" aria-label="View '+esc(t.name)+' code on GitHub(opens in a new tab)">Code \u2197</a>':"";}
function liveLinkHTML(t,cls){
return t.live?'<a class="'+(cls||"live-link")+'" data-live href="'+t.live+'" target="_blank" rel="noopener" aria-label="Open '+esc(t.name)+' live app(opens in a new tab)">Open live app \u2197</a>':"";
}
function toolPreviewHTML(t){
return(t.shot?'<img class="shot" width="1024" height="640" loading="lazy" decoding="async" src="'+thumbOf(t.shot,"-512")+'" srcset="'+shotSrcset(t.shot)+'" sizes="242px" alt="'+esc(t.name)+' screenshot">':'<div class="pic">'+appIcon(t.icon,96)+'</div>')+
'<h3>'+esc(t.name)+'</h3><div class="pkind">'+esc(t.kind)+(t.featured?" · Featured":"")+'</div>'+
'<p>'+esc(t.desc)+'</p>'+
'<p class="btnrow">'+liveLinkHTML(t,"btn")+'<button class="btn'+(t.live?" secondary":"")+'" data-tool-open="'+t.id+'">'+(t.live?"Details":"Open")+'</button>'+repoLinkHTML(t)+'</p>'+
'<dl>'+t.meta.map(function(m){return "<dt>"+esc(m[0])+"</dt><dd>"+esc(m[1])+"</dd>"}).join("")+"</dl>";
}
function renderFinder(){
var content=$("#finder-content"),preview=$("#finder-preview"),status=$("#finder-status");
$$("#finder-sidebar .side-row").forEach(function(r){
r.classList.toggle("on",r.dataset.fside===finderSide);
});
var titles={tools:"Applications",home:"balaji",recents:"Recents",documents:"Documents",downloads:"Downloads"};
setTitle("finder",titles[finderSide]||"Finder");
var q=finderQuery.trim().toLowerCase();
if(finderSide==="tools"||finderSide==="recents"){
var list=TOOLS.filter(function(t){return!q||(t.name+" "+t.kind+" "+t.desc).toLowerCase().indexOf(q)>-1});
if(finderSide==="recents")list=list.slice().sort(function(a,b){return b.seq-a.seq}).slice(0,4);
if(finderView==="grid"){
content.innerHTML='<div class="filegrid">'+list.map(function(t){
return '<div class="fileitem'+(t.id===finderSel?" sel":"")+'"><button class="filemain" data-tool="'+t.id+'">'+appIcon(t.icon,56)+
'<span class="fname-label">'+esc(t.name)+'</span><span class="kind">'+esc(t.kind)+'</span></button>'+(liveLinkHTML(t)||'<span class="live-slot" aria-hidden="true"></span>')+"</div>";
}).join("")+(list.length?"":'<div class="spot-empty">No results for \u201C'+esc(finderQuery)+'\u201D</div>')+"</div>";
}else{
content.innerHTML='<table class="listview tools-list"><tr><th>Name</th><th>Shipped</th><th>Kind</th><th>Live</th></tr>'+
list.map(function(t,i){
return '<tr class="row'+(t.id===finderSel?" sel":"")+'" data-tool="'+t.id+'"><td><span class="fname">'+appIcon(t.icon,20)+'<span class="fname-text">'+esc(t.name)+"</span>"+
'</span></td><td class="dim">'+esc(t.shipped)+'</td><td class="dim">'+esc(t.kind)+'</td><td>'+(liveLinkHTML(t)||'<span class="dim">—</span>')+"</td></tr>";
}).join("")+"</table>";
}
var sel=TOOLS_BY_ID[finderSel];
preview.style.display="";
preview.innerHTML=sel?toolPreviewHTML(sel):"";
status.textContent=list.length+" item"+(list.length===1?"":"s")+",11 of 11 tools live";
}else{
var files={
home:[["About Balaji.txt","doc","about","Text document"],["Story.pages","doc","notes","Pages document"],["Tools","folder","finder","Folder · 11 items"],["Off Duty","folder","photos","Folder · 11 items"],["beats + old school","doc","music","Playlist"],["Following","doc","twitch","Twitch list"],["Kind Words","folder","messages","Folder · 2 items"],[".board-was-here.txt","doc","stickies","Hidden file"]],
documents:[["Story.pages","doc","notes","Pages document"],["Sprint checkpoints.md","doc","notes","Markdown"],["WIP limits — notes.txt","doc","notes","Text document"]],
downloads:[["Balaji_Palani_Resume.pdf","doc","https://layyzee.github.io/resume.html","PDF document · contact blurred"],["ACP-120 study plan.txt","doc","notes","Text document"],["Jira admin cheatsheet.txt","doc","settings","Text document"]]
}[finderSide]||[];
content.innerHTML='<table class="listview files-list"><tr><th>Name</th><th>Date Modified</th><th>Kind</th></tr>'+
files.map(function(f){
return '<tr class="row" data-open="'+f[2]+'"><td><span class="fname">'+appIcon(f[1],20)+'<span class="fname-text">'+esc(f[0])+"</span>"+
'</span></td><td class="dim">28 Dec 2026</td><td class="dim">'+esc(f[3])+"</td></tr>";
}).join("")+"</table>";
preview.style.display="none";
status.textContent=files.length+" items";
}
$$("#finder-content [data-tool]").forEach(function(el){
el.addEventListener("click",function(){finderSel=el.dataset.tool;if(isTouch())openTool(el.dataset.tool);else renderFinder()});
el.addEventListener("dblclick",function(){openTool(el.dataset.tool)});
});
$$("#finder-content [data-live]").forEach(function(el){
el.addEventListener("click",function(e){e.stopPropagation()});
el.addEventListener("dblclick",function(e){e.stopPropagation()});
});
$$("#finder-content [data-open]").forEach(function(el){
el.addEventListener("click",function(){if(el.dataset.open.indexOf("http")===0)window.open(el.dataset.open,"_blank","noopener");else openWin(el.dataset.open)});
});
var openBtn=$("#finder-preview [data-tool-open]");
if(openBtn)openBtn.addEventListener("click",function(){openTool(openBtn.dataset.toolOpen)});
}
$$("#finder-sidebar [data-fside]").forEach(function(r){
r.addEventListener("click",function(){finderSide=r.dataset.fside;renderFinder()});
});
$$("[data-fview]").forEach(function(b){
b.addEventListener("click",function(){
finderView=b.dataset.fview;
$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x===b)});
renderFinder();
});
});
$("#finder-search").addEventListener("input",function(e){finderQuery=e.target.value;if(finderQuery)finderSide="tools";renderFinder()});
function openTool(id){
var t=TOOLS_BY_ID[id];if(!t)return;
currentToolId=id;
setTitle("tool",t.name);
WIN_BY_ID.tool.app=t.name;
$("#tool-detail-page").innerHTML=
(t.shot?'<div class="hero" style="height:auto"><img width="1024" height="640" loading="lazy" decoding="async" src="'+t.shot+'" srcset="'+shotSrcset(t.shot)+'" sizes="(max-width:760px)92vw,820px" alt="'+esc(t.name)+' screenshot" style="height:auto"></div>'
:'<div class="hero" style="background:linear-gradient(145deg,'+t.grad[0]+","+t.grad[1]+');height:190px">'+appIcon(t.icon,104)+"</div>")+
"<h2>"+esc(t.name)+'</h2><div class="when">'+esc(t.kind)+(t.featured?" · Featured":"")+" · "+esc(t.status)+"</div>"+
"<p>"+esc(t.desc)+"</p>"+
'<p class="btnrow">'+liveLinkHTML(t,"btn")+repoLinkHTML(t)+'<button class="btn secondary" data-open="finder">Back to Applications</button></p>'+
'<div class="group">'+t.meta.map(function(m){
return '<div class="grow"><div class="gmain"><b>'+esc(m[0])+"</b></div><span class=\"value-pill\">"+esc(m[1])+"</span></div>";
}).join("")+"</div>";
$("#win-tool .statusbar").textContent=t.status;
var back=$("#tool-detail-page [data-open]");
if(back)back.addEventListener("click",function(){openWin("finder")});
openWin("tool");
}
renderFinder();
var noteSel="mits";
function renderNotes(){
$("#note-list").innerHTML=CHAPTERS.map(function(c){
return '<button class="note-item'+(c.id===noteSel?" on":"")+'" data-note="'+c.id+'"><b>'+esc(c.title)+"</b><span>"+esc(c.preview)+"</span></button>";
}).join("");
var c=CHAPTERS.filter(function(x){return x.id===noteSel})[0];
$("#note-page").innerHTML='<div class="note-date">'+esc(c.when)+"</div><h2>"+esc(c.title)+'</h2><div class="when">'+esc(c.when)+"</div>"+c.body;
$("#notes-status").textContent=CHAPTERS.length+" notes";
$$("#note-list [data-note]").forEach(function(b){
b.addEventListener("click",function(){noteSel=b.dataset.note;renderNotes()});
});
}
renderNotes();
var settingsSel="certs";
function renderSettings(){
var q=($("#settings-search").value||"").toLowerCase();
$("#settings-list").innerHTML=SETTINGS.filter(function(s){return!q||s.name.toLowerCase().indexOf(q)>-1}).map(function(s){
return '<button class="side-row'+(s.id===settingsSel?" on":"")+'" data-setting="'+s.id+'">'+
'<span class="set-icon" style="background:'+s.color+'">'+glyph(s.icon,15,1.9)+'</span><span class="side-label">'+esc(s.name)+"</span></button>";
}).join("");
var s=SETTINGS.filter(function(x){return x.id===settingsSel})[0]||SETTINGS[0];
setTitle("settings",s.name);
$("#settings-pane").innerHTML="<h2>"+esc(s.name)+'</h2><div class="sub">'+esc(s.sub)+"</div>"+
'<div class="group">'+s.rows.map(function(r){
var control=r[2]==="toggle"
?'<button class="toggle'+(r[3]?" on":"")+'" role="switch" aria-checked="'+!!r[3]+'" aria-label="'+esc(r[0])+'"><i></i></button>'
:r[2]==="button"
?'<button class="btn secondary" data-setting-action="'+esc(r[3])+'">'+esc(r[3])+"</button>"
:'<span class="value-pill">'+esc(r[3])+"</span>";
return '<div class="grow"><div class="gmain"><b>'+esc(r[0])+"</b><span>"+esc(r[1])+"</span></div>"+control+"</div>";
}).join("")+"</div>";
$$("#settings-list [data-setting]").forEach(function(b){
b.addEventListener("click",function(){settingsSel=b.dataset.setting;renderSettings()});
});
$$("#settings-pane [data-setting-action]").forEach(function(b){
b.addEventListener("click",function(){
if(b.dataset.settingAction==="Reset")resetPrefs();
else if(b.dataset.settingAction==="Lock")lockScreen();
});
});
$$("#settings-pane .toggle").forEach(function(t){
t.addEventListener("click",function(){
t.classList.toggle("on");
t.setAttribute("aria-checked",t.classList.contains("on"));
});
});
}
$("#settings-search").addEventListener("input",renderSettings);
renderSettings();
var photoSel=null;
function renderPhotos(){
var content=$("#photos-content");
$$("#win-photos .side-row").forEach(function(r){
r.classList.toggle("on",(r.dataset.photo||null)===photoSel||(!photoSel&&r.hasAttribute("data-photo-home")));
});
$("#photos-back").disabled=!photoSel;
if(!photoSel){
setTitle("photos","Library");
content.innerHTML='<div class="photo-grid">'+PHOTOS.map(function(p){
var inner=p.img?'<img loading="lazy" decoding="async" src="'+thumbOf(p.img,"-480")+'" srcset="'+photoSrcset(p.img)+'" sizes="(max-width:760px)33vw,220px" alt="'+esc(p.alt||p.title)+(p.credit?" — "+esc(p.credit):"")+'">'
:'<span class="scene" style="background:'+p.bg+'">'+glyph(p.glyph,54,1.35)+"</span>";
return '<button class="photo-tile" data-photo-open="'+p.id+'" aria-label="'+esc(p.title)+'">'+inner+'<span class="cap">'+esc(p.title)+(p.credit?'<small>'+esc(p.credit)+"</small>":"")+"</span></button>";
}).join("")+"</div>";
$("#photos-status").textContent=PHOTOS.length+" items";
$$("#photos-content [data-photo-open]").forEach(function(b){
b.addEventListener("click",function(){photoSel=b.dataset.photoOpen;renderPhotos()});
});
}else{
var p=PHOTOS.filter(function(x){return x.id===photoSel})[0];
setTitle("photos",p.title);
content.innerHTML='<div class="photo-detail">'+
(p.img?'<div class="hero"><img loading="lazy" decoding="async" src="'+p.img+'" srcset="'+photoSrcset(p.img)+'" sizes="(max-width:760px)92vw,760px" alt="'+esc(p.alt||p.title)+(p.credit?" — "+esc(p.credit):"")+'"></div>'+(p.credit?'<div class="photo-credit">'+esc(p.credit)+"</div>":"")
:'<div class="hero" style="background:'+p.bg+'">'+glyph(p.glyph,84,1.15)+"</div>")+
"<h2>"+esc(p.title)+'</h2><div class="when">'+esc(p.when)+"</div>"+p.body+"</div>";
$("#photos-status").textContent=p.when;
}
}
$$("#win-photos [data-photo]").forEach(function(r){
r.addEventListener("click",function(){photoSel=r.dataset.photo;renderPhotos()});
});
$$("#win-photos [data-photo-home]").forEach(function(r){
r.addEventListener("click",function(){photoSel=null;renderPhotos()});
});
$("#photos-back").addEventListener("click",function(){photoSel=null;renderPhotos()});
renderPhotos();
var PLAYLISTS={
beats:{title:"beats + old school",sub:"Making beats,then studying the masters. Some nights in that order,some nights reversed.",art:"linear-gradient(145deg,#2b0714,#a4133c 55%,#fa2d48)",
tracks:[
["Loop until it knocks","Making beats · drums first,ego second",88,55],
["Old school,drums first","Hip hop rotation · no skips allowed",92,49],
["Study the masters","Then steal like a student",85,58.27],
["Documentary score energy","Real people,real mess",80,43.65]]},
underground:{title:"SoundCloud underground",sub:"Rappers with 400 plays and more hunger than the charts. Digging,not scrolling.",art:"linear-gradient(145deg,#101010,#3a3a3c 55%,#8e8e93)",
tracks:[
["400 plays,all hunger","SoundCloud digging",90,51.91],
["No label,no problem","Underground rotation",94,55],
["Rent-is-due energy","Verses over everything",87,46.25],
["Found it before the algorithm","Backlog refinement,better drums",83,49]]},
loops:{title:"loop folder(mine)",sub:"Unfinished on purpose. A loop is done when it knocks,not when it's long.",art:"linear-gradient(145deg,#17082e,#6441a5 55%,#bf5af2)",
tracks:[
["loop_07_final_FINAL","Mine · the name is a lie,there are more",88,55],
["Knock test","If the head doesn't move,delete it",91,58.27],
["1am in Dombivli","Neighbours have been notified",84,43.65],
["Standup at 10,loop at 9:58","Priorities",89,51.91]]}
};
var curPlaylist="beats",curTrackIdx=0,playing=false;
var actx=null,masterGain=null,noiseBuf=null,seqTimer=0,seqStep=0,nextNoteTime=0;
function curTrack(){return PLAYLISTS[curPlaylist].tracks[curTrackIdx]}
function ensureAudio(){
if(!actx){
var AC=window.AudioContext||window.webkitAudioContext;
if(!AC)return false;
actx=new AC();
masterGain=actx.createGain();masterGain.gain.value=.4;masterGain.connect(actx.destination);
noiseBuf=actx.createBuffer(1,actx.sampleRate*.5,actx.sampleRate);
var d=noiseBuf.getChannelData(0);
for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
if(actx.state==="suspended")actx.resume();
return true;
}
function kick(t){var o=actx.createOscillator(),g=actx.createGain();o.type="sine";
o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(44,t+.22);
g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.26);
o.connect(g);g.connect(masterGain);o.start(t);o.stop(t+.28)}
function snare(t){var src=actx.createBufferSource();src.buffer=noiseBuf;
var f=actx.createBiquadFilter();f.type="bandpass";f.frequency.value=1900;f.Q.value=.8;
var g=actx.createGain();g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);
src.connect(f);f.connect(g);g.connect(masterGain);src.start(t);src.stop(t+.2)}
function hat(t,open,vol){var src=actx.createBufferSource();src.buffer=noiseBuf;
var f=actx.createBiquadFilter();f.type="highpass";f.frequency.value=7200;
var g=actx.createGain();var dur=open?.2:.045;
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
src.connect(f);f.connect(g);g.connect(masterGain);src.start(t);src.stop(t+dur+.02)}
function bass(t,freq){var o=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();
o.type="triangle";o.frequency.value=freq;f.type="lowpass";f.frequency.value=520;
g.gain.setValueAtTime(.38,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);
o.connect(f);f.connect(g);g.connect(masterGain);o.start(t);o.stop(t+.36)}
function scheduleStep(step,t){
var tr=curTrack(),root=tr[3];
if(step===0||step===7||step===10)kick(t);
if(step===4||step===12)snare(t);
if(step%2===0)hat(t,step===14,step%4===0?.16:.11);else if(step===15)hat(t,false,.05);
if(step===0||step===10)bass(t,root);
if(step===14)bass(t,root*1.189);
if(step===3&&curPlaylist==="loops")bass(t,root*1.5);
}
function scheduler(){
var spb=60/curTrack()[2]/4;
while(nextNoteTime<actx.currentTime+.14){
scheduleStep(seqStep,nextNoteTime);
nextNoteTime+=spb;seqStep=(seqStep+1)%16;
}
}
function setPlaying(on){
if(on){
if(!ensureAudio()){toast("Audio is blocked here — the playlist still reads well.");return}
playing=true;seqStep=0;nextNoteTime=actx.currentTime+.06;
clearInterval(seqTimer);seqTimer=setInterval(scheduler,27);scheduler();
}else{
playing=false;clearInterval(seqTimer);
}
renderMusic();
}
function stopMusic(){if(playing){playing=false;clearInterval(seqTimer);renderMusic()}}
function renderMusic(){updateMusicWidgets();
var pl=PLAYLISTS[curPlaylist],tr=curTrack();
setTitle("music",pl.title);
$$("#win-music [data-playlist]").forEach(function(r){r.classList.toggle("on",r.dataset.playlist===curPlaylist)});
$("#music-content").innerHTML=
'<div class="music-head"><div class="music-art" style="background:'+pl.art+'">'+glyph("music",58,1.5)+"</div>"+
'<div><div class="kick">Playlist</div><h2>'+esc(pl.title)+"</h2><p>"+esc(pl.sub)+"</p>"+
'<div class="music-actions"><button class="play-btn" id="music-play" aria-label="'+(playing?"Pause":"Play")+'">'+glyph(playing?"pause":"play",20)+"</button>"+
"<span style=\"font-size:12.5px;color:var(--text2)\">"+pl.tracks.length+" loops · generated live,no samples harmed</span></div></div></div>"+
'<div class="tracks'+(playing?" playing":"")+'">'+pl.tracks.map(function(t,i){
return '<button class="track'+(i===curTrackIdx?" on":"")+'" data-track="'+i+'"><span class="no">'+(i+1)+'</span>'+
'<span class="tm"><b>'+esc(t[0])+"</b><span>"+esc(t[1])+"</span></span>"+
(i===curTrackIdx?'<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>':"")+
'<span class="bpm">'+t[2]+" BPM</span></button>";
}).join("")+"</div>"+
'<div class="nowbar"><button class="play-btn" id="music-play2" style="width:34px;height:34px" aria-label="'+(playing?"Pause":"Play")+'">'+glyph(playing?"pause":"play",16)+"</button>"+
"<b>"+esc(tr[0])+"</b><span>"+(playing?"looping":"paused")+" · "+tr[2]+" BPM</span></div>";
$("#music-status").textContent=(playing?"Now looping:":"Paused:")+tr[0]+" · "+pl.title;
function toggle(){setPlaying(!playing)}
$("#music-play").addEventListener("click",toggle);
$("#music-play2").addEventListener("click",toggle);
$$("#music-content [data-track]").forEach(function(b){
b.addEventListener("click",function(){
var i=+b.dataset.track;
if(i===curTrackIdx){setPlaying(!playing);return}
curTrackIdx=i;seqStep=0;
if(playing&&actx)nextNoteTime=Math.max(nextNoteTime,actx.currentTime+.03);
if(!playing){setPlaying(true);return}
renderMusic();
});
});
}
$$("#win-music [data-playlist]").forEach(function(r){
r.addEventListener("click",function(){
if(curPlaylist!==r.dataset.playlist){curPlaylist=r.dataset.playlist;curTrackIdx=0;seqStep=0}
renderMusic();
});
});
renderMusic();
var CHANNELS=[
{id:"max",name:"PlaqueBoyMax",init:"P",color:"#9146ff",grad:"linear-gradient(140deg,#17082e,#6441a5 58%,#9146ff)",
line:"Chaos,but make it a format.",
copy:"The main event in my rotation. Unpredictable in a way no sprint plan survives — and somehow that\u2019s the format working as intended."},
{id:"faze",name:"FaZe",init:"F",color:"#e91916",grad:"linear-gradient(140deg,#1c0505,#7a0d0d 58%,#e91916)",
line:"The crew-energy blueprint.",
copy:"Crew energy at scale — a group that turned hanging out into a content engine. My squads could learn things here. They will not be told which things."},
{id:"amp",name:"AMP",init:"A",color:"#0e9594",grad:"linear-gradient(140deg,#04211f,#0b5f5e 58%,#0e9594)",
line:"Group chemistry as content.",
copy:"Everyone has a role,nobody reads the agenda,it ships anyway. Familiar,honestly. The retro would be incredible."},
{id:"core",name:"CORE",init:"C",color:"#d97706",grad:"linear-gradient(140deg,#211203,#8a4d08 58%,#d97706)",
line:"In the rotation,staying there.",
copy:"The following list is short on purpose — same rule as a backlog:if everything is priority,nothing is."}
];
var channelSel="max";
function renderTwitch(){
var c=CHANNELS.filter(function(x){return x.id===channelSel})[0];
$("#tw-side-list").innerHTML=CHANNELS.map(function(x){
return '<button class="side-row'+(x.id===channelSel?" on":"")+'" data-channel="'+x.id+'">'+
'<span class="sic"><span style="width:20px;height:20px;border-radius:50%;background:'+x.color+';color:#fff;display:grid;place-items:center;font-size:11px;font-weight:700">'+x.init+"</span></span>"+
'<span class="side-label">'+esc(x.name)+"</span></button>";
}).join("");
$("#tw-main").innerHTML=
'<div class="tw-player" style="background:'+c.grad+'"><span class="big" aria-hidden="true">'+c.init+"</span>"+
'<button class="tw-play" id="tw-play" aria-label="About this channel">'+glyph("play",26)+"</button>"+
'<div class="tw-meta"><span class="follow-pill">Following</span><b>'+esc(c.name)+"</b><span>"+esc(c.line)+"</span></div></div>"+
'<p class="tw-copy">'+esc(c.copy)+"</p>"+
'<p class="tw-copy">I watch<b>PlaqueBoyMax,FaZe,AMP and CORE</b>the way other people watch sport. Chat moves faster than any standup I\u2019ve run and the content still ships daily. There\u2019s a delivery lesson in there — I choose to ignore it at 1am.</p>'+
'<div class="tw-grid">'+CHANNELS.map(function(x){
return '<button class="tw-card'+(x.id===channelSel?" on":"")+'" data-channel="'+x.id+'">'+
'<span class="face" style="background:'+x.color+'">'+x.init+"</span><b>"+esc(x.name)+"</b><span>"+esc(x.line)+"</span></button>";
}).join("")+"</div>";
$$("#win-twitch [data-channel]").forEach(function(b){
b.addEventListener("click",function(){channelSel=b.dataset.channel;renderTwitch()});
});
$("#tw-play").addEventListener("click",function(){
toast("No fake stream here — this is the following list. The real thing lives on Twitch.");
});
}
renderTwitch();
var MSGS={
john:{name:"John Waterhouse",role:"Head of Development,Mutual Vision · Feb 2026",color:"#0a84ff",initials:"JW",
text:"He brought a deep,practical understanding of agile that is genuinely rare. He assessed each team's maturity,clearly presenting where they were and how he'd support them,then executed on his plan."},
jamie:{name:"Jamie Kirk",role:"Lead Product Manager,Singlify · Mar 2026",color:"#bf5af2",initials:"JK",
text:"He facilitated Scrum events in a way that kept them focused and engaging,brought real clarity through strong documentation and stakeholder communication… the best Scrum Master I've worked with."}
};
function renderMsg(id){
var m=MSGS[id];
$$("#win-messages [data-msg]").forEach(function(b){b.classList.toggle("on",b.dataset.msg===id)});
$("#msg-thread").innerHTML=
'<div class="msg-who"><div class="face" style="background:'+m.color+'">'+m.initials+"</div><b>"+esc(m.name)+"</b><span>"+esc(m.role)+"</span></div>"+
'<div class="msg-meta">iMessage · quoted exactly</div>'+
'<div class="bubble">'+esc(m.text)+"</div>";
}
$$("#win-messages [data-msg]").forEach(function(b){
b.addEventListener("click",function(){renderMsg(b.dataset.msg)});
});
renderMsg("john");
var trashFull=true;
function renderTrash(){
$("#trash-content").innerHTML=trashFull
?'<table class="listview trash-list"><tr><th>Name</th><th>Kind</th><th>Size</th></tr>'+
TRASH_ITEMS.map(function(t,i){
return '<tr class="row" data-trash="'+i+'" tabindex="0"><td><span class="fname">'+appIcon("doc",20)+'<span class="fname-text">'+esc(t[0])+"</span>"+'</span></td><td class="dim">'+esc(t[1])+'</td><td class="size">'+esc(t[2])+"</td></tr>";
}).join("")+"</table>"
:'<div class="spot-empty" style="padding-top:70px">Trash is empty.<br><span style="font-size:12.5px">Unlike my backlog,which I keep ruthlessly prioritised.</span></div>';
$("#trash-status").textContent=trashFull?TRASH_ITEMS.length+" items · click one,go on":"0 items";
$$("#trash-content [data-trash]").forEach(function(row){
row.addEventListener("click",function(){
var jokes=[
"45 minutes. The standup had one blocker and eleven opinions about it.",
"Recurring,obviously. It even had its own pre-meeting.",
"\u201CQuick sync\u201D is never quick and rarely a sync.",
"Velocity is a forecasting tool,not a report card. Burned with intent.",
"We did not,in fact,fix it in the retro."
];
toast(jokes[+row.dataset.trash]||"Gone for a reason.");
foundEgg("trash");
});
});
$("#trash-empty").textContent=trashFull?"Empty":"Put Back";
}
$("#trash-empty").addEventListener("click",function(){trashFull=!trashFull;renderTrash()});
renderTrash();
var EMAIL="balajinia@gmail.com";
function copyEmail(){
function done(){toast(EMAIL+" copied. Go on,say hi.")}
function fallback(){
var ta=document.createElement("textarea");
ta.value=EMAIL;ta.style.position="fixed";ta.style.opacity="0";
document.body.appendChild(ta);ta.select();
try{document.execCommand("copy");done()}catch(e){toast("Copy failed — the address is "+EMAIL)}
document.body.removeChild(ta);
}
if(navigator.clipboard&&navigator.clipboard.writeText){
navigator.clipboard.writeText(EMAIL).then(done,fallback);
}else fallback();
}
$$("[data-copy-email]").forEach(function(b){b.addEventListener("click",copyEmail)});
$("#mail-send").addEventListener("click",function(){
var subj=($("#mail-subject").value||"Say hi — Balaji Palani").trim();
var body="Hi Balaji,\n\n";
$("#mail-status").textContent="Opening your mail app — "+EMAIL;
toast("Opening your mail app. "+EMAIL+" is filled in.");
var a=document.createElement("a");
a.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
document.body.appendChild(a);a.click();document.body.removeChild(a);
});
var termStarted=false;
function termPrint(html){
var out=$("#term-out");
out.innerHTML+=html+"\n";
var body=$("#term-body");body.scrollTop=body.scrollHeight;
}
function termPromptEcho(cmd){
termPrint('<span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>% '+esc(cmd));
}
var TERM_INTRO=[
["whoami","balaji_palani — senior scrum master & agile delivery lead,ex-react/aws dev"],
["uptime","7.5+ years in IT · 4.5+ years unblocking squads · load average:calm"],
["ls Applications | wc -l","11"],
["cat now.txt","building tools · jira admin → ACP-120 · agile coach ropes"],
["echo $STATUS",'<span class="ok">available immediately — 0 days notice</span>']
];
function startTerminal(){
var input=$("#term-input");
setTimeout(function(){if(!isTouch())input.focus()},60);
if(termStarted)return;
termStarted=true;
termPrint('<span class="dim">Last login:'+new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())+" IST on ttys000</span>");
var reduced=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
if(reduced){
TERM_INTRO.forEach(function(pair){termPromptEcho(pair[0]);termPrint(pair[1])});
termPrint('<span class="dim">Type "help" for commands.</span>');
return;
}
var i=0;
(function next(){
if(i>=TERM_INTRO.length){termPrint('<span class="dim">Type "help" for commands.</span>');return}
var pair=TERM_INTRO[i++],typed=0;
var line=document.createElement("div");
line.innerHTML='<span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>%<span class="typing"></span>';
$("#term-out").appendChild(line);
var span=line.querySelector(".typing");
var iv=setInterval(function(){
typed++;span.textContent=pair[0].slice(0,typed);
if(typed>=pair[0].length){
clearInterval(iv);
setTimeout(function(){termPrint(pair[1]);next()},190);
}
},30);
})();
}
$("#term-body").addEventListener("click",function(){$("#term-input").focus()});
$("#term-input").addEventListener("keydown",function(e){
if(e.key!=="Enter")return;
var raw=e.target.value.trim();
e.target.value="";
termPromptEcho(raw);
if(!raw)return;
var parts=raw.split(/\s+/),cmd=parts[0].toLowerCase(),arg=parts.slice(1).join(" ").toLowerCase();
var openMap={finder:"finder",files:"finder",tools:"finder",applications:"finder",about:"about",notes:"notes",story:"notes",settings:"settings",skills:"settings",photos:"photos",music:"music",twitch:"twitch",messages:"messages",mail:"mail",trash:"trash",terminal:"terminal",stickies:"stickies"};
if(cmd==="help"){
termPrint("Commands:about · tools · skills · story · contact · email · offduty · whoami · date · open &lt;app&gt;· clear");
termPrint('<span class="dim">Apps:finder,about,notes,stickies,settings,photos,music,twitch,messages,mail,trash</span>');
}else if(cmd==="about"||cmd==="whoami"){
termPrint("Balaji Palani — Senior Scrum Master & Agile Delivery Lead,Mumbai.");
termPrint("7.5+ years in IT,4.5+ as Scrum Master. CSM® · SAFe® 6 SSM. Ex-React/AWS.");
termPrint("Predictability 68% → 88%+ · impediments −40% · 3 squads / 25+ engineers.");
}else if(cmd==="tools"||cmd==="ls"){
TOOLS.forEach(function(t){termPrint(" "+esc(t.name)+" — "+esc(t.kind)+(t.live?' ·<a href="'+t.live+'" target="_blank" rel="noopener">'+t.live.replace("https://","")+"</a>":""))});
termPrint('<span class="dim">11 tools,all 11 live. Opening Applications…</span>');
setTimeout(function(){openWin("finder")},450);
}else if(cmd==="skills"){
termPrint("CSM® · SAFe® 6 SSM · flow metrics & WIP limits · Jira admin(ACP-120 track)");
termPrint("Confluence · Miro · FigJam · Azure DevOps · Power BI · React · AWS");
}else if(cmd==="story"){
termPrint("MITS Global(UK BFSI)→ Verizon ART → CDP360 → Azure Soft. Opening Notes…");
setTimeout(function(){openWin("notes")},450);
}else if(cmd==="contact"){
termPrint("Email:balajinia@gmail.com");
termPrint("LinkedIn:https://www.linkedin.com/in/balajipalani92");
termPrint("GitHub:https://github.com/layyzee");
termPrint("Live site:https://layyzee.github.io/ · Mumbai · 0 days' notice");
}else if(cmd==="email"){
termPrint("balajinia@gmail.com — copying it for you.");
copyEmail();
}else if(cmd==="offduty"||cmd==="off-duty"){
termPrint("vibe coding · PS5 + BGMI · movies,all kinds · documentaries · making beats");
termPrint("old-school hip hop · SoundCloud underground · Twitch:PlaqueBoyMax,FaZe,AMP,CORE");
termPrint('<span class="dim">Opening Photos — the off-duty shelf…</span>');
setTimeout(function(){openWin("photos")},450);
}else if(cmd==="date"){
termPrint(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())+" IST");
}else if(cmd==="clear"){
$("#term-out").innerHTML="";
}else if(cmd==="open"){
if(openMap[arg]){termPrint("Opening "+arg+"…");setTimeout(function(){openWin(openMap[arg])},350)}
else termPrint("open:no such app:"+esc(arg||"(nothing)")+' — try "help"');
}else if(cmd==="sticky"||cmd==="stickies"||cmd==="board"){
termPrint("The board lives on. Opening Stickies…");
foundEgg("terminal");
setTimeout(function(){openWin("stickies")},400);
}else if(cmd==="eggs"){
termPrint("Eggs found:"+eggsFound.size+" of 4. Hints live on a yellow sticky,in the Trash,in a hidden file,and in an old cheat code.");
}else if(cmd==="sudo"){
termPrint("balaji is not in the sudoers file. This incident will be raised in the retro.");
}else if(cmd==="exit"){
termPrint("logout");setTimeout(function(){closeWin("terminal")},400);
}else{
termPrint("zsh:command not found:"+esc(cmd)+' — try "help"');
}
var body=$("#term-body");body.scrollTop=body.scrollHeight;
});
var WALLPAPERS=[{id:"silk",name:"Silk"},{id:"aurora",name:"Aurora"},{id:"original",name:"Original"}];
var wpIndex=0;
function applyWallpaper(){
document.body.classList.remove("wp-aurora","wp-original");
if(wpIndex>0)document.body.classList.add("wp-"+WALLPAPERS[wpIndex].id);
}
function changeWallpaper(){
wpIndex=(wpIndex+1)%WALLPAPERS.length;
applyWallpaper();
savePrefs();
toast("Wallpaper: "+WALLPAPERS[wpIndex].name);
}
function toggleDark(force){
var on=typeof force==="boolean"?force:!document.body.classList.contains("dark");
document.body.classList.toggle("dark",on);
var tile=$('[data-cc="dark"]');
if(tile){tile.classList.toggle("on",on);tile.querySelector("span span").textContent=on?"On":"Off"}
savePrefs();
}
var ACTIONS={
about:function(){openWin("about")},
settings:function(){openWin("settings")},
launchpad:function(){toggleLaunchpad(true)},
sleep:function(){hideMenus();lockScreen()},
mission:function(){hideMenus();toggleMission(true)},
restart:function(){hideMenus();boot(true)},
newfinder:function(){finderSide="tools";renderFinder();openWin("finder")},
close:function(){if(activeId)closeWin(activeId)},
hide:function(){if(activeId)minimiseWin(activeId)},
quit:function(){if(activeId)closeWin(activeId)},
sayhi:function(){openWin("mail")},
viewgrid:function(){finderView="grid";$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x.dataset.fview==="grid")});renderFinder();openWin("finder")},
viewlist:function(){finderView="list";$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x.dataset.fview==="list")});renderFinder();openWin("finder")},
wallpaper:changeWallpaper,
dark:function(){toggleDark()},
fullscreen:function(){if(activeId)zoomWin(activeId)},
goabout:function(){openWin("about")},
gotools:function(){finderSide="tools";renderFinder();openWin("finder")},
gostory:function(){openWin("notes")},
gooff:function(){openWin("photos")},
gokind:function(){openWin("messages")},
gohome:function(){finderSide="home";renderFinder();openWin("finder")},
minimise:function(){if(activeId)minimiseWin(activeId)},
zoom:function(){if(activeId)zoomWin(activeId)},
bringall:function(){
var i=0;
WINDOWS.forEach(function(w){
if(winState[w.id].open&&!winState[w.id].min&&!isTouch()){
w.el.classList.remove("maxed");winState[w.id].maxed=false;
w.el.style.left=(110+i*42)+"px";w.el.style.top=(26+i*32)+"px";i++;
clampWin(w);focusWin(w.id);
}
});
},
website:function(){window.open("https://layyzee.github.io/","_blank","noopener")},
shortcuts:function(){toggleSpotlight(true)}
};
function menuItems(name){
var app=activeId?WIN_BY_ID[activeId].app:"Finder";
if(name==="apple")return[
["About This Balaji","","about"],["-"],["System Settings…","","settings"],["Launchpad","","launchpad"],["-"],
["Sleep","","sleep"],["Restart…","","restart"],["Lock Screen","⌃⌘Q","sleep"]];
if(name==="app")return[
["About "+app,"","about"],["-"],["Hide "+app,"⌘H","hide"],["Quit "+app,"⌘Q","quit"]];
if(name==="file")return[
["New Finder Window","⌘N","newfinder"],["Open Applications","","gotools"],["-"],
["Close Window","⌘W","close"],["-"],["Say Hi to Balaji","","sayhi"]];
if(name==="edit")return[
["Undo","⌘Z","",true],["Redo","⇧⌘Z","",true],["-"],
["Cut","⌘X","",true],["Copy","⌘C","",true],["Paste","⌘V","",true],["-"],["Select All","⌘A","",true]];
if(name==="view")return[
["as Icons","⌘1","viewgrid"],["as List","⌘2","viewlist"],["-"],
["Mission Control","F3","mission"],["-"],["Change Wallpaper","","wallpaper"],["Dark Mode","","dark"],["-"],
["Enter Full Screen","⌃⌘F","fullscreen"]];
if(name==="go")return[
["About Balaji","","goabout"],["Applications","⇧⌘A","gotools"],["Story","","gostory"],
["Off Duty","","gooff"],["Kind Words","","gokind"],["-"],["Home","⇧⌘H","gohome"]];
if(name==="window"){
var items=[["Minimize","⌘M","minimise"],["Zoom","","zoom"],["Bring All to Front","","bringall"],["-"]];
var open=WINDOWS.filter(function(w){return winState[w.id].open});
if(!open.length)items.push(["No open windows","","",true]);
open.forEach(function(w){items.push([w.title,"","win:"+w.id,false,w.id===activeId])});
return items;
}
if(name==="help")return[
["Say Hi to Balaji","","sayhi"],["layyzee.github.io","","website"],["-"],
["Spotlight Search","⌘K","shortcuts"]];
return[];
}
var openMenu=null;
function hideMenus(){
openMenu=null;
$("#menus").innerHTML="";
$$("#menubar .mitem").forEach(function(b){b.classList.remove("open")});
}
function showMenu(btn){
var name=btn.dataset.menu;
if(openMenu===name){hideMenus();return}
hideMenus();hideCC();
openMenu=name;
btn.classList.add("open");
var dd=document.createElement("div");
dd.className="dropdown show";
dd.style.left=Math.max(6,btn.getBoundingClientRect().left-4)+"px";
dd.innerHTML=menuItems(name).map(function(item){
if(item[0]==="-")return "<hr>";
return '<button data-menu-act="'+(item[2]||"")+'"'+(item[3]?" disabled":"")+'>'+
'<span>'+(item[4]?'<span class="check">✓</span>':"")+esc(item[0])+'</span>'+
(item[1]?'<span class="sc">'+item[1]+"</span>":"")+"</button>";
}).join("");
$("#menus").appendChild(dd);
$$("button[data-menu-act]",dd).forEach(function(b){
b.addEventListener("click",function(){
var act=b.dataset.menuAct;
hideMenus();
if(!act)return;
if(act.indexOf("win:")===0){openWin(act.slice(4));return}
if(ACTIONS[act])ACTIONS[act]();
});
});
}
$$("#menubar .mitem").forEach(function(btn){
btn.addEventListener("click",function(e){e.stopPropagation();showMenu(btn)});
btn.addEventListener("pointerenter",function(){if(openMenu&&openMenu!==btn.dataset.menu)showMenu(btn)});
});
var ccEl=$("#controlcentre");
function hideCC(){ccEl.classList.remove("show")}
function toggleCC(){hideMenus();ccEl.classList.toggle("show")}
$("#cc-toggle").addEventListener("click",function(e){e.stopPropagation();toggleCC()});
$("#cc-battery").addEventListener("click",function(e){e.stopPropagation();toggleCC()});
$("#cc-wifi").addEventListener("click",function(e){e.stopPropagation();toggleCC()});
$$("[data-cc]").forEach(function(tile){
var dot=tile.querySelector(".dot");
var icons={wifi:"wifi",bt:"bt",focus:"moon",dark:"moon"};
dot.innerHTML=glyph(tile.dataset.cc==="dark"?"sliders":icons[tile.dataset.cc],17,1.9);
tile.addEventListener("click",function(){
if(tile.dataset.cc==="dark"){toggleDark();return}
tile.classList.toggle("on");
var label=tile.querySelector("span span");
if(tile.dataset.cc==="wifi")label.textContent=tile.classList.contains("on")?"Dombivli-5G":"Off";
else label.textContent=tile.classList.contains("on")?"On":"Off";
});
});
$("#cc-bright").addEventListener("input",function(e){
var v=+e.target.value;
$("#cc-bright-val").textContent=v+"%";
$("#wallpaper").style.filter="brightness("+(v/100)+")";
});
function lockScreen(){
hideMenus();hideCC();toggleMission(false);toggleLaunchpad(false);toggleSpotlight(false);
updateLockClock();$("#sleep").classList.add("on");
}
function unlockScreen(){$("#sleep").classList.remove("on")}
function updateLockClock(){
var now=new Date();
$("#lock-date").textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"long",day:"numeric",month:"long"}).format(now);
$("#lock-clock").textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(now).replace(/\s?[AaPp][Mm]\s*$/,"");
}
$("#sleep").addEventListener("click",unlockScreen);
var ctxEl=$("#ctxmenu"),folderCount=0;
function hideCtx(){ctxEl.classList.remove("show")}
stage.addEventListener("contextmenu",function(e){
if(e.target.closest(".win")||isTouch())return;
e.preventDefault();
hideMenus();hideCC();
ctxEl.innerHTML=
'<button data-ctx="folder">New Folder</button><hr>'+
'<button data-ctx="wallpaper">Change Wallpaper…</button>'+
'<button data-ctx="dark">Toggle Dark Mode</button><hr>'+
'<button data-ctx="spotlight">Spotlight Search</button>'+
'<button data-ctx="about">About This Balaji</button>';
ctxEl.classList.add("show");
ctxEl.style.left=Math.min(e.clientX,window.innerWidth-246)+"px";
ctxEl.style.top=Math.min(e.clientY,window.innerHeight-230)+"px";
$$("[data-ctx]",ctxEl).forEach(function(b){
b.addEventListener("click",function(){
hideCtx();
var act=b.dataset.ctx;
if(act==="wallpaper")changeWallpaper();
else if(act==="dark")toggleDark();
else if(act==="spotlight")toggleSpotlight(true);
else if(act==="about")openWin("about");
else if(act==="folder"){
folderCount++;
var f=document.createElement("button");
f.className="dicon";
f.innerHTML=appIcon("folder",62)+"<span>untitled folder"+(folderCount>1?" "+folderCount:"")+"</span>";
f.addEventListener("click",function(){$$(".dicon").forEach(function(x){x.classList.remove("sel")});f.classList.add("sel")});
f.addEventListener("dblclick",function(){openWin("finder")});
deskEl.appendChild(f);
}
});
});
});
document.addEventListener("click",function(e){
if(!e.target.closest("#menubar")&&!e.target.closest("#menus"))hideMenus();
if(!e.target.closest("#controlcentre")&&!e.target.closest("#menubar"))hideCC();
if(!e.target.closest("#ctxmenu"))hideCtx();
if(!e.target.closest(".dicon"))$$(".dicon").forEach(function(x){x.classList.remove("sel")});
});
var SPOT_INDEX=[];
WINDOWS.filter(function(w){return w.id!=="tool"}).forEach(function(w){
SPOT_INDEX.push({cat:"Applications",name:w.label,sub:w.app+" — "+w.title,icon:w.icon,act:function(){openWin(w.id)}});
});
TOOLS.forEach(function(t){
SPOT_INDEX.push({cat:"Tools(11)",name:t.name,sub:t.kind,icon:t.icon,act:function(){openTool(t.id)}});
if(t.live)SPOT_INDEX.push({cat:"Tools(11)",name:"Open "+t.name+" live app",sub:t.live.replace("https://","")+" — opens in a new tab",icon:t.icon,act:function(){window.open(t.live,"_blank","noopener")}});
});
CHAPTERS.forEach(function(c){
SPOT_INDEX.push({cat:"Story",name:c.title,sub:c.when,icon:"notes",act:function(){noteSel=c.id;renderNotes();openWin("notes")}});
});
SETTINGS.forEach(function(s){
SPOT_INDEX.push({cat:"Skills",name:s.name,sub:s.sub,icon:"settings",act:function(){settingsSel=s.id;renderSettings();openWin("settings")}});
});
PHOTOS.forEach(function(p){
SPOT_INDEX.push({cat:"Off duty",name:p.title,sub:p.when,icon:"photos",act:function(){photoSel=p.id;renderPhotos();openWin("photos")}});
});
SPOT_INDEX.push({cat:"Contact",name:"Email Balaji",sub:"balajinia@gmail.com — copy or send",icon:"mail",act:function(){openWin("mail")}});
SPOT_INDEX.push({cat:"Contact",name:"Copy email address",sub:"balajinia@gmail.com",icon:"mail",act:function(){copyEmail()}});
var spotSel=0,spotResults=[];
function renderSpot(){
var q=$("#spot-input").value.trim().toLowerCase();
spotResults=SPOT_INDEX.filter(function(item){
return!q||(item.name+" "+item.sub+" "+item.cat).toLowerCase().indexOf(q)>-1;
}).slice(0,14);
if(spotSel>=spotResults.length)spotSel=Math.max(0,spotResults.length-1);
var html="",lastCat="";
spotResults.forEach(function(item,i){
if(item.cat!==lastCat){html+='<div class="spot-cat">'+esc(item.cat)+"</div>";lastCat=item.cat}
html+='<button class="spot-row'+(i===spotSel?" sel":"")+'" data-spot="'+i+'">'+appIcon(item.icon,34)+
"<span style=\"min-width:0\"><b>"+esc(item.name)+"</b><span>"+esc(item.sub)+"</span></span></button>";
});
$("#spot-results").innerHTML=html||'<div class="spot-empty">No results</div>';
$$("#spot-results [data-spot]").forEach(function(row){
row.addEventListener("click",function(){pickSpot(+row.dataset.spot)});
row.addEventListener("pointerenter",function(){spotSel=+row.dataset.spot;renderSpot()});
});
}
function pickSpot(i){
var item=spotResults[i];if(!item)return;
toggleSpotlight(false);
item.act();
}
function toggleSpotlight(show){
var el=$("#spotlight");
var on=typeof show==="boolean"?show:!el.classList.contains("show");
el.classList.toggle("show",on);
if(on){
hideMenus();hideCC();hideCtx();
$("#spot-input").value="";spotSel=0;renderSpot();
setTimeout(function(){$("#spot-input").focus()},40);
}
}
$("#spot-btn").addEventListener("click",function(e){e.stopPropagation();toggleSpotlight(true)});
$("#spotlight").addEventListener("click",function(e){if(e.target.id==="spotlight")toggleSpotlight(false)});
$("#spot-input").addEventListener("input",function(){spotSel=0;renderSpot()});
$("#spot-input").addEventListener("keydown",function(e){
if(e.key==="ArrowDown"){e.preventDefault();spotSel=Math.min(spotResults.length-1,spotSel+1);renderSpot()}
else if(e.key==="ArrowUp"){e.preventDefault();spotSel=Math.max(0,spotSel-1);renderSpot()}
else if(e.key==="Enter"){e.preventDefault();pickSpot(spotSel)}
});
function toggleMission(show){
var el=$("#mission");
var on=typeof show==="boolean"?show:!el.classList.contains("show");
if(on&&isMobile()){toast("Mission Control lives on the desktop view.");return}
el.classList.toggle("show",on);
if(on){hideMenus();hideCC();toggleLaunchpad(false);toggleSpotlight(false);dismissRecruiterNote();renderMission()}
}
function renderMission(){
var open=WINDOWS.filter(function(w){return winState[w.id].open&&!winState[w.id].min})
.sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});
var grid=$("#mc-grid");
if(!open.length){grid.innerHTML='<div class="mc-empty">No open windows.<br>Open an app from the Dock,then press F3.</div>';return}
grid.innerHTML="";
open.forEach(function(w){
var card=document.createElement("div");card.className="mc-card";card.setAttribute("role","button");card.tabIndex=0;
card.setAttribute("aria-label","Focus "+w.title);
var cardW=Math.min(420,Math.max(260,Math.floor((window.innerWidth*0.92-52)/Math.min(open.length,3))));
var scale=Math.min(cardW/w.el.offsetWidth,300/w.el.offsetHeight,0.62);
var viewW=Math.round(w.el.offsetWidth*scale),viewH=Math.round(w.el.offsetHeight*scale);
card.style.width=(viewW+2)+"px";
card.innerHTML='<span class="mc-label">'+appIcon(w.icon,20)+"<span>"+esc(w.app+" — "+w.title)+"</span></span>"+
'<span class="mc-view" style="width:'+viewW+"px;height:"+viewH+'px"></span>';
var clone=w.el.cloneNode(true);
clone.removeAttribute("id");
clone.querySelectorAll("[id]").forEach(function(n){n.removeAttribute("id")});
clone.querySelectorAll("iframe").forEach(function(f){f.removeAttribute("src");f.removeAttribute("data-src")});
clone.classList.remove("opening","minimising");
clone.style.setProperty("transform","scale("+scale+")","important");clone.style.setProperty("width",w.el.offsetWidth+"px","important");clone.style.setProperty("height",w.el.offsetHeight+"px","important");clone.style.setProperty("left","0","important");clone.style.setProperty("right","auto","important");clone.style.setProperty("top","0","important");clone.style.setProperty("bottom","auto","important");clone.style.setProperty("margin","0","important");
clone.style.display="flex";
card.querySelector(".mc-view").appendChild(clone);
card.addEventListener("click",function(){toggleMission(false);openWin(w.id)});
card.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleMission(false);openWin(w.id)}});
grid.appendChild(card);
});
}
$("#mission").addEventListener("click",function(e){if(e.target.id==="mission"||e.target.classList.contains("mc-grid")||e.target.classList.contains("mc-head"))toggleMission(false)});
var LP_ITEMS=TOOLS.map(function(t){
return{name:t.name,icon:t.icon,act:function(){openTool(t.id)}};
}).concat([
{name:"About Balaji",icon:"about",act:function(){openWin("about")}},
{name:"Notes",icon:"notes",act:function(){openWin("notes")}},
{name:"Stickies",icon:"stickies",act:function(){openWin("stickies")}},
{name:"Photos",icon:"photos",act:function(){openWin("photos")}},
{name:"Music",icon:"music",act:function(){openWin("music")}},
{name:"Twitch",icon:"twitch",act:function(){openWin("twitch")}},
{name:"Messages",icon:"messages",act:function(){openWin("messages")}},
{name:"System Settings",icon:"settings",act:function(){openWin("settings")}},
{name:"Terminal",icon:"terminal",act:function(){openWin("terminal")}},
{name:"Mail",icon:"mail",act:function(){openWin("mail")}}
]);
function renderLaunchpad(){
var q=$("#lp-input").value.trim().toLowerCase();
var list=LP_ITEMS.filter(function(item){return!q||item.name.toLowerCase().indexOf(q)>-1});
$("#lp-grid").innerHTML=list.map(function(item,i){
return '<button class="lp-item" data-lp="'+LP_ITEMS.indexOf(item)+'">'+appIcon(item.icon,isMobile()?62:(isTablet()?72:76))+"<span>"+esc(item.name)+"</span></button>";
}).join("")||'<div class="spot-empty" style="color:#fff">No results</div>';
$$("#lp-grid [data-lp]").forEach(function(b){
b.addEventListener("click",function(){
toggleLaunchpad(false);
LP_ITEMS[+b.dataset.lp].act();
});
});
}
function toggleLaunchpad(show){
var el=$("#launchpad");
var on=typeof show==="boolean"?show:!el.classList.contains("show");
el.classList.toggle("show",on);
if(on){
hideMenus();hideCC();
$("#lp-input").value="";renderLaunchpad();
setTimeout(function(){if(!isTouch())$("#lp-input").focus()},40);
}
}
$("#launchpad").addEventListener("click",function(e){
if(e.target.id==="launchpad"||e.target.classList.contains("lp-grid"))toggleLaunchpad(false);
});
$("#lp-input").addEventListener("input",renderLaunchpad);
var toastTimer=0;
function toast(msg){
var el=$("#toast");
el.textContent=msg;
el.classList.add("show");
clearTimeout(toastTimer);
toastTimer=setTimeout(function(){el.classList.remove("show")},4200);
}
var eggsFound=new Set();
function foundEgg(id){
if(eggsFound.has(id))return;
eggsFound.add(id);
setTimeout(function(){
toast(eggsFound.size>=4
?"That's all 4 hidden things found. You'd fit right in on my squad — thorough."
:"Hidden thing found("+eggsFound.size+" of 4). There are more.");
},650);
}
document.addEventListener("click",function(e){
var row=e.target.closest?e.target.closest("#finder-content [data-open='stickies']"):null;
if(row&&row.textContent.indexOf(".board-was-here")>-1)foundEgg("hidden-file");
});
(function(){
var sticky=$("#sticky");
var openBtn=sticky.querySelector("[data-open-stickies]");
openBtn.addEventListener("click",function(e){e.stopPropagation();openWin("stickies")});
sticky.addEventListener("pointerdown",function(e){
if(isTouch()||e.target.closest("button"))return;
var r=sticky.getBoundingClientRect(),sr=stage.getBoundingClientRect();
var dx=e.clientX-r.left,dy=e.clientY-r.top;
sticky.style.left=(r.left-sr.left)+"px";
sticky.style.top=(r.top-sr.top)+"px";
sticky.style.bottom="auto";
sticky.style.zIndex=++zTop;
try{sticky.setPointerCapture(e.pointerId)}catch(err){}
function move(ev){
sticky.style.left=Math.min(Math.max(ev.clientX-sr.left-dx,4),sr.width-r.width-4)+"px";
sticky.style.top=Math.min(Math.max(ev.clientY-sr.top-dy,4),Math.max(4,sr.height-r.height-dockReserve()))+"px";
}
function up(){sticky.removeEventListener("pointermove",move);sticky.removeEventListener("pointerup",up)}
sticky.addEventListener("pointermove",move);
sticky.addEventListener("pointerup",up);
});
})();
var konami=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"],konamiAt=0;
document.addEventListener("keydown",function(e){
var k=e.key.toLowerCase();
konamiAt=(k===konami[konamiAt])?konamiAt+1:(k===konami[0]?1:0);
if(konamiAt===konami.length){
konamiAt=0;
foundEgg("konami");
toast("↑↑↓↓←→←→BA — 30 extra lives. Spend them on WIP limits.");
openWin("stickies");
}
});
var hintShown=false;
function showHint(){ if(hintShown)return;hintShown=true; if(isTouch())return;
var hint=$("#hint");
setTimeout(function(){hint.classList.add("show")},350);
setTimeout(function(){hint.classList.remove("show")},isMobile()?6500:9000);
}
$("#hint-ok").addEventListener("click",function(){$("#hint").classList.remove("show")});
var hashSyncEnabled=false,currentToolId=null;
function syncHash(hash){
if(!hashSyncEnabled||!hash)return;
try{history.replaceState(null,"","#"+hash)}catch(e){}
}
function clearHashIf(hash){
if(!hash||location.hash!=="#"+hash)return;
try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
}
function routeFromHash(){
var hash=(location.hash||"").replace(/^#/,"").toLowerCase();
if(!hash)return false;
var aliases={tools:"finder",applications:"finder",skills:"settings",story:"notes"};
var target=aliases[hash]||hash;
if(target==="finder"&&(hash==="tools"||hash==="applications")){finderSide="tools";renderFinder()}
if(WIN_BY_ID[target]&&target!=="tool"){openWin(target);return true}
if(TOOLS_BY_ID[target]){openTool(target);return true}
return false;
}
window.addEventListener("hashchange",function(){routeFromHash()});
var rnTimer=null,rnRemaining=12000,rnStartedAt=0,rnShown=false;
function rnArm(ms){
rnRemaining=ms;rnStartedAt=Date.now();
clearTimeout(rnTimer);rnTimer=setTimeout(dismissRecruiterNote,ms);
}
function dismissRecruiterNote(){
var el=$("#recruiter-note");if(!el)return;
el.classList.remove("show");clearTimeout(rnTimer);rnTimer=null;
}
function scheduleRecruiterNote(){
var hash=(location.hash||"").replace(/^#/,"").toLowerCase();
if(hash==="resume"||hash==="mail")return;
try{
if(sessionStorage.getItem("balaji-os-recruiter-note"))return;
sessionStorage.setItem("balaji-os-recruiter-note","1");
}catch(e){}
setTimeout(function(){
var h=(location.hash||"").replace(/^#/,"").toLowerCase();
if(h==="resume"||h==="mail")return;
var el=$("#recruiter-note");if(!el)return;
rnShown=true;el.classList.add("show");rnArm(12000);
},750);
}
(function(){
var el=$("#recruiter-note");if(!el)return;
function pause(){if(rnTimer){rnRemaining=Math.max(600,rnRemaining-(Date.now()-rnStartedAt));clearTimeout(rnTimer);rnTimer=null}}
function resume(){if(rnShown&&el.classList.contains("show")&&!rnTimer)rnArm(rnRemaining)}
el.addEventListener("mouseenter",pause);
el.addEventListener("mouseleave",resume);
el.addEventListener("focusin",pause);
el.addEventListener("focusout",resume);
$("#rn-close").addEventListener("click",dismissRecruiterNote);
$$("#recruiter-note .rn-actions a").forEach(function(a){a.addEventListener("click",dismissRecruiterNote)});
})();
document.addEventListener("keydown",function(e){
var mod=e.metaKey||e.ctrlKey;
if($("#sleep").classList.contains("on")){unlockScreen();return}
if(e.key==="F3"||(e.ctrlKey&&e.key==="ArrowUp")){e.preventDefault();toggleMission();return}
if(mod&&(e.key.toLowerCase()==="k"||e.code==="Space")){
e.preventDefault();toggleSpotlight();
}else if(e.key==="Escape"){
if($("#mission").classList.contains("show")){toggleMission(false);return}
hideMenus();hideCC();hideCtx();toggleSpotlight(false);toggleLaunchpad(false);
$("#hint").classList.remove("show");dismissRecruiterNote();
}else if(mod&&e.key.toLowerCase()==="w"&&activeId&&!isMobile()){
e.preventDefault();closeWin(activeId);
}else if(mod&&e.key.toLowerCase()==="m"&&activeId&&!isMobile()){
e.preventDefault();minimiseWin(activeId);
}
});
function refit(){
WINDOWS.forEach(function(w){if(winState[w.id].open)clampWin(w)});
var sticky=$("#sticky");
if(sticky&&sticky.style.top&&!isTouch()){
var maxTop=Math.max(4,stage.clientHeight-sticky.offsetHeight-dockReserve());
sticky.style.top=Math.min(parseFloat(sticky.style.top)||4,maxTop)+"px";
var maxLeft=Math.max(4,stage.clientWidth-sticky.offsetWidth-4);
sticky.style.left=Math.min(Math.max(parseFloat(sticky.style.left)||4,4),maxLeft)+"px";
}
}
window.addEventListener("resize",refit);
window.addEventListener("orientationchange",function(){setTimeout(refit,60)});
if(window.visualViewport)window.visualViewport.addEventListener("resize",refit);
var bootDone=false;
function finishBoot(){
if(bootDone)return;bootDone=true;
var bootEl=$("#boot");
bootEl.classList.add("gone");
setTimeout(function(){bootEl.style.display="none"},480);
var routed=routeFromHash();
if(!routed&&!isTouch()){
var restored=false;
if(prefs.windows){
WINDOWS.forEach(function(w){
var g=prefs.windows[w.id];
if(g&&g.open){openWin(w.id);if(g.min)minimiseWin(w.id);restored=true}
});
if(restored&&prefs.active&&winState[prefs.active]&&winState[prefs.active].open&&!winState[prefs.active].min)focusWin(prefs.active);
}
if(!restored)openWin("about");
}
hashSyncEnabled=true;
showHint();
scheduleRecruiterNote();
}
function boot(full){
bootDone=false;
var bootEl=$("#boot");
bootEl.style.display="flex";
bootEl.classList.remove("gone","run");
if(full)bootEl.style.setProperty("--boot-dur","820ms");
void bootEl.offsetWidth;
bootEl.classList.add("run");
var dur=full?920:(window.__bootDur||920);
setTimeout(finishBoot,window.matchMedia("(prefers-reduced-motion:reduce)").matches?60:dur);
}
$("#boot").addEventListener("click",finishBoot);
$("#boot").addEventListener("keydown",finishBoot);
document.addEventListener("visibilitychange",function(){document.body.classList.toggle("doc-hidden",document.hidden)});
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){
window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
}

/* ---- iPadOS tablet mode (761-1180px) ---- */
var lastMode=osMode();
function applyMode(){
  var m=osMode();
  document.body.classList.toggle("tablet",m==="tablet");
  document.body.classList.toggle("phone",m==="phone");
  if(m!==lastMode){
    hideMenus();hideCC();hideCtx();
    if(m!=="desktop"){$("#hint").classList.remove("show")}
    if(m==="tablet"||m==="phone"){
      WINDOWS.forEach(function(w){w.el.classList.remove("maxed");if(winState[w.id])winState[w.id].maxed=false});
    }
    lastMode=m;renderAllWidgets();
  }
  refit();
}
["(max-width:760px)","(min-width:761px) and (max-width:1180px)"].forEach(function(q){
  var mq=window.matchMedia(q);
  if(mq.addEventListener)mq.addEventListener("change",applyMode);
  else if(mq.addListener)mq.addListener(applyMode);
});
window.addEventListener("resize",applyMode);
applyMode();
/* status bar right side opens Control Centre on tablet */
(function(){
  var sb=$("#statusbar-ios");
  if(sb)sb.addEventListener("click",function(e){
    if(!isTablet())return;
    e.stopPropagation();toggleCC();
  });
  document.addEventListener("pointerdown",function(e){
    if(!isTablet())return;
    if(ccEl.classList.contains("show")&&!e.target.closest("#controlcentre")&&!e.target.closest("#statusbar-ios"))hideCC();
  });
})();
/* tap outside sheet goes home (minimise active, keep it in switcher) */
stage.addEventListener("pointerdown",function(e){
  if(!isTablet()||!activeId)return;
  if(e.target.closest(".win")||e.target.closest("button")||e.target.closest("a")||e.target.closest("input"))return;
  minimiseWin(activeId);
});
/* swipe down on sheet grabber/toolbar goes home */
$$(".win").forEach(function(win){
  var startY=null;
  win.addEventListener("pointerdown",function(e){
    if(!isTablet())return;
    if(e.target.closest(".sheet-grab")||e.target.closest(".toolbar"))startY=e.clientY;
  });
  win.addEventListener("pointermove",function(e){
    if(startY===null||!isTablet())return;
    if(e.clientY-startY>90){startY=null;minimiseWin(win.dataset.id)}
  });
  win.addEventListener("pointerup",function(){startY=null});
  win.addEventListener("pointercancel",function(){startY=null});
});
if(typeof prefs.wpName==="string"){var _wpi=WALLPAPERS.findIndex(function(w){return w.id===prefs.wpName});wpIndex=_wpi>=0?_wpi:0}else if(typeof prefs.wp==="number"&&prefs.wp>0){wpIndex=2} applyWallpaper();
if(prefs.dark)toggleDark(true);
updateDock();
bootDone=false;setTimeout(finishBoot,window.matchMedia("(prefers-reduced-motion:reduce)").matches?60:(window.__bootDur||920));
