// NetraGuard moved to netraguard.nectarguard.in: clear the old saved copy and step aside
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ng-netra-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>c.forEach(w=>w.navigate(w.url)))));
