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
var photoThumb=function(src){return thumbOf(src,src.indexOf("assets/shot-")===0?"-512":"-480")};
var photoSrcset=function(src){var shot=src.indexOf("assets/shot-")===0;return photoThumb(src)+(shot?" 512w,":" 480w,")+src+(shot?" 1024w":" 960w")};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var isMobile=function(){return window.matchMedia("(max-width:760px)").matches};var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
var PREFS_KEY="balaji-os-prefs-v1";
var prefs=(window.__prefs&&typeof window.__prefs==="object")?window.__prefs:{};
function savePrefs(){
try{
prefs.dark=document.body.classList.contains("dark");
prefs.wp=(typeof wpIndex==="number")?wpIndex:(prefs.wp||0); if(typeof WALLPAPERS!=="undefined"&&WALLPAPERS[wpIndex])prefs.wpName=WALLPAPERS[wpIndex].id;
if(!isMobile()&&typeof WINDOWS!=="undefined"){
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
'<rect x="2" y="2" width="96" height="96" rx="22.5" fill="none" stroke="rgba(0, 0, 0,.14)" stroke-width="1"/>'+inner+'</svg>';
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
'<path d="M50 2v96" stroke="rgba(0, 0, 0,.22)" stroke-width="1.6"/>'+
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
return squircle(size,'<text x="50" y="33" text-anchor="middle" font-size="15" font-weight="700" fill="#ff3b30" font-family="-apple-system, sans-serif" letter-spacing="2">'+dow+'</text>'+
'<text x="50" y="80" text-anchor="middle" font-size="46" font-weight="300" fill="#1d1d1f" font-family="-apple-system, sans-serif">'+day+'</text>',["#ffffff","#f2f2f7"]);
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
'<rect x="2" y="2" width="96" height="96" rx="22.5" fill="none" stroke="rgba(0, 0, 0,.16)"/></svg>';
case "folder":
return '<svg class="ic" width="'+size+'" height="'+(size*0.82)+'" viewBox="0 0 100 82" aria-hidden="true"><defs><linearGradient id="fld'+(++gid)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>'+
'<path d="M4 16a6 6 0 0 1 6-6h26l9 10h45a6 6 0 0 1 6 6v6H4z" fill="#5ac8fa"/>'+
'<path d="M4 30h92l-5 40a7 7 0 0 1-7 6H11a7 7 0 0 1-7-6z" fill="url(#fld'+gid+')" stroke="rgba(0, 0, 0,.1)"/></svg>';
case "doc":
return '<svg class="ic" width="'+(size*0.78)+'" height="'+size+'" viewBox="0 0 78 100" aria-hidden="true">'+
'<path d="M8 3h42l20 20v70a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill="#fff" stroke="rgba(0, 0, 0,.16)"/>'+
'<path d="M50 3l20 20H54a4 4 0 0 1-4-4z" fill="#e5e5ea"/>'+
'<path d="M15 42h48M15 55h48M15 68h32" stroke="#c7c7cc" stroke-width="4.5" stroke-linecap="round"/></svg>';
case "hd":
return '<svg class="ic" width="'+size+'" height="'+(size*0.78)+'" viewBox="0 0 100 78" aria-hidden="true"><defs><linearGradient id="hd'+(++gid)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f7"/><stop offset=".5" stop-color="#c7c7cc"/><stop offset="1" stop-color="#8e8e93"/></linearGradient></defs>'+
'<rect x="4" y="8" width="92" height="58" rx="10" fill="url(#hd'+gid+')" stroke="rgba(0, 0, 0,.2)"/>'+
'<rect x="4" y="8" width="92" height="16" rx="8" fill="rgba(255, 255, 255,.55)"/>'+
'<circle cx="84" cy="52" r="4" fill="#30d158"/></svg>';
case "trash":{
var full=(typeof trashFull==="undefined"||trashFull);
return '<img class="ic trash-real" data-trash-state="'+(full?"full":"empty")+'" alt="" aria-hidden="true" draggable="false" style="width:'+(size*0.8)+'px;height:'+size+'px" src="data:image/webp;base64,'+(full?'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':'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')+'">';
}
default:{
var tool=TOOLS_BY_ICON[kind];
if(tool)return squircle(size,whiteGlyph(tool.glyph),tool.grad);
return squircle(size,whiteGlyph("appgrid"),["#8e8e93","#48484a"]);
}
}
}
var TOOLS=[
{id:"apex",status:"In production",shipped:"28 Dec 2026",seq:1,repo:"https://github.com/layyzee/apex-agile",name:"Apex Agile",icon:"tool-apex",glyph:"board",grad:["#5e5ce6","#3634a3"],kind:"Sprint board · live workspace",featured:true,shot:IMG_APEX_SHOT,live:"https://apex-agile.vercel.app",
desc:"My flagship suite — Work, Pages, Service and Incidents in one workspace. Sign in and your board syncs to your own workspace: create, move, block and link issues and they persist. Scoped API tokens connect the rest of my tools: SpecForge and IncidentOps push work in, Dependency Radar and Flow Pulse read blockers and status history back out.",
meta:[["Stack","Next.js · Neon Postgres"],["Connects","SpecForge · IncidentOps · Radar · Flow Pulse"],["Live","apex-agile.vercel.app"],["Status","In production"]]},
{id:"specforge",status:"In production",shipped:"28 Dec 2026",seq:2,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/specforge",name:"SpecForge",icon:"tool-specforge",glyph:"spark",grad:["#ff9f0a","#ff5e3a"],kind:"Story quality, scored",featured:true,shot:IMG_SPEC_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/specforge/",
desc:"Catches ambiguous user stories before sprint planning by scoring INVEST readiness, surfacing missing negative edge cases, and generating clean Gherkin BDD test suites. Approved stories push straight into Apex Agile as issues — re-push updates the same issue, warnings travel with the story. Boring acceptance criteria are my love language.",
meta:[["Stack","Vanilla JS"],["Scores","INVEST readiness"],["Pushes to","Apex Agile (live when connected)"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"flowpulse",status:"In production",shipped:"29 Dec 2026",seq:5,repo:"https://github.com/layyzee/flow-pulse",name:"Flow Pulse",icon:"tool-flowpulse",glyph:"pulse",grad:["#30d158","#0a7d4f"],kind:"DORA & flow metrics",live:"https://flow-pulse-one.vercel.app",
desc:"Flow metrics that reconcile. Connect a read-only Apex token and throughput, lead/cycle time, WIP and aging come from real Apex status history, sample size shown, history building honestly from day one. Sample data and your own CSV stay separate and labelled; DORA deploy metrics are never invented from Apex.",
meta:[["Shows","Flow + DORA (sample)"],["Reads","Apex status history"],["Import","Your CSV"],["Live","flow-pulse-one.vercel.app"],["Status","In production"]]},
{id:"cadence",status:"In production",shipped:"29 Dec 2026",seq:3,repo:"https://github.com/layyzee/cadence",name:"Cadence",icon:"tool-cadence",glyph:"loop",grad:["#64d2ff","#0a84ff"],kind:"Retro whiteboard · live rooms",live:"https://balaboard.onrender.com",
desc:"A facilitated retrospective whiteboard: icebreaker, timed silent brainstorm on a free canvas, then reveal, group themes and agree actions. Guests join by name only. Because \u201Cwhat went well / what didn't\u201D for the ninth sprint in a row helps nobody.",
meta:[["Flow","Icebreaker → brainstorm → reveal → actions"],["Guests","Name only"],["Live","balaboard.onrender.com"],["Status","In production"]]},
{id:"sprintflight",status:"In production",shipped:"29 Dec 2026",seq:7,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/sprintflight",name:"SprintFlight",icon:"tool-sprintflight",glyph:"chart",grad:["#bf5af2","#7d2ae8"],kind:"Monte Carlo forecaster",shot:IMG_SPRINT_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/sprintflight/",
desc:"Monte Carlo sprint forecasting from your throughput history (opens on a labelled example squad — replace it with yours), so \u201Cwhen will it be done?\u201D gets a probability instead of a shrug dressed as a date.",
meta:[["Method","Monte Carlo"],["Input","Your throughput history"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"depradar",status:"In production",shipped:"29 Dec 2026",seq:8,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/dependency-radar",name:"Dependency Radar",icon:"tool-depradar",glyph:"radar",grad:["#ff375f","#c81e4e"],kind:"Cross-team ROAM graph",shot:IMG_DEP_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/dependency-radar/",
desc:"A ROAM-style graph of cross-team dependencies, so the blocker you discover in week three was visible in week one. Connect a read-only Apex token and blocked Apex issues with their Blocked-by links become the board — project as team, link as wire, Done blocker resolves it. Manual data stays untouched.",
meta:[["View","ROAM graph"],["Reads","Apex Blocked-by links"],["For","Multi-squad delivery"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"incidentops",status:"In production",shipped:"29 Dec 2026",seq:9,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/incidentops",name:"IncidentOps",icon:"tool-incidentops",glyph:"siren",grad:["#ff6961","#d92d20"],kind:"Post-mortems & MTTR",shot:IMG_INC_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/incidentops/",
desc:"Incident timelines, blameless post-mortems and MTTR tracking — for when production has opinions at 2am. Open follow-up actions push into Apex Agile as tracked issues with owner, due date and severity priority, so postmortem actions stop dying in the doc.",
meta:[["Tracks","MTTR"],["Pushes to","Apex Agile follow-ups"],["Culture","Blameless"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"standup",status:"In production",shipped:"29 Dec 2026",seq:10,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/standupcopilot",name:"StandupCopilot",icon:"tool-standup",glyph:"mic",grad:["#66d4cf","#0e9594"],kind:"Async check-in board",shot:IMG_STAND_SHOT,live:"https://layyzee.github.io/scrum-master-career-portal/standupcopilot/",
desc:"Async standups on one board: yesterday, today, blockers per person, blockers routed to owners with their age, and a digest generated for the team channel. Sixty-second guide timer, voice dictation where your browser supports it. The meeting can be a message; this makes it a good one.",
meta:[["Board","Check-ins + blockers"],["Digest","Markdown / plain text"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"localmind",status:"In production",shipped:"29 Dec 2026",seq:4,repo:"https://github.com/layyzee/localmind-ai",name:"LocalMind AI",icon:"tool-localmind",glyph:"chip",grad:["#2f5cff","#1b3fae"],kind:"AI workspace · cloud + local",shot:IMG_LOCALMIND_SHOT,live:"https://balagpt.onrender.com",
desc:"A quiet, premium AI assistant that labels its models honestly: Groq models run in the cloud on my Render backend, Ollama runs local when it is available — the app always says which one you are talking to. Conversations, folders, prompt library and memory notes, persisted. Free-tier hosting means the first load can take a few seconds to wake up.",
meta:[["Models","Groq cloud · Ollama local"],["Labels","Honest cloud / local"],["First load","Free host — wakes slowly"],["Live","balagpt.onrender.com"],["Status","In production"]]},
{id:"saireader",status:"In production",shipped:"29 Dec 2026",seq:6,repo:"https://github.com/layyzee/sai-satcharitra-reader",name:"Sai Satcharitra Reader",icon:"tool-saireader",glyph:"book",grad:["#ff9f0a","#c75000"],kind:"Daily reader",live:"https://layyzee.github.io/sai-satcharitra-reader/",
desc:"My daily Sai Satcharitra reader: today\u2019s chapter with streak and bookmarks, daily darshan with real archival photographs of Baba, his quotes and aarti times. Pairing-code sync is built for my Mac and tablet; re-pairing the tablet is still on my list, so treat exact continue-where-I-left-off as in progress, not proven.",
meta:[["Reads","A chapter a day"],["Darshan","Archival photographs"],["Sync","Pairing code · re-pair pending"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"jirasetuplab",status:"In production",shipped:"1 Jan 2027",seq:11,repo:"https://github.com/layyzee/scrum-master-career-portal/tree/main/jira-setup-lab",name:"Jira Setup Lab",icon:"tool-jirasetuplab",glyph:"sliders",grad:["#0b5cad","#0747a6"],kind:"Jira setup, validated",live:"https://layyzee.github.io/scrum-master-career-portal/jira-setup-lab/",
desc:"Design a Jira project setup before you configure it: workflow, board, fields, permissions, notifications, JQL and automation on one canvas, with a validator that pins the classic admin mistakes on the exact node that's wrong. Export the blueprint, build it in real Jira in that order. My ACP-120 study, turned into a tool.",
meta:[["Designs","Workflow · board · fields"],["Validator","14 checks, fault pins"],["Live","layyzee.github.io"],["Status","In production"]]},
{id:"slotcraft",status:"Live · parked",shipped:"Dec 2026",seq:0,repo:"https://github.com/layyzee/slotcraft",name:"SlotCraft Queue SaaS",icon:"tool-slotcraft",glyph:"ticket",grad:["#ffd60a","#ff9f0a"],kind:"Clinic queues, thermal slips",live:"https://slotcraft-eight.vercel.app",
desc:"Queue management for clinics, thermal-printer slips and all — live on Vercel, revamp parked for now. Proof my tools escape the sprint board and go touch the real world.",
meta:[["For","Clinics"],["Prints","Thermal slips"],["Live","slotcraft-eight.vercel.app"],["Status","Live · revamp parked"]]}
];
var TOOLS_BY_ICON={};TOOLS.forEach(function(t){TOOLS_BY_ICON[t.icon]=t});
var TOOLS_BY_ID={};TOOLS.forEach(function(t){TOOLS_BY_ID[t.id]=t});
var CHAPTERS=[
{id:"mits",title:"Three squads, UK banking, no drama",when:"Jul 2024 – Mar 2026 · MITS Global · UK BFSI & FinTech",preview:"Predictability 68% → 88%+, impediments down 40%.",
body:"<p>Senior Scrum Master for <b>3 concurrent squads — 25+ engineers, QA, DevOps and UI/UX</b>— shipping regulated UK digital banking and payments releases.</p><p>Sprint predictability climbed from <b>68% to 88%+</b>. Mid-sprint impediments fell <b>40%</b>, with <b>95%+ of blockers cleared inside a 48-hour SLA</b>— as a rule, not a hope.</p><p>Automated Jira Definition of Ready / Definition of Done rules cut planning overhead by 30%. I also mentored two junior Scrum Masters, who now run tighter standups than me. Allegedly.</p>"},
{id:"verizon",title:"A train, ten teams, one me",when:"Sep 2023 – Mar 2024 · Incedo · Verizon",preview:"One team within a 10-team Agile Release Train.",
body:"<p>I had the opportunity to work in a SAFe setup for a PI cycle, managing one team within Verizon's 10-team Agile Release Train. SAFe® 6 Scrum Master certified along the way.</p><p>Dependencies mapped early in Scrum of Scrums, a rolling two-sprint backlog of <b>20+ INVEST-ready stories</b>, and metrics reported to 10+ stakeholders. The lesson that stuck: in a train, the dependency you surface early is the delay you never explain later.</p>"},
{id:"cdp",title:"First board, first spillover problem",when:"Jun 2022 – Jul 2023 · CDP360",preview:"Spillover from 10 stories a sprint to under 3.",
body:"<p>Eight engineers and QA across timezones — e-commerce, EdTech and FinTech clients,<b>six international releases on schedule</b>.</p><p>Spillover went from 10 stories a sprint to under 3, mostly by making acceptance criteria boring in the best possible way. Standardised Jira/Trello workflows and acceptance-criteria templates cut mid-sprint scope creep by 30%.</p>"},
{id:"azure",title:"First, I shipped the code myself",when:"Dec 2018 – May 2022 · Azure Soft Tech",preview:"15+ React apps, 10+ AWS pipelines.",
body:"<p><b>15+ React and React Native apps</b> shipped,<b>10+ AWS CI/CD pipelines</b> automated. B.E. Computer Science, Anna University — the degree is real, the sleep schedule during it was not.</p><p>Somewhere in there I noticed the tickets were the bottleneck, not the typing. That observation quietly became a career. It's also why I still read the ticket before facilitating the meeting about the ticket.</p>"},
{id:"now",title:"The gap year that isn't",when:"Mar 2026 – now · Mumbai",preview:"12 tools, ACP-120, Agile Coach ropes.",
body:"<p>Since March 2026 I've been building tools for squad problems — twelve in the Applications folder, all of them live — deepening Jira administration toward <b>ACP-120</b>, and developing Agile Coach skills.</p><p>Available immediately, 0 days' notice. Mumbai-based; happy with Pune, Bengaluru, Chennai or remote. The board has an empty column with your name on it.</p>"}
];
var SETTINGS=[
{id:"general",name:"General",icon:"settings",color:"#8e8e93",sub:"This device remembers your setup — nothing leaves the browser.",
rows:[["Remembered settings","Dark mode, wallpaper and window layout, saved on this device only.","button","Reset"],
["Lock Screen","Blurred wallpaper, clock and your photo. Click or any key to unlock.","button","Lock"]]},
{id:"certs",name:"Certifications",icon:"shield",color:"#0a84ff",sub:"The licences to ask \u201Cwhat's blocking you?\u201D professionally.",
rows:[["Certified ScrumMaster®","Scrum Alliance · CSM","toggle",true],["SAFe® 6 Scrum Master","Scaled Agile · SSM","toggle",true],["Jira Administration","ACP-120 track — in progress","pill","In progress"]]},
{id:"delivery",name:"Delivery",icon:"layers",color:"#30d158",sub:"How the 68% became 88%+.",
rows:[["Flow metrics & WIP limits","Start less, finish more. In daily use.","toggle",true],["Retros that fix one thing","One real fix per retro beats twelve sticky notes of feelings.","toggle",true],["48-hour blocker SLA","95%+ of impediments cleared inside it at MITS Global.","pill","95%+"],["Sprint predictability","Across 3 UK BFSI squads.","pill","68% → 88%+"]]},
{id:"jira",name:"Jira Admin",icon:"sliders",color:"#5e5ce6",sub:"Four years deep, going expert.",
rows:[["Workflows & automation rules","DoR/DoD gates that cut planning overhead 30%.","toggle",true],["JQL & dashboards","Boards people actually open twice.","toggle",true],["Confluence","Spaces linked two-way to issues.","toggle",true]]},
{id:"tooling",name:"Tooling",icon:"appgrid",color:"#ff9f0a",sub:"Installed and in regular use. No progress bars — a skill is either running or it isn't.",
rows:[["Miro · FigJam","Facilitation boards for planning and retros.","toggle",true],["Azure DevOps","Backlogs, pipelines, stakeholder reporting.","toggle",true],["Power BI","Metrics without the 40-slide deck.","toggle",true],["Microsoft Whiteboard","Quick sketches, shared live.","toggle",true]]},
{id:"engineering",name:"Engineering",icon:"code",color:"#48484a",sub:"Legacy, loved. Still speaks engineer.",
rows:[["React · React Native","15+ apps shipped, 2018–2022.","toggle",true],["AWS CI/CD","10+ pipelines automated.","toggle",true],["REST APIs","Payload contracts checked before Day 1 of the sprint.","toggle",true]]}
];
var PHOTOS=[
{id:"vibe",title:"Vibe coding",when:"Off duty · ship it, then fix it",glyph:"code",bg:"linear-gradient(145deg,#12081f,#3b1470 55%,#9146ff)",img:"assets/photo-vibe.webp",credit:"Photo: Caspar Camille Rubin / Unsplash",alt:"Developer desk with code on a monitor",
body:"<p>Half my tools started as \u201Cthis should exist\u201D at a stupid hour. Prompt, build, break it, fix it, ship it. Eleven live tools later (and one parked clinic queue), the habit has a folder in Applications.</p><p>The Scrum Master in me writes the acceptance criteria. The other guy ignores them until QA-me shows up in the morning. Both of us are right, which is the annoying part.</p><p><button class=\"btn\" data-open=\"finder\">See what shipped</button></p>"},
{id:"gaming",title:"PS5 + BGMI",when:"Off duty · controller / four-finger claw",glyph:"gamepad",bg:"linear-gradient(145deg,#0b1026,#1c3a5e 55%,#0a84ff)",img:"assets/photo-gaming.webp",credit:"Photo: Kamil S / Unsplash",alt:"PlayStation 5 DualSense controllers",
body:"<p>PS5 when I want the big screen to do the work. BGMI when I want to be the problem — four-finger claw on the OnePlus Pad 2, full gyro, AUG and M416 for long range.</p><p>Hip-fire and car-chase connection are still the final boss. The goal was never literal zero recoil; it\u2019s a gun that doesn\u2019t shake, with bullets connecting scoped, hip-fired, and mid-chase. Sensitivity settings have been harmed in this research.</p>"},
{id:"docs",title:"Documentaries",when:"Off duty · real people, real mess",glyph:"film",bg:"linear-gradient(145deg,#1a1207,#7c4a12 55%,#ff9f0a)",img:"assets/photo-docs.webp",credit:"Photo: Kyle Loftus / Unsplash",alt:"Film crew operating a cinema camera",
body:"<p>Documentaries over everything. Real people, real mess, no script rescuing anyone in act three.</p><p>It\u2019s the same reason I like retros: the interesting part is never the plan, it\u2019s what actually happened and who\u2019s honest about it.</p>"},
{id:"beats",title:"Making beats",when:"Off duty · loop until it knocks",glyph:"music",bg:"linear-gradient(145deg,#2b0714,#a4133c 55%,#fa2d48)",img:"assets/photo-beats.webp",credit:"Photo: Troy T / Unsplash",alt:"Music producer at a studio desk with monitors and speakers",
body:"<p>I make beats. Drums first, ego second, melody when it behaves. A loop is finished when it knocks — not when it\u2019s long, not when it\u2019s clever.</p><p>The Music app has the rotation. Press play in there; the loop actually loops.</p><p><button class=\"btn\" data-open=\"music\">Open Music</button></p>"},
{id:"hiphop",title:"Old school + underground",when:"Off duty · SoundCloud digging",glyph:"headphones",bg:"linear-gradient(145deg,#101010,#3a3a3c 55%,#8e8e93)",img:"assets/photo-hiphop.webp",credit:"Photo: Ryan Arnst / Unsplash",alt:"Vinyl record spinning on a turntable",
body:"<p>Old-school hip hop for the blueprint. SoundCloud underground rappers for the hunger — 400 plays, no label, rapping like rent is due. That energy doesn\u2019t come from the charts.</p><p>Digging for a rapper nobody\u2019s heard of is just backlog refinement with better drums.</p><p><button class=\"btn secondary\" data-open=\"music\">The playlist</button></p>"},
{id:"streams",title:"Twitch rotation",when:"Off duty · following, not streaming",glyph:"tv",bg:"linear-gradient(145deg,#17082e,#6441a5 55%,#9146ff)",img:"assets/photo-streams.webp",credit:"Photo: Amr Taha / Unsplash",alt:"Streaming desk with microphone and monitors",
body:"<p>I watch Twitch the way other people watch sport.<b>PlaqueBoyMax</b> for the chaos,<b>FaZe</b>,<b>AMP</b> and <b>CORE</b> for the crew energy.</p><p>Chat moves faster than any standup I\u2019ve ever run and the content still ships daily. There\u2019s a delivery lesson in there. I choose to ignore it at 1am.</p><p><button class=\"btn\" data-open=\"twitch\">Open the following list</button></p>"},
{id:"clash",title:"Clash of Clans",when:"Smaller print · TH19 \u201CLayy Zee 2.0\u201D",glyph:"castle",bg:"linear-gradient(145deg,#14532d,#30d158 60%,#a3e635)",
body:"<p>Town Hall 19 as \u201CLayy Zee 2.0\u201D. The clan is quiet these days; the base is not. Ranked weeks start Mondays, 10:30am IST sharp, and no farming base of mine is allowed to be an easy three-star.</p>"},
{id:"cinema",title:"Movies, all kinds",when:"Smaller print · film buff, no genre gatekeeping",glyph:"film",bg:"linear-gradient(145deg,#3b0764,#bf5af2 60%,#ff375f)",img:"assets/photo-cinema.webp",credit:"Photo: Felix Mooneeram / Unsplash",alt:"Empty cinema with rows of red seats",
body:"<p>Pretty much every movie, all kinds — thrillers, dramas, comedies, the weird ones nobody else will sit through. If it is on a screen, I am probably watching it.</p><p>A good film is just a sprint with better pacing: setup, escalation, and a reveal nobody had in the backlog.</p>"},
{id:"mumbai",title:"Mumbai",when:"Off duty · Marine Drive, sea link, local trains",glyph:"photo",bg:"linear-gradient(145deg,#082f3a,#0e7490 55%,#38bdf8)",img:"assets/photo-mumbai.webp",credit:"Photo: Satyajeet Mazumdar / Unsplash",alt:"Marine Drive promenade and Mumbai skyline by the sea",
body:"<p>Mumbai is home base — Dombivli side, Marine Drive when the city needs to slow down. Sea on one side, skyline on the other, and everyone walking like they have somewhere better to be. They do not.</p><p>Same energy as a good squad, honestly: crowded, loud, and somehow it ships every single day.</p>"},
{id:"apexshot",title:"Apex Agile — sprint board",when:"Screenshot · from layyzee.github.io",img:IMG_APEX_SHOT,
body:"<p>The Apex Agile active sprint board: JQL filter bar, Kanban columns, live flow analytics. One of the 12 live tools in the Applications folder.</p>"},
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
toolbarExtra:'<span class="tb-spacer"></span><span class="seg" role="group" aria-label="View"><button data-fview="grid" class="on" aria-pressed="true" aria-label="Icon view">'+glyph("grid",16)+'</button><button data-fview="list" aria-pressed="false" aria-label="List view">'+glyph("list",16)+'</button></span><label class="searchfield">'+glyph("search",14)+'<input id="finder-search" type="text" placeholder="Search" aria-label="Search tools"></label>',
body:'<aside class="sidebar" id="finder-sidebar">'+
'<div class="side-head">Favourites</div>'+
sideRow("clock","Recents",'data-fside="recents"')+
sideRow("appgrid","Applications",'data-fside="tools"','<span class="count">'+TOOLS.length+'</span>')+
sideRow("home","balaji",'data-fside="home"')+
sideRow("doc","Documents",'data-fside="documents"')+
sideRow("download","Downloads",'data-fside="downloads"')+
'<div class="side-head">Locations</div>'+
sideRow("home","Balaji HD",'data-fside="hd"')+
sideRow("trash","Trash",'data-open="trash"')+
'</aside><div class="content" id="finder-content"></div><aside class="preview" id="finder-preview"></aside>',
status:'<span id="finder-status">'+TOOLS.length+' items</span>'},
{id:"about",app:"About This Balaji",title:"About This Balaji",icon:"about",dock:true,label:"About",w:824,h:742,x:438,y:8,
body:'<div class="content"><div class="about-wrap">'+
'<img class="avatar" width="480" height="480" decoding="async" src="'+IMG_PROFILE+'" alt="Balaji Palani">'+
'<div><h1>Balaji Palani</h1><div class="role">Senior Scrum Master &amp; Agile Delivery Lead · Mumbai</div>'+
'<div class="pillrow"><span class="pill blue">CSM®</span><span class="pill blue">SAFe® 6 SSM</span><span class="pill">0 days\' notice</span><span class="pill">Ex-React / AWS</span></div>'+
'<dl class="spec">'+
'<dt>Experience</dt><dd>7.5+ years in IT · 4.5+ years as Scrum Master</dd>'+
'<dt>Memory</dt><dd>3 squads · 25+ engineers, concurrently</dd>'+
'<dt>Graphics</dt><dd>Flow metrics, CFD &amp; WIP limits</dd>'+
'<dt>Startup disk</dt><dd><a href="https://layyzee.github.io/" target="_blank" rel="noopener">layyzee.github.io</a></dd>'+
'<dt>Email</dt><dd><a href="mailto: balajinia@gmail.com">balajinia@gmail.com</a><button class="copy-chip" data-copy-email type="button">Copy</button></dd>'+
'<dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/balajipalani92" target="_blank" rel="noopener">linkedin.com/in/balajipalani92</a></dd>'+
'<dt>GitHub</dt><dd><a href="https://github.com/layyzee" target="_blank" rel="noopener">github.com/layyzee</a></dd>'+
'<dt>Résumé</dt><dd><a href="https://layyzee.github.io/resume.html" target="_blank" rel="noopener">View résumé</a><span style="color: var(--text2)">(phone &amp; email blurred in the public copy — reach me via LinkedIn or Mail)</span></dd>'+
'</dl>'+
'<p>Hi, I\'m Balaji. I started out writing React and wrestling AWS pipelines, then noticed the tickets slowed us down more than the code did. Now I fix the tickets, the meetings and the blockers nobody owns.</p>'+
'<p>Last role: three UK banking squads at once, 25+ people. We took sprint predictability from <b>68% to 88%+</b> and cut mid-sprint impediments by <b>40%</b>— mostly boring stuff done consistently: ready stories, WIP limits, blockers cleared inside 48 hours.</p>'+
'<p>When my tools weren\'t good enough, I built my own — <b>'+TOOLS.length+' of them, all live</b>, in Applications. Poke around: this desktop works, and things are hidden in it.</p>'+
'<p>Off duty is less corporate: vibe coding, PS5 and BGMI, movies of every kind, documentaries, making beats, old-school hip hop and SoundCloud underground, and a Twitch rotation I defend like a roadmap.</p>'+
'<p><button class="btn" data-open="notes">More Info…</button><button class="btn secondary" data-open="finder">See the 12 tools</button><button class="btn secondary" data-open="photos">Off duty</button></p>'+
'</div></div></div>',
status:"BalajiOS 26.1 · Mumbai build"},
{id:"notes",app:"Notes",title:"Notes",icon:"notes",dock:true,label:"Notes",w:900,h:606,x:200,y:36,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><button class="tb-btn" data-open="mail" aria-label="Share story">'+glyph("share",17)+'</button>',
body:'<aside class="sidebar" style="width:238px"><div class="side-head">iCloud</div><div class="note-list" id="note-list"></div></aside>'+
'<div class="content"><article class="note-page" id="note-page"></article></div>',
status:'<span id="notes-status">5 notes</span>'},
{id:"terminal",app:"Terminal",title:"balaji — -zsh — 80×24",icon:"terminal",dock:true,label:"Terminal",w:680,h:472,x:400,y:150,
body:'<div class="term-body" id="term-body"><div id="term-out"></div>'+
'<div class="term-line"><span class="prompt"><span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>% </span>'+
'<input id="term-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"></div></div>',
status:"zsh · type \u201Chelp\u201D"},
{id:"settings",app:"System Settings",title:"System Settings",icon:"settings",dock:true,label:"Settings",w:900,h:616,x:230,y:34,sidebar:true,
body:'<aside class="sidebar" style="width:232px">'+
'<button class="user-card" data-open="about"><img width="480" height="480" loading="lazy" decoding="async" src="'+IMG_PROFILE+'" alt=""><span><b>Balaji Palani</b><span>Senior Scrum Master</span></span></button>'+
'<label class="searchfield" style="margin:0 2px 8px">'+glyph("search",14)+'<input id="settings-search" type="text" placeholder="Search" aria-label="Search settings"></label>'+
'<div id="settings-list"></div></aside>'+
'<div class="content"><div class="settings-pane" id="settings-pane"></div></div>',
status:"Skills · all installed, none decorative"},
{id:"photos",app:"Photos",title:"Library",icon:"photos",dock:true,label:"Photos",w:920,h:648,x:185,y:28,sidebar:true,
toolbarExtra:'<span class="tb-spacer"></span><button class="tb-btn" id="photos-back" aria-label="Back to library" disabled>'+glyph("chevL",18)+'</button>',
body:'<aside class="sidebar">'+
'<div class="side-head">Library</div>'+
sideRow("photo","Library",'data-photo-home="1"')+
'<div class="side-head">Albums</div>'+
PHOTOS.map(function(p){return sideRow(p.glyph||"photo",p.title,'data-photo="'+p.id+'"')}).join("")+
'</aside><div class="content" id="photos-content"></div>',
status:'<span id="photos-status">'+PHOTOS.length+' items</span>'},
{id:"music",app:"Music",title:"beats + old school",icon:"music",dock:true,label:"Music",w:900,h:616,x:225,y:36,sidebar:true,
body:'<aside class="sidebar">'+
'<div class="side-head">Playlists</div>'+
sideRow("music","beats + old school",'data-playlist="beats"')+
sideRow("headphones","SoundCloud underground",'data-playlist="underground"')+
sideRow("disc","loop folder (mine)",'data-playlist="loops"')+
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
'<div style="padding:2px 8px; font-size:12px; color:#adadb8; line-height:1.55">I watch. I follow. I do not stream — the standup is my live show, and chat is muted.</div>'+
'</aside><div class="content tw-body"><div class="tw-main" id="tw-main"></div></div>',
status:"Following · PlaqueBoyMax · FaZe · AMP · CORE"},
{id:"messages",app:"Messages",title:"Messages",icon:"messages",dock:true,label:"Messages",w:800,h:586,x:270,y:48,sidebar:true,
body:'<aside class="sidebar" style="width:248px"><div class="side-head">Kind words</div>'+
'<button class="note-item on" data-msg="john"><b>John Waterhouse</b><span>He brought a deep, practical understanding of agile…</span></button>'+
'<button class="note-item" data-msg="jamie"><b>Jamie Kirk</b><span>…the best Scrum Master I\'ve worked with.</span></button>'+
'</aside><div class="content"><div class="msg-thread" id="msg-thread"></div></div>',
status:"2 conversations · quoted exactly"},
{id:"mail",app:"Mail",title:"New Message",icon:"mail",dock:true,label:"Mail",w:670,h:586,x:370,y:64,
toolbarExtra:'<span class="tb-spacer"></span><button class="btn secondary" data-copy-email style="padding:4px 14px">Copy email</button><button class="btn" id="mail-send" style="padding:4px 18px">Send</button>',
body:'<div class="content"><div class="mail-head">'+
'<div class="mail-field"><label>To:</label><span class="val"><a href="mailto: balajinia@gmail.com"><b>Balaji Palani</b> &lt; balajinia@gmail.com&gt;</a><button class="copy-chip" data-copy-email type="button">Copy</button></span></div>'+
'<div class="mail-field"><label>Cc:</label><span class="val"><a href="https://www.linkedin.com/in/balajipalani92" target="_blank" rel="noopener">linkedin.com/in/balajipalani92</a></span></div>'+
'<div class="mail-field"><label>Subject:</label><span class="val"><input type="text" id="mail-subject" value="Say hi — Balaji Palani, Senior Scrum Master" aria-label="Subject"></span></div>'+
'</div><div class="mail-body">'+
'<p>Hi — I\'m Balaji. Senior Scrum Master, Mumbai-based, available immediately (0 days\' notice, genuinely).</p>'+
'<p>Hit <b>Send</b> and your mail app opens with <a href="mailto: balajinia@gmail.com"><b>balajinia@gmail.com</b></a>filled in. Or copy the address and do it your way — I respect a custom workflow.</p>'+
'<p>Roles, tools, beats, BGMI sensitivity debates — all fair game. The first three get faster replies.</p>'+
'<p>Mumbai, Pune, Bengaluru, Chennai or remote all work for me. GMT/EST overlap is old habit from the UK squads.</p>'+
'<p>— Balaji</p></div></div>',
status:'<span id="mail-status">Draft · balajinia@gmail.com · LinkedIn linked</span>'},
{id:"stickies",app:"Stickies",title:"Stickies",icon:"stickies",dock:true,label:"Stickies",w:740,h:552,x:320,y:72,
body:'<div class="content"><div class="stickies-board">'+
'<button class="mini-sticky" data-open="notes"><b>Now</b> Building tools. Jira admin → ACP-120. Agile Coach ropes. Next squad: unblock it.</button>'+
'<button class="mini-sticky" data-open="finder"><b>Rule I run on</b> Start less, finish more. A board with 14 things in progress is just a guilt display.</button>'+
'<button class="mini-sticky" data-open="terminal"><b>Psst</b> The Terminal answers to more than \u201Chelp\u201D. Try typing \u201Csticky\u201D in there.</button>'+
'<button class="mini-sticky" data-open="photos"><b>Off duty</b> Vibe coding. PS5 + BGMI. Movies, all kinds. Documentaries. Beats, old school, SoundCloud underground. Twitch rotation: Max, FaZe, AMP, CORE.</button>'+
'<button class="mini-sticky" data-open="music"><b>Currently researching</b> AI agents + vibe-coding workflows. Jira admin → ACP-120. Streaming / creator culture — how chat ships daily.</button>'+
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
{id:"resume",app:"Preview",title:"Balaji_Palani_Resume.html",icon:"doc",dock:false,label:"Résumé",w:760,h:680,x:340,y:26,
toolbarExtra:'<span class="tb-spacer"></span><a class="btn secondary" href="https://layyzee.github.io/resume.html" target="_blank" rel="noopener" style="padding:4px 14px">Open in new tab</a>',
body:'<iframe class="resume-frame" id="resume-frame" data-src="resume.html" title="Balaji Palani résumé"></iframe>',
status:"Preview · phone &amp; email blurred in the public copy"},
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
el.setAttribute("aria-label",w.title);el.tabIndex=-1;el.setAttribute("role","region");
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
if(!isMobile()&&prefs.windows){
WINDOWS.forEach(function(w){
var g=prefs.windows[w.id];if(!g)return;
if(g.w)w.el.style.width=Math.max(320,g.w)+"px";
if(g.h)w.el.style.height=Math.max(240,g.h)+"px";
if(typeof g.x==="number")w.el.style.left=g.x+"px";
if(typeof g.y==="number")w.el.style.top=g.y+"px";
if(g.z){w.el.style.zIndex=g.z;if(g.z>=zTop)zTop=g.z+1}
});
}

var lastOpener=null;
function refreshWindowTabbables(){
WINDOWS.forEach(function(w){
var active=w.id===activeId&&winState[w.id].open&&!winState[w.id].min;
w.el.querySelectorAll("a[href],button,input,select,textarea,[tabindex]").forEach(function(n){
if(n===w.el)return;
if(n.dataset.origTab===undefined)n.dataset.origTab=n.getAttribute("tabindex")||"";
if(active){if(n.dataset.origTab==="")n.removeAttribute("tabindex");else n.setAttribute("tabindex",n.dataset.origTab)}
else n.setAttribute("tabindex","-1");
});
});
}
if(window.MutationObserver){var tabObs=new MutationObserver(function(){refreshWindowTabbables()});
tabObs.observe(winLayer,{childList:true,subtree:true});}
function setTitle(id,title){var t=$("#tb-title-"+id);if(t)t.textContent=title;WIN_BY_ID[id].title=title}
function focusWin(id,moveFocus){
activeId=id;
WINDOWS.forEach(function(w){
var on=w.id===id;
w.el.classList.toggle("inactive",!on);
if(on)w.el.style.zIndex=++zTop;
});
$("#menu-appname").textContent=WIN_BY_ID[id].app;
updateDock();refreshWindowTabbables();
if(moveFocus&&!WIN_BY_ID[id].el.contains(document.activeElement))WIN_BY_ID[id].el.focus({preventScroll:true});
}
function dockReserve(){
var d=$("#dockwrap");
if(!d||isMobile())return 0;
var sr=stage.getBoundingClientRect(),dr=d.getBoundingClientRect();
return Math.max(0,Math.ceil(sr.bottom-dr.top))+10;
}
function clampWin(w){ if(isMobile()||winState[w.id].maxed)return;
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
if(typeof closeRecruiterCard==="function")closeRecruiterCard(false,false);
if(document.activeElement&&document.activeElement!==document.body&&!w.el.contains(document.activeElement))lastOpener=document.activeElement;
var wasOpen=winState[id].open;
winState[id].open=true;winState[id].min=false;
w.el.classList.remove("minimising");
w.el.style.transform="";w.el.style.opacity="";
w.el.classList.add("open");
if(!wasOpen){w.el.classList.remove("opening");void w.el.offsetWidth;w.el.classList.add("opening");bounceDock(id)}
clampWin(w);
focusWin(id,true);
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
if(rest.length)focusWin(rest[0].id,true);
else{activeId=null;$("#menu-appname").textContent="Finder";document.body.classList.remove("app-open");refreshWindowTabbables();if(lastOpener&&document.contains(lastOpener))lastOpener.focus({preventScroll:true})}
}
clearHashIf(id==="tool"?currentToolId:id);
updateDock();savePrefs();
}
function minimiseWin(id){
var w=WIN_BY_ID[id];
if(isMobile()){closeWin(id);return}
var dockItem=$('.dock-item[data-id="'+id+'"]')||$('.dock-item[data-id="finder"]');
var r=w.el.getBoundingClientRect();
var dx=0,dy=320;
if(dockItem){var dr=dockItem.getBoundingClientRect();dx=(dr.left+dr.width/2)-(r.left+r.width/2);dy=(dr.top)-(r.top+r.height/2)}
w.el.classList.add("minimising");
w.el.style.transform="translate("+dx+"px,"+dy+"px)scale(.08,.28)";
w.el.style.opacity="0";
winState[id].min=true;refreshWindowTabbables();
setTimeout(function(){
if(winState[id].min){w.el.classList.remove("open","minimising");w.el.style.transform="";w.el.style.opacity=""}
},430);
var rest=WINDOWS.filter(function(x){return x.id!==id&&winState[x.id].open&&!winState[x.id].min})
.sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});
if(rest.length)focusWin(rest[0].id,true);else{activeId=null;$("#menu-appname").textContent="Finder";refreshWindowTabbables();if(lastOpener&&document.contains(lastOpener))lastOpener.focus({preventScroll:true})}
updateDock();
}
function zoomWin(id){
var w=WIN_BY_ID[id],st=winState[id];
if(isMobile())return;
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
if(isMobile()||e.target.closest("button,input,.seg,.searchfield"))return;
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
if(isMobile())return;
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
if(isMobile())return;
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
{id:"finder",icon:"folder",label:"Tools ("+TOOLS.length+")",size:62},
{id:"about",icon:"doc",label:"About Balaji.txt",size:52},
{id:"notes",icon:"doc",label:"Story.pages",size:52},
{id:"finder",icon:"hd",label:"Balaji HD",size:62}
];
var deskEl=$("#deskicons");
DESK.forEach(function(d,i){
var b=document.createElement("button");
b.className="dicon";b.dataset.open=d.id;
b.innerHTML=appIcon(d.icon,d.size)+"<span>"+esc(d.label)+"</span>";
b.setAttribute("aria-label",d.label+" — press Enter or double-click to open");
b.addEventListener("click",function(){
$$(".dicon").forEach(function(x){x.classList.remove("sel")});
b.classList.add("sel");
});
b.addEventListener("dblclick",function(){openWin(d.id)});
b.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openWin(d.id)}});
deskEl.appendChild(b);
});
function istNow(){return new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}))}
function renderWidgets(){
var now=istNow();
var wday=new Intl.DateTimeFormat("en-IN",{weekday:"long"}).format(now);
var day=new Intl.DateTimeFormat("en-IN",{day:"numeric"}).format(now);
var mon=new Intl.DateTimeFormat("en-IN",{month:"long"}).format(now);
$("#widgets").innerHTML=
'<button class="widget" data-open="notes" style="text-align: left">'+
'<div class="wday">'+wday+'</div><div class="wdate">'+day+'</div>'+
'<div class="wsub">'+mon+' · Mumbai</div></button>'+
'<div class="widget"><h2>Now</h2><ul>'+
'<li class="done"><i></i><span>Ship 12 tools live</span></li>'+
'<li><i></i><span>Jira Admin → ACP-120</span></li>'+
'<li><i></i><span>Agile Coach ropes</span></li>'+
'<li><i></i><span>Next squad: unblock it</span></li></ul>'+
'<div class="whint">Currently researching: AI agents + vibe-coding workflows · streaming / creator culture. Drag the yellow sticky.</div></div>'+
'<button class="widget metrics" data-open="notes" style="text-align: left"><h2>Last squad, in numbers</h2>'+
'<div class="wmetric">68% → 88%+<small>sprint predictability, 3 UK BFSI squads</small></div>'+
'<div class="wmetric" style="margin-top:8px">Impediments −40%<small>95%+ of blockers cleared inside 48 hours</small></div></button>';
$$("#widgets [data-open]").forEach(function(b){b.addEventListener("click",function(){openWin(b.dataset.open)})});
}
if(prefs.widgets){delete prefs.widgets;savePrefs()}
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
'<button class="ios-widget" data-ios-open="about"><img width="480" height="480" loading="lazy" decoding="async" src="'+IMG_PROFILE+'" alt="">'+
'<span><span class="wday">'+wday+' '+dstr+'</span><h1>Balaji Palani</h1>'+
'<p>Senior Scrum Master &amp; Agile Delivery Lead · Mumbai · 12 tools live</p></span></button>'+
'<button class="ios-metrics" data-ios-open="notes"><h2>Last squad, in numbers</h2>'+
'<span class="mrow"><span class="wmetric">68% → 88%+<small>sprint predictability, 3 UK BFSI squads</small></span>'+
'<span class="wmetric">Impediments −40%<small>95%+ of blockers cleared inside 48 hours</small></span></span></button>'+
'<div class="ios-grid">'+IOS_APPS.map(function(a){return iosAppBtn(a,60)}).join("")+'</div>'+
'<div class="ios-spacer"></div>'+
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
$("#ios-clock").textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(now).replace(/\s?[AaPp][Mm]\s*$/,"");
}
tickClock();setInterval(function(){tickClock();if($("#sleep").classList.contains("on"))updateLockClock()},10000);
var finderView="grid",finderSide="tools",finderSel="apex",finderQuery="";
function repoLinkHTML(t,cls){return t.repo?'<a class="'+(cls||"btn secondary")+'" data-live href="'+t.repo+'" target="_blank" rel="noopener" aria-label="View '+esc(t.name)+' code on GitHub (opens in a new tab)">Code \u2197</a>':"";}
function liveLinkHTML(t,cls){
return t.live?'<a class="'+(cls||"live-link")+'" data-live href="'+t.live+'" target="_blank" rel="noopener" aria-label="Open '+esc(t.name)+' live app (opens in a new tab)">Open live app \u2197</a>':"";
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
var on=r.dataset.fside===finderSide;
r.classList.toggle("on",on);
if(on)r.setAttribute("aria-current","true");else r.removeAttribute("aria-current");
});
var titles={tools:"Applications",home:"balaji",hd:"Balaji HD",recents:"Recents",documents:"Documents",downloads:"Downloads"};
setTitle("finder",titles[finderSide]||"Finder");
var q=finderQuery.trim().toLowerCase();
if(finderSide==="tools"||finderSide==="recents"){
var list=TOOLS.filter(function(t){return!q||(t.name+" "+t.kind+" "+t.desc).toLowerCase().indexOf(q)>-1});
if(finderSide==="recents")list=list.slice().sort(function(a,b){return b.seq-a.seq}).slice(0,4);
if(finderView==="grid"){
content.innerHTML='<div class="filegrid">'+list.map(function(t){
return '<div class="fileitem'+(t.id===finderSel?" sel":"")+'"><button class="filemain" data-tool="'+t.id+'" aria-pressed="'+(t.id===finderSel)+'">'+appIcon(t.icon,56)+
'<span class="fname-label">'+esc(t.name)+'</span><span class="kind">'+esc(t.kind)+'</span></button>'+(liveLinkHTML(t)||'<span class="live-slot" aria-hidden="true"></span>')+"</div>";
}).join("")+(list.length?"":'<div class="spot-empty">No results for \u201C'+esc(finderQuery)+'\u201D<br><button class="btn secondary" data-clear-finder style="margin-top:12px">Clear search</button></div>')+"</div>";
}else{
content.innerHTML='<table class="listview tools-list"><tr><th>Name</th><th>Shipped</th><th>Kind</th><th>Live</th></tr>'+
list.map(function(t,i){
return '<tr class="row'+(t.id===finderSel?" sel":"")+'"><td><button class="row-btn" data-tool="'+t.id+'" aria-pressed="'+(t.id===finderSel)+'"><span class="fname">'+appIcon(t.icon,20)+'<span class="fname-text">'+esc(t.name)+"</span>"+
'</span></button></td><td class="dim">'+esc(t.shipped)+'</td><td class="dim">'+esc(t.kind)+'</td><td>'+(liveLinkHTML(t)||'<span class="dim">—</span>')+"</td></tr>";
}).join("")+(list.length?"":'<tr><td colspan="4"><div class="spot-empty">No results for \u201C'+esc(finderQuery)+'\u201D<br><button class="btn secondary" data-clear-finder style="margin-top:12px">Clear search</button></div></td></tr>')+"</table>";
}
if(!list.some(function(t){return t.id===finderSel}))finderSel=list.length?list[0].id:null;
$$("#finder-content [data-tool]").forEach(function(el){el.closest(".fileitem,tr").classList.toggle("sel",el.dataset.tool===finderSel)});
var sel=finderSel?TOOLS_BY_ID[finderSel]:null;
preview.style.display="";
preview.innerHTML=sel?toolPreviewHTML(sel):'<div class="spot-empty">No tool selected</div>';
status.textContent=finderSide==="recents"?list.length+" recent · "+TOOLS.length+" tools live":list.length+" item"+(list.length===1?"":"s")+", "+TOOLS.length+" of "+TOOLS.length+" tools live";
}else{
var files={
home:[["About Balaji.txt","doc","about","Text document"],["Story.pages","doc","notes","Pages document"],["Tools","folder","finder","Folder · "+TOOLS.length+" items"],["Off Duty","folder","photos","Folder · "+PHOTOS.length+" items"],["beats + old school","doc","music","Playlist"],["Following","doc","twitch","Twitch list"],["Kind Words","folder","messages","Folder · 2 items"],[".board-was-here.txt","doc","stickies","Hidden file"]],
documents:[["Story.pages","doc","notes","Pages document"],["Sprint checkpoints.md","doc","notes","Markdown"],["WIP limits — notes.txt","doc","notes","Text document"]],
downloads:[["Balaji_Palani_Resume.html","doc","https://layyzee.github.io/resume.html","Web résumé · contact blurred"],["ACP-120 study plan.txt","doc","notes","Text document"],["Jira admin cheatsheet.txt","doc","settings","Text document"]]
}[finderSide==="hd"?"home":finderSide]||[];
content.innerHTML='<table class="listview files-list"><tr><th>Name</th><th>Date Modified</th><th>Kind</th></tr>'+
files.map(function(f){
return '<tr class="row"><td><button class="row-btn" data-open="'+f[2]+'"><span class="fname">'+appIcon(f[1],20)+'<span class="fname-text">'+esc(f[0])+"</span>"+
'</span></button></td><td class="dim">28 Dec 2026</td><td class="dim">'+esc(f[3])+"</td></tr>";
}).join("")+"</table>";
preview.style.display="none";
status.textContent=files.length+" items";
}
$$("#finder-content [data-tool]").forEach(function(el){
el.addEventListener("click",function(){finderSel=el.dataset.tool;if(isMobile())openTool(el.dataset.tool);else renderFinder()});
el.addEventListener("dblclick",function(){openTool(el.dataset.tool)});
});
$$("#finder-content [data-live]").forEach(function(el){
el.addEventListener("click",function(e){e.stopPropagation()});
el.addEventListener("dblclick",function(e){e.stopPropagation()});
});
$$("#finder-content [data-open]").forEach(function(el){
el.addEventListener("click",function(){if(el.dataset.open.indexOf("http")===0)window.open(el.dataset.open,"_blank","noopener");else openWin(el.dataset.open)});
});
var clearBtn=$("#finder-content [data-clear-finder]");
if(clearBtn)clearBtn.addEventListener("click",function(){finderQuery="";$("#finder-search").value="";renderFinder();$("#finder-search").focus()});
var openBtn=$("#finder-preview [data-tool-open]");
if(openBtn)openBtn.addEventListener("click",function(){openTool(openBtn.dataset.toolOpen)});
}
$$("#finder-sidebar [data-fside]").forEach(function(r){
r.addEventListener("click",function(){finderSide=r.dataset.fside;renderFinder()});
});
$$("[data-fview]").forEach(function(b){
b.addEventListener("click",function(){
finderView=b.dataset.fview;
$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});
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
(t.shot?'<div class="hero" style="height: auto"><img width="1024" height="640" loading="lazy" decoding="async" src="'+t.shot+'" srcset="'+shotSrcset(t.shot)+'" sizes="(max-width:760px)92vw, 820px" alt="'+esc(t.name)+' screenshot" style="height: auto"></div>'
:'<div class="hero" style="background: linear-gradient(145deg,'+t.grad[0]+","+t.grad[1]+');height:190px">'+appIcon(t.icon,104)+"</div>")+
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
var inner=p.img?'<img loading="lazy" decoding="async" src="'+photoThumb(p.img)+'" srcset="'+photoSrcset(p.img)+'" sizes="(max-width:760px)33vw, 220px" alt="'+esc(p.alt||p.title)+(p.credit?" — "+esc(p.credit):"")+'">'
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
(p.img?'<div class="hero"><img loading="lazy" decoding="async" src="'+p.img+'" srcset="'+photoSrcset(p.img)+'" sizes="(max-width:760px)92vw, 760px" alt="'+esc(p.alt||p.title)+(p.credit?" — "+esc(p.credit):"")+'"></div>'+(p.credit?'<div class="photo-credit">'+esc(p.credit)+"</div>":"")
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
beats:{title:"beats + old school",sub:"Making beats, then studying the masters. Some nights in that order, some nights reversed.",art:"linear-gradient(145deg,#2b0714,#a4133c 55%,#fa2d48)",
tracks:[
["Loop until it knocks","Making beats · drums first, ego second",88,55],
["Old school, drums first","Hip hop rotation · no skips allowed",92,49],
["Study the masters","Then steal like a student",85,58.27],
["Documentary score energy","Real people, real mess",80,43.65]]},
underground:{title:"SoundCloud underground",sub:"Rappers with 400 plays and more hunger than the charts. Digging, not scrolling.",art:"linear-gradient(145deg,#101010,#3a3a3c 55%,#8e8e93)",
tracks:[
["400 plays, all hunger","SoundCloud digging",90,51.91],
["No label, no problem","Underground rotation",94,55],
["Rent-is-due energy","Verses over everything",87,46.25],
["Found it before the algorithm","Backlog refinement, better drums",83,49]]},
loops:{title:"loop folder (mine)",sub:"Unfinished on purpose. A loop is done when it knocks, not when it's long.",art:"linear-gradient(145deg,#17082e,#6441a5 55%,#bf5af2)",
tracks:[
["loop_07_final_FINAL","Mine · the name is a lie, there are more",88,55],
["Knock test","If the head doesn't move, delete it",91,58.27],
["1am in Dombivli","Neighbours have been notified",84,43.65],
["Standup at 10, loop at 9:58","Priorities",89,51.91]]}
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
function renderMusic(){
var pl=PLAYLISTS[curPlaylist],tr=curTrack();
setTitle("music",pl.title);
$$("#win-music [data-playlist]").forEach(function(r){r.classList.toggle("on",r.dataset.playlist===curPlaylist)});
$("#music-content").innerHTML=
'<div class="music-head"><div class="music-art" style="background:'+pl.art+'">'+glyph("music",58,1.5)+"</div>"+
'<div><div class="kick">Playlist</div><h2>'+esc(pl.title)+"</h2><p>"+esc(pl.sub)+"</p>"+
'<div class="music-actions"><button class="play-btn" id="music-play" aria-label="'+(playing?"Pause":"Play")+'">'+glyph(playing?"pause":"play",20)+"</button>"+
"<span style=\"font-size:12.5px; color: var(--text2)\">"+pl.tracks.length+" loops · generated live, no samples harmed</span></div></div></div>"+
'<div class="tracks'+(playing?" playing":"")+'">'+pl.tracks.map(function(t,i){
return '<button class="track'+(i===curTrackIdx?" on":"")+'" data-track="'+i+'"><span class="no">'+(i+1)+'</span>'+
'<span class="tm"><b>'+esc(t[0])+"</b><span>"+esc(t[1])+"</span></span>"+
(i===curTrackIdx?'<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>':"")+
'<span class="bpm">'+t[2]+" BPM</span></button>";
}).join("")+"</div>"+
'<div class="nowbar"><button class="play-btn" id="music-play2" style="width:34px; height:34px" aria-label="'+(playing?"Pause":"Play")+'">'+glyph(playing?"pause":"play",16)+"</button>"+
"<b>"+esc(tr[0])+"</b><span>"+(playing?"looping":"paused")+" · "+tr[2]+" BPM</span></div>";
$("#music-status").textContent=(playing?"Now looping: ":"Paused: ")+tr[0]+" · "+pl.title;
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
line:"Chaos, but make it a format.",
copy:"The main event in my rotation. Unpredictable in a way no sprint plan survives — and somehow that\u2019s the format working as intended."},
{id:"faze",name:"FaZe",init:"F",color:"#e91916",grad:"linear-gradient(140deg,#1c0505,#7a0d0d 58%,#e91916)",
line:"The crew-energy blueprint.",
copy:"Crew energy at scale — a group that turned hanging out into a content engine. My squads could learn things here. They will not be told which things."},
{id:"amp",name:"AMP",init:"A",color:"#0e9594",grad:"linear-gradient(140deg,#04211f,#0b5f5e 58%,#0e9594)",
line:"Group chemistry as content.",
copy:"Everyone has a role, nobody reads the agenda, it ships anyway. Familiar, honestly. The retro would be incredible."},
{id:"core",name:"CORE",init:"C",color:"#d97706",grad:"linear-gradient(140deg,#211203,#8a4d08 58%,#d97706)",
line:"In the rotation, staying there.",
copy:"The following list is short on purpose — same rule as a backlog: if everything is priority, nothing is."}
];
var channelSel="max";
function renderTwitch(){
var c=CHANNELS.filter(function(x){return x.id===channelSel})[0];
$("#tw-side-list").innerHTML=CHANNELS.map(function(x){
return '<button class="side-row'+(x.id===channelSel?" on":"")+'" data-channel="'+x.id+'">'+
'<span class="sic"><span style="width:20px; height:20px; border-radius:50%; background:'+x.color+';color:#fff;display:grid;place-items:center;font-size:11px;font-weight:700">'+x.init+"</span></span>"+
'<span class="side-label">'+esc(x.name)+"</span></button>";
}).join("");
$("#tw-main").innerHTML=
'<div class="tw-player" style="background:'+c.grad+'"><span class="big" aria-hidden="true">'+c.init+"</span>"+
'<button class="tw-play" id="tw-play" aria-label="About this channel">'+glyph("play",26)+"</button>"+
'<div class="tw-meta"><span class="follow-pill">Following</span><b>'+esc(c.name)+"</b><span>"+esc(c.line)+"</span></div></div>"+
'<p class="tw-copy">'+esc(c.copy)+"</p>"+
'<p class="tw-copy">I watch <b>PlaqueBoyMax, FaZe, AMP and CORE</b> the way other people watch sport. Chat moves faster than any standup I\u2019ve run and the content still ships daily. There\u2019s a delivery lesson in there — I choose to ignore it at 1am.</p>'+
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
john:{name:"John Waterhouse",role:"Head of Development, Mutual Vision · Feb 2026",color:"#0a84ff",initials:"JW",
text:"He brought a deep, practical understanding of agile that is genuinely rare. He assessed each team's maturity, clearly presenting where they were and how he'd support them, then executed on his plan."},
jamie:{name:"Jamie Kirk",role:"Lead Product Manager, Singlify · Mar 2026",color:"#bf5af2",initials:"JK",
text:"He facilitated Scrum events in a way that kept them focused and engaging, brought real clarity through strong documentation and stakeholder communication… the best Scrum Master I've worked with."}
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
:'<div class="spot-empty" style="padding-top:70px">Trash is empty.<br><span style="font-size:12.5px">Unlike my backlog, which I keep ruthlessly prioritised.</span></div>';
$("#trash-status").textContent=trashFull?TRASH_ITEMS.length+" items · click one, go on":"0 items";
$$("#trash-content [data-trash]").forEach(function(row){
row.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();row.click()}});
row.addEventListener("click",function(){
var jokes=[
"45 minutes. The standup had one blocker and eleven opinions about it.",
"Recurring, obviously. It even had its own pre-meeting.",
"\u201CQuick sync\u201D is never quick and rarely a sync.",
"Velocity is a forecasting tool, not a report card. Burned with intent.",
"We did not, in fact, fix it in the retro."
];
toast(jokes[+row.dataset.trash]||"Gone for a reason.");
foundEgg("trash");
});
});
$("#trash-empty").textContent=trashFull?"Empty":"Put Back";
refreshTrashIcons();
}
function refreshTrashIcons(){
var d=$('.dock-item[data-id="trash"]');
if(d)d.innerHTML='<span class="tip">Trash</span>'+appIcon("trash",52)+'<span class="run"></span>';
var m=$('.ios-app[data-ios-open="trash"]');
if(m)m.innerHTML=appIcon("trash",60)+"<span>Trash</span>";
}
$("#trash-empty").addEventListener("click",function(){trashFull=!trashFull;renderTrash()});
renderTrash();
var EMAIL="balajinia@gmail.com";
function copyEmail(){
function done(){toast(EMAIL+" copied. Go on, say hi.")}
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
termPrint('<span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>%  '+esc(cmd));
}
var TERM_INTRO=[
["whoami","balaji_palani — senior scrum master & agile delivery lead, ex-react/aws dev"],
["uptime","7.5+ years in IT · 4.5+ years unblocking squads · load average: calm"],
["ls Applications | wc -l",String(TOOLS.length)],
["cat now.txt","building tools · jira admin → ACP-120 · agile coach ropes"],
["echo $STATUS",'<span class="ok">available immediately — 0 days notice</span>']
];
function startTerminal(){
var input=$("#term-input");
setTimeout(function(){if(!isMobile())input.focus()},60);
if(termStarted)return;
termStarted=true;
termPrint('<span class="dim">Last login: '+new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())+" IST on ttys000</span>");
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
line.innerHTML='<span class="host">balaji@Balajis-MacBook-Pro</span><span class="path">~</span>% <span class="typing"></span>';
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
termPrint("Commands: about · tools · skills · story · contact · email · offduty · whoami · date · open &lt; app&gt; · clear");
termPrint('<span class="dim">Apps: finder, about, notes, stickies, settings, photos, music, twitch, messages, mail, terminal, trash</span>');
}else if(cmd==="about"||cmd==="whoami"){
termPrint("Balaji Palani — Senior Scrum Master & Agile Delivery Lead, Mumbai.");
termPrint("7.5+ years in IT, 4.5+ as Scrum Master. CSM® · SAFe® 6 SSM. Ex-React/AWS.");
termPrint("Predictability 68% → 88%+ · impediments −40% · 3 squads / 25+ engineers.");
}else if(cmd==="tools"||cmd==="ls"){
TOOLS.forEach(function(t){termPrint(" "+esc(t.name)+" — "+esc(t.kind)+(t.live?' · <a href="'+t.live+'" target="_blank" rel="noopener">'+t.live.replace("https://","")+"</a>":""))});
termPrint('<span class="dim">12 tools, all 12 live. Opening Applications…</span>');
setTimeout(function(){openWin("finder")},450);
}else if(cmd==="skills"){
termPrint("CSM® · SAFe® 6 SSM · flow metrics & WIP limits · Jira admin (ACP-120 track)");
termPrint("Confluence · Miro · FigJam · Azure DevOps · Power BI · React · AWS");
}else if(cmd==="story"){
termPrint("MITS Global (UK BFSI)→ Verizon ART → CDP360 → Azure Soft. Opening Notes…");
setTimeout(function(){openWin("notes")},450);
}else if(cmd==="contact"){
termPrint("Email: balajinia@gmail.com");
termPrint("LinkedIn: https://www.linkedin.com/in/balajipalani92");
termPrint("GitHub: https://github.com/layyzee");
termPrint("Live site: https://layyzee.github.io/ · Mumbai · 0 days' notice");
}else if(cmd==="email"){
termPrint("balajinia@gmail.com — copying it for you.");
copyEmail();
}else if(cmd==="offduty"||cmd==="off-duty"){
termPrint("vibe coding · PS5 + BGMI · movies, all kinds · documentaries · making beats");
termPrint("old-school hip hop · SoundCloud underground · Twitch: PlaqueBoyMax, FaZe, AMP, CORE");
termPrint('<span class="dim">Opening Photos — the off-duty shelf…</span>');
setTimeout(function(){openWin("photos")},450);
}else if(cmd==="date"){
termPrint(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())+" IST");
}else if(cmd==="clear"){
$("#term-out").innerHTML="";
}else if(cmd==="open"){
if(openMap[arg]){termPrint("Opening "+arg+"…");setTimeout(function(){openWin(openMap[arg])},350)}
else termPrint("open: no such app: "+esc(arg||"(nothing)")+' — try "help"');
}else if(cmd==="sticky"||cmd==="stickies"||cmd==="board"){
termPrint("The board lives on. Opening Stickies…");
foundEgg("terminal");
setTimeout(function(){openWin("stickies")},400);
}else if(cmd==="eggs"){
termPrint("Eggs found: "+eggsFound.size+" of 4. Hints live on a yellow sticky, in the Trash, in a hidden file, and in an old cheat code.");
}else if(cmd==="sudo"){
termPrint("balaji is not in the sudoers file. This incident will be raised in the retro.");
}else if(cmd==="exit"){
termPrint("logout");setTimeout(function(){closeWin("terminal")},400);
}else{
termPrint("zsh: command not found: "+esc(cmd)+' — try "help"');
}
var body=$("#term-body");body.scrollTop=body.scrollHeight;
});
var WALLPAPERS=[{id:"golden",name:"Golden Gate"},{id:"silk",name:"Silk"},{id:"aurora",name:"Aurora"},{id:"original",name:"Original"}];
var wpIndex=0;
function applyWallpaper(){
document.body.classList.remove("wp-silk","wp-aurora","wp-original");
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
if(tile){tile.classList.toggle("on",on);tile.setAttribute("aria-pressed",on);tile.querySelector("span span").textContent=on?"On":"Off"}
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
viewgrid:function(){finderView="grid";$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x.dataset.fview==="grid");x.setAttribute("aria-pressed",x.dataset.fview==="grid")});renderFinder();openWin("finder")},
viewlist:function(){finderView="list";$$("[data-fview]").forEach(function(x){x.classList.toggle("on",x.dataset.fview==="list");x.setAttribute("aria-pressed",x.dataset.fview==="list")});renderFinder();openWin("finder")},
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
if(winState[w.id].open&&!winState[w.id].min&&!isMobile()){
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
var openMenu=null,menuOpener=null;
function hideMenus(restore){
var was=openMenu;openMenu=null;
$("#menus").innerHTML="";
$$("#menubar .mitem").forEach(function(b){b.classList.remove("open");b.setAttribute("aria-expanded","false")});
if(restore&&was&&menuOpener&&document.contains(menuOpener))menuOpener.focus({preventScroll:true});
}
function showMenu(btn){
var name=btn.dataset.menu;
if(openMenu===name){hideMenus();return}
hideMenus();hideCC();
openMenu=name;menuOpener=btn;
btn.classList.add("open");btn.setAttribute("aria-expanded","true");
var dd=document.createElement("div");
dd.className="dropdown show";dd.setAttribute("role","menu");dd.setAttribute("aria-label",btn.textContent.trim()+" menu");
dd.style.left=Math.max(6,btn.getBoundingClientRect().left-4)+"px";
dd.innerHTML=menuItems(name).map(function(item){
if(item[0]==="-")return "<hr>";
return '<button role="menuitem" data-menu-act="'+(item[2]||"")+'"'+(item[3]?" disabled":"")+'>'+
'<span>'+(item[4]?'<span class="check">✓</span>':"")+esc(item[0])+'</span>'+
(item[1]?'<span class="sc">'+item[1]+"</span>":"")+"</button>";
}).join("");
$("#menus").appendChild(dd);
var menuBtns=$$("button[data-menu-act]:not(:disabled)",dd);
dd.addEventListener("keydown",function(e){
var idx=menuBtns.indexOf(document.activeElement);
if(e.key==="ArrowDown"){e.preventDefault();menuBtns[(idx+1)%menuBtns.length].focus()}
else if(e.key==="ArrowUp"){e.preventDefault();menuBtns[(idx-1+menuBtns.length)%menuBtns.length].focus()}
else if(e.key==="Home"){e.preventDefault();menuBtns[0].focus()}
else if(e.key==="End"){e.preventDefault();menuBtns[menuBtns.length-1].focus()}
else if(e.key==="Escape"){e.preventDefault();hideMenus(true)}
else if(e.key==="Tab"){hideMenus(true)}
else if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
e.preventDefault();
var items=$$("#menubar .mitem"),at=items.indexOf(btn);
var next=items[(at+(e.key==="ArrowRight"?1:-1)+items.length)%items.length];
showMenu(next);
}});
if(menuBtns.length)menuBtns[0].focus({preventScroll:true});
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
tile.setAttribute("aria-pressed",tile.classList.contains("on"));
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
if(e.target.closest(".win")||isMobile())return;
e.preventDefault();
hideMenus();hideCC();
ctxEl.innerHTML=
'<button role="menuitem" data-ctx="folder">New Folder</button><hr>'+
'<button role="menuitem" data-ctx="wallpaper">Change Wallpaper…</button>'+
'<button role="menuitem" data-ctx="dark">Toggle Dark Mode</button><hr>'+
'<button role="menuitem" data-ctx="spotlight">Spotlight Search</button>'+
'<button role="menuitem" data-ctx="about">About This Balaji</button>';
ctxEl.classList.add("show");
ctxEl.style.left=Math.min(e.clientX,window.innerWidth-246)+"px";
ctxEl.style.top=Math.min(e.clientY,window.innerHeight-230)+"px";
var ctxBtns=$$("[data-ctx]",ctxEl);
ctxEl.onkeydown=function(e){
var idx=ctxBtns.indexOf(document.activeElement);
if(e.key==="ArrowDown"){e.preventDefault();ctxBtns[(idx+1)%ctxBtns.length].focus()}
else if(e.key==="ArrowUp"){e.preventDefault();ctxBtns[(idx-1+ctxBtns.length)%ctxBtns.length].focus()}
else if(e.key==="Escape"){e.preventDefault();hideCtx()}
};
if(ctxBtns.length)ctxBtns[0].focus({preventScroll:true});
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
f.setAttribute("aria-label","untitled folder — press Enter or double-click to open");f.addEventListener("dblclick",function(){openWin("finder")});f.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openWin("finder")}});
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
SPOT_INDEX.push({cat:"Tools ("+TOOLS.length+")",name:t.name,sub:t.kind,icon:t.icon,act:function(){openTool(t.id)}});
if(t.live)SPOT_INDEX.push({cat:"Tools ("+TOOLS.length+")",name:"Open "+t.name+" live app",sub:t.live.replace("https://","")+" — opens in a new tab",icon:t.icon,act:function(){window.open(t.live,"_blank","noopener")}});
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
var spotSel=0,spotResults=[],spotOpener=null,lpOpener=null,missionOpener=null;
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
if(on&&!el.classList.contains("show"))spotOpener=document.activeElement;
el.classList.toggle("show",on);
if(on){
hideMenus();hideCC();hideCtx();
$("#spot-input").value="";spotSel=0;renderSpot();
setTimeout(function(){$("#spot-input").focus()},40);
}else if(spotOpener&&document.contains(spotOpener)&&spotOpener!==document.body){spotOpener.focus({preventScroll:true});spotOpener=null}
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
if(on&&!el.classList.contains("show"))missionOpener=document.activeElement;
el.classList.toggle("show",on);
if(on){hideMenus();hideCC();toggleLaunchpad(false);toggleSpotlight(false);dismissRecruiterNote();renderMission();
var first=$("#mc-grid .mc-card");if(first)first.focus({preventScroll:true});else{$("#mission").tabIndex=-1;$("#mission").focus({preventScroll:true})}}
else if(missionOpener&&document.contains(missionOpener)&&missionOpener!==document.body){missionOpener.focus({preventScroll:true});missionOpener=null}
}
function renderMission(){
var open=WINDOWS.filter(function(w){return winState[w.id].open&&!winState[w.id].min})
.sort(function(a,b){return(+b.el.style.zIndex||0)-(+a.el.style.zIndex||0)});
var grid=$("#mc-grid");
if(!open.length){grid.innerHTML='<div class="mc-empty">No open windows.<br>Open an app from the Dock, then press F3.</div>';return}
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
return '<button class="lp-item" data-lp="'+LP_ITEMS.indexOf(item)+'">'+appIcon(item.icon,isMobile()?62:76)+"<span>"+esc(item.name)+"</span></button>";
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
if(on&&!el.classList.contains("show"))lpOpener=document.activeElement;
el.classList.toggle("show",on);
if(on){
hideMenus();hideCC();
$("#lp-input").value="";renderLaunchpad();
setTimeout(function(){if(!isMobile())$("#lp-input").focus()},40);
}else if(lpOpener&&document.contains(lpOpener)&&lpOpener!==document.body){lpOpener.focus({preventScroll:true});lpOpener=null}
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
:"Hidden thing found ("+eggsFound.size+" of 4). There are more.");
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
if(isMobile()||e.target.closest("button"))return;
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
function showHint(){ if(hintShown)return;hintShown=true; if(isMobile())return;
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
el.classList.remove("show");document.body.classList.remove("rn-visible");clearTimeout(rnTimer);rnTimer=null;
}
function scheduleRecruiterNote(){
var hash=(location.hash||"").replace(/^#/,"").toLowerCase();
if(hash==="resume"||hash==="mail")return;
try{
if(sessionStorage.getItem("balaji-os-recruiter-note"))return;
}catch(e){}
setTimeout(function(){
var h=(location.hash||"").replace(/^#/,"").toLowerCase();
if(h==="resume"||h==="mail")return;
var el=$("#recruiter-note");if(!el)return;
try{sessionStorage.setItem("balaji-os-recruiter-note","1")}catch(e){}
rnShown=true;el.classList.add("show");document.body.classList.add("rn-visible");rnArm(isMobile()?7000:12000);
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
if(!$("#recruiter-card").hidden){closeRecruiterCard(true);return}
if(tourStep>=0){endTour(true);return}
if($("#mission").classList.contains("show")){toggleMission(false);return}
hideMenus(true);if(ccEl.classList.contains("show")){hideCC();$("#cc-toggle").focus({preventScroll:true})}hideCtx();toggleSpotlight(false);toggleLaunchpad(false);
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
if(sticky&&sticky.style.top&&!isMobile()){
var maxTop=Math.max(4,stage.clientHeight-sticky.offsetHeight-dockReserve());
sticky.style.top=Math.min(parseFloat(sticky.style.top)||4,maxTop)+"px";
var maxLeft=Math.max(4,stage.clientWidth-sticky.offsetWidth-4);
sticky.style.left=Math.min(Math.max(parseFloat(sticky.style.left)||4,4),maxLeft)+"px";
}
}
window.addEventListener("resize",refit);
window.addEventListener("orientationchange",function(){setTimeout(refit,60)});
if(window.visualViewport)window.visualViewport.addEventListener("resize",refit);

/* Recruiter card: first-open glass introduction, once per session.
   Desktop: card replaces the auto-opened welcome (About/restored windows
   are deferred until close) and sits centre, clear of the left widgets.
   Mobile: compact bottom sheet above Search/dock, aligned to an icon-row
   boundary so no home-icon row is half-covered.
   Suppressed on deep links. Tour is a real 3-step sequence. */
var rcReturnFocus=null,tourStep=-1,rcDeferredWelcome=false,rcPending=false;
function recruiterCardEligible(){
var hash=(location.hash||"").replace(/^#/,"").toLowerCase();
if(hash)return false;
try{if(sessionStorage.getItem("balaji-os-recruiter-card"))return false}catch(e){}
return true;
}
function revealDeferredWelcome(){
var saved=prefs.windows||null,active=prefs.active,restored=false;
if(saved){
WINDOWS.forEach(function(w){
var g=saved[w.id];
if(g&&g.open){openWin(w.id);if(g.min)minimiseWin(w.id);restored=true}
});
if(restored&&active&&winState[active]&&winState[active].open&&!winState[active].min)focusWin(active,true);
}
if(!restored)openWin("about");
}
function closeRecruiterCard(restore,reveal){
var el=$("#recruiter-card");if(!el||el.hidden)return;
el.hidden=true;document.body.classList.remove("rc-visible");
if(reveal!==false&&rcDeferredWelcome){
rcDeferredWelcome=false;revealDeferredWelcome();return;
}
if(reveal===false)rcDeferredWelcome=false;
if(restore!==false&&rcReturnFocus&&document.contains(rcReturnFocus))rcReturnFocus.focus({preventScroll:true});
}
function positionRecruiterCard(){
var el=$("#recruiter-card");if(!el||el.hidden)return;
el.style.bottom="";
if(!isMobile())return;
var card=el.getBoundingClientRect(),top=card.top,shift=0;
$$("#ios-home .ios-app").forEach(function(a){
var r=a.getBoundingClientRect();
if(r.top<top-1&&r.bottom>top+1)shift=Math.max(shift,top-r.top+2);
});
if(shift>0)el.style.bottom="calc(var(--safe-b) + "+Math.ceil(162+shift)+"px)";
}
function scheduleRecruiterCard(){
if(!rcPending)return;
setTimeout(function(){
rcPending=false;
if(!recruiterCardEligible()){rcDeferredWelcome=false;return}
if(WINDOWS.some(function(w){return winState[w.id]&&winState[w.id].open})){rcDeferredWelcome=false;return}
var el=$("#recruiter-card");if(!el){rcDeferredWelcome=false;return}
try{sessionStorage.setItem("balaji-os-recruiter-card","1")}catch(e){}
rcReturnFocus=document.activeElement;
el.hidden=false;document.body.classList.add("rc-visible");
dismissRecruiterNote();
positionRecruiterCard();
requestAnimationFrame(positionRecruiterCard);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(positionRecruiterCard);
setTimeout(positionRecruiterCard,400);
$("#rc-title").focus({preventScroll:true});
},750);
}
window.addEventListener("resize",positionRecruiterCard);
var TOUR=[
{text:"Tour 1 of 3 · Apex Agile — the flagship. SpecForge and IncidentOps push work in; Radar and Flow Pulse read it back.",run:function(){openTool("apex")}},
{text:"Tour 2 of 3 · All 12 live tools. Apex is selected; double-click any tool to open its story and live link.",run:function(){finderSide="tools";finderSel="apex";renderFinder();openWin("finder")}},
{text:"Tour 3 of 3 · Résumé, contact blurred. That is the tour — the desktop is yours to explore.",run:function(){openWin("resume")}}
];
function showTourStep(){
var bar=$("#tour-bar");
if(tourStep<0||tourStep>=TOUR.length){bar.hidden=true;tourStep=-1;return}
bar.hidden=false;
$("#tour-text").textContent=TOUR[tourStep].text;
$("#tour-next").textContent=tourStep===TOUR.length-1?"Finish":"Next";
TOUR[tourStep].run();
$("#tour-next").focus({preventScroll:true});
}
function endTour(restore){
tourStep=-1;$("#tour-bar").hidden=true;
if(restore&&rcReturnFocus&&document.contains(rcReturnFocus))rcReturnFocus.focus({preventScroll:true});
}
(function(){
var el=$("#recruiter-card");if(!el)return;
$("#rc-close").addEventListener("click",function(){closeRecruiterCard(true,true)});
$("#rc-resume").addEventListener("click",function(){closeRecruiterCard(false,false);openWin("resume")});
$("#rc-tour").addEventListener("click",function(){closeRecruiterCard(false,false);tourStep=0;showTourStep()});
$("#tour-next").addEventListener("click",function(){tourStep++;showTourStep()});
$("#tour-end").addEventListener("click",function(){endTour(true)});
el.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();closeRecruiterCard(true,true)}});
})();
var bootDone=false;
function finishBoot(){
if(bootDone)return;bootDone=true;
var bootEl=$("#boot");
bootEl.classList.add("gone");
setTimeout(function(){bootEl.style.display="none"},480);
rcPending=recruiterCardEligible();
var routed=rcPending?false:routeFromHash();
if(rcPending&&!isMobile()){rcDeferredWelcome=true}
else if(!routed&&!isMobile()){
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
scheduleRecruiterCard();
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

/* mode switch phone/desktop: refit windows, re-render widgets */
var lastMobile=isMobile();
function applyMode(){
  var m=isMobile();
  if(m!==lastMobile){hideMenus();hideCC();hideCtx();if(m){$("#hint").classList.remove("show");WINDOWS.forEach(function(w){w.el.classList.remove("maxed");if(winState[w.id])winState[w.id].maxed=false})}lastMobile=m;renderWidgets();renderIOS()}
  refit();
}
(function(){var mq=window.matchMedia("(max-width:760px)");if(mq.addEventListener)mq.addEventListener("change",applyMode);else if(mq.addListener)mq.addListener(applyMode)})();
window.addEventListener("resize",applyMode);
if(typeof prefs.wpName==="string"){var _wpi=WALLPAPERS.findIndex(function(w){return w.id===prefs.wpName});wpIndex=_wpi>=0?_wpi:0}else if(typeof prefs.wp==="number"&&prefs.wp>0){wpIndex=3} applyWallpaper();
if(prefs.dark)toggleDark(true);
updateDock();
bootDone=false;setTimeout(finishBoot,window.matchMedia("(prefers-reduced-motion:reduce)").matches?60:(window.__bootDur||920));
