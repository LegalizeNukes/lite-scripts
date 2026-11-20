// ==UserScript==
// @name         Redirect Reddit
// @match        https://*.reddit.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(()=>{const l=location,h=l.hostname;if(top===self&&!l.pathname.startsWith('/embed/')&&(h==='reddit.com'||h.endsWith('.reddit.com')))l.replace('https://safereddit.com'+l.pathname+l.search+l.hash)})();