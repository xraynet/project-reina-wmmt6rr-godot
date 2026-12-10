/* Per-language SEO metadata: title, description, Open Graph and Twitter cards.
   Static tags in each page's <head> carry the English defaults for crawlers
   that do not run JS; this file rewrites them when the visitor switches language. */
(function () {
  var BASE = "https://xraynet.github.io/project-reina-wmmt6rr-godot/";
  var IMG = BASE + "assets/icon.png";

  var PAGES = {
    index: {
      en: {
        title: "Project Reina — WMMT6RR Godot Fan-Made Port for Android, iOS & PC",
        desc: "Project Reina is a fan-made cross-platform WMMT6RR port built with Godot, running on Android, iOS and PC. Unofficial. Install guides for Android and iOS, resource pack import and troubleshooting."
      },
      zh: {
        title: "Project Reina — WMMT6RR 饭制 Godot 移植版（安卓 / iOS / PC）",
        desc: "Project Reina 是用 Godot 引擎制作的 WMMT6RR 饭制跨平台移植版，覆盖安卓、iOS 与 PC，非官方项目。提供安卓与 iOS 安装指南、资源包导入与常见问题排查。"
      }
    },
    android: {
      en: {
        title: "WMMT6RR Android Install Guide — Project Reina (Godot Fan Port)",
        desc: "Step by step: install the Project Reina APK, put the resource pack ZIP into Download/input, let the game unpack it, then pick a car. Includes troubleshooting."
      },
      zh: {
        title: "WMMT6RR 安卓安装指南 — Project Reina（Godot 饭制移植版）",
        desc: "分步讲解：安装 Project Reina 的 APK，把资源包 ZIP 放进 Download/input，游戏自动解包，然后选择车辆。附常见问题排查。"
      }
    },
    ios: {
      en: {
        title: "WMMT6RR iOS Install Guide — Project Reina (LiveContainer, No Signing)",
        desc: "Install the Project Reina iOS build with LiveContainer (no signing needed) or your own signing method, import the resource pack, and fix common issues."
      },
      zh: {
        title: "WMMT6RR iOS 安装指南 — Project Reina（LiveContainer 免签安装）",
        desc: "用 LiveContainer 容器免签安装 Project Reina，或使用自行获取的签名方式，导入资源包并排查常见问题。"
      }
    }
  };

  function key() {
    var p = location.pathname.split("/").pop() || "index.html";
    if (p.indexOf("android") === 0) return "android";
    if (p.indexOf("ios") === 0) return "ios";
    return "index";
  }

  function meta(sel, attr, value) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.setAttribute(attr, value);
  }

  window.applySeo = function (lang) {
    var set = PAGES[key()] || PAGES.index;
    var m = set[lang === "zh" ? "zh" : "en"];
    if (!m) return;

    document.title = m.title;
    meta('meta[name="description"]', "content", m.desc);
    meta('meta[property="og:title"]', "content", m.title);
    meta('meta[property="og:description"]', "content", m.desc);
    meta('meta[property="og:locale"]', "content", lang === "zh" ? "zh_CN" : "en_US");
    meta('meta[property="og:locale:alternate"]', "content", lang === "zh" ? "en_US" : "zh_CN");
    meta('meta[name="twitter:title"]', "content", m.title);
    meta('meta[name="twitter:description"]', "content", m.desc);

    var ld = document.getElementById("ld-json-page");
    if (ld) {
      try {
        var data = JSON.parse(ld.textContent);
        var item = Array.isArray(data) ? data[0] : data;
        if (item && item["@graph"]) {
          item["@graph"].forEach(function (n) {
            if (n["@type"] === "WebPage" || n["@type"] === "WebSite") {
              n.name = m.title;
              n.description = m.desc;
              n.inLanguage = lang === "zh" ? "zh-CN" : "en";
            }
          });
        }
        ld.textContent = JSON.stringify(data);
      } catch (e) {}
    }
  };

  /* run once on load so a returning Chinese visitor lands on Chinese metadata */
  var saved = null;
  try { saved = localStorage.getItem("wmmt6rr-lang"); } catch (e) {}
  var initial = (saved === "zh" || saved === "en")
    ? saved
    : (/^zh/i.test((navigator.languages && navigator.languages[0]) || navigator.language || "en") ? "zh" : "en");
  window.applySeo(initial);
})();