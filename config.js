/* ==========================================================
   ഇവിടെ മാത്രം മാറ്റിയാൽ മതി: നമ്പർ, വില, ഉൽപ്പന്നം, FSSAI.
   (GitHub-ൽ ഈ ഫയൽ തുറന്ന് പെൻസിൽ ഐക്കൺ അമർത്തി എഡിറ്റ് ചെയ്യാം.)
   ========================================================== */
window.SITE = {
  brand: "MTP Herbal Honey",

  // ഓർഡർ വരേണ്ട WhatsApp നമ്പർ: രാജ്യ കോഡ് (91) ഉൾപ്പെടെ, സ്പേസ്/+ ഇല്ലാതെ.
  whatsapp: "918547501622",

  // GPay നമ്പർ (കാണിക്കേണ്ടെങ്കിൽ "" ആക്കുക)
  gpay: "8547501622",

  // കാണിക്കേണ്ടെങ്കിൽ "" ആക്കുക
  phone: "+91 85475 01622",
  fssai: "21326252000937",
  address: { ml: "", en: "" },   // വിലാസം കാണിക്കുന്നില്ല

  orderNote: {
    ml: "ഓർഡർ WhatsApp-ൽ എത്തിയ ശേഷം ഞങ്ങൾ വിളിച്ച് സ്ഥിരീകരിക്കും. ഡെലിവറി വിവരങ്ങൾ അപ്പോൾ അറിയിക്കും.",
    en: "After your order reaches us on WhatsApp, we will call to confirm. Delivery details will be shared then."
  },

  products: [
    {
      id: "herbal-honey",
      name: { ml: "MTP ഹെർബൽ ഹണി", en: "MTP Herbal Honey" },
      image: "images/honey.jpg",          // യഥാർത്ഥ ഫോട്ടോ ഈ പേരിൽ images ഫോൾഡറിൽ ഇട്ടാൽ അത് കാണിക്കും
      fallbackImage: "images/honey.svg",  // ഫോട്ടോ ഇല്ലെങ്കിൽ ഈ ചിത്രം
      desc: {
        ml: "ശുദ്ധമായ തേനിന്റെ സ്വാഭാവിക മധുരവും സുഗന്ധവ്യഞ്ജനങ്ങളുടെ തനതായ രുചിയും മണവും ചേർന്ന പരമ്പരാഗത രുചിക്കൂട്ട്.",
        en: "A traditional blend of the natural sweetness of pure honey and the taste and aroma of spices."
      },
      ingredients: {
        ml: ["ശുദ്ധമായ തേൻ", "ത്രിഫല ചൂർണം", "കരിഞ്ജീരകം", "ചുക്ക്", "അയമോദകം", "ജീരകം", "മഞ്ഞൾ", "കുരുമുളക്", "പെരുംജീരകം", "കറുവപ്പട്ട"],
        en: ["Pure honey", "Triphala powder", "Black cumin (Nigella)", "Dry ginger", "Ajwain (Ayamodakam)", "Cumin", "Turmeric", "Black pepper", "Fennel", "Cinnamon"]
      },
      sizes: [
        { label: "90 g",  price: 90 },
        { label: "500 g", price: 480 },
        { label: "1 kg",  price: 900 }
      ]
    },
    {
      id: "pure-honey",
      name: { ml: "MTP പ്യുവർ ഹണി", en: "MTP Pure Honey" },
      image: "images/pure-honey.jpg",     // യഥാർത്ഥ ഫോട്ടോ ഈ പേരിൽ images ഫോൾഡറിൽ ഇട്ടാൽ അത് കാണിക്കും
      fallbackImage: "images/pure-honey.svg",
      desc: {
        ml: "പ്രകൃതിദത്തമായ ശുദ്ധമായ തേൻ.",
        en: "Natural pure honey."
      },
      ingredients: {
        ml: ["ശുദ്ധമായ തേൻ"],
        en: ["Pure honey"]
      },
      sizes: [
        { label: "150 g", price: 80 },
        { label: "500 g", price: 250 },
        { label: "1 kg",  price: 500 }
      ]
    }
  ]
};
