// ==UserScript==
// @name Force Dark Mode
// @match *://*/*
// @run-at document-start
// @grant none
// ==/UserScript==
(()=>{const r=/^(only\s+light|light\s+only)$/i,f=()=>{document.querySelectorAll('meta[name="color-scheme" i]').forEach(m=>{if(r.test(m.content.trim()))m.remove()});for(const e of[document.documentElement,document.body])if(e&&r.test(getComputedStyle(e).colorScheme))e.style.setProperty("color-scheme","light","important")};f();document.addEventListener("DOMContentLoaded",f,{once:true});addEventListener("load",f,{once:true})})();