/* 옛 POT JOB 앱의 서비스워커를 걷어 냅니다 — 주소가 RAPO(www.rapojob.co.kr)로 옮겼습니다 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(self.registration.unregister());
});
