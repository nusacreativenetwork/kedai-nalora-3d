/* Kedai Nalora 3D — service worker cache-first, offline penuh. */
var CACHE = 'kedainalora3d-v1';
var SHELL = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install', function(e){e.waitUntil(
  caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate', function(e){e.waitUntil(
  caches.keys().then(function(ks){return Promise.all(ks.map(function(k){
    return k===CACHE?null:caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch', function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(r){
      if(r&&r.ok&&new URL(e.request.url).origin===self.location.origin){
        var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});}
      return r;
    }).catch(function(){
      if(e.request.mode==='navigate')return caches.match('./index.html');
      return Response.error();});
  }));});
