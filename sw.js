// JJLoVEQQ: รับแจ้งเตือนจาก Mac (ไม่มีข้อมูลในตัวแจ้งเตือน ต้องอ่านข้อความจากตัวเชื่อมด้วยรหัสล็อกอินของเครื่องนี้)
const API="https://script.google.com/macros/s/AKfycbxVQy1Hz0G96XM-y6jYiMbGihteMyouEljPj_8Hw2n4jq51GnmQZcY9JDGoS1RlRiP0/exec";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
async function tok(){try{const c=await caches.open("jj");const r=await c.match("tok");return r?await r.text():""}catch(e){return ""}}
self.addEventListener("push",e=>{e.waitUntil((async()=>{
  let title="JJLoVEQQ 💜",body="มีเรื่องต้องดูบน Mac";
  try{const t=await tok();if(t){const r=await (await fetch(API+"?p=pm&tok="+encodeURIComponent(t),{cache:"no-store"})).json();
    if(r.ok&&r.m){title=r.m.title||title;body=r.m.msg||body}}}catch(e){}
  try{if(self.navigator.setAppBadge) await self.navigator.setAppBadge(1)}catch(e){}
  await self.registration.showNotification(title,{body,icon:"icon-180.png",tag:"jj"+Date.now()});
})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():self.clients.openWindow("./m.html")))});
