"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function activityPage() {
  if (navigator.doNotTrack==="1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  const path = location.pathname.replace(/^\/(en|fr|es|de)(?=\/|$)/,"").replace(/\/$/,"");
  if (/^\/gestao(?:\/|$)/.test(path)) return;
  if (!path) return "home";
  return path.match(/^\/(?:imoveis|zonas)\/([a-z0-9-]+)$/)?.[1] || "other";
}
export function track(action:"view"|"phone"|"whatsapp"|"copy"|"share") {
  const page = activityPage();
  if (!page) return;
  void fetch("/api/activity",{
    method:"POST",keepalive:true,credentials:"omit",referrerPolicy:"origin",
    headers:{"Content-Type":"application/json"},body:JSON.stringify({page,action})
  }).catch(()=>{});
}
export default function ActivityTracker() {
  const path = usePathname();
  useEffect(()=>{
    let seen = false;
    function view() {
      if (seen || document.visibilityState !== "visible") return;
      seen = true;
      document.removeEventListener("visibilitychange",view);
      track("view");
    }
    function click(e:MouseEvent) {
      const href = e.target instanceof Element && e.target.closest("a")?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("tel:")) track("phone");
      if (href.startsWith("https://wa.me/")) track("whatsapp");
    }
    document.addEventListener("visibilitychange",view);
    const timer = setTimeout(view,0);
    document.addEventListener("click",click,true);
    return ()=>{
      clearTimeout(timer);
      document.removeEventListener("visibilitychange",view);
      document.removeEventListener("click",click,true);
    };
  },[path]);
  return null;
}
