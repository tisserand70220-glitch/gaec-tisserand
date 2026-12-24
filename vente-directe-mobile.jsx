import { useState, useMemo, useEffect } from "react";

const EMETTEUR = {
  nom: "Gaec Tisserand", adresse: "78 Blanzey, 70220 Fougerolles",
  rcs: "Lure D 389 031 949", gestion: "92 D 67", siret: "389 031 949 00024", banque: "Crédit Agricole Fougerolles",
};

const PRODUCTS = [
  { id: "kirsch70", nom: "Kirsch 70 cl", tva: 20, prixHT: 22.50, volume: 70, alcool: 45, cat: "Eaux-de-vie" },
];

const LOGO_B64 = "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";
const fmt = (n) => n.toFixed(2).replace(".", ",") + " \u20ac";
// + 1e-6 : évite de perdre 1 centime à cause des nombres décimaux (128,20 s'affichait 128,19)
const fmtTTC2 = (n) => { const t = Math.floor(n * 100 + 1e-6) / 100; return t.toFixed(2).replace(".", ",") + " \u20ac"; };
const today = () => new Date().toISOString().split("T")[0];
const formatDate = (iso) => { const p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; };

async function load(k, fb) { try { const r = await window.storage.get(k); return r ? JSON.parse(r.value) : fb; } catch { return fb; } }
async function save(k, d) { try { await window.storage.set(k, JSON.stringify(d)); } catch(e) { console.error(e); } }
function subscribe(k, cb) { return function() {}; }

const C = {
  bg: "#f5f0e6", card: "#fff", gold: "#b8860b", goldLight: "#faf3e0", goldDark: "#7a5a00",
  text: "#2a2118", muted: "#8a7d6b", border: "#e0d5c0",
  danger: "#d32f2f", accent: "#2e7d32", accentLight: "#e8f5e9",
  blue: "#1565c0", blueLight: "#e3f2fd",
};

export default function VenteDirecteMobile() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [adresse, setAdresse] = useState("");
  const [cp, setCp] = useState("");
  const [panier, setPanier] = useState([]);
  const [catFilter, setCatFilter] = useState("Eaux-de-vie");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(PRODUCTS);
  const [savedInvoices, setSavedInvoices] = useState([]);
  const [nextNum, setNextNum] = useState(1);
  const [invoiceNum, setInvoiceNum] = useState("");
  const [dateFacture, setDateFacture] = useState(today());
  const [lastSaved, setLastSaved] = useState(null);
  const [voiceOn, setVoiceOn] = useState(true);

  const speak = (text) => {
    if (!voiceOn) return;
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var msg = new (window.SpeechSynthesisUtterance || function(){})(text);
      if (!msg.text) return;
      msg.lang = "fr-FR";
      msg.rate = 0.9;
      msg.pitch = 1;
      try {
        var voices = window.speechSynthesis.getVoices();
        var frVoice = voices.find(function(v) { return v.lang && v.lang.startsWith("fr"); });
        if (frVoice) msg.voice = frVoice;
      } catch(e2) {}
      window.speechSynthesis.speak(msg);
    } catch(e) {}
  };

  // Voice guidance on step change
  useEffect(() => {
    var timer = setTimeout(function() {
      var messages = {
        0: "Bienvenue. Appuyez sur nouvelle vente pour commencer.",
        1: "Saisissez le nom du client. Ce champ est obligatoire.",
        2: "Saisissez le prénom du client.",
        3: "Voulez-vous saisir une adresse ? Appuyez sur oui ou non.",
        4: "Saisissez l'adresse du client.",
        5: "Saisissez le code postal et la ville.",
        6: "Choisissez les produits. Appuyez sur plus pour ajouter au panier.",
        7: "Vérifiez le récapitulatif, puis appuyez sur enregistrer et imprimer.",
        8: "La facture est enregistrée et envoyée à l'imprimante.",
      };
      if (messages[step]) speak(messages[step]);
    }, 500);
    return function() { clearTimeout(timer); };
  }, [step]);



  const VoiceToggle = () => (
    <button onClick={() => { setVoiceOn(!voiceOn); if (!voiceOn) speak("Guide vocal activé"); else { try { window.speechSynthesis.cancel(); } catch(e) {} } }} style={{
      position: "fixed", top: 10, right: 10, zIndex: 200,
      width: 44, height: 44, borderRadius: 22,
      border: "none", background: voiceOn ? C.blue : "#ccc",
      color: "#fff", fontSize: 20, cursor: "pointer",
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    }}>{voiceOn ? "🔊" : "🔇"}</button>
  );

  // ─── SONS ────
  const playSound = (type) => {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (type === "add") {
        // Petit ding aigu — produit ajouté
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === "remove") {
        // Son grave court — produit retiré
        var osc2 = ctx.createOscillator();
        var gain2 = ctx.createGain();
        osc2.connect(gain2); gain2.connect(ctx.destination);
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(440, ctx.currentTime);
        osc2.frequency.setValueAtTime(330, ctx.currentTime + 0.1);
        gain2.gain.setValueAtTime(0.25, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.2);
      } else if (type === "success") {
        // Mélodie de succès — facture enregistrée
        var notes = [523, 659, 784, 1047];
        notes.forEach(function(freq, i) {
          var o = ctx.createOscillator();
          var g = ctx.createGain();
          o.connect(g); g.connect(ctx.destination);
          o.type = "sine";
          o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
          g.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.3);
          o.start(ctx.currentTime + i * 0.15);
          o.stop(ctx.currentTime + i * 0.15 + 0.3);
        });
      } else if (type === "validate") {
        // Double ding — validation du panier
        var o3 = ctx.createOscillator();
        var g3 = ctx.createGain();
        o3.connect(g3); g3.connect(ctx.destination);
        o3.type = "sine";
        o3.frequency.setValueAtTime(660, ctx.currentTime);
        o3.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
        g3.gain.setValueAtTime(0.3, ctx.currentTime);
        g3.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        o3.start(ctx.currentTime);
        o3.stop(ctx.currentTime + 0.35);
      }
      setTimeout(function() { ctx.close(); }, 2000);
    } catch(e) {}
  };

  useEffect(() => {
    (async () => {
      const inv = await load("gt-invoices", []);
      const n = await load("gt-nextnum", 1);
      const prods = await load("gt-products", PRODUCTS);
      setProducts(prods.filter(p => !p.cat || !p.cat.toLowerCase().startsWith("cora")));
      setSavedInvoices(inv); setNextNum(n);
      setInvoiceNum("FAC-" + new Date().getFullYear() + "-" + String(n).padStart(4, "0"));
      setLoading(false);
    })();
    var unsubs = [
      subscribe("gt-products", function(d) { if (d) setProducts(d.filter(function(p) { return !p.cat || !p.cat.toLowerCase().startsWith("cora"); })); }),
      subscribe("gt-invoices", function(d) { if (d) setSavedInvoices(d); }),
      subscribe("gt-nextnum", function(d) { if (d) { setNextNum(d); setInvoiceNum("FAC-" + new Date().getFullYear() + "-" + String(d).padStart(4, "0")); } }),
    ];
    return function() { unsubs.forEach(function(u) { u(); }); };
  }, []);

  const categories = useMemo(() => [...new Set(products.map(p => p.cat))].filter(Boolean), [products]);

  // Favoris: top 10 produits les plus vendus
  const favorites = useMemo(() => {
    var countMap = {};
    savedInvoices.forEach(function(inv) {
      inv.lignes.forEach(function(l) {
        if (!countMap[l.id]) countMap[l.id] = { id: l.id, count: 0 };
        countMap[l.id].count += l.qte;
      });
    });
    var sorted = Object.values(countMap).sort(function(a, b) { return b.count - a.count; });
    return sorted.slice(0, 10).map(function(f) {
      var prod = products.find(function(p) { return p.id === f.id; });
      return prod ? Object.assign({}, prod, { salesCount: f.count }) : null;
    }).filter(Boolean);
  }, [savedInvoices, products]);

  const filtered = useMemo(() => {
    var p;
    if (catFilter === "favorites") {
      p = favorites;
    } else if (catFilter === "all") {
      p = products;
    } else {
      p = products.filter(function(x) { return x.cat === catFilter; });
    }
    if (search.trim()) { var s = search.toLowerCase(); p = p.filter(function(x) { return x.nom.toLowerCase().includes(s); }); }
    return p;
  }, [catFilter, search, products, favorites]);

  const addItem = (prod) => {
    var getTTC = function(item, tvaRate) {
      if (item.prixTTC != null && item.prixTTC > 0) return item.prixTTC;
      return Math.floor(item.prixHT * (1 + tvaRate / 100) * 100) / 100;
    };
    if (prod.composite && prod.parts) {
      var id20 = prod.id + "_20", id55 = prod.id + "_55";
      var p20 = prod.parts.find(function(x) { return x.tva === 20; }), p55 = prod.parts.find(function(x) { return x.tva === 5.5; });
      if (panier.find(function(l) { return l.id === id20; })) {
        setPanier(panier.map(function(l) { return (l.id === id20 || l.id === id55) ? Object.assign({}, l, { qte: l.qte + 1 }) : l; }));
      } else {
        var nl = panier.slice();
        if (p20 && p20.prixHT > 0) nl.push({ id: id20, nom: prod.nom + " (20%)", tva: 20, prixHT: p20.prixHT, prixTTC: getTTC(p20, 20), volume: prod.volume, alcool: prod.alcool, qte: 1 });
        if (p55 && p55.prixHT > 0) nl.push({ id: id55, nom: prod.nom + " (5,5%)", tva: 5.5, prixHT: p55.prixHT, prixTTC: getTTC(p55, 5.5), volume: 0, alcool: 0, qte: 1 });
        setPanier(nl);
      }
    } else {
      var e = panier.find(function(l) { return l.id === prod.id; });
      if (e) setPanier(panier.map(function(l) { return l.id === prod.id ? Object.assign({}, l, { qte: l.qte + 1 }) : l; }));
      else setPanier(panier.concat([Object.assign({}, prod, { prixTTC: getTTC(prod, prod.tva || 20), qte: 1 })]));
    }
    playSound("add");
  };
  const changeQte = (id, d) => {
    if (d < 0) playSound("remove");
    else playSound("add");
    setPanier(function(prev) {
      var l = prev.find(function(x) { return x.id === id; });
      if (!l) return prev;
      if (l.qte + d <= 0) return prev.filter(function(x) { return x.id !== id; });
      return prev.map(function(x) { return x.id === id ? Object.assign({}, x, { qte: x.qte + d }) : x; });
    });
  };

  const totals = useMemo(() => {
    var ht20 = 0, ht55 = 0, ttc20 = 0, ttc55 = 0;
    panier.forEach(function(l) {
      var ttcUnit = l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100;
      if (l.tva === 5.5) { ht55 += l.prixHT * l.qte; ttc55 += ttcUnit * l.qte; }
      else { ht20 += l.prixHT * l.qte; ttc20 += ttcUnit * l.qte; }
    });
    var totalHT = Math.round((ht20 + ht55) * 100) / 100;
    var totalTTC = Math.round((ttc20 + ttc55) * 100) / 100;
    var tva20 = Math.round((ttc20 - ht20) * 100) / 100;
    var tva55 = Math.round((ttc55 - ht55) * 100) / 100;
    return { ht20: ht20, ht55: ht55, tva20: tva20, tva55: tva55, totalHT: totalHT, totalTTC: totalTTC };
  }, [panier]);
  const nbArticles = panier.reduce(function(s, l) { return s + l.qte; }, 0);

  const saveAndPrint = async () => {
    var fullNom = (prenom.trim() ? prenom.trim() + " " : "") + nom.trim();
    var inv = { id: Date.now(), num: invoiceNum, date: dateFacture, client: { id: "vd_" + Date.now(), nom: fullNom, adresse: adresse, cp: cp }, lignes: panier.slice(), totals: Object.assign({}, totals) };
    // Open print window IMMEDIATELY (user gesture) before any await
    var printWin = window.open("", "_blank");
    // Now save async
    var u = [inv].concat(savedInvoices);
    setSavedInvoices(u); await save("gt-invoices", u);
    var nn = nextNum + 1; setNextNum(nn); await save("gt-nextnum", nn);
    setLastSaved(inv);
    playSound("success");
    // Write facture to already-opened window
    writePrintContent(printWin, inv);
    setStep(8);
  };

  const newFacture = () => {
    setPrenom(""); setNom(""); setAdresse(""); setCp("");
    setPanier([]); setCatFilter("Eaux-de-vie"); setSearch("");
    setDateFacture(today());
    setInvoiceNum("FAC-" + new Date().getFullYear() + "-" + String(nextNum).padStart(4, "0"));
    setLastSaved(null); setStep(0);
  };

  const buildFactureHTML = (inv) => {
    var data = inv;
    var t = data.totals;
    var rowsHtml = data.lignes.map(function(l) {
      var pTTC = (l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100);
      var totalHT = l.prixHT * l.qte;
      var totalTTC = pTTC * l.qte;
      return '<tr><td class="nom">' + l.nom + '</td><td class="cell">' + (l.volume > 0 ? l.volume + ' cl' : '') + '</td><td class="qte">' + l.qte + '</td><td class="prix">' + l.prixHT.toFixed(2).replace(".",",") + ' \u20ac</td><td class="prix-ttc">' + pTTC.toFixed(2).replace(".",",") + ' \u20ac</td><td class="total">' + totalHT.toFixed(2).replace(".",",") + ' \u20ac</td><td class="total-ttc">' + totalTTC.toFixed(2).replace(".",",") + ' \u20ac</td></tr>';
    }).join("");

    var css = '@page{size:A4 portrait;margin:8mm 12mm;}*{margin:0;padding:0;box-sizing:border-box;}'
      + 'body{font-family:"Segoe UI",Arial,sans-serif;color:#222;font-size:14px;display:flex;flex-direction:column;min-height:281mm;}'
      + '@media print{body{margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}}'
      + '.brand-header{background:#f5f5f5;color:#333;border-radius:12px;padding:10px 16px;display:flex;align-items:center;gap:16px;margin-bottom:10px;border-left:6px solid #b8860b;}'
      + '.brand-logo{width:85px;height:85px;object-fit:contain;background:#fff;border-radius:8px;padding:4px;flex-shrink:0;}'
      + '.brand-info{flex:1;}.brand-name{font-family:"Playfair Display",Georgia,serif;font-size:22px;font-weight:800;color:#b8860b;letter-spacing:1px;margin-bottom:4px;}'
      + '.brand-tagline{font-size:10px;color:#777;text-transform:uppercase;letter-spacing:2px;margin-bottom:6px;}'
      + '.brand-details{font-size:10px;line-height:1.5;color:#333;}.brand-details strong{color:#b8860b;font-weight:600;}'
      + '.info-row{display:flex;gap:12px;margin-bottom:12px;}'
      + '.client-box{flex:1;border:2px solid #b8860b;border-radius:10px;padding:10px 14px;background:#faf6ee;}'
      + '.client-box .label{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#b8860b;font-weight:700;margin-bottom:6px;}'
      + '.client-box .nom{font-size:17px;font-weight:700;color:#2a2118;}.client-box .adresse{font-size:12px;color:#555;margin-top:4px;line-height:1.5;}'
      + '.facture-meta{background:#fff;color:#2a2118;border:1px solid #ececec;border-radius:10px;padding:10px 14px;min-width:200px;display:flex;flex-direction:column;justify-content:center;}'
      + '.facture-meta .label{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#b8860b;font-weight:700;margin-bottom:4px;}'
      + '.facture-meta .num{font-size:18px;font-weight:800;color:#2a2118;margin-bottom:8px;font-family:"Courier New",monospace;text-transform:uppercase;}'
      + '.facture-meta .date{font-size:13px;color:#555;border-top:1px solid #e8e8e8;padding-top:6px;text-transform:uppercase;}'
      + 'table.produits{width:100%;border-collapse:collapse;margin-bottom:14px;}'
      + 'table.produits thead th{color:#222;padding:10px 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;font-weight:700;border-bottom:2px solid #000;}'
      + 'table.produits thead th:first-child{text-align:left;}'
      + 'table.produits tbody td{padding:8px 8px;font-size:15px;background:#fff;}'
      + 'td.nom{font-weight:600;color:#2a2118;}td.cell{text-align:center;color:#666;}'
      + 'td.prix{text-align:right;}td.prix-ttc{text-align:right;font-weight:700;}'
      + 'td.total{text-align:right;}td.total-ttc{text-align:right;font-weight:700;color:#2a2118;}'
      + 'td.qte{text-align:center;font-weight:800;font-size:18px;color:#2a2118;}'
      + '.spacer{flex:1;}'
      + '.totaux-wrapper{display:flex;justify-content:flex-end;margin-bottom:10px;}.totaux{min-width:420px;}.totaux table{width:100%;border-collapse:collapse;}'
      + '.totaux td{padding:6px 14px;font-size:13px;}.totaux .row{border-bottom:1px solid #e8d8b5;}'
      + '.totaux .label{font-weight:600;color:#666;}.totaux .value{text-align:right;font-weight:700;color:#2a2118;}'
      + '.totaux .ht-row td{background:#faf6ee;}.totaux .ht-row .label{color:#2a2118;font-weight:700;}.totaux .ht-row .value{font-size:16px;}'
      + '.totaux .grand td{background:#d0d0d0;color:#2a2118;font-size:15px;padding:10px 14px;border-radius:0 0 8px 8px;}'
      + '.totaux .grand .label{color:#2a2118;font-weight:700;letter-spacing:1px;}.totaux .grand .value{color:#2a2118;font-size:18px;font-weight:800;}'
      + '.legal{font-size:11px;color:#666;line-height:1.6;border-top:1px solid #ccc;padding-top:8px;text-align:left;}.legal strong{color:#b8860b;}';

    var fmt2 = function(n) { return n.toFixed(2).replace(".",",") + " \u20ac"; };
    var ht20Str = t.ht20 > 0 ? fmt2(t.ht20) : "\u2013 \u20ac";
    var ht55Str = t.ht55 > 0 ? fmt2(t.ht55) : "\u2013 \u20ac";
    var tva20Str = t.tva20 > 0 ? fmt2(t.tva20) : "\u2013 \u20ac";
    var tva55Str = t.tva55 > 0 ? fmt2(t.tva55) : "\u2013 \u20ac";

    var h = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' + data.num + '</title><style>' + css + '</style></head><body>';
    h += '<div class="brand-header"><img class="brand-logo" src="data:image/png;base64,' + LOGO_B64 + '" /><div class="brand-info"><div class="brand-name">GAEC TISSERAND</div><div class="brand-tagline">Distillerie \u00b7 Eaux-de-vie \u00b7 Liqueurs</div><div class="brand-details"><strong>Adresse :</strong> ' + EMETTEUR.adresse + '<br><strong>R.C.S. :</strong> ' + EMETTEUR.rcs + ' &nbsp;\u00b7&nbsp; <strong>Gestion :</strong> ' + EMETTEUR.gestion + '<br><strong>SIRET du si\u00e8ge social :</strong> ' + EMETTEUR.siret + '<br><strong>Banque :</strong> ' + EMETTEUR.banque + '</div></div></div>';
    h += '<div class="info-row"><div class="client-box"><div class="label">Factur\u00e9 \u00e0</div><div class="nom">' + data.client.nom + '</div><div class="adresse">' + (data.client.adresse || '') + (data.client.adresse && data.client.cp ? '<br>' : '') + (data.client.cp || '') + '</div></div>';
    h += '<div class="facture-meta"><div class="label">N\u00b0 de facture</div><div class="num">' + data.num + '</div><div class="date">\u00c9mise le ' + formatDate(data.date) + '</div></div></div>';
    h += '<table class="produits"><thead><tr><th style="width:30%">D\u00e9signation</th><th style="width:8%">Vol.</th><th style="width:7%">Qt\u00e9</th><th style="width:13%">PU HT</th><th style="width:13%">PU TTC</th><th style="width:14%">Total HT</th><th style="width:15%">Total TTC</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>';
    h += '<div class="spacer"></div>';
    h += '<div class="totaux-wrapper"><div class="totaux"><table>';
    h += '<tr class="row"><td class="label">Total HT (TVA 5,5%)</td><td class="value"' + (t.ht55 > 0 ? '' : ' style="color:#999"') + '>' + ht55Str + '</td></tr>';
    h += '<tr class="row"><td class="label">TVA 5,5%</td><td class="value"' + (t.tva55 > 0 ? '' : ' style="color:#999"') + '>' + tva55Str + '</td></tr>';
    h += '<tr class="row"><td class="label">Total HT (TVA 20%)</td><td class="value"' + (t.ht20 > 0 ? '' : ' style="color:#999"') + '>' + ht20Str + '</td></tr>';
    h += '<tr class="row"><td class="label">TVA 20%</td><td class="value"' + (t.tva20 > 0 ? '' : ' style="color:#999"') + '>' + tva20Str + '</td></tr>';
    h += '<tr class="ht-row"><td class="label">Grand total HT</td><td class="value">' + fmt2(t.totalHT) + '</td></tr>';
    h += '<tr class="grand"><td class="label">TOTAL TTC \u00c0 PAYER</td><td class="value">' + fmt2(t.totalTTC) + '</td></tr>';
    h += '</table></div></div>';
    h += '<div class="legal"><strong>Conditions de paiement :</strong> Nos factures sont payables comptant sans escompte sauf accord pr\u00e9alable. Int\u00e9r\u00eat de retard 3 fois le taux l\u00e9gal. Nous nous r\u00e9servons la propri\u00e9t\u00e9 des mat\u00e9riels et fournitures jusqu\u0027au paiement complet du prix de l\u0027acheteur. Notre r\u00e9serve de propri\u00e9t\u00e9 porte aussi bien sur les marchandises que sur leur prix si elles ont d\u00e9j\u00e0 \u00e9t\u00e9 revendues. Loi N\u00b0 80.335 du 12 Mai 1980.</div>';
    h += '</body></html>';
    return h;
  };

  const writePrintContent = (w, inv) => {
    var html = buildFactureHTML(inv);
    if (w) {
      try {
        // Insert a print button + auto-print script at the end of the page
        var printBtn = '<div id="printbar" style="position:fixed;bottom:0;left:0;right:0;background:#2e7d32;padding:16px;text-align:center;z-index:9999;"><button onclick="document.getElementById(\'printbar\').style.display=\'none\';window.print();" style="padding:18px 50px;font-size:22px;font-weight:700;border:none;border-radius:14px;background:#fff;color:#2e7d32;cursor:pointer;">🖨️ Imprimer</button></div>';
        var autoScript = '<script>setTimeout(function(){try{document.getElementById("printbar").style.display="none";window.print();}catch(e){}},1500);<\/script>';
        html = html.replace('</body>', printBtn + autoScript + '</body>');
        w.document.write(html);
        w.document.close();
      } catch(e) {}
    }
  };

  // For "Réimprimer" button (direct user click = window.open OK)
  const printFacture = (inv) => {
    var w = window.open("", "_blank");
    writePrintContent(w, inv);
  };

  const fs = { position: "fixed", inset: 0, background: C.bg, fontFamily: "'Segoe UI',Tahoma,sans-serif", color: C.text, overflow: "auto", display: "flex", flexDirection: "column" };
  const ct = { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 24, gap: 16, textAlign: "center" };
  const bb = (color, tc) => ({ width: "100%", maxWidth: 400, padding: "22px 24px", borderRadius: 16, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 22, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, background: color, color: tc || "#fff" });
  const inp = { width: "100%", maxWidth: 400, padding: "20px 22px", borderRadius: 14, border: "3px solid " + C.border, fontFamily: "inherit", fontSize: 22, outline: "none", background: "#fff", textAlign: "center" };
  const sBar = { background: C.gold, height: 6, borderRadius: 3 };
  const sLbl = { fontSize: 15, color: C.muted, fontWeight: 600 };
  const ttl = { fontSize: 32, fontWeight: 800, color: C.text };

  if (loading) return <div style={fs}><div style={ct}><div style={{ fontSize: 100 }}>🍒</div><span style={{ fontSize: 24, color: C.gold }}>Chargement...</span><span style={{ fontSize: 13, color: C.muted, marginTop: 8 }}>Création Eric Tisserand · v2.6.1</span></div></div>;

  if (step === 0) return (
    <div style={fs}><div style={ct}>
      <div style={{ fontSize: 72 }}>🏡</div>
      <div style={{ fontSize: 28, fontWeight: 800 }}>Gaec Tisserand</div>
      <div style={{ fontSize: 16, color: C.muted, marginBottom: 24 }}>Vente directe à la ferme</div>
      <button onClick={() => setStep(1)} style={bb(C.accent)}><span style={{ fontSize: 32 }}>🧾</span> Nouvelle vente</button>
      <button onClick={() => { setVoiceOn(!voiceOn); if (!voiceOn) speak("Guide vocal activé"); }} style={{ ...bb(voiceOn ? C.blue : "#ccc", voiceOn ? "#fff" : C.muted), marginTop: 8, fontSize: 18 }}>
        <span style={{ fontSize: 26 }}>{voiceOn ? "🔊" : "🔇"}</span> {voiceOn ? "Guide vocal activé" : "Guide vocal désactivé"}
      </button>
      <div style={{ marginTop: 30, fontSize: 11, color: C.muted, opacity: 0.7 }}>Version 2.6.1</div>
    </div></div>
  );

  if (step === 1) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "16px 24px" }}><div style={sLbl}>ÉTAPE 1 / 6</div><div style={{ ...sBar, width: "16%" }} /></div>
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 36 }}>✍️</span>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Nom du client</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <input value={nom} onChange={e => setNom(e.target.value)} style={{ ...inp, flex: 1, maxWidth: "none", textAlign: "left", borderColor: nom.trim() ? C.accent : C.border }} autoFocus />
          <button disabled={!nom.trim()} onClick={() => setStep(2)} style={{ height: 64, padding: "0 36px", borderRadius: 14, border: "none", background: nom.trim() ? C.accent : "#ccc", color: "#fff", fontSize: 32, fontWeight: 800, cursor: "pointer", opacity: nom.trim() ? 1 : 0.4, whiteSpace: "nowrap" }}>→</button>
        </div>
        <div style={{ fontSize: 14, color: nom.trim() ? C.accent : C.danger, fontWeight: 600, marginBottom: 16 }}>Obligatoire</div>
        <button onClick={() => setStep(0)} style={{ ...bb("transparent", C.muted), fontSize: 16, marginTop: 24 }}>← Retour</button>
      </div>
    </div>
  );

  if (step === 2) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "16px 24px" }}><div style={sLbl}>ÉTAPE 2 / 6</div><div style={{ ...sBar, width: "33%" }} /></div>
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 36 }}>👤</span>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Prénom du client</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <input value={prenom} onChange={e => setPrenom(e.target.value)} style={{ ...inp, flex: 1, maxWidth: "none", textAlign: "left" }} autoFocus />
          <button onClick={() => setStep(3)} style={{ height: 64, padding: "0 36px", borderRadius: 14, border: "none", background: C.accent, color: "#fff", fontSize: 32, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>→</button>
        </div>
        <div style={{ fontSize: 14, color: C.muted, marginBottom: 16 }}>Facultatif</div>
        <button onClick={() => setStep(1)} style={{ ...bb("transparent", C.muted), fontSize: 16, marginTop: 24 }}>← Retour</button>
      </div>
    </div>
  );

  if (step === 3) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "16px 24px" }}><div style={sLbl}>ÉTAPE 3 / 6</div><div style={{ ...sBar, width: "50%" }} /></div>
      <div style={ct}>
        <div style={{ fontSize: 48 }}>📍</div>
        <div style={ttl}>Saisir une adresse ?</div>
        <div style={{ fontSize: 18, color: C.muted }}>Voulez-vous ajouter l'adresse du client ?</div>
        <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 400, marginTop: 16 }}>
          <button onClick={() => setStep(4)} style={{ ...bb(C.blue), flex: 1 }}><span style={{ fontSize: 32 }}>✅</span> Oui</button>
          <button onClick={() => { setAdresse(""); setCp(""); setStep(6); }} style={{ ...bb("#eee", C.text), flex: 1 }}><span style={{ fontSize: 32 }}>⏭️</span> Non</button>
        </div>
        <button onClick={() => setStep(2)} style={{ ...bb("transparent", C.muted), fontSize: 16, marginTop: 8 }}>← Retour</button>
      </div>
    </div>
  );

  if (step === 4) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "16px 24px" }}><div style={sLbl}>ÉTAPE 3 / 6 — Adresse</div><div style={{ ...sBar, width: "50%" }} /></div>
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 36 }}>🏠</span>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Adresse</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <input value={adresse} onChange={e => setAdresse(e.target.value)} style={{ ...inp, flex: 1, maxWidth: "none", textAlign: "left" }} autoFocus />
          <button onClick={() => setStep(5)} style={{ height: 64, padding: "0 36px", borderRadius: 14, border: "none", background: C.accent, color: "#fff", fontSize: 32, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>→</button>
        </div>
        <div style={{ fontSize: 14, color: C.muted, marginBottom: 16 }}>Numéro et rue</div>
        <button onClick={() => setStep(3)} style={{ ...bb("transparent", C.muted), fontSize: 16, marginTop: 24 }}>← Retour</button>
      </div>
    </div>
  );

  if (step === 5) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "16px 24px" }}><div style={sLbl}>ÉTAPE 3 / 6 — Ville</div><div style={{ ...sBar, width: "50%" }} /></div>
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 36 }}>📮</span>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Code postal + Ville</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <input value={cp} onChange={e => setCp(e.target.value)} style={{ ...inp, flex: 1, maxWidth: "none", textAlign: "left" }} autoFocus />
          <button onClick={() => setStep(6)} style={{ height: 64, padding: "0 36px", borderRadius: 14, border: "none", background: C.accent, color: "#fff", fontSize: 32, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>→</button>
        </div>
        <div style={{ fontSize: 14, color: C.muted, marginBottom: 16 }}>Ex: 70220 Fougerolles</div>
        <button onClick={() => setStep(4)} style={{ ...bb("transparent", C.muted), fontSize: 16, marginTop: 24 }}>← Retour</button>
      </div>
    </div>
  );

  if (step === 6) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "12px 16px", borderBottom: "2px solid " + C.border, background: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div><div style={sLbl}>ÉTAPE 4 / 6</div><div style={{ fontSize: 22, fontWeight: 800 }}>🍷 Les produits</div></div>
          <div style={{ ...sBar, width: 60 }} />
        </div>
        <input placeholder="🔍 Rechercher..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: 12, border: "2px solid " + C.border, fontSize: 18, fontFamily: "inherit", outline: "none" }} />
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingTop: 8, paddingBottom: 4 }}>
          {favorites.length > 0 && (
            <button onClick={() => setCatFilter("favorites")} style={{ padding: "8px 16px", borderRadius: 20, border: "2px solid " + (catFilter === "favorites" ? "#e65100" : C.border), background: catFilter === "favorites" ? "#fff3e0" : "#fff", color: catFilter === "favorites" ? "#e65100" : C.muted, fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", cursor: "pointer", fontFamily: "inherit" }}>⭐ Favoris</button>
          )}
          {["all"].concat(categories).map(c => (
            <button key={c} onClick={() => setCatFilter(c)} style={{ padding: "8px 16px", borderRadius: 20, border: "2px solid " + (catFilter === c ? C.gold : C.border), background: catFilter === c ? C.goldLight : "#fff", color: catFilter === c ? C.goldDark : C.muted, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", cursor: "pointer", fontFamily: "inherit" }}>{c === "all" ? "Tout" : c}</button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "8px 16px", paddingBottom: nbArticles > 0 ? 110 : 20 }}>
        {filtered.map(p => {
          var inCart = p.composite ? panier.find(function(l) { return l.id === p.id + "_20"; }) : panier.find(function(l) { return l.id === p.id; });
          return (
            <div key={p.id} style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 8, border: "2px solid " + (inCart ? C.gold : C.border), background: inCart ? C.goldLight : "#fff", display: "flex", alignItems: "center", gap: 12 }}>
              <div onClick={() => addItem(p)} style={{ flex: 1, cursor: "pointer" }}>
                <div style={{ fontSize: 19, fontWeight: 700 }}>{p.nom}{p.composite && <span style={{ marginLeft: 6, fontSize: 11, background: "#e8d5f5", color: "#6a1b9a", borderRadius: 4, padding: "1px 6px", fontWeight: 700 }}>TVA mixte</span>}</div>
                {p.composite && p.parts ? (
                  <div style={{ fontSize: 17, fontWeight: 700, color: C.goldDark, marginTop: 3 }}>{fmt((p.parts.find(function(x){return x.tva===20;})||{}).prixHT||0) + " + " + fmt((p.parts.find(function(x){return x.tva===5.5;})||{}).prixHT||0)}</div>
                ) : (
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.goldDark, marginTop: 3 }}>{fmtTTC2(p.prixTTC != null ? p.prixTTC : p.prixHT * (1 + p.tva / 100))}</div>
                )}
              </div>
              {inCart ? (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <button onClick={() => { if (p.composite) { changeQte(p.id+"_20",-1); changeQte(p.id+"_55",-1); } else changeQte(p.id,-1); }} style={{ width: 52, height: 52, borderRadius: "14px 0 0 14px", border: "2px solid "+C.border, borderRight: "none", background: "#ffebee", fontSize: 26, fontWeight: 700, cursor: "pointer", color: C.danger }}>−</button>
                  <div style={{ width: 52, height: 52, border: "2px solid "+C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, background: "#fff" }}>{inCart.qte}</div>
                  <button onClick={() => { if (p.composite) { changeQte(p.id+"_20",1); changeQte(p.id+"_55",1); } else changeQte(p.id,1); }} style={{ width: 52, height: 52, borderRadius: "0 14px 14px 0", border: "2px solid "+C.border, borderLeft: "none", background: C.accentLight, fontSize: 26, fontWeight: 700, cursor: "pointer", color: C.accent }}>+</button>
                </div>
              ) : (
                <button onClick={() => addItem(p)} style={{ width: 56, height: 56, borderRadius: 14, border: "2px solid "+C.accent, background: C.accentLight, fontSize: 30, fontWeight: 700, cursor: "pointer", color: C.accent }}>+</button>
              )}
            </div>
          );
        })}
      </div>
      {nbArticles > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.accent, color: "#fff", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 100, boxShadow: "0 -4px 20px rgba(0,0,0,0.3)" }}>
          <div><div style={{ fontSize: 16, fontWeight: 600 }}>{nbArticles + " article" + (nbArticles > 1 ? "s" : "")}</div><div style={{ fontSize: 26, fontWeight: 800 }}>{fmtTTC2(totals.totalTTC)}</div></div>
          <button onClick={() => { playSound("validate"); setStep(7); }} style={{ padding: "16px 32px", borderRadius: 14, border: "none", background: "#fff", color: C.accent, fontSize: 20, fontWeight: 800, cursor: "pointer" }}>Valider →</button>
        </div>
      )}
      {nbArticles === 0 && <div style={{ padding: "12px 16px" }}><button onClick={() => setStep(adresse ? 5 : 3)} style={{ ...bb("#eee", C.text), fontSize: 18 }}>← Retour</button></div>}
    </div>
  );

  if (step === 7) {
    var clientNom = (prenom ? prenom + " " : "") + nom;
    return (
      <div style={fs}><VoiceToggle />
        <div style={{ padding: "12px 20px" }}><div style={sLbl}>ÉTAPE 5 / 6</div><div style={{ ...sBar, width: "83%" }} /></div>
        <div style={{ flex: 1, overflow: "auto", padding: "4px 16px", paddingBottom: 100 }}>
          {/* Client + N° sur une ligne */}
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <div style={{ flex: 1, background: C.blueLight, borderRadius: 10, padding: "8px 12px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.blue }}>CLIENT</div>
              <div style={{ fontSize: 17, fontWeight: 700 }}>{clientNom}</div>
            </div>
            <div style={{ background: C.goldLight, borderRadius: 10, padding: "8px 12px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.muted }}>N°</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.gold }}>{invoiceNum}</div>
            </div>
            <div style={{ background: C.goldLight, borderRadius: 10, padding: "8px 12px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.muted }}>DATE</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.gold }}>{formatDate(dateFacture)}</div>
            </div>
          </div>
          {/* Articles compact */}
          <div style={{ background: "#fff", borderRadius: 12, border: "2px solid " + C.border, marginBottom: 8, overflow: "hidden" }}>
            <div style={{ padding: "8px 12px", background: C.goldLight, borderBottom: "1px solid " + C.border, fontSize: 15, fontWeight: 700, color: C.goldDark }}>📦 {nbArticles + " article" + (nbArticles > 1 ? "s" : "")}</div>
            {panier.map((l, i) => {
              var ttcU = l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100;
              return (<div key={l.id} style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, display: "flex", alignItems: "center", background: i % 2 === 0 ? "#fff" : C.goldLight }}><div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 600 }}>{l.nom}</div><div style={{ fontSize: 13, color: C.muted }}>{l.qte + " \u00d7 " + fmtTTC2(ttcU)}</div></div><div style={{ fontSize: 18, fontWeight: 800, color: C.goldDark }}>{fmtTTC2(ttcU * l.qte)}</div></div>);
            })}
          </div>
          {/* Totaux compact */}
          <div style={{ background: "linear-gradient(135deg, #2a2118, #4a3a28)", borderRadius: 14, padding: "14px 16px", color: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}><span style={{ opacity: 0.7 }}>Total HT</span><span style={{ fontWeight: 700 }}>{fmt(totals.totalHT)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, opacity: 0.6 }}><span>TVA 20%</span><span>{fmt(totals.tva20)}</span></div>
            {totals.tva55 > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, opacity: 0.6 }}><span>TVA 5,5%</span><span>{fmt(totals.tva55)}</span></div>}
            <div style={{ height: 1, background: "rgba(255,255,255,0.2)", margin: "6px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}><span style={{ fontWeight: 700 }}>TOTAL TTC</span><span style={{ fontWeight: 800, color: "#f5d98e" }}>{fmtTTC2(totals.totalTTC)}</span></div>
          </div>
        </div>
        {/* BOUTON FIXE EN BAS */}
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, padding: "10px 16px", background: C.bg, borderTop: "2px solid " + C.border, zIndex: 100, display: "flex", gap: 10 }}>
          <button onClick={() => setStep(6)} style={{ padding: "16px 18px", borderRadius: 14, border: "2px solid " + C.border, background: "#fff", color: C.text, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>← Modifier</button>
          <button onClick={saveAndPrint} style={{ flex: 1, padding: "16px 20px", borderRadius: 14, border: "none", background: C.accent, color: "#fff", fontSize: 20, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><span style={{ fontSize: 24 }}>🖨️</span> Enregistrer et imprimer</button>
        </div>
      </div>
    );
  }

  if (step === 8) return (
    <div style={fs}><VoiceToggle />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>✅</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: C.accent, marginTop: 8 }}>Facture enregistrée !</div>
        {lastSaved && (
          <div style={{ background: C.accentLight, borderRadius: 16, padding: 18, border: "2px solid " + C.accent, marginTop: 14 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.accent }}>{lastSaved.num}</div>
            <div style={{ fontSize: 17, marginTop: 2 }}>{lastSaved.client.nom}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.gold, marginTop: 6 }}>{fmtTTC2(lastSaved.totals.totalTTC)}</div>
          </div>
        )}
        <button onClick={() => { if (lastSaved) printFacture(lastSaved); }} style={{ ...bb(C.blue), marginTop: 16 }}><span style={{ fontSize: 26 }}>🖨️</span> Réimprimer</button>
        <button onClick={newFacture} style={{ ...bb(C.accent), marginTop: 10 }}><span style={{ fontSize: 26 }}>🧾</span> Nouvelle vente</button>
      </div>
    </div>
  );

  return null;
}
