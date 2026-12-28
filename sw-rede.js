/* 27/12/2026: service worker so para o Chrome deixar INSTALAR o app (sair do Median, que travava).
   Nao guarda nada em cache: toda requisicao vai para a rede, como hoje (o cache antigo ja deu PDF de versao velha). */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ if(e.request.mode==='navigate'){ e.respondWith(fetch(e.request)); } });
