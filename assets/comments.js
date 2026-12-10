/* giscus comments: lazy mount + follow the site theme and language switches. */
(function () {
  var REPO = "xraynet/project-reina-wmmt6rr-godot";
  var REPO_ID = "R_kgDOWC-4yA";
  var CATEGORY = "Announcements";
  var CATEGORY_ID = "DIC_kwDOWC-4yM4DNIR8";

  var host = document.getElementById("giscusHost");
  if (!host) return;

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function theme() {
    var s = read("wmmt6rr-theme");
    if (s === "light" || s === "dark") return s;
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    var h = new Date().getHours();
    return (h >= 7 && h < 19) ? "light" : "dark";
  }

  function lang() {
    var s = read("wmmt6rr-lang");
    if (s === "zh" || s === "en") return s === "zh" ? "zh-CN" : "en";
    var tag = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return /^zh/i.test(tag) ? "zh-CN" : "en";
  }

  function frame() {
    return host.querySelector("iframe.giscus-frame");
  }

  function post(cfg) {
    var f = frame();
    if (f && f.contentWindow) {
      f.contentWindow.postMessage({ giscus: { setConfig: cfg } }, "https://giscus.app");
      return true;
    }
    return false;
  }

  var mounted = false;
  function mount() {
    if (mounted) return;
    mounted = true;
    var s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.setAttribute("data-repo", REPO);
    s.setAttribute("data-repo-id", REPO_ID);
    s.setAttribute("data-category", CATEGORY);
    s.setAttribute("data-category-id", CATEGORY_ID);
    s.setAttribute("data-mapping", "pathname");
    s.setAttribute("data-strict", "0");
    s.setAttribute("data-reactions-enabled", "1");
    s.setAttribute("data-emit-metadata", "0");
    s.setAttribute("data-input-position", "top");
    s.setAttribute("data-theme", theme());
    s.setAttribute("data-lang", lang());
    s.setAttribute("data-loading", "eager");
    host.appendChild(s);
  }

  /* mount right away: the thread is short, no point deferring it */
  mount();

  /* theme: nav.js flips the data-theme attribute, theme switcher persists too */
  new MutationObserver(function () { post({ theme: theme() }); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  /* language: the pages expose setLang, nav.js calls it */
  function wrapLang() {
    if (typeof window.setLang !== "function" || window.setLang.__giscusWrapped) return;
    var orig = window.setLang;
    var wrapped = function (l, persist) {
      orig(l, persist);
      post({ lang: l === "zh" ? "zh-CN" : "en" });
    };
    wrapped.__giscusWrapped = true;
    window.setLang = wrapped;
  }
  wrapLang();
  document.addEventListener("DOMContentLoaded", wrapLang);

})();