/* События Метрики на витрине: переходы в демо, Telegram и ВКонтакте */
(function () {
  var ID = 116897558;
  var demoSlugs = {
    "flystudio": 1,
    "universal": 1,
    "total-bodi": 1,
    "kedrovii-terem": 1,
    "garmonia": 1,
    "fundament-stroi": 1,
    "art-siti-stroi": 1,
    "poselki-site": 1,
    "nordika-landing": 1,
    "vetclinic-demo": 1,
    "vetclinic-v2": 1,
    "komputer-drug": 1,
    "inzener-zentr-miass": 1,
    "printspirit": 1,
    "volt-miass": 1,
    "volgograd-rm-service": 1,
    "avtolegion-servis": 1,
    "dekor-demo": 1,
    "svadba-priglashenie": 1,
    "vertikal-doors": 1,
    "handyman-demo": 1,
    "ptichka-loft": 1,
    "cafe-demo": 1,
    "lady-mary-vlg": 1,
    "imperiya-prazdnika-vlg": 1,
    "remont-ot-a-do-ya": 1
  };

  function reach(name, params) {
    if (typeof window.ym !== "function") return;
    window.ym(ID, "reachGoal", name, params || {});
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var link = target.closest("a[href]");
    if (!link) return;

    var url;
    try { url = new URL(link.href, window.location.href); } catch (_) { return; }
    var host = url.hostname.toLowerCase().replace(/^www\./, "");
    var first = url.pathname.split("/").filter(Boolean)[0] || "";
    var isDemo = false;

    if (host === "snezhanna.com") {
      isDemo = !!demoSlugs[first];
    } else if (host === "svetlana351-ship-it.github.io") {
      isDemo = !!demoSlugs[first];
    }

    if (isDemo) {
      reach("demo_click", { demo: first });
    }

    var isTelegram = host === "t.me" || host === "telegram.me";
    var isVk = host === "vk.com" || host === "vk.ru";
    var isShare = first === "share" || first === "share.php";

    if (isTelegram && !isShare) {
      reach("telegram_click");
      reach("ym-contact-constractor");
    } else if (isVk && !isShare) {
      reach("vk_click");
      reach("ym-contact-constractor");
    }
  }, true);
})();
