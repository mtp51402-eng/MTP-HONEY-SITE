(function () {
  "use strict";
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  var T = {
    ml: {
      h1: "പരമ്പരാഗത രുചിക്കൂട്ട്", tag: "Natural Sweetness with Aromatic Spices", sub: "ശുദ്ധമായ തേനിന്റെ സ്വാഭാവിക മധുരവും സുഗന്ധവ്യഞ്ജനങ്ങളുടെ തനതായ രുചിയും മണവും. WhatsApp വഴി എളുപ്പത്തിൽ ഓർഡർ ചെയ്യാം.", featTitle: "സവിശേഷതകൾ", f1: "ശുദ്ധമായ തേനിന്റെ സ്വാഭാവിക മധുരം", f2: "സുഗന്ധവ്യഞ്ജനങ്ങളുടെ തനതായ രുചിയും മണവും", f3: "പലതരം വിഭവങ്ങളിലും പാനീയങ്ങളിലും ചേർക്കാൻ അനുയോജ്യം",
      cta: "ഓർഡർ ചെയ്യുക", ingLink: "ചേരുവകൾ കാണുക", trFssai: "FSSAI രജിസ്ട്രേഷൻ", trHerbs: "ചേരുവകൾ, തേനിനൊപ്പം", trOrder: "എളുപ്പത്തിൽ ഓർഡർ",
      ingTitle: "ചേരുവകൾ", orderTitle: "ഓർഡർ ചെയ്യാം", detailsTitle: "നിങ്ങളുടെ വിവരങ്ങൾ",
      fName: "പേര്", fPhone: "ഫോൺ നമ്പർ", fAddr: "വിലാസം (വീട്ടു പേര്, സ്ഥലം)", fPlace: "ജില്ല / സ്ഥലം", fPin: "പിൻകോഡ്", fNote: "കുറിപ്പ് (ഓപ്ഷണൽ)",
      payTitle: "GPay വഴി പേയ്മെന്റ്", payAmt: "അടയ്ക്കേണ്ട തുക", copy: "പകർത്തുക", copied: "പകർത്തി",
      pay1: "മുകളിലെ GPay നമ്പറിലേക്ക് തുക അയക്കുക.", pay2: "പേയ്മെന്റ് കഴിഞ്ഞാൽ അതിന്റെ സ്ക്രീൻഷോട്ട് എടുക്കുക.",
      pay3: "താഴെ “WhatsApp-ൽ ഓർഡർ അയക്കുക” അമർത്തി, തുറക്കുന്ന ചാറ്റിൽ ആ സ്ക്രീൻഷോട്ടും അയക്കുക.",
      send: "WhatsApp-ൽ ഓർഡർ അയക്കുക", goOrder: "ഓർഡർ ചെയ്യുക", empty: "ഇതുവരെ ഒന്നും തിരഞ്ഞെടുത്തിട്ടില്ല. മുകളിൽ + അമർത്തുക.",
      total: "ആകെ", items: "ഇനം", add: "കൂട്ടുക", sub1: "കുറയ്ക്കുക", call: "വിളിക്കുക", fssai: "FSSAI രജിസ്ട്രേഷൻ നമ്പർ", contact: "ബന്ധപ്പെടാൻ",
      eNone: "ആദ്യം ഉൽപ്പന്നം തിരഞ്ഞെടുക്കുക.", eName: "പേര് എഴുതുക.", ePhone: "10 അക്ക ഫോൺ നമ്പർ എഴുതുക.", eAddr: "വിലാസം എഴുതുക.", ePin: "6 അക്ക പിൻകോഡ് എഴുതുക.", eWa: "WhatsApp നമ്പർ ഇതുവരെ ചേർത്തിട്ടില്ല (config.js).",
      mTitle: "പുതിയ ഓർഡർ", mOrder: "ഓർഡർ", mTotal: "ആകെ", mName: "പേര്", mPhone: "ഫോൺ", mAddr: "വിലാസം", mPlace: "സ്ഥലം", mNote: "കുറിപ്പ്",
      mPay: "പേയ്മെന്റ്", mPayV: "GPay — സ്ക്രീൻഷോട്ട് ഈ ചാറ്റിൽ അയക്കുന്നു"
    },
    en: {
      h1: "A traditional taste blend", tag: "Natural Sweetness with Aromatic Spices", sub: "The natural sweetness of pure honey with the distinctive taste and aroma of spices. Order easily on WhatsApp.", featTitle: "Highlights", f1: "The natural sweetness of pure honey", f2: "The distinctive taste and aroma of spices", f3: "Suitable for adding to many dishes and drinks",
      cta: "Order now", ingLink: "See ingredients", trFssai: "FSSAI registration", trHerbs: "ingredients with the honey", trOrder: "easy ordering",
      ingTitle: "Ingredients", orderTitle: "Place your order", detailsTitle: "Your details",
      fName: "Name", fPhone: "Phone number", fAddr: "Address (house name, area)", fPlace: "District / place", fPin: "Pincode", fNote: "Note (optional)",
      payTitle: "Pay with GPay", payAmt: "Amount to pay", copy: "Copy", copied: "Copied",
      pay1: "Send the amount to the GPay number above.", pay2: "Take a screenshot of the payment.",
      pay3: "Tap “Send order on WhatsApp” below, and send that screenshot in the chat that opens.",
      send: "Send order on WhatsApp", goOrder: "Order now", empty: "Nothing selected yet. Tap + above.",
      total: "Total", items: "items", add: "Add one", sub1: "Remove one", call: "Call", fssai: "FSSAI registration no.", contact: "Contact",
      eNone: "Please select a product first.", eName: "Please enter your name.", ePhone: "Please enter a 10-digit phone number.", eAddr: "Please enter your address.", ePin: "Please enter a 6-digit pincode.", eWa: "WhatsApp number is not set yet (config.js).",
      mTitle: "New order", mOrder: "Order", mTotal: "Total", mName: "Name", mPhone: "Phone", mAddr: "Address", mPlace: "Place", mNote: "Note",
      mPay: "Payment", mPayV: "GPay — screenshot being sent in this chat"
    }
  };
  var lang = "ml", cart = {}, KEY = "mtp_honey_site";
  try {
    var sv = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (sv.lang === "en") lang = "en";
    if (sv.cart && typeof sv.cart === "object") cart = sv.cart;
    setTimeout(function () { ["fName", "fPhone", "fAddr", "fPlace", "fPin"].forEach(function (k) { if (sv[k]) $(k).value = sv[k]; }); }, 0);
  } catch (e) { /* ignore */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ lang: lang, cart: cart, fName: $("fName").value, fPhone: $("fPhone").value, fAddr: $("fAddr").value, fPlace: $("fPlace").value, fPin: $("fPin").value })); } catch (e) { /* ignore */ }
  }
  var t = function (k) { return T[lang][k]; };
  var money = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var key = function (pid, i) { return pid + "|" + i; };

  function lines() {
    var out = [], total = 0, count = 0;
    S.products.forEach(function (p) {
      p.sizes.forEach(function (s, i) {
        var q = cart[key(p.id, i)] || 0;
        if (q > 0) { out.push({ name: p.name[lang], size: s.label, q: q, sum: q * s.price }); total += q * s.price; count += q; }
      });
    });
    return { list: out, total: total, count: count };
  }

  function drawStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    $("send").textContent = t("send");
    $("orderNote").textContent = S.orderNote[lang];
    $("ingList").innerHTML = S.products.map(function (p) {
      return (S.products.length > 1 ? '<h3 class="ing-name">' + esc(p.name[lang]) + "</h3>" : "") +
        '<ul class="chips">' + p.ingredients[lang].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    }).join("");
    $("trFssai").textContent = S.fssai || "";
    document.querySelector(".trust div:first-child").hidden = !S.fssai;
    var f = ["<strong>" + esc(S.brand) + "</strong>"];
    if (S.fssai) f.push("<div>" + t("fssai") + ": " + esc(S.fssai) + "</div>");
    if (S.address && S.address[lang]) f.push("<div>" + esc(S.address[lang]) + "</div>");
    if (S.whatsapp) f.push('<div>WhatsApp: <a href="https://wa.me/' + esc(S.whatsapp) + '">' + esc(String(S.whatsapp).slice(-10)) + "</a></div>");
    if (S.phone) f.push("<div>" + t("call") + ': <a href="tel:' + esc(S.phone.replace(/[^\d+]/g, "")) + '">' + esc(S.phone) + "</a></div>");
    $("foot").innerHTML = f.join("");
    drawProducts(); drawSummary();
  }

  function drawProducts() {
    $("products").innerHTML = S.products.map(function (p) {
      return '<article class="card prod"><img src="' + esc(p.image) + '" alt="' + esc(p.name[lang]) + '" onerror="this.onerror=null;this.src=\'' + esc(p.fallbackImage) + '\'">' +
        "<div><h3>" + esc(p.name[lang]) + "</h3><p>" + esc(p.desc[lang]) + "</p>" +
        p.sizes.map(function (s, i) {
          var k = key(p.id, i), q = cart[k] || 0;
          return '<div class="size"><div><b>' + esc(s.label) + '</b><span class="price">' + money(s.price) + '</span></div>' +
            '<div class="qty"><button type="button" data-k="' + k + '" data-d="-1" aria-label="' + t("sub1") + '">−</button><output>' + q + '</output><button type="button" class="plus" data-k="' + k + '" data-d="1" aria-label="' + t("add") + '">+</button></div></div>';
        }).join("") + "</div></article>";
    }).join("");
  }

  function drawSummary() {
    var L = lines();
    $("summary").innerHTML = L.list.length
      ? L.list.map(function (r) { return '<div class="row"><span>' + esc(r.name) + " " + esc(r.size) + " × " + r.q + "</span><span>" + money(r.sum) + "</span></div>"; }).join("") + '<div class="row tot"><span>' + t("total") + "</span><span>" + money(L.total) + "</span></div>"
      : '<div class="none">' + t("empty") + "</div>";
    $("pay").hidden = !(S.gpay && L.count);
    $("payNum").textContent = S.gpay || "";
    $("payAmt").textContent = t("payAmt") + ": " + money(L.total);
    $("copyNum").textContent = t("copy");
    $("cartbar").hidden = !L.count;
    $("cartTxt").textContent = L.count + " " + t("items") + " • " + money(L.total);
  }

  document.addEventListener("click", function (e) {
    var lb = e.target.closest(".lang button");
    if (lb) { lang = lb.dataset.lang; save(); drawStatic(); return; }
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    var k = b.dataset.k, q = Math.max(0, Math.min(99, (cart[k] || 0) + Number(b.dataset.d)));
    if (q) cart[k] = q; else delete cart[k];
    save(); drawProducts(); drawSummary();
  });

  var showErr = function (m) { var el = $("err"); el.textContent = m; el.hidden = !m; };
  ["fName", "fPhone", "fAddr", "fPlace", "fPin", "fNote"].forEach(function (id) { $(id).addEventListener("input", function () { save(); showErr(""); }); });

  $("copyNum").addEventListener("click", function () {
    var b = this, done = function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1500); };
    try { navigator.clipboard.writeText(S.gpay).then(done, done); } catch (e) { done(); }
  });

  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var L = lines(), name = $("fName").value.trim(), ph = $("fPhone").value.replace(/\D/g, "").slice(-10),
      addr = $("fAddr").value.trim(), place = $("fPlace").value.trim(), pin = $("fPin").value.replace(/\D/g, ""), note = $("fNote").value.trim();
    if (!L.list.length) return showErr(t("eNone"));
    if (!name) return showErr(t("eName"));
    if (ph.length !== 10) return showErr(t("ePhone"));
    if (!addr) return showErr(t("eAddr"));
    if (pin && pin.length !== 6) return showErr(t("ePin"));
    if (!/^\d{11,15}$/.test(String(S.whatsapp))) return showErr(t("eWa"));
    showErr("");
    var m = ["*" + t("mTitle") + " — " + S.brand + "*", "", "*" + t("mOrder") + ":*"];
    L.list.forEach(function (r, i) { m.push((i + 1) + ". " + r.name + " " + r.size + " × " + r.q + " = " + money(r.sum)); });
    m.push("*" + t("mTotal") + ": " + money(L.total) + "*", "", "*" + t("mName") + ":* " + name, "*" + t("mPhone") + ":* " + ph, "*" + t("mAddr") + ":* " + addr);
    if (place || pin) m.push("*" + t("mPlace") + ":* " + [place, pin].filter(Boolean).join(" - "));
    if (note) m.push("*" + t("mNote") + ":* " + note);
    if (S.gpay) m.push("*" + t("mPay") + ":* " + t("mPayV"));
    save();
    window.location.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(m.join("\n"));
  });

  drawStatic();
})();
