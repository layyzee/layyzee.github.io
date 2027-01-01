/* Balaji OS service worker — offline shell, honest updates:
   navigations are network-first (fresh HTML wins, cache is fallback),
   static assets are cache-first under a versioned cache name.
   Bump happens automatically via the content-hash version below. */
var CACHE="balaji-os-95eceb49";
var CORE=["./","index.html","assets/app.css?v=95eceb49","assets/app.js?v=95eceb49",
"manifest.webmanifest","assets/wallpaper-golden.webp","assets/wallpaper-golden-mobile.webp","assets/wallpaper-silk.webp","assets/wallpaper-silk-mobile.webp",
"assets/wallpaper-aurora.webp","assets/wallpaper-aurora-mobile.webp","assets/wallpaper.webp",
"assets/profile.webp","assets/icon-192.png","assets/icon-512.png",
"assets/icon-maskable-512.png","assets/apple-touch-icon.png","favicon.svg"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(req.mode==="navigate"){
    e.respondWith(fetch(req).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put("index.html",copy)});
      return res;
    }).catch(function(){return caches.match("index.html")}));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:false}).then(function(hit){
    if(hit)return hit;
    return fetch(req).then(function(res){
      if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy)});}
      return res;
    });
  }));
});
