// Pixel de Meta: visitas y eventos del embudo. Sin número de pixel no se carga nada.
import { CONFIG } from "./config.js";
window.trk = function () {};
if (/^\d+$/.test(CONFIG.pixelId)) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("init", CONFIG.pixelId); fbq("track", "PageView");
  window.trk = (ev, params, eventID) => { try { fbq("track", ev, params || {}, eventID ? { eventID } : undefined); } catch (e) {} };
}
export const trk = (...a) => window.trk(...a);
