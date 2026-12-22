/* YUSUF83 privacy and optional analytics consent */
(function () {
  "use strict";
  var choiceKey = "yusuf83-cookie-choice-v1";
  var sessionKey = "y83_visitor_session_v1";
  var analyticsLoaded = false;

  function loadOptionalAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", "G-7Z0Q8F0WC3", { anonymize_ip: true });

    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=G-7Z0Q8F0WC3";
    document.head.appendChild(ga);

    try {
      var sid = localStorage.getItem(sessionKey);
      if (!sid) {
        sid = (window.crypto && crypto.randomUUID)
          ? crypto.randomUUID()
          : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
              var r = Math.random() * 16 | 0;
              return (c === "x" ? r : (r & 3 | 8)).toString(16);
            });
        localStorage.setItem(sessionKey, sid);
      }
      fetch("https://yibyxhikvmiqlshrlhfz.supabase.co/functions/v1/track-website-analytics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": "sb_publishable__pBbSvFBAbShsBP7ZJv6lg_yomUPYms"
        },
        body: JSON.stringify({
          action: "track",
          session_id: sid,
          page_path: location.pathname,
          referrer: document.referrer || ""
        }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function removeBanner() {
    var banner = document.querySelector(".y83-consent-banner");
    if (banner) banner.remove();
  }

  function saveChoice(choice) {
    var previous = null;
    try {
      previous = localStorage.getItem(choiceKey);
      localStorage.setItem(choiceKey, choice);
    } catch (e) {}
    removeBanner();
    if (choice === "accept") loadOptionalAnalytics();
    else if (previous === "accept") location.reload();
  }

  function showBanner() {
    if (document.querySelector(".y83-consent-banner")) return;
    var box = document.createElement("aside");
    box.className = "y83-consent-banner";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Privacy choices");
    box.innerHTML =
      '<div class="y83-consent-copy"><strong>Privacy choices</strong>' +
      '<p>Essential storage keeps this website working. Optional analytics help us understand site visits and will only load if you choose to allow them. Advertising notifications remain separately optional.</p>' +
      '<a href="privacy.html">Read our Privacy Policy</a></div>' +
      '<div class="y83-consent-actions">' +
      '<button type="button" data-y83-choice="essential">Essential only</button>' +
      '<button type="button" data-y83-choice="accept">Allow analytics</button>' +
      '</div>';
    document.body.appendChild(box);
    box.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-y83-choice]");
      if (button) saveChoice(button.getAttribute("data-y83-choice"));
    });
  }

  function addSettingsControl() {
    if (document.querySelector(".y83-privacy-settings")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "y83-privacy-settings";
    button.textContent = "Privacy settings";
    button.addEventListener("click", function () {
      showBanner();
    });
    document.body.appendChild(button);
  }

  var styles = document.createElement("style");
  styles.textContent =
    ".y83-consent-banner{position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;max-width:900px;margin:auto;padding:16px 18px;display:flex;gap:18px;align-items:center;justify-content:space-between;background:#10243b;color:#fff;border:1px solid #47617e;border-radius:14px;box-shadow:0 12px 40px #07142655;font:14px/1.6 system-ui,sans-serif}" +
    ".y83-consent-copy{max-width:620px}.y83-consent-copy p{margin:5px 0}.y83-consent-copy a{color:#f4d58a}.y83-consent-actions{display:flex;gap:8px;flex-wrap:wrap}.y83-consent-actions button{padding:10px 13px;border:1px solid #d7e2ef;border-radius:8px;background:#fff;color:#14263d;font-weight:700;cursor:pointer}.y83-consent-actions button[data-y83-choice=accept]{background:#e8c46d;border-color:#e8c46d}.y83-privacy-settings{position:fixed;z-index:9998;left:12px;bottom:12px;padding:7px 10px;border:1px solid #9aacc1;border-radius:8px;background:#fff;color:#14263d;font:12px system-ui,sans-serif;cursor:pointer;opacity:.88}.y83-consent-banner~.y83-privacy-settings{bottom:12px}@media(max-width:620px){.y83-consent-banner{left:8px;right:8px;bottom:8px;display:block;padding:13px}.y83-consent-actions{margin-top:10px}.y83-consent-actions button{flex:1}.y83-privacy-settings{left:8px;bottom:8px}}";
  document.head.appendChild(styles);

  var saved = null;
  try { saved = localStorage.getItem(choiceKey); } catch (e) {}
  if (saved === "accept") loadOptionalAnalytics();
  else if (!saved) showBanner();
  addSettingsControl();
})();