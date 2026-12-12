/* ============================================================
   COOKIE CONSENT + GOOGLE ANALYTICS
   ============================================================
   UK law (PECR + UK GDPR) says a site must ask before it sets
   non-essential cookies, like the ones Google Analytics uses.

   How this file works:
   - The first time someone visits, a small banner appears at the
     bottom of the page with "Accept" and "Reject" buttons.
   - Google Analytics ONLY loads after the visitor clicks Accept.
     If they click Reject (or ignore the banner), it never loads.
   - Their choice is remembered in their own browser, so the
     banner doesn't keep coming back.
   - The "Cookie settings" link in the footer re-opens the banner
     so anyone can change their mind at any time.

   To change your Google Analytics ID, edit GA_ID below.
   ============================================================ */
(function () {
  var GA_ID = "G-F6G9RSG4MN";
  var KEY = "sd-cookie-consent"; // "accepted" or "rejected"

  // Works out the link to privacy.html from wherever this page is.
  var inSubfolder = /\/(articles|tactical-lab)\/[^/]+$/.test(window.location.pathname);
  var PRIVACY_URL = (inSubfolder ? "../" : "") + "privacy.html";

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  var gaLoaded = false;
  function loadAnalytics() {
    if (gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  // Removes any Google Analytics cookies (names start with "_ga").
  function clearAnalyticsCookies() {
    var host = window.location.hostname;
    var domains = ["", host, "." + host];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") === 0) {
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function injectStyles() {
    if (document.getElementById("sd-consent-style")) return;
    var css =
      ".sd-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;" +
      "background:#14224B;color:#fff;border-radius:10px;padding:16px 18px;box-shadow:0 8px 30px rgba(0,0,0,.3);" +
      "font-size:14px;line-height:1.5}" +
      ".sd-consent p{margin:0 0 12px}" +
      ".sd-consent a{color:#fff;text-decoration:underline}" +
      ".sd-consent-btns{display:flex;gap:10px;flex-wrap:wrap}" +
      ".sd-consent button{font:inherit;font-weight:600;border-radius:6px;padding:8px 16px;cursor:pointer;" +
      "border:1px solid #fff;background:transparent;color:#fff}" +
      ".sd-consent button.sd-consent-accept{background:#fff;color:#14224B}";
    var style = document.createElement("style");
    style.id = "sd-consent-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function hideBanner() {
    var el = document.getElementById("sd-consent");
    if (el) el.parentNode.removeChild(el);
  }

  function showBanner() {
    hideBanner();
    injectStyles();
    var el = document.createElement("div");
    el.id = "sd-consent";
    el.className = "sd-consent";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Cookie choice");
    el.innerHTML =
      "<p>I'd like to use Google Analytics cookies to see which pages people read, so I can write more of what you enjoy. " +
      "They're only set if you click Accept. <a href=\"" + PRIVACY_URL + "\">Privacy &amp; cookies</a></p>" +
      "<div class=\"sd-consent-btns\">" +
      "<button type=\"button\" class=\"sd-consent-accept\">Accept</button>" +
      "<button type=\"button\" class=\"sd-consent-reject\">Reject</button>" +
      "</div>";
    el.querySelector(".sd-consent-accept").addEventListener("click", function () {
      setChoice("accepted");
      hideBanner();
      loadAnalytics();
    });
    el.querySelector(".sd-consent-reject").addEventListener("click", function () {
      var wasAccepted = getChoice() === "accepted";
      setChoice("rejected");
      clearAnalyticsCookies();
      hideBanner();
      // If Analytics was already running on this page, reload so it stops.
      if (wasAccepted && gaLoaded) window.location.reload();
    });
    document.body.appendChild(el);
  }

  // Footer "Cookie settings" link calls this.
  window.sdCookieSettings = function () { showBanner(); return false; };

  var choice = getChoice();
  if (choice === "accepted") {
    loadAnalytics();
  } else {
    if (choice === "rejected") clearAnalyticsCookies();
    if (!choice) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", showBanner);
      } else {
        showBanner();
      }
    }
  }
})();
