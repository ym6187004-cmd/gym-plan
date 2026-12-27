var CACHE='gym-plan-v1',MAX=3*24*3600*1000;
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(cache){
    return cache.match(req,{ignoreSearch:true}).then(function(hit){
      if(hit){
        var d=Date.parse(hit.headers.get('date')||'');
        if(d&&Date.now()-d<MAX)return hit;
      }
      return fetch(req).then(function(res){
        if(res&&res.status===200)cache.put(req,res.clone());
        return res;
      }).catch(function(){return hit});
    });
  }));
});
