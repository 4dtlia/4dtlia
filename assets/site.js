/* 4dtlia HQ — nav, year, and region-based i18n (en / zh-Hant) */
(function () {
  "use strict";

  /* ---------- i18n dictionary ---------- */
  var STRINGS = {
    en: {
      html_lang: "en",
      title: "4dtlia — Autonomous Creative Studio & Multi-Brand Web Network",
      meta_description: "4dtlia is an independent creative studio and a network of brand sites — designed, built, and operated autonomously on the open web.",
      nav_brands: "Brands",
      nav_studio: "Studio",
      nav_how: "How it runs",
      hero_badge: "Autonomous Studio · Multi-Brand",
      hero_title: 'One studio. <span class="text-gold-400">Many brands.</span> Run autonomously.',
      hero_lead: "4dtlia is an independent creative studio and a network of brand sites — each one its own publication, product, or universe — designed, built, and operated on the open web by a small human team and an autonomous agent stack.",
      hero_cta1: "Explore the brands →",
      hero_cta2: "How it runs",
      brands_kicker: "Our Brands",
      brands_title: "Independent brands, one operating system",
      brands_lead: "Every brand keeps its own identity, audience, and site. What they share is the operating system underneath — not each other's readers.",
      brand_lumen_status: "Live",
      brand_lumen_line: "An independent publication on AI, software, and the autonomous web.",
      brand_lumen_cta: "Visit lumen-ia.pages.dev →",
      brand_soon_status: "Coming soon",
      brand_soon_line: "In development.",
      about_kicker: "The Studio",
      about_title: "Built like a studio, run like an operating system",
      about_body: "4dtlia exists to show that a small team can own a portfolio of brands on the open web without renting the web's usual machinery. Each brand is an independent site with its own audience and revenue; the studio shares only the plumbing — code, infrastructure, and the agents that keep everything running.",
      how_kicker: "How it runs",
      how_title: "Four pieces, one pipeline",
      how_1_title: "GitHub",
      how_1_body: "Code and versioning — every site is a repository; every publish is a commit.",
      how_2_title: "Cloudflare",
      how_2_body: "Public infrastructure — Pages, Workers, D1. Zero monthly cost, delivered worldwide.",
      how_3_title: "Local AI workstation",
      how_3_body: "The operating brain — an on-prem AI stack drafts, tests, deploys, and monitors around the clock.",
      how_4_title: "Human approval",
      how_4_body: "What ships is decided by people — new content passes a review queue before it goes live.",
      footer_line: "© 2026 4dtlia · Every brand is independent.",
      toggle_label: "EN",
    },
    zh: {
      html_lang: "zh-Hant",
      title: "4dtlia — 自主創意工作室同多品牌網頁網絡",
      meta_description: "4dtlia 係一間獨立創意工作室，亦係一組品牌網站網絡——喺開放網頁上自主設計、建立同營運。",
      nav_brands: "品牌",
      nav_studio: "工作室",
      nav_how: "點營運",
      hero_badge: "自主工作室 · 多品牌",
      hero_title: '一間工作室。 <span class="text-gold-400">多個品牌。</span>自主營運。',
      hero_lead: "4dtlia 係一間獨立創意工作室，亦係一組品牌網站網絡——每個品牌各係一個出版、產品或宇宙——由小型人類團隊同自主 agent 系統喺開放網頁上設計、建立同營運。",
      hero_cta1: "睇吓我哋嘅品牌 →",
      hero_cta2: "我哋點營運",
      brands_kicker: "我哋嘅品牌",
      brands_title: "獨立品牌，同一套營運系統",
      brands_lead: "每個品牌各保有自己的形象、受眾同網站。佢哋分享嘅只係底下嗰套營運系統，而唔係對方嘅讀者。",
      brand_lumen_status: "已上線",
      brand_lumen_line: "關於 AI、軟體同自主網頁嘅獨立出版。",
      brand_lumen_cta: "前往 lumen-ia.pages.dev →",
      brand_soon_status: "即將推出",
      brand_soon_line: "開發中。",
      about_kicker: "關於工作室",
      about_title: "用工作室方式建造，用營運系統方式運行",
      about_body: "4dtlia 嘅存在係為咗展示：一個小團隊可以喺開放網頁上擁有一組品牌，而唔使租用網頁慣常嘅機器。每個品牌係獨立網站，有自己嘅受眾同收益；工作室只分享底層——程式、基建，同維持一切運行嘅 agent。",
      how_kicker: "點營運",
      how_title: "四件嘢，一條管線",
      how_1_title: "GitHub",
      how_1_body: "程式同版本——每個網站一個 repo，每次發布一次 commit。",
      how_2_title: "Cloudflare",
      how_2_body: "公開基建——Pages、Workers、D1，每月零成本，全球分發。",
      how_3_title: "本地 AI 工作站",
      how_3_body: "營運大腦——本地 AI 系統全天候起草、測試、部署同監控。",
      how_4_title: "人類把關",
      how_4_body: "上線乜嘢由人決定——新內容要經過審核隊列先會上線。",
      footer_line: "© 2026 4dtlia · 每個品牌各自獨立。",
      toggle_label: "中",
    },
  };

  /* ---------- region/locale detection ---------- */
  var CJK_TIMEZONES = /Asia\/(Hong_Kong|Taipei|Shanghai|Macau|Singapore|Kuala_Lumpur|Jakarta|Manila|Bangkok)/;
  var CJK_LOCALES = /^zh/i;

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem("4dtlia_lang"); } catch (e) {}
    if (saved === "en" || saved === "zh") return saved;

    var nav = "";
    try {
      nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    } catch (e) {}
    if (CJK_LOCALES.test(nav)) return "zh";

    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (CJK_TIMEZONES.test(tz)) return "zh";
    } catch (e) {}

    return "en";
  }

  /* ---------- apply ---------- */
  var current = "en";

  function applyLang(code) {
    var dict = STRINGS[code];
    if (!dict) return;
    current = code;

    document.documentElement.lang = dict.html_lang;
    document.title = dict.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta_description);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hkey = htmlNodes[j].getAttribute("data-i18n-html");
      if (dict[hkey]) htmlNodes[j].innerHTML = dict[hkey];
    }

    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = dict.toggle_label;
      btn.setAttribute("aria-label", code === "en" ? "切換到中文" : "Switch to English");
    }

    try { localStorage.setItem("4dtlia_lang", code); } catch (e) {}
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyLang(detectLang());

    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        applyLang(current === "en" ? "zh" : "en");
      });
    }

    /* mobile nav */
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = !menu.classList.contains("hidden");
        if (open) menu.classList.add("hidden");
        else menu.classList.remove("hidden");
        toggle.setAttribute("aria-expanded", String(!open));
      });
      var links = menu.querySelectorAll("a");
      for (var k = 0; k < links.length; k++) {
        links[k].addEventListener("click", function () {
          menu.classList.add("hidden");
          toggle.setAttribute("aria-expanded", "false");
        });
      }
    }

    /* year in footer */
    var year = new Date().getFullYear();
    var foot = document.querySelector("[data-i18n='footer_line']");
    if (foot) foot.textContent = foot.textContent.replace("© 2026", "© " + year);
  });
})();
