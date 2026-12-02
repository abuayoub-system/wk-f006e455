/* v2 */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.origin!==self.location.origin||e.request.method!=='GET')return;var p=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);e.respondWith(p.catch(function(){return new Response('',{status:504});}));});
