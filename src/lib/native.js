// Helpers for the packaged Windows (Electron) and Android (Capacitor) apps. On the normal website they do nothing.
import { SITE } from "../content.js";
export const isAndroid = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
export const isElectron = () => /Electron/.test(navigator.userAgent);
export const isNative = () => isAndroid() || isElectron();
export const openExternal = (url) => window.open(url, "_system"); // Capacitor opens the system browser; Electron's window handler does the same

// Inside the apps, links that leave the app (target=_blank or other websites) open in the normal browser,
// and file downloads (PDFs) are fetched from the live site, because the app's own web view can't save them.
export function initNative() {
  if (!isNative()) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented) return;
    const href = a.getAttribute("href") || "";
    if (/^(tel:|mailto:|#)/.test(href) || href.startsWith("data:")) return;
    const url = new URL(a.href, location.href);
    const external = url.origin !== location.origin;
    if (a.hasAttribute("download") && !external) { e.preventDefault(); openExternal(SITE.url + url.pathname); return; }
    if (external || a.target === "_blank") { e.preventDefault(); openExternal(url.href); }
  }, true);
}
