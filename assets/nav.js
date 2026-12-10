/* Shared site navigation + theme controller for Project Reina guide pages. */
(function () {
  var GH = "https://github.com/xraynet/project-reina-wmmt6rr-godot";
  var YT = "https://www.youtube.com/channel/UCweqGW7yHx5aRhmfDKmVXJg?sub_confirmation=1";
  var DC = "https://discord.gg/gnsMmPHvbr";

  var TEXT = {
    en: {
      home: "Home",
      star: "Star",
      sub: "Sub",
      dc: "DC",
      share: "Share",
      starTip: "Star on GitHub",
      ytTip: "Subscribe on YouTube",
      dcTip: "Join Discord — the game and resource packs are downloaded there",
      dcTipLocked: "Star and Subscribe first to unlock — downloads are in Discord",
      shareTip: "Share this page",
      shareCopied: "Copied!",
      shareText: "Project Reina — WMMT6RR fan-made Godot mobile port, plus install guides for Android and iOS.",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode"
    },
    zh: {
      home: "首页",
      star: "点星",
      sub: "订阅",
      dc: "DC",
      share: "分享",
      starTip: "在 GitHub 点星",
      ytTip: "订阅 YouTube 频道",
      dcTip: "加入 Discord — 游戏与资源包都在里面下载",
      dcTipLocked: "先点星并订阅，即可解锁 — 游戏与资源包在 Discord 下载",
      shareTip: "分享本页面",
      shareCopied: "已复制！",
      shareText: "Project Reina — WMMT6RR 饭制 Godot 移动端移植版，附安卓与 iOS 安装指南。",
      toLight: "切换到日间模式",
      toDark: "切换到夜间模式"
    }
  };

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  /* ---------- theme ---------- */
  function autoTheme() {
    var h = new Date().getHours();
    return (h >= 7 && h < 19) ? "light" : "dark";
  }
  function currentTheme() {
    return read("wmmt6rr-theme") || autoTheme();
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "light" ? "#f5f7fa" : "#0f1115");
  }
  applyTheme(currentTheme());

  /* ---------- language ---------- */
  function detectLang() {
    var tag = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return /^zh/i.test(tag) ? "zh" : "en";
  }
  function currentLang() {
    var s = read("wmmt6rr-lang");
    return (s === "zh" || s === "en") ? s : detectLang();
  }

  /* ---------- discord lock ---------- */
  function bothDone() {
    return read("wmmt6rr-star") === "1" && read("wmmt6rr-yt") === "1";
  }
  function dcReady() {
    return read("wmmt6rr-dc") === "1";
  }

  /* ---------- icons ---------- */
  var BELL = '<svg class="bell" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a6 6 0 0 0-6 6v3.6L4.6 15A1 1 0 0 0 5.5 16.5h13a1 1 0 0 0 .9-1.5L18 11.6V8a6 6 0 0 0-6-6Zm0 20a3 3 0 0 0 2.8-2H9.2A3 3 0 0 0 12 22Z"/></svg>';
  var SHARE = '<svg class="ic" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 16.1a3 3 0 0 0-2 .8l-7.1-4.2c0-.2.1-.4.1-.6s0-.4-.1-.6L16 7.3a3 3 0 1 0-1-2.2c0 .2 0 .4.1.6L8 9.9a3 3 0 1 0 0 4.2l7.1 4.2c0 .2-.1.4-.1.6a3 3 0 1 0 3-2.8Z"/></svg>';
  var SUN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-14a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V20a1 1 0 0 1 1-1ZM3 12a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm16 0a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H20a1 1 0 0 1-1-1ZM5.6 5.6a1 1 0 0 1 1.4 0l1 1a1 1 0 1 1-1.4 1.4l-1-1a1 1 0 0 1 0-1.4Zm10.4 10.4a1 1 0 0 1 1.4 0l1 1a1 1 0 0 1-1.4 1.4l-1-1a1 1 0 0 1 0-1.4Zm2.4-10.4a1 1 0 0 1 0 1.4l-1 1a1 1 0 1 1-1.4-1.4l1-1a1 1 0 0 1 1.4 0ZM7 17a1 1 0 0 1 0 1.4l-1 1a1 1 0 0 1-1.4-1.4l1-1A1 1 0 0 1 7 17Z"/></svg>';
  var MOON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';

  function pageKey() {
    var p = location.pathname.split("/").pop() || "index.html";
    if (p.indexOf("android") === 0) return "android";
    if (p.indexOf("ios") === 0) return "ios";
    return "home";
  }

  function render(root) {
    var lang = currentLang();
    var t = TEXT[lang];
    var theme = currentTheme();
    var active = pageKey();
    var locked = !dcReady();

    var plat =
      '<div class="plat-switch">' +
        '<a href="index.html"' + (active === "home" ? ' class="active"' : '') + ' data-i18n-nav="home">' + t.home + '</a>' +
        '<a href="android.html"' + (active === "android" ? ' class="active"' : '') + '>Android</a>' +
        '<a href="ios.html"' + (active === "ios" ? ' class="active"' : '') + '>iOS</a>' +
      '</div>';

    root.innerHTML =
      '<div class="nav-inner">' +
      '<div class="top-left">' +
        '<a class="brand" href="index.html"><img class="brand-logo" src="assets/icon.png" alt="" width="24" height="24">Project<span class="accent"> Reina</span></a>' +
        plat +
      '</div>' +
      '<div class="top-right nav-actions">' +
        '<a class="nav-star navtip" href="' + GH + '" target="_blank" rel="noopener" onclick="SiteNav.done(\'star\')" data-tip="' + t.starTip + '"><span class="s">★</span><span class="lbl">' + t.star + '</span></a>' +
        '<a class="nav-yt navtip" href="' + YT + '" target="_blank" rel="noopener" onclick="SiteNav.done(\'yt\')" data-tip="' + t.ytTip + '">' + BELL + '<span class="lbl">' + t.sub + '</span></a>' +
        '<a class="nav-dc navtip ' + (locked ? '' : 'unlocked') + '" id="navDc" href="' + DC + '" target="_blank" rel="noopener" aria-disabled="' + (locked ? 'true' : 'false') + '" data-tip="' + (locked ? t.dcTipLocked : t.dcTip) + '"><svg class="d" viewBox="0 0 127.14 96.36" width="16" height="12" aria-hidden="true"><path fill="#5865F2" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg><span class="lbl">' + t.dc + '</span></a>' +
        '<button class="nav-share navtip" id="navShare" type="button" onclick="SiteNav.share()" data-tip="' + t.shareTip + '">' + SHARE + '<span class="lbl" id="shareLbl">' + t.share + '</span></button>' +
        '<button class="nav-theme navtip" type="button" onclick="SiteNav.toggleTheme()" data-tip="' + (theme === "light" ? t.toDark : t.toLight) + '">' + (theme === "light" ? SUN : MOON) + '</button>' +
        '<div class="lang-switch" role="tablist" aria-label="Language">' +
          '<button type="button" id="btn-en" class="' + (lang === "en" ? "active" : "") + '" onclick="SiteNav.lang(\'en\')">EN</button>' +
          '<button type="button" id="btn-zh" class="' + (lang === "zh" ? "active" : "") + '" onclick="SiteNav.lang(\'zh\')">中文</button>' +
        '</div>' +
      '</div>' +
      '</div>';

    var dc = document.getElementById("navDc");
    if (dc) {
      dc.addEventListener("click", function (e) {
        if (dc.getAttribute("aria-disabled") === "true") {
          e.preventDefault();
          dc.classList.add("show-tip");
          clearTimeout(dc._tipTimer);
          dc._tipTimer = setTimeout(function () { dc.classList.remove("show-tip"); }, 2400);
        }
      });
    }
  }

  var counting = false;

  function startCountdown() {
    if (counting) return;
    var b = document.getElementById("navDc");
    if (!b) return;
    counting = true;
    b.classList.add("counting");
    var lbl = b.querySelector(".lbl");
    var n = 3;
    (function tick() {
      if (n > 0) {
        if (lbl) lbl.textContent = n + "s";
        n--;
        setTimeout(tick, 1000);
        return;
      }
      counting = false;
      store("wmmt6rr-dc", "1");
      if (root) render(root);
    })();
  }

  var root = null;

  function mount() {
    root = document.getElementById("site-nav");
    if (!root) return;
    root.className = "topbar";
    if (bothDone() && !dcReady()) store("wmmt6rr-dc", "1");
    render(root);
    var lang = currentLang();
    if (typeof window.setLang === "function") window.setLang(lang, false);
  }

  window.SiteNav = {
    sync: function () { if (root) render(root); },
    lang: function (l) {
      if (typeof window.setLang === "function") window.setLang(l);
      else store("wmmt6rr-lang", l);
      if (root) render(root);
    },
    done: function (key) {
      store("wmmt6rr-" + key, "1");
      if (root) render(root);
      if (bothDone() && !dcReady()) startCountdown();
    },
    toggleTheme: function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      store("wmmt6rr-theme", next);
      applyTheme(next);
      if (root) render(root);
    },
    share: function () {
      var t = TEXT[currentLang()];
      var data = { title: "Project Reina — WMMT6RR Godot mobile port", text: t.shareText, url: location.href };
      var lbl = document.getElementById("shareLbl");
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(location.href).then(function () {
        if (!lbl) return;
        lbl.textContent = t.shareCopied;
        setTimeout(function () { lbl.textContent = TEXT[currentLang()].share; }, 1800);
      }).catch(function () {});
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();