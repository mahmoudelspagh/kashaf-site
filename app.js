/* إعدادات تتعدّل قبل النشر: الرقم بالصيغة الدولية من غير + وصفر */
var CONFIG = { whatsapp: "201145169309" };
(function () {
  /* وسم المصدر: بيتضاف في آخر رسالة واتساب عشان نعرف العميل جه منين (موقع/صفحة). بنحفظ المصدر أول زيارة في الجلسة */
  function tag() {
    var src = "";
    try {
      src = sessionStorage.getItem("ks") || "";
      if (!src) {
        var q = new URLSearchParams(location.search).get("utm_source");
        var ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
        src = (q || ref || "direct").replace(/[^a-z0-9._-]/gi, "").slice(0, 20) || "direct";
        if (ref && ref.indexOf("kashafwater.com") === 0) src = "direct";
        sessionStorage.setItem("ks", src);
      }
    } catch (e) { src = src || "direct"; }
    var page = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
    return " [" + src + "/" + page + "]";
  }
  document.querySelectorAll("a[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(a.getAttribute("data-wa") + tag());
  });
  var f = document.getElementById("f");
  if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = document.getElementById("err");
    var name = document.getElementById("name").value.trim();
    var area = document.getElementById("area").value.trim();
    if (!name || !area) { err.hidden = false; err.textContent = "اكتب اسمك ومنطقتك الأول."; return; }
    err.hidden = true;
    var text = "السلام عليكم، أنا " + name + " من " + area + " وعايز أحجز معاينة من كشّاف.\nالخدمة: " +
      document.getElementById("svc").value + "\n" + document.getElementById("msg").value.trim() + tag();
    window.location.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
  });
})();
/* عدّاد زيارات بسيط من غير كوكيز ولا أي خدمة خارجية: بيبعت الصفحة والمصدر لنظامنا بس */
(function () {
  try {
    var q = new URLSearchParams(location.search).get("utm_source");
    var ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    var src = (q || ref || "direct").replace(/[^a-z0-9._-]/gi, "").slice(0, 20) || "direct";
    if (ref && ref.indexOf("kashafwater.com") === 0) src = "direct";
    var pg = (location.pathname.replace(/^\//, "") || "index.html").replace(/[^a-z0-9._-]/gi, "").slice(0, 60);
    if (navigator.sendBeacon) navigator.sendBeacon("https://kashaf-wa-bot.kashafwater.workers.dev/hit", src + "|" + pg);
  } catch (e) {}
})();
