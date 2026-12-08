/* 常に最新を取りに行く(つながらないときだけ前回の保存分を使う) */
var CACHE="grn-v1";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    fetch(r,{cache:"no-cache"}).then(function(res){
      var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)});return res;
    }).catch(function(){return caches.match(r)})
  );
});
