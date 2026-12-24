import { useState, useMemo, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   GAEC TISSERAND — FACTURATION v3
   Interface simplifiée pour utilisateur senior
   ═══════════════════════════════════════════════════════════════════════════ */

const EMETTEUR = {
  nom: "Gaec Tisserand", adresse: "78 Blanzey, 70220 Fougerolles",
  rcs: "Lure D 389 031 949", gestion: "92 D 67", siret: "389 031 949 00024", banque: "Crédit Agricole Fougerolles",
};

const LOGO_B64 = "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";

const DEFAULT_CLIENTS = [
  { id: 1, nom: "Leclerc Vesoul", adresse: "Place de l'Oasis", cp: "70000 Pusey" },
  { id: 2, nom: "Carrefour Belfort", adresse: "Route de Montbéliard", cp: "90400 Andelnans" },
  { id: 3, nom: "Carrefour Lure", adresse: "Par la ba les mines", cp: "70200 Lure" },
  { id: 4, nom: "Cora Andelnans", adresse: "", cp: "90400 Andelnans" },
  { id: 5, nom: "Leclerc Lure", adresse: "Centre Commercial des Cloyes", cp: "70220 Lure" },
  { id: 6, nom: "Cora Remiremont", adresse: "BP 20150", cp: "88205 Remiremont" },
  { id: 7, nom: "Intermarché Delle", adresse: "Faubourg de Belfort", cp: "90100 Delle" },
];

const DEFAULT_PRODUCTS = [
  { id: "kirsch70", nom: "Kirsch 70 cl", tva: 20, prixHT: 22.50, volume: 70, alcool: 45, cat: "Eaux-de-vie" },
  { id: "mirabelle70", nom: "Mirabelle 70 cl", tva: 20, prixHT: 21.67, volume: 70, alcool: 45, cat: "Eaux-de-vie" },
  { id: "poire70", nom: "Poire 70 cl", tva: 20, prixHT: 22.50, volume: 70, alcool: 45, cat: "Eaux-de-vie" },
  { id: "prune70", nom: "Prune 70 cl", tva: 20, prixHT: 20.00, volume: 70, alcool: 45, cat: "Eaux-de-vie" },
  { id: "kirsch35", nom: "Kirsch 35 cl", tva: 20, prixHT: 11.67, volume: 35, alcool: 45, cat: "Eaux-de-vie" },
  { id: "mirabelle35", nom: "Mirabelle 35 cl", tva: 20, prixHT: 10.84, volume: 35, alcool: 45, cat: "Eaux-de-vie" },
  { id: "poire35", nom: "Poire 35 cl", tva: 20, prixHT: 11.67, volume: 35, alcool: 45, cat: "Eaux-de-vie" },
  { id: "prune35", nom: "Prune 35 cl", tva: 20, prixHT: 10.84, volume: 35, alcool: 45, cat: "Eaux-de-vie" },
  { id: "fluteKirsch", nom: "Flûtes 35 cl Kirsch", tva: 20, prixHT: 12.09, volume: 35, alcool: 45, cat: "Flûtes" },
  { id: "fluteMirabelle", nom: "Flûtes 35 cl Mirabelle", tva: 20, prixHT: 11.67, volume: 35, alcool: 45, cat: "Flûtes" },
  { id: "flutePoire", nom: "Flûtes 35 cl Poire Williams", tva: 20, prixHT: 12.09, volume: 35, alcool: 45, cat: "Flûtes" },
  { id: "perleNoire70", nom: "Perle Noire 70cl", tva: 20, prixHT: 10.84, volume: 70, alcool: 18, cat: "Perle Noire" },
  { id: "perleNoire35", nom: "Perle Noire 35cl", tva: 20, prixHT: 5.84, volume: 35, alcool: 18, cat: "Perle Noire" },
  { id: "murabelle70", nom: "Mur'abelle 70cl", tva: 20, prixHT: 13.75, volume: 70, alcool: 18, cat: "Liqueurs" },
  { id: "murabelle35", nom: "Mur'abelle 35cl", tva: 20, prixHT: 7.09, volume: 35, alcool: 18, cat: "Liqueurs" },
  { id: "schrik70", nom: "Schrik 70cl", tva: 20, prixHT: 13.75, volume: 70, alcool: 18, cat: "Liqueurs" },
  { id: "schrik35", nom: "Schrik 35cl", tva: 20, prixHT: 7.09, volume: 35, alcool: 18, cat: "Liqueurs" },
  { id: "prestigeKirsch", nom: "Prestige Kirsch 50cl", tva: 20, prixHT: 18.34, volume: 50, alcool: 45, cat: "Prestige" },
  { id: "prestigeMirabelle", nom: "Prestige Mirabelle 50cl", tva: 20, prixHT: 17.92, volume: 50, alcool: 45, cat: "Prestige" },
  { id: "prestigePoire", nom: "Prestige Poire William 50cl", tva: 20, prixHT: 18.34, volume: 50, alcool: 45, cat: "Prestige" },
  { id: "kirschAOC", nom: "Kirsch AOC Bô 70cl", tva: 20, prixHT: 23.34, volume: 70, alcool: 45, cat: "Spécialités" },
  { id: "symphonie20", nom: "Bouteille Symphonie 20cl", tva: 20, prixHT: 8.00, volume: 20, alcool: 40, cat: "Spécialités" },
  { id: "vieilleCuvee", nom: "Bouteille Vieille Cuvée", tva: 20, prixHT: 18.33, volume: 70, alcool: 45, cat: "Spécialités" },
  { id: "cerisesKirsch34", nom: "Cerises au Kirsch 34cl", tva: 20, prixHT: 8.34, volume: 34, alcool: 15, cat: "Spécialités" },
  { id: "cerisesKirsch20", nom: "Cerises au Kirsch 20cl", tva: 20, prixHT: 8.34, volume: 20, alcool: 15, cat: "Spécialités" },
  { id: "valiseBois", nom: "Valise bois", tva: 20, prixHT: 54.16, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "panierDecouverte20", nom: "Panier découverte (20%)", tva: 20, prixHT: 16.25, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "panierDecouverte55", nom: "Panier découverte (5,5%)", tva: 5.5, prixHT: 7.58, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "panierPlaisir20", nom: "Panier plaisir (20%)", tva: 20, prixHT: 10.83, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "panierPlaisir55", nom: "Panier plaisir (5,5%)", tva: 5.5, prixHT: 7.58, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "panierApero", nom: "Panier Apéro", tva: 20, prixHT: 22.50, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "coffretCarton", nom: "Coffret Carton 2 bouteilles", tva: 20, prixHT: 15.00, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "cagetteBois20", nom: "Cagette en bois (20%)", tva: 20, prixHT: 19.17, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "cagetteBois55", nom: "Cagette en bois (5,5%)", tva: 5.5, prixHT: 3.79, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "valisettTerroir20", nom: "Valisette terroir (20%)", tva: 20, prixHT: 19.58, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "valisettTerroir55", nom: "Valisette terroir (5,5%)", tva: 5.5, prixHT: 11.37, volume: 0, alcool: 0, cat: "Coffrets" },
  { id: "coraPrestigeKirsch1", nom: "Cora - Prestige Kirsch 50cl", tva: 20, prixHT: 12.29, volume: 50, alcool: 45, cat: "Cora" },
  { id: "coraPrestigeKirsch2", nom: "Cora - Prestige Kirsch - Droits", tva: 20, prixHT: 4.58, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPrestigeKirsch3", nom: "Cora - Prestige Kirsch - Vignette SS", tva: 20, prixHT: 1.47, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPrestigeMirabelle1", nom: "Cora - Prestige Mirabelle 50cl", tva: 20, prixHT: 12.12, volume: 50, alcool: 45, cat: "Cora" },
  { id: "coraPrestigeMirabelle2", nom: "Cora - Prestige Mirabelle - Droits", tva: 20, prixHT: 4.39, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPrestigeMirabelle3", nom: "Cora - Prestige Mirabelle - Vignette SS", tva: 20, prixHT: 1.41, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPrestigePoire1", nom: "Cora - Prestige Poire William 50cl", tva: 20, prixHT: 12.54, volume: 50, alcool: 45, cat: "Cora" },
  { id: "coraPrestigePoire2", nom: "Cora - Prestige Poire William - Droits", tva: 20, prixHT: 4.39, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPrestigePoire3", nom: "Cora - Prestige Poire William - Vignette SS", tva: 20, prixHT: 1.414, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraSymphonie1", nom: "Cora - Symphonie 20cl", tva: 20, prixHT: 5.59, volume: 20, alcool: 40, cat: "Cora" },
  { id: "coraSymphonie2", nom: "Cora - Symphonie - Droits", tva: 20, prixHT: 1.83, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraSymphonie3", nom: "Cora - Symphonie - Vignette SS", tva: 20, prixHT: 0.58, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraPerleNoire1", nom: "Cora - Perle Noire 70cl", tva: 20, prixHT: 7.82, volume: 70, alcool: 18, cat: "Cora" },
  { id: "coraPerleNoire2", nom: "Cora - Perle Noire - Droits", tva: 20, prixHT: 2.18, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraCerises1", nom: "Cora - Cerises au Kirsch 34cl", tva: 20, prixHT: 5.60, volume: 34, alcool: 15, cat: "Cora" },
  { id: "coraCerises2", nom: "Cora - Cerises au Kirsch - Droits", tva: 20, prixHT: 1.07, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraCagette20", nom: "Cora - Cagette en bois (20%)", tva: 20, prixHT: 15.34, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraCagette55", nom: "Cora - Cagette en bois (5,5%)", tva: 5.5, prixHT: 3.14, volume: 0, alcool: 0, cat: "Cora" },
  { id: "coraCagetteDroits", nom: "Cora - Cagette en bois - Droits", tva: 20, prixHT: 3.41, volume: 0, alcool: 0, cat: "Cora" },
  { id: "remise", nom: "Remise exceptionnelle", tva: 20, prixHT: 0, volume: 0, alcool: 0, cat: "Divers", isRemise: true },
];

const fmt = (n) => n.toFixed(2).replace(".", ",") + " €";
const fmtN = (n) => n.toFixed(2).replace(".", ",");
// + 1e-6 : évite de perdre 1 centime à cause des nombres décimaux (128,20 s'affichait 128,19)
const fmtTTC2 = (n) => { const t = Math.floor(n * 100 + 1e-6) / 100; return t.toFixed(2).replace(".", ",") + " €"; };
const today = () => new Date().toISOString().split("T")[0];
const formatDate = (iso) => { const p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; };

// ─── EAN-13 ────
const EAN_PREFIX = "376001052"; // préfixe GS1 déduit des codes existants
const eanCheckDigit = (d12) => {
  let s = 0;
  for (let i = 0; i < 12; i++) s += parseInt(d12[i], 10) * (i % 2 === 0 ? 1 : 3);
  return String((10 - (s % 10)) % 10);
};
const eanIsValid = (c) => /^\d{13}$/.test(c) && eanCheckDigit(c.slice(0, 12)) === c[12];
const EAN_L = ["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"];
const EAN_G = ["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"];
const EAN_R = ["1110010","1100110","1101100","1000010","1011100","1001110","1010000","1000100","1001000","1110100"];
const EAN_PARITY = ["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
// SVG du code-barres (largeur en mm, hauteur proportionnelle)
const eanSVG = (code, widthMm) => {
  if (!eanIsValid(code)) return "";
  const d = code.split("").map(Number);
  const par = EAN_PARITY[d[0]];
  let bits = "101";
  for (let i = 1; i <= 6; i++) bits += (par[i - 1] === "L" ? EAN_L : EAN_G)[d[i]];
  bits += "01010";
  for (let i = 7; i <= 12; i++) bits += EAN_R[d[i]];
  bits += "101";
  const QL = 11, W = 113, H = 58;
  const isGuard = (i) => i < 3 || (i >= 45 && i < 50) || i >= 92;
  let rects = "";
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === "1") rects += '<rect x="' + (QL + i) + '" y="0" width="1" height="' + (isGuard(i) ? 51 : 46) + '"/>';
  }
  let txt = '<text x="' + (QL - 4) + '" y="56" text-anchor="middle">' + d[0] + '</text>';
  for (let i = 0; i < 6; i++) txt += '<text x="' + (QL + 3 + 7 * i + 3.5) + '" y="56" text-anchor="middle">' + d[i + 1] + '</text>';
  for (let i = 0; i < 6; i++) txt += '<text x="' + (QL + 50 + 7 * i + 3.5) + '" y="56" text-anchor="middle">' + d[i + 7] + '</text>';
  const hMm = (widthMm * H / W).toFixed(2);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + widthMm + 'mm" height="' + hMm + 'mm" shape-rendering="crispEdges"><g fill="#000">' + rects + '</g><g fill="#000" font-family="Arial,Helvetica,sans-serif" font-size="8.5">' + txt + '</g></svg>';
};
// Variante avec barres raccourcies (~9 %) pour laisser la place au nom au-dessus
const eanSVGShort = (code, widthMm) => eanSVG(code, widthMm)
  .replace(/height="46"/g, 'height="42"').replace(/height="51"/g, 'height="47"')
  .replace(/y="56"/g, 'y="52"').replace('viewBox="0 0 113 58"', 'viewBox="0 0 113 54"')
  .replace(/height="[\d.]+mm"/, 'height="' + (widthMm * 54 / 113).toFixed(2) + 'mm"');
const mkEan = (item) => { const d12 = EAN_PREFIX + item; return d12 + eanCheckDigit(d12); };
const DEFAULT_EAN = [
  { id: "ean_appoteker", nom: "Bouteille carrée Appoteker", code: "3760010521519", statut: "existant" },
  { id: "ean_camion", nom: "Camion pompier", code: "3760010528136", statut: "existant" },
  { id: "ean_990", nom: "Panier Mamyvonne", code: mkEan("990"), statut: "nouveau" },
  { id: "ean_991", nom: "Panier Fougerollais", code: mkEan("991"), statut: "nouveau" },
  { id: "ean_992", nom: "Panier Lorrain", code: mkEan("992"), statut: "nouveau" },
  { id: "ean_993", nom: "Panier Saveur d'antan", code: mkEan("993"), statut: "nouveau" },
  { id: "ean_994", nom: "Cœur de cerise 50 cl", code: mkEan("994"), statut: "nouveau" },
  { id: "ean_995", nom: "Cœur de cerise 25 cl", code: mkEan("995"), statut: "nouveau" },
  { id: "ean_996", nom: "Cœur de poire 50 cl", code: mkEan("996"), statut: "nouveau" },
  { id: "ean_997", nom: "Cœur de poire 25 cl", code: mkEan("997"), statut: "nouveau" },
  { id: "ean_998", nom: "Cœur de mirabelle 50 cl", code: mkEan("998"), statut: "nouveau" },
  { id: "ean_999", nom: "Cœur de mirabelle 25 cl", code: mkEan("999"), statut: "nouveau" },
];

async function load(k, fb) { try { const r = await window.storage.get(k); return r ? JSON.parse(r.value) : fb; } catch { return fb; } }
async function save(k, d) { try { await window.storage.set(k, JSON.stringify(d)); } catch(e) { console.error(e); } }
function subscribe(k, cb) { return function() {}; }

// ─── PALETTE ────
const C = {
  bg: "#F3F5F3", card: "#ffffff", gold: "#1F5A43", goldLight: "#F1F5F2",
  goldDark: "#17231D", text: "#17231D", muted: "#5B6861", border: "#DDE3DE",
  danger: "#9E1B3C", dangerLight: "#FAEDF0", accent: "#1F5A43", accentLight: "#E8F1EC",
  blue: "#1F5A43", blueLight: "#F7F9F7", purple: "#17231D", purpleLight: "#F7F9F7",
  side: "#143529", sideText: "#C9D8D0",
};

// ─── ICÔNES (traits simples, remplacent les emojis) ────
const ICONS = {
  "📝": "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  "📄": "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  "✅": "M4.5 12.5l5 5 10-11",
  "📊": "M4 20h16M7 16v-5M12 16V6M17 16v-8",
  "📈": "M4 4v16h16M8 14l4-4 3 3 5-6",
  "🧪": "M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2L14 9V3M7.5 15h9",
  "⚙️": "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4",
  "📦": "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  "↩️": "M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-2",
  "↩": "M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-2",
  "🏷️": "M4 6v12M7.5 6v12M11 6v12M13.5 6v12M17 6v12M20 6v12",
  "🖨️": "M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z",
  "💾": "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",
  "🗑️": "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  "✏️": "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",
  "👁️": "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6",
  "➕": "M12 5v14M5 12h14",
  "✕": "M6 6l12 12M18 6L6 18",
  "📋": "M9 9h11v11H9zM5 15H4V4h11v1",
  "📷": "M4 8h4l1.5-3h5L16 8h4v11H4zM12 10.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  "✨": "M12 4v16M4 12h16M7 7l10 10M17 7L7 17",
  "⬇️": "M12 4v11M7 11l5 5 5-5M4 20h16",
  "⬆️": "M12 16V5M7 9l5-5 5 5M4 20h16",
  "⚠️": "M12 4l9 16H3zM12 10v4.5M12 17.4v.1",
};
const Ico = ({ n, size = 20 }) => ICONS[n] ? (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}><path d={ICONS[n]} /></svg>
) : <span>{n}</span>;

// ─── MODAL COMPONENT ────
const Modal = ({ show, title, onClose, children, wide }) => {
  if (!show) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", width: wide ? 840 : 480, maxWidth: "95vw", maxHeight: "85vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ width: 44, height: 44, borderRadius: 10, border: "none", background: C.goldLight, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

// ─── BIG BUTTON ────
const BigBtn = ({ onClick, icon, label, color = C.gold, textColor = "#fff", disabled, style: sx }) => {
  const leger = color === "#eee";
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: "12px 20px", borderRadius: 8, border: "1px solid " + (disabled ? C.border : leger ? "#C5CEC8" : color), cursor: disabled ? "default" : "pointer",
      fontFamily: "inherit", fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 9,
      background: disabled ? "#E9EDEA" : leger ? "#fff" : color, color: disabled ? "#7C8881" : textColor,
      transition: "background .15s", minHeight: 48, ...sx,
    }}>
      <Ico n={icon} size={19} /> {label}
    </button>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("facture");
  const [loading, setLoading] = useState(true);

  // Data
  const [clients, setClients] = useState(DEFAULT_CLIENTS);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [savedInvoices, setSavedInvoices] = useState([]);
  const [nextNum, setNextNum] = useState(1);
  const [savedBLs, setSavedBLs] = useState([]);
  const [nextBLNum, setNextBLNum] = useState(1);
  const [savedAvoirs, setSavedAvoirs] = useState([]);
  const [nextAvoirNum, setNextAvoirNum] = useState(1);

  // Invoice state
  const [dateFacture, setDateFacture] = useState(today());
  const [clientId, setClientId] = useState("");
  const [lignes, setLignes] = useState([]);
  const [invoiceNum, setInvoiceNum] = useState("");

  // UI state
  const [catFilter, setCatFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showClientModal, setShowClientModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [clientForm, setClientForm] = useState({ nom: "", adresse: "", cp: "" });
  const [productForm, setProductForm] = useState({ nom: "", tva: "20", prixHT: "", prixTTC: "", volume: "", alcool: "", cat: "Eaux-de-vie", composite: false, prixHT20: "", prixHT55: "", prixTTC20: "", prixTTC55: "" });
  const [msg, setMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [blPrompt, setBLPrompt] = useState(null);
  // Codes-barres
  const [eanList, setEanList] = useState(DEFAULT_EAN);
  const [eanForm, setEanForm] = useState({ nom: "", code: "" });
  const [eanScanOpen, setEanScanOpen] = useState(false);
  const [eanScanErr, setEanScanErr] = useState("");
  const [eanPrint, setEanPrint] = useState({ id: "", pages: 1, nomPremiere: true, nomChaque: true });
  const [eanCalib, setEanCalib] = useState({ dx: 0, dy: 0 });
  const eanScannerRef = useRef(null);
  const [showCatRenameModal, setShowCatRenameModal] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [catRenameForm, setCatRenameForm] = useState({ oldName: "", newName: "" });
  const [showNewCatInput, setShowNewCatInput] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [customCats, setCustomCats] = useState([]);
  const [movingProduct, setMovingProduct] = useState(null);
  const [recapMonth, setRecapMonth] = useState(() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0"); });
  const [recapAlcoolMonth, setRecapAlcoolMonth] = useState(() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0"); });
  const [comptaStatus, setComptaStatus] = useState({});
  const [showVenteDirecte, setShowVenteDirecte] = useState(false);
  const [venteDirecteForm, setVenteDirecteForm] = useState({ prenom: "", nom: "", adresse: "", cp: "" });
  const [venteDirecteClient, setVenteDirecteClient] = useState(null);
  const printRef = useRef(null);

  // Load + real-time sync
  useEffect(() => {
    (async () => {
      const c = await load("gt-clients", null);
      const p = await load("gt-products", null);
      const inv = await load("gt-invoices", null);
      const n = await load("gt-nextnum", null);
      const cs = await load("gt-compta", null);
      const cc = await load("gt-custom-cats", null);
      // Initialize Firebase with defaults if empty
      if (c === null) { await save("gt-clients", DEFAULT_CLIENTS); setClients(DEFAULT_CLIENTS); } else { setClients(c); }
      if (p === null) { await save("gt-products", DEFAULT_PRODUCTS); setProducts(DEFAULT_PRODUCTS); } else { setProducts(p); }
      if (inv === null) { await save("gt-invoices", []); setSavedInvoices([]); } else { setSavedInvoices(inv); }
      if (cs === null) { await save("gt-compta", {}); setComptaStatus({}); } else { setComptaStatus(cs); }
      if (cc === null) { await save("gt-custom-cats", []); setCustomCats([]); } else { setCustomCats(cc); }
      const num = n === null ? 1 : n;
      if (n === null) await save("gt-nextnum", 1);
      setNextNum(num);
      const y = new Date().getFullYear();
      setInvoiceNum("FAC-" + y + "-" + String(num).padStart(4, "0"));
      // BL + Avoirs
      const bls = await load("gt-bls", null);
      const nbl = await load("gt-nextblnum", null);
      const avs = await load("gt-avoirs", null);
      const nav = await load("gt-nextavoirnum", null);
      if (bls === null) { await save("gt-bls", []); } else { setSavedBLs(bls); }
      if (nbl === null) { await save("gt-nextblnum", 1); } else { setNextBLNum(nbl); }
      if (avs === null) { await save("gt-avoirs", []); } else { setSavedAvoirs(avs); }
      if (nav === null) { await save("gt-nextavoirnum", 1); } else { setNextAvoirNum(nav); }
      const eans = await load("gt-ean", null);
      if (eans === null) { await save("gt-ean", DEFAULT_EAN); setEanList(DEFAULT_EAN); } else { setEanList(eans); }
      const calib = await load("gt-ean-calib", null);
      if (calib) setEanCalib(calib);
      setLoading(false);
    })();
    // Real-time listeners
    var unsubs = [
      subscribe("gt-products", function(d) {
        if (!d) return;
        // Migration: ajouter prixTTC = prixHT*(1+tva/100) pour les anciens produits sans prixTTC
        var migrated = d.map(function(p) {
          var needsMigration = (p.prixTTC == null) || (p.composite && p.parts && p.parts.some(function(x) { return x.prixTTC == null; }));
          if (!needsMigration) return p;
          var np = Object.assign({}, p);
          if (np.prixTTC == null && np.prixHT != null) {
            np.prixTTC = Math.round(np.prixHT * (1 + (np.tva || 20) / 100) * 100) / 100;
          }
          if (np.composite && np.parts) {
            np.parts = np.parts.map(function(part) {
              if (part.prixTTC != null) return part;
              return Object.assign({}, part, { prixTTC: Math.round(part.prixHT * (1 + part.tva / 100) * 100) / 100 });
            });
          }
          return np;
        });
        setProducts(migrated);
        // Sauver la migration si quelque chose a changé
        var changed = migrated.some(function(p, i) { return p.prixTTC !== d[i].prixTTC; });
        if (changed) save("gt-products", migrated);
      }),
      subscribe("gt-clients", function(d) { if (d) setClients(d); }),
      subscribe("gt-invoices", function(d) { if (d) setSavedInvoices(d); }),
      subscribe("gt-compta", function(d) { if (d) setComptaStatus(d); }),
      subscribe("gt-custom-cats", function(d) { if (d) setCustomCats(d); }),
      subscribe("gt-nextnum", function(d) { if (d) { setNextNum(d); var y = new Date().getFullYear(); setInvoiceNum("FAC-" + y + "-" + String(d).padStart(4, "0")); } }),
      subscribe("gt-bls", function(d) { if (d) setSavedBLs(d); }),
      subscribe("gt-nextblnum", function(d) { if (d) setNextBLNum(d); }),
      subscribe("gt-avoirs", function(d) { if (d) setSavedAvoirs(d); }),
      subscribe("gt-nextavoirnum", function(d) { if (d) setNextAvoirNum(d); }),
      subscribe("gt-ean", function(d) { if (d) setEanList(d); }),
    ];
    return function() { unsubs.forEach(function(u) { u(); }); };
  }, []);

  const client = clientId === "vd" ? venteDirecteClient : clients.find(c => c.id === Number(clientId));
  const categories = useMemo(() => [...new Set([...products.map(p => p.cat), ...customCats])].filter(Boolean).sort(), [products, customCats]);

  const showMsg = (txt) => { setMsg(txt); setTimeout(() => setMsg(""), 3000); };

  // ─── CLIENT OPS ────
  const handleClientSelect = (val) => {
    if (val === "vd") {
      setVenteDirecteForm({ prenom: "", nom: "", adresse: "", cp: "" });
      setShowVenteDirecte(true);
    } else {
      setVenteDirecteClient(null);
      setClientId(val);
    }
  };
  const confirmVenteDirecte = () => {
    if (!venteDirecteForm.nom.trim()) return;
    const fullNom = (venteDirecteForm.prenom.trim() ? venteDirecteForm.prenom.trim() + " " : "") + venteDirecteForm.nom.trim();
    const vdClient = { id: "vd_" + Date.now(), nom: fullNom, adresse: venteDirecteForm.adresse, cp: venteDirecteForm.cp };
    setVenteDirecteClient(vdClient);
    setClientId("vd");
    setShowVenteDirecte(false);
    showMsg("Client vente directe : " + fullNom);
  };
  const openNewClient = () => { setEditingItem(null); setClientForm({ nom: "", adresse: "", cp: "" }); setShowClientModal(true); };
  const openEditClient = (c) => { setEditingItem(c); setClientForm({ nom: c.nom, adresse: c.adresse, cp: c.cp }); setShowClientModal(true); };
  const saveClient = async () => {
    if (!clientForm.nom.trim()) return;
    let u;
    if (editingItem) {
      u = clients.map(c => c.id === editingItem.id ? { ...c, ...clientForm } : c);
    } else {
      const nid = Math.max(0, ...clients.map(c => c.id)) + 1;
      u = [...clients, { id: nid, ...clientForm }];
    }
    setClients(u); await save("gt-clients", u);
    setShowClientModal(false); showMsg(editingItem ? "Client modifié !" : "Client ajouté !");
  };
  const deleteClient = async (id) => {
    const u = clients.filter(c => c.id !== id);
    setClients(u); await save("gt-clients", u);
    if (Number(clientId) === id) setClientId("");
    setConfirmDelete(null); showMsg("Client supprimé");
  };

  // ─── PRODUCT OPS ────
  const openNewProduct = () => {
    setEditingItem(null);
    setProductForm({ nom: "", tva: "20", prixHT: "", prixTTC: "", volume: "", alcool: "", cat: categories[0] || "Eaux-de-vie", composite: false, prixHT20: "", prixHT55: "", prixTTC20: "", prixTTC55: "" });
    setShowProductModal(true);
  };
  const openEditProduct = (p) => {
    setEditingItem(p);
    const isComp = !!p.composite;
    setProductForm({
      nom: p.nom, tva: String(p.tva), prixHT: isComp ? "" : String(p.prixHT).replace(".", ","),
      prixTTC: isComp ? "" : String(p.prixTTC != null ? p.prixTTC : (p.prixHT * (1 + (p.tva || 20) / 100)).toFixed(2)).replace(".", ","),
      volume: String(p.volume || ""), alcool: String(p.alcool || ""), cat: p.cat || "Divers",
      composite: isComp,
      prixHT20: isComp && p.parts ? String(p.parts.find(x => x.tva === 20)?.prixHT || "").replace(".", ",") : "",
      prixHT55: isComp && p.parts ? String(p.parts.find(x => x.tva === 5.5)?.prixHT || "").replace(".", ",") : "",
      prixTTC20: isComp && p.parts ? String(p.parts.find(x => x.tva === 20)?.prixTTC != null ? p.parts.find(x => x.tva === 20).prixTTC : ((p.parts.find(x => x.tva === 20)?.prixHT || 0) * 1.20).toFixed(2)).replace(".", ",") : "",
      prixTTC55: isComp && p.parts ? String(p.parts.find(x => x.tva === 5.5)?.prixTTC != null ? p.parts.find(x => x.tva === 5.5).prixTTC : ((p.parts.find(x => x.tva === 5.5)?.prixHT || 0) * 1.055).toFixed(2)).replace(".", ",") : "",
    });
    setShowProductModal(true);
  };
  const duplicateProduct = (p) => {
    setEditingItem(null);
    const isComp = !!p.composite;
    setProductForm({
      nom: p.nom + " (copie)", tva: String(p.tva), prixHT: isComp ? "" : String(p.prixHT).replace(".", ","),
      prixTTC: isComp ? "" : String(p.prixTTC != null ? p.prixTTC : (p.prixHT * (1 + (p.tva || 20) / 100)).toFixed(2)).replace(".", ","),
      volume: String(p.volume || ""), alcool: String(p.alcool || ""), cat: p.cat || "Divers",
      composite: isComp,
      prixHT20: isComp && p.parts ? String(p.parts.find(x => x.tva === 20)?.prixHT || "").replace(".", ",") : "",
      prixHT55: isComp && p.parts ? String(p.parts.find(x => x.tva === 5.5)?.prixHT || "").replace(".", ",") : "",
      prixTTC20: isComp && p.parts ? String(p.parts.find(x => x.tva === 20)?.prixTTC != null ? p.parts.find(x => x.tva === 20).prixTTC : ((p.parts.find(x => x.tva === 20)?.prixHT || 0) * 1.20).toFixed(2)).replace(".", ",") : "",
      prixTTC55: isComp && p.parts ? String(p.parts.find(x => x.tva === 5.5)?.prixTTC != null ? p.parts.find(x => x.tva === 5.5).prixTTC : ((p.parts.find(x => x.tva === 5.5)?.prixHT || 0) * 1.055).toFixed(2)).replace(".", ",") : "",
    });
    setShowProductModal(true);
  };
  const saveProduct = async () => {
    if (!productForm.nom.trim()) { alert("Le nom est obligatoire"); return; }
    const vol = parseInt(productForm.volume) || 0;
    const alc = parseFloat((productForm.alcool || "").replace(",", ".")) || 0;
    let u;
    if (productForm.composite) {
      const p20 = parseFloat((productForm.prixHT20 || "").replace(",", ".")) || 0;
      const p55 = parseFloat((productForm.prixHT55 || "").replace(",", ".")) || 0;
      const t20 = parseFloat((productForm.prixTTC20 || "").replace(",", ".")) || 0;
      const t55 = parseFloat((productForm.prixTTC55 || "").replace(",", ".")) || 0;
      if (p20 <= 0 || p55 <= 0 || t20 <= 0 || t55 <= 0) { alert("Les 4 prix HT et TTC sont obligatoires"); return; }
      const totalHT = p20 + p55;
      const totalTTC = t20 + t55;
      const prodData = {
        nom: productForm.nom, tva: 20, prixHT: totalHT, prixTTC: totalTTC, volume: vol, alcool: alc, cat: productForm.cat,
        composite: true, parts: [{ tva: 20, prixHT: p20, prixTTC: t20 }, { tva: 5.5, prixHT: p55, prixTTC: t55 }],
      };
      if (editingItem) {
        u = products.map(p => p.id === editingItem.id ? { ...p, ...prodData } : p);
        // Update lignes in current invoice (composite: 2 lines with _20 and _55 suffix)
        setLignes(prev => prev.map(l => {
          if (l.id === editingItem.id + "_20") return { ...l, nom: productForm.nom + " (20%)", prixHT: p20, prixTTC: t20, volume: vol, alcool: alc };
          if (l.id === editingItem.id + "_55") return { ...l, nom: productForm.nom + " (5,5%)", prixHT: p55, prixTTC: t55 };
          return l;
        }));
      } else {
        const nid = "prod_" + Date.now();
        u = [...products, { id: nid, ...prodData }];
      }
    } else {
      const pHT = parseFloat((productForm.prixHT || "").replace(",", ".")) || 0;
      const pTTC = parseFloat((productForm.prixTTC || "").replace(",", ".")) || 0;
      const tva = parseFloat(productForm.tva) || 20;
      if (pHT <= 0 || pTTC <= 0) { alert("Le prix HT et le prix TTC sont obligatoires"); return; }
      if (editingItem) {
        u = products.map(p => p.id === editingItem.id ? { ...p, nom: productForm.nom, tva, prixHT: pHT, prixTTC: pTTC, volume: vol, alcool: alc, cat: productForm.cat, composite: false, parts: null } : p);
        setLignes(prev => prev.map(l => l.id === editingItem.id ? { ...l, nom: productForm.nom, tva, prixHT: pHT, prixTTC: pTTC, volume: vol, alcool: alc } : l));
      } else {
        const nid = "prod_" + Date.now();
        u = [...products, { id: nid, nom: productForm.nom, tva, prixHT: pHT, prixTTC: pTTC, volume: vol, alcool: alc, cat: productForm.cat }];
      }
    }
    setProducts(u); await save("gt-products", u);
    setShowProductModal(false); showMsg(editingItem ? "Produit modifié !" : "Produit ajouté !");
  };
  const deleteProduct = async (id) => {
    const u = products.filter(p => p.id !== id);
    setProducts(u); await save("gt-products", u);
    setLignes(prev => prev.filter(l => l.id !== id));
    setConfirmDelete(null); showMsg("Produit supprimé");
  };

  // ─── CATEGORY OPS ────
  const openRenameCat = (catName) => {
    setCatRenameForm({ oldName: catName, newName: catName });
    setShowCatRenameModal(true);
  };
  const renameCategory = async () => {
    const { oldName, newName } = catRenameForm;
    if (!newName.trim() || newName === oldName) { setShowCatRenameModal(false); return; }
    const u = products.map(p => p.cat === oldName ? { ...p, cat: newName.trim() } : p);
    setProducts(u); await save("gt-products", u);
    const uc = customCats.map(c => c === oldName ? newName.trim() : c);
    setCustomCats(uc); await save("gt-custom-cats", uc);
    if (catFilter === oldName) setCatFilter(newName.trim());
    setShowCatRenameModal(false); showMsg("Catégorie renommée !");
  };
  const createCategory = async () => {
    if (!newCatName.trim()) return;
    if (categories.includes(newCatName.trim())) { showMsg("Cette catégorie existe déjà"); setShowNewCatInput(false); setNewCatName(""); return; }
    const uc = [...customCats, newCatName.trim()];
    setCustomCats(uc); await save("gt-custom-cats", uc);
    setShowNewCatInput(false); setNewCatName(""); showMsg("Catégorie créée !");
  };
  const moveProductToCat = async (productId, newCat) => {
    const u = products.map(p => p.id === productId ? { ...p, cat: newCat } : p);
    setProducts(u); await save("gt-products", u);
    setMovingProduct(null); showMsg("Produit déplacé !");
  };

  // ─── LINE OPS ────
  const addToInvoice = (prod) => {
    // Helper: get prixTTC with fallback
    const getTTC = (item, tvaRate) => {
      if (item.prixTTC != null && item.prixTTC > 0) return item.prixTTC;
      return Math.floor(item.prixHT * (1 + tvaRate / 100) * 100) / 100;
    };
    if (prod.composite && prod.parts) {
      const id20 = prod.id + "_20";
      const id55 = prod.id + "_55";
      const p20 = prod.parts.find(x => x.tva === 20);
      const p55 = prod.parts.find(x => x.tva === 5.5);
      const exists20 = lignes.find(l => l.id === id20);
      const exists55 = lignes.find(l => l.id === id55);
      if (exists20 && exists55) {
        setLignes(lignes.map(l => (l.id === id20 || l.id === id55) ? { ...l, qte: l.qte + 1 } : l));
      } else {
        const newLines = [...lignes];
        if (p20 && p20.prixHT > 0) newLines.push({ id: id20, nom: prod.nom + " (20%)", tva: 20, prixHT: p20.prixHT, prixTTC: getTTC(p20, 20), volume: prod.volume, alcool: prod.alcool, qte: 1, parentId: prod.id });
        if (p55 && p55.prixHT > 0) newLines.push({ id: id55, nom: prod.nom + " (5,5%)", tva: 5.5, prixHT: p55.prixHT, prixTTC: getTTC(p55, 5.5), volume: 0, alcool: 0, qte: 1, parentId: prod.id });
        setLignes(newLines);
      }
    } else {
      const exists = lignes.find(l => l.id === prod.id);
      if (exists) setLignes(lignes.map(l => l.id === prod.id ? { ...l, qte: l.qte + 1 } : l));
      else setLignes([...lignes, { ...prod, prixTTC: getTTC(prod, prod.tva || 20), qte: 1 }]);
    }
  };
  const changeQte = (id, delta) => {
    setLignes(prev => {
      const l = prev.find(x => x.id === id);
      if (!l) return prev;
      const nq = l.qte + delta;
      if (nq <= 0) return prev.filter(x => x.id !== id);
      return prev.map(x => x.id === id ? { ...x, qte: nq } : x);
    });
  };
  const setQte = (id, val) => {
    const n = parseInt(val) || 0;
    if (n <= 0) setLignes(lignes.filter(l => l.id !== id));
    else setLignes(lignes.map(l => l.id === id ? { ...l, qte: n } : l));
  };
  const updatePrixRemise = (id, val) => {
    const n = parseFloat(val.replace(",", ".")) || 0;
    setLignes(lignes.map(l => l.id === id ? { ...l, prixHT: n } : l));
  };

  // ─── SAVE INVOICE ────
  const saveInvoice = async () => {
    if (!client || lignes.length === 0) return;
    const inv = { id: Date.now(), num: invoiceNum, date: dateFacture, client, lignes: [...lignes], totals: { ...totals } };
    const u = [inv, ...savedInvoices];
    setSavedInvoices(u); await save("gt-invoices", u);
    const nn = nextNum + 1; setNextNum(nn); await save("gt-nextnum", nn);
    const y = new Date().getFullYear();
    setInvoiceNum("FAC-" + y + "-" + String(nn).padStart(4, "0"));
    // Demander si on veut générer un BL (sauf vente directe)
    const askBL = (clientId !== "vd");
    const savedLignes = [...lignes], savedClient = client, savedDate = dateFacture, savedNum = inv.num;
    setLignes([]); setClientId(""); setVenteDirecteClient(null); setDateFacture(today());
    showMsg("Facture " + inv.num + " enregistrée !");
    if (askBL) {
      setBLPrompt({ client: savedClient, lignes: savedLignes, date: savedDate, invoiceNum: savedNum });
    }
    return { inv };
  };
  const loadInvoice = (inv) => {
    if (String(inv.client.id).startsWith("vd_")) {
      setVenteDirecteClient(inv.client);
      setClientId("vd");
    } else {
      setVenteDirecteClient(null);
      setClientId(String(inv.client.id));
    }
    setDateFacture(inv.date); setLignes(inv.lignes); setInvoiceNum(inv.num);
    setShowHistoryModal(false); setPage("facture");
  };
  const deleteInvoice = async (id) => {
    const u = savedInvoices.filter(i => i.id !== id);
    setSavedInvoices(u); await save("gt-invoices", u);
    setConfirmDelete(null); showMsg("Facture supprimée");
  };

  // ─── COMPTA STATUS ────
  const toggleCompta = async (invoiceId) => {
    const updated = { ...comptaStatus, [invoiceId]: !comptaStatus[invoiceId] };
    setComptaStatus(updated);
    await save("gt-compta", updated);
  };
  const unsavedComptaCount = savedInvoices.filter(inv => !comptaStatus[inv.id]).length;

  // ─── BON DE LIVRAISON ────
  const saveBL = async (overrides) => {
    const data = overrides || { client, lignes: [...lignes], date: dateFacture, invoiceNum: invoiceNum };
    if (!data.client || data.lignes.length === 0) return;
    const y = new Date().getFullYear();
    const blNum = "BL-" + y + "-" + String(nextBLNum).padStart(4, "0");
    const bl = { id: Date.now(), num: blNum, date: data.date, client: data.client, lignes: data.lignes, invoiceNum: data.invoiceNum };
    const u = [bl, ...savedBLs];
    setSavedBLs(u); await save("gt-bls", u);
    const nn = nextBLNum + 1; setNextBLNum(nn); await save("gt-nextblnum", nn);
    showMsg("Bon de livraison " + blNum + " enregistré !");
    return bl;
  };
  const deleteBL = async (id) => {
    const u = savedBLs.filter(b => b.id !== id);
    setSavedBLs(u); await save("gt-bls", u);
    setConfirmDelete(null); showMsg("BL supprimé");
  };

  // ─── PRINT BL (global) ────
  const printBL = (bl) => {
    const w = window.open("", "_blank");
    if (!w) { alert("Autorisez les popups pour imprimer"); return; }
    const rows = bl.lignes.map(function(l) {
      return '<tr><td class="nom">' + l.nom + '</td><td class="cell">' + (l.volume > 0 ? l.volume + ' cl' : '') + '</td><td class="qte">' + l.qte + '</td></tr>';
    }).join("");

    const css = '@page{size:A4 portrait;margin:8mm 12mm;}*{margin:0;padding:0;box-sizing:border-box;}'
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
      + '.bl-meta{background:#fff;color:#2a2118;border:1px solid #ececec;border-radius:10px;padding:10px 14px;min-width:240px;display:flex;flex-direction:column;justify-content:center;}'
      + '.bl-meta .label{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#b8860b;font-weight:700;margin-bottom:4px;}'
      + '.bl-meta .num{font-size:18px;font-weight:800;color:#2a2118;margin-bottom:8px;font-family:"Courier New",monospace;text-transform:uppercase;}'
      + '.bl-meta .date{font-size:13px;color:#555;border-top:1px solid #e8e8e8;padding-top:6px;text-transform:uppercase;}'
      + '.bl-title{background:linear-gradient(135deg,#b8860b 0%,#d4a017 100%);color:#fff;padding:10px 20px;border-radius:8px;font-size:18px;font-weight:800;letter-spacing:2px;text-align:center;text-transform:uppercase;margin-bottom:10px;}'
      + '.ref-fac{font-size:11px;color:#777;margin-bottom:10px;text-align:right;}.ref-fac strong{color:#2a2118;}'
      + 'table.produits{width:100%;border-collapse:collapse;margin-bottom:14px;}'
      + 'table.produits thead th{color:#222;padding:11px 14px;font-size:14px;text-transform:uppercase;letter-spacing:0.8px;font-weight:700;border-bottom:2px solid #000;}'
      + 'table.produits thead th:first-child{text-align:left;}'
      + 'table.produits tbody td{padding:8px 14px;font-size:19px;background:#fff;}'
      + 'td.nom{font-weight:600;color:#2a2118;}td.cell{text-align:center;color:#666;}'
      + 'td.qte{text-align:center;font-weight:800;font-size:22px;color:#2a2118;}'
      + '.spacer{flex:1;}'
      + '.signatures{display:flex;justify-content:space-between;gap:30px;margin-bottom:10px;}'
      + '.sig-box{flex:1;background:#faf6ee;border:1px solid #e8d8b5;border-radius:10px;padding:12px 16px;min-height:70px;}'
      + '.sig-box .label{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#b8860b;font-weight:700;margin-bottom:24px;}'
      + '.sig-box .line{border-top:1px solid #b8860b;padding-top:6px;font-size:10px;color:#777;text-align:center;}';

    let html = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' + bl.num + '</title><style>' + css + '</style></head><body>';
    html += '<div class="brand-header"><img class="brand-logo" src="data:image/png;base64,' + LOGO_B64 + '" /><div class="brand-info"><div class="brand-name">GAEC TISSERAND</div><div class="brand-tagline">Distillerie \u00b7 Eaux-de-vie \u00b7 Liqueurs</div><div class="brand-details"><strong>Adresse :</strong> ' + EMETTEUR.adresse + '<br><strong>R.C.S. :</strong> ' + EMETTEUR.rcs + ' &nbsp;\u00b7&nbsp; <strong>Gestion :</strong> ' + EMETTEUR.gestion + '<br><strong>SIRET du si\u00e8ge social :</strong> ' + EMETTEUR.siret + '<br><strong>Banque :</strong> ' + EMETTEUR.banque + '</div></div></div>';
    html += '<div class="info-row"><div class="client-box"><div class="label">Livr\u00e9 \u00e0</div><div class="nom">' + bl.client.nom + '</div><div class="adresse">' + (bl.client.adresse || '') + (bl.client.adresse && bl.client.cp ? '<br>' : '') + (bl.client.cp || '') + '</div></div>';
    html += '<div class="bl-meta"><div class="label">N\u00b0 BL</div><div class="num">' + bl.num + '</div><div class="date">\u00c9mis le ' + formatDate(bl.date) + '</div></div></div>';
    html += '<div class="bl-title">Bon de Livraison</div>';
    html += '<div class="ref-fac">R\u00e9f. facture : <strong>' + bl.invoiceNum + '</strong></div>';
    html += '<table class="produits"><thead><tr><th style="width:64%">D\u00e9signation</th><th style="width:18%">Volume</th><th style="width:18%">Quantit\u00e9</th></tr></thead><tbody>' + rows + '</tbody></table>';
    html += '<div class="spacer"></div>';
    html += '<div class="signatures"><div class="sig-box"><div class="label">Signature livreur</div><div class="line">Date et signature</div></div><div class="sig-box"><div class="label">Signature client</div><div class="line">Bon pour r\u00e9ception</div></div></div>';
    html += '</body></html>';
    w.document.write(html);
    w.document.close(); setTimeout(() => w.print(), 400);
  };

  // ─── AVOIR ────
  const saveAvoir = async (sourceInvoice, motif, lignesAvoir) => {
    const y = new Date().getFullYear();
    const avoirNum = "AV-" + y + "-" + String(nextAvoirNum).padStart(4, "0");
    let ht20 = 0, ht55 = 0, ttc20 = 0, ttc55 = 0;
    lignesAvoir.forEach(l => {
      const ht = l.prixHT * l.qte;
      const ttc = (l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100) * l.qte;
      if (l.tva === 5.5) { ht55 += ht; ttc55 += ttc; }
      else { ht20 += ht; ttc20 += ttc; }
    });
    const totalHT = Math.round((ht20 + ht55) * 100) / 100;
    const totalTTC = Math.round((ttc20 + ttc55) * 100) / 100;
    const tva20 = Math.round((ttc20 - ht20) * 100) / 100;
    const tva55 = Math.round((ttc55 - ht55) * 100) / 100;
    const av = {
      id: Date.now(), num: avoirNum, date: today(), motif: motif || "",
      client: sourceInvoice.client, lignes: lignesAvoir,
      totals: { ht20, ht55, tva20, tva55, totalHT, totalTTC },
      sourceInvoice: sourceInvoice.num,
    };
    const u = [av, ...savedAvoirs];
    setSavedAvoirs(u); await save("gt-avoirs", u);
    const nn = nextAvoirNum + 1; setNextAvoirNum(nn); await save("gt-nextavoirnum", nn);
    showMsg("Avoir " + avoirNum + " enregistré !");
    return av;
  };
  const deleteAvoir = async (id) => {
    const u = savedAvoirs.filter(a => a.id !== id);
    setSavedAvoirs(u); await save("gt-avoirs", u);
    setConfirmDelete(null); showMsg("Avoir supprimé");
  };

  // ─── CALCULATIONS ────
  const totals = useMemo(() => {
    let ht20 = 0, ht55 = 0, ttc20 = 0, ttc55 = 0, vol = 0, alc = 0;
    lignes.forEach(l => {
      const ht = l.prixHT * l.qte;
      const ttc = (l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100) * l.qte;
      if (l.tva === 5.5) { ht55 += ht; ttc55 += ttc; }
      else { ht20 += ht; ttc20 += ttc; }
      if (l.volume > 0) { const vL = (l.volume / 100) * l.qte; vol += vL; if (l.alcool > 0) alc += vL * (l.alcool / 100); }
    });
    const totalHT = Math.round((ht20 + ht55) * 100) / 100;
    const totalTTC = Math.round((ttc20 + ttc55) * 100) / 100;
    const tva20 = Math.round((ttc20 - ht20) * 100) / 100;
    const tva55 = Math.round((ttc55 - ht55) * 100) / 100;
    return { ht20, ht55, tva20, tva55, totalHT, totalTTC, vol, alc };
  }, [lignes]);

  const filteredProducts = useMemo(() => {
    let p = catFilter === "all" ? products : products.filter(x => x.cat === catFilter);
    if (search.trim()) { const s = search.toLowerCase(); p = p.filter(x => x.nom.toLowerCase().includes(s)); }
    return p;
  }, [products, catFilter, search]);

  // ─── PRINT ────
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

  const handlePrint = () => {
    if (!client || lignes.length === 0) { alert("Ajoutez un client et au moins un produit"); return; }
    const inv = { num: invoiceNum, date: dateFacture, client, lignes, totals };
    const w = window.open("", "_blank");
    if (!w) { alert("Autorisez les popups pour imprimer"); return; }
    w.document.write(buildFactureHTML(inv));
    w.document.close(); setTimeout(() => w.print(), 600);
  };

  // ─── CSV ────
  const exportCSV = () => {
    if (!lignes.length) return;
    const s = ";", h = ["Produit","Vol (cl)","Alcool (%)","TVA (%)","Qté","PU HT","PU TTC","Total HT"].join(s);
    const r = lignes.map(l => [l.nom,l.volume||"",l.alcool||"",l.tva,l.qte,fmtN(l.prixHT),fmtN(l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT*(1+l.tva/100)*100)/100),fmtN(l.prixHT*l.qte)].join(s));
    r.push(""); r.push(["","","","","","","Grand Total TTC",fmtN(totals.totalTTC)].join(s));
    const blob = new Blob(["\uFEFF" + [h,...r].join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = invoiceNum + ".csv"; a.click();
  };

  // ─── STYLES ────
  const input = { width: "100%", padding: "13px 14px", borderRadius: 8, border: "1px solid #C5CEC8", fontFamily: "inherit", fontSize: 17, background: "#fff" };
  const select = { ...input, cursor: "pointer", appearance: "auto" };
  const label = { fontSize: 15, fontWeight: 700, color: C.muted, marginBottom: 6, display: "block" };

  // NOTE: loading check moved to render section (must not return before hooks)

  // Auto-print when entering apercu page
  useEffect(() => {
    if (page === "apercu" && !loading) {
      const timer = setTimeout(() => {
        handlePrint();
        // Auto BL print si pas vente directe
        if (clientId !== "vd" && client && lignes.length > 0) {
          setTimeout(async () => {
            const bl = await saveBL();
            if (bl) { setTimeout(() => printBL(bl), 500); }
          }, 1500);
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [page, loading]);

  // ═══════════════════════════════════════════════════════════════════════
  // CONFIRM DELETE
  // ═══════════════════════════════════════════════════════════════════════
  const ConfirmModal = () => {
    if (!confirmDelete) return null;
    return (
      <Modal show title="Êtes-vous sûr ?" onClose={() => setConfirmDelete(null)}>
        <p style={{ fontSize: 18, marginBottom: 20, lineHeight: 1.5 }}>
          Voulez-vous vraiment supprimer <strong>{confirmDelete.label}</strong> ?<br/>
          <span style={{ color: C.danger }}>Cette action est définitive.</span>
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <BigBtn onClick={() => setConfirmDelete(null)} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
          <BigBtn onClick={confirmDelete.action} icon="🗑️" label="Supprimer" color={C.danger} />
        </div>
      </Modal>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // FACTURE PAGE
  // ═══════════════════════════════════════════════════════════════════════
  const FacturePage = () => (
    <div style={{ padding: "16px 20px", display: "flex", gap: 18 }}>
      {/* LEFT */}
      <div style={{ flex: "0 0 380px", display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Step 1: Client — collapsed when selected */}
        <div style={{ background: C.card, borderRadius: 10, border: "2px solid " + (client ? C.accent : C.border), overflow: "hidden" }}>
          {client ? (
            /* COLLAPSED / LOCKED */
            <div style={{ padding: "12px 16px", background: C.accentLight, display: "flex", alignItems: "center", gap: 12 }}>
              <Ico n="✅" size={22} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 17, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {clientId === "vd" && ""}{client.nom}
                </div>
                <div style={{ fontSize: 13, color: C.muted }}>{invoiceNum + " · " + formatDate(dateFacture)}</div>
              </div>
              <button onClick={() => setClientId("")} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid " + C.border, background: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", color: C.text }}>Modifier</button>
            </div>
          ) : (
            /* EXPANDED */
            <>
              <div style={{ padding: "14px 18px", background: "#fff", borderBottom: "1px solid " + C.border, display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 30, height: 30, borderRadius: "50%", border: "2px solid " + C.text, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>1</span>
                <span style={{ fontSize: 19, fontWeight: 700, color: C.text }}>Choisir le client</span>
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                <select value={clientId} onChange={e => handleClientSelect(e.target.value)} style={{ ...select, fontSize: 18, fontWeight: 600 }}>
                  <option value="">— Choisir un client —</option>
                  <option value="vd" style={{ fontWeight: 700, color: "#1565c0" }}>Vente directe (particulier)</option>
                  <option disabled>──────────────</option>
                  {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                </select>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    <span style={label}>N° Facture</span>
                    <input value={invoiceNum} onChange={e => setInvoiceNum(e.target.value)} style={{ ...input, fontWeight: 700, color: C.gold }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={label}>Date</span>
                    <input type="date" value={dateFacture} onChange={e => setDateFacture(e.target.value)} style={input} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Step 2: Products */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, flex: 1, display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", background: "#fff", borderBottom: "1px solid " + C.border, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 30, height: 30, borderRadius: "50%", border: "2px solid " + C.text, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>2</span>
            <span style={{ fontSize: 19, fontWeight: 700, color: C.text }}>Ajouter des produits</span>
          </div>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid " + C.border, display: "flex", flexDirection: "column", gap: 8 }}>
            <input placeholder="Rechercher un produit..." value={search} onChange={e => setSearch(e.target.value)} style={{ ...input, fontSize: 16 }} />
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={{ ...select, fontSize: 15 }}>
              <option value="all">Toutes les catégories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 8 }}>
            {filteredProducts.map(p => {
              const inCart = p.composite ? lignes.find(l => l.id === p.id + "_20") : lignes.find(l => l.id === p.id);
              return (
                <div key={p.id} style={{
                  padding: "12px 14px", borderRadius: 10, marginBottom: 4, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 10,
                  background: inCart ? C.goldLight : "#fff", border: "2px solid " + (inCart ? C.gold : "transparent"),
                  transition: "all .15s",
                }} onClick={() => addToInvoice(p)}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 16, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {p.nom}
                      {p.composite && <span style={{ marginLeft: 6, fontSize: 10, background: "#e8d5f5", color: C.purple, borderRadius: 4, padding: "1px 6px", fontWeight: 700, verticalAlign: "middle" }}>TVA mixte</span>}
                    </div>
                    <div style={{ fontSize: 14, color: C.muted, marginTop: 2 }}>
                      {p.volume > 0 && (p.volume + "cl")}
                      {p.alcool > 0 && (" · " + p.alcool + "°")}
                      {p.composite && p.parts ? (
                        <>{" · "}<strong>{fmt(p.parts.find(x => x.tva === 20)?.prixHT || 0)}</strong>{" (20%) + "}<strong>{fmt(p.parts.find(x => x.tva === 5.5)?.prixHT || 0)}</strong>{" (5,5%)"}</>
                      ) : (
                        <>{" · "}<strong>{fmt(p.prixHT)}</strong> HT</>
                      )}
                    </div>
                  </div>
                  {inCart && (
                    <span style={{ background: C.gold, color: "#fff", borderRadius: 10, padding: "4px 14px", fontSize: 18, fontWeight: 800, minWidth: 40, textAlign: "center" }}>{inCart.qte}</span>
                  )}
                  <span style={{ fontSize: 26, color: C.accent, fontWeight: 700 }}>+</span>
                </div>
              );
            })}
            {filteredProducts.length === 0 && <div style={{ padding: 20, textAlign: "center", color: C.muted, fontSize: 16 }}>Aucun produit trouvé</div>}
          </div>
        </div>
      </div>

      {/* RIGHT — fixed while scrolling */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, position: "sticky", top: 16, alignSelf: "flex-start", maxHeight: "calc(100vh - 32px)" }}>
        {/* Step 3: Review */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", background: "#fff", borderBottom: "1px solid " + C.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", border: "2px solid " + C.text, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>3</span>
              <span style={{ fontSize: 19, fontWeight: 700, color: C.text }}>Votre facture ({lignes.length} produit{lignes.length > 1 ? "s" : ""})</span>
            </div>
            {lignes.length > 0 && <BigBtn onClick={() => setLignes([])} icon="🗑️" label="Tout vider" color={C.dangerLight} textColor={C.danger} style={{ padding: "8px 14px", fontSize: 14 }} />}
          </div>
          <div style={{ flex: 1, overflow: "auto" }}>
            {lignes.length === 0 ? (
              <div style={{ padding: 40, textAlign: "center" }}>
                
                <div style={{ fontSize: 18, color: C.muted }}>Cliquez sur un produit à gauche<br/>pour l'ajouter à la facture</div>
              </div>
            ) : (
              <div style={{ padding: 8 }}>
                {lignes.map((l, i) => {
                  const totalHT = l.prixHT * l.qte;
                  const prixTTCUnit = l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100;
                  const totalTTC = prixTTCUnit * l.qte;
                  return (
                    <div key={l.id} style={{
                      padding: "12px 14px", borderRadius: 10, marginBottom: 6,
                      background: "#fff",
                      border: "1px solid " + C.border, display: "flex", alignItems: "center", gap: 12,
                    }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 16, fontWeight: 600 }}>{l.nom}</div>
                        <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>
                          {l.volume > 0 && (l.volume + "cl")} {l.alcool > 0 && ("· " + l.alcool + "°")} · TVA {l.tva}%
                          {" · "}{l.isRemise ? (
                            <input type="text" value={l.prixHT.toFixed(2).replace(".",",")} onChange={e => updatePrixRemise(l.id, e.target.value)} style={{ width: 80, padding: "2px 6px", borderRadius: 6, border: "1px solid " + C.border, fontSize: 14, fontWeight: 600, textAlign: "center" }} />
                          ) : fmt(l.prixHT)} HT
                        </div>
                      </div>
                      {/* QUANTITY CONTROLS */}
                      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                        <button onClick={() => changeQte(l.id, -1)} style={{ width: 44, height: 44, borderRadius: "10px 0 0 10px", border: "1px solid " + C.border, borderRight: "none", background: C.dangerLight, fontSize: 22, fontWeight: 700, cursor: "pointer", color: C.danger }}>−</button>
                        <input type="number" value={l.qte} onChange={e => setQte(l.id, e.target.value)} style={{ width: 52, height: 44, border: "1px solid " + C.border, textAlign: "center", fontSize: 18, fontWeight: 700, fontFamily: "inherit", outline: "none" }} />
                        <button onClick={() => changeQte(l.id, 1)} style={{ width: 44, height: 44, borderRadius: "0 10px 10px 0", border: "1px solid " + C.border, borderLeft: "none", background: C.accentLight, fontSize: 22, fontWeight: 700, cursor: "pointer", color: C.accent }}>+</button>
                      </div>
                      <div style={{ textAlign: "right", minWidth: 90 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: C.goldDark }}>{fmt(totalHT)}</div>
                        <div style={{ fontSize: 12, color: C.muted }}>TTC: {fmtTTC2(totalTTC)}</div>
                      </div>
                      <button onClick={() => setLignes(lignes.filter(x => x.id !== l.id))} style={{ width: 40, height: 40, borderRadius: 10, border: "none", background: C.dangerLight, color: C.danger, fontSize: 20, cursor: "pointer", flexShrink: 0 }}><Ico n="✕" size={18} /></button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* TOTALS */}
        {lignes.length > 0 && (
          <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, padding: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["Total HT (TVA 20%)", fmt(totals.ht20)],
                  ["TVA 20%", fmt(totals.tva20)],
                  ["Total HT (TVA 5,5%)", fmt(totals.ht55)],
                  ["TVA 5,5%", fmt(totals.tva55)],
                ].map(([lb, vl], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 16 }}>
                    <span style={{ color: C.muted }}>{lb}</span><span style={{ fontWeight: 700 }}>{vl}</span>
                  </div>
                ))}
                {totals.vol > 0 && (
                  <div style={{ borderTop: "1px solid " + C.border, paddingTop: 8, marginTop: 4, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
                      <span style={{ color: C.accent, fontWeight: 600 }}>Volume total</span>
                      <span style={{ fontWeight: 700, color: C.accent }}>{fmtN(totals.vol)} L</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
                      <span style={{ color: C.purple, fontWeight: 600 }}>Alcool pur</span>
                      <span style={{ fontWeight: 700, color: C.purple }}>{fmtN(totals.alc)} L</span>
                    </div>
                  </div>
                )}
              </div>
              <div style={{ background: "#fff", borderTop: "3px solid " + C.gold, padding: "14px 4px 4px", color: C.text, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, color: C.muted }}>
                  <span>Total HT</span><span style={{ fontWeight: 700 }}>{fmt(totals.totalHT)}</span>
                </div>
                <div style={{ height: 1, background: C.border }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>Total TTC</span>
                  <span style={{ fontWeight: 700, fontSize: 36, lineHeight: 1, letterSpacing: -0.5 }}>{fmtTTC2(totals.totalTTC)}</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 10, justifyContent: "flex-end", flexWrap: "wrap", alignItems: "center" }}>
              {msg && <span style={{ color: C.accent, fontWeight: 700, fontSize: 16, marginRight: "auto" }}>{msg}</span>}
              <BigBtn onClick={exportCSV} icon="📊" label="Export CSV" color="#eee" textColor={C.text} />
              <BigBtn onClick={() => setPage("apercu")} icon="🖨️" label="Imprimer" color="#eee" textColor={C.text} />
              <BigBtn onClick={async () => { await saveInvoice(); }} icon="💾" label="Enregistrer" color={C.accent} disabled={!client} />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ═══════════════════════════════════════════════════════════

  // ═══════════════════════════════════════════════════════════
  // PREVIEW PAGE — A4 Portrait layout (matching original)
  const farmLogoIMG = 'data:image/png;base64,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';

  // ═══════════════════════════════════════════════════════════
  

  const ApercuPage = () => (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <BigBtn onClick={handlePrint} icon="🖨️" label="Imprimer / PDF" color={C.accent} />
        <BigBtn onClick={exportCSV} icon="📊" label="Export CSV" color="#eee" textColor={C.text} />
        <BigBtn onClick={() => setPage("facture")} icon="↩" label="Retour" color={C.blue} />
      </div>
      <div ref={printRef} style={{ background: "#fff", width: 794, minHeight: 1123, padding: "28px 36px", borderRadius: 4, boxShadow: "0 2px 20px rgba(0,0,0,0.12)", fontFamily: "'Source Sans 3', Arial, sans-serif", fontSize: 11, lineHeight: 1.5, display: "flex", flexDirection: "column" }}>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet" />
        
        {/* HEADER */}
        <div className="hdr" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, paddingBottom: 14, borderBottom: "2px solid #c8963e" }}>
          <div className="hdr-left" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <img src={farmLogoIMG} style={{ width: 85, height: "auto" }} alt="Logo" />
            <div className="em" style={{ fontSize: 10.5, lineHeight: 1.6, color: "#333" }}>
              <div className="name brand" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 2 }}>{EMETTEUR.nom}</div>
              <div style={{ color: "#555" }}>{EMETTEUR.adresse}</div>
              <div style={{ color: "#555" }}>{"R.C.S. : " + EMETTEUR.rcs}</div>
              <div style={{ color: "#555" }}>{"No de Gestion : " + EMETTEUR.gestion}</div>
              <div style={{ color: "#555" }}>{"Banque : " + EMETTEUR.banque}</div>
            </div>
          </div>
          <div className="cl" style={{ textAlign: "right", fontSize: 10.5, lineHeight: 1.6, background: "#faf6ed", borderRadius: 6, padding: "12px 16px", minWidth: 210, borderLeft: "3px solid #c8963e" }}>
            {client ? (
              <><div className="name" style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>{client.nom}</div>
              {client.adresse && <div style={{ color: "#555" }}>{client.adresse}</div>}
              {client.cp && <div style={{ color: "#555" }}>{client.cp}</div>}</>
            ) : <span style={{ color: "#999" }}>{"—"}</span>}
          </div>
        </div>

        {/* DATE + NUM */}
        <div className="meta" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div className="dt" style={{ background: "#2a2118", color: "#fff", padding: "6px 16px", fontSize: 11, fontWeight: 600, borderRadius: 4 }}>{"Facture émise le " + formatDate(dateFacture)}</div>
          <div className="num" style={{ fontSize: 13, fontWeight: 700, color: "#c8963e", letterSpacing: 0.5 }}>{invoiceNum}</div>
        </div>

        {/* TABLE */}
        <table className="inv" style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5, borderRadius: 4, overflow: "hidden" }}>
          <thead><tr>
            {["Intitulés","Volume","TVA","Quantité","Prix unitaire (HT)","Prix unitaire (TTC)","Total (HT)"].map((h,i) => (
              <th key={i} style={{ background: "#2a2118", color: "#fff", padding: "7px 8px", fontWeight: 600, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.5, textAlign: i===0 ? "left" : i >= 4 ? "right" : "center" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {lignes.map((l, i) => {
              const bg = i % 2 === 0 ? "#fff" : "#fefcf7";
              const bgGold = i % 2 === 0 ? "#fdf6e3" : "#f8f0d8";
              return (
                <tr key={l.id}>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bg, fontWeight: 600, color: "#2a2118" }}>{l.nom}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bgGold, textAlign: "center" }}>{l.volume > 0 ? l.volume : ""}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bgGold, textAlign: "center" }}>{l.tva}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bgGold, textAlign: "center", fontWeight: 700 }}>{l.qte}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bg, textAlign: "right" }}>{fmt(l.prixHT)}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bg, textAlign: "right", fontWeight: 600 }}>{fmtTTC2(l.prixTTC != null ? l.prixTTC : l.prixHT * (1 + l.tva / 100))}</td>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bg, textAlign: "right", fontWeight: 700 }}>{fmt(l.prixHT * l.qte)}</td>
                </tr>
              );
            })}
            {Array.from({ length: Math.max(0, 25 - lignes.length) }).map((_, i) => {
              const idx = lignes.length + i;
              const bg = idx % 2 === 0 ? "#fff" : "#fefcf7";
              const bgGold = idx % 2 === 0 ? "#fdf6e3" : "#f8f0d8";
              return (
                <tr key={"e" + i}>
                  <td style={{ padding: "5px 8px", borderBottom: "1px solid #e8e0d0", background: bg, height: 22 }}>{" "}</td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bgGold }}></td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bgGold }}></td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bgGold }}></td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bg }}></td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bg }}>{" "}</td>
                  <td style={{ borderBottom: "1px solid #e8e0d0", background: bg }}>{" "}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Spacer */}
        <div className="spacer" style={{ flex: 1, minHeight: 12 }} />

        {/* TOTALS */}
        <div className="bottom" style={{ marginTop: "auto" }}>
          <table className="totals" style={{ width: "auto", marginLeft: "auto", borderCollapse: "collapse", fontSize: 11, marginTop: 8 }}>
            <tbody>
              <tr>
                <td className="label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", color: "#555", fontWeight: 600 }}>TVA 5,5%</td>
                <td className="value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", textAlign: "right", fontWeight: 700 }}>{totals.tva55 > 0 ? fmt(totals.tva55) : "- €"}</td>
                <td className="label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", color: "#555", fontWeight: 600 }}>Total HT (TVA 5,5%)</td>
                <td className="value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", textAlign: "right", fontWeight: 700 }}>{totals.ht55 > 0 ? fmt(totals.ht55) : "- €"}</td>
              </tr>
              <tr>
                <td className="label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", color: "#555", fontWeight: 600 }}>TVA 20%</td>
                <td className="value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", textAlign: "right", fontWeight: 700 }}>{fmt(totals.tva20)}</td>
                <td className="label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", color: "#555", fontWeight: 600 }}>Total HT (TVA 20%)</td>
                <td className="value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", textAlign: "right", fontWeight: 700 }}>{fmt(totals.ht20)}</td>
              </tr>
              <tr>
                <td colSpan={2} style={{ border: "none" }}></td>
                <td className="label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", fontWeight: 700 }}>Grand total (HT)</td>
                <td className="value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", textAlign: "right", fontWeight: 700 }}>{fmt(totals.totalHT)}</td>
              </tr>
              <tr>
                <td colSpan={2} style={{ border: "none" }}></td>
                <td className="grand-label" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", background: "#2a2118", color: "#fff", fontWeight: 700, fontSize: 12 }}>Grand total (TTC)</td>
                <td className="grand-value" style={{ padding: "5px 14px", border: "1px solid #d4c9b0", background: "#2a2118", color: "#f5d98e", fontWeight: 700, fontSize: 13, textAlign: "right" }}>{fmtTTC2(totals.totalTTC)}</td>
              </tr>
            </tbody>
          </table>

          {/* LEGAL */}
          <div className="legal" style={{ marginTop: 16, paddingTop: 8, borderTop: "1px solid #d4c9b0", fontSize: 7.5, color: "#888", lineHeight: 1.4, fontStyle: "italic" }}>
            {"Nous nous réservons la propriété des matériels et fournitures jusqu'au paiement complet du prix de l'acheteur. Notre réserve de propriété porte aussi bien sur les marchandises que sur leur prix si elles ont déjà été revendues. Loi N° 80.335 du 12 Mai 1980. Nos factures sont payables comptant sans escompte sauf accord préalable, intérêt de retard 3 fois le taux légal."}
          </div>
        </div>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════════════════════════════════
  // SAUVEGARDE LOCALE (fichier sur le PC)
  // ═══════════════════════════════════════════════════════════════════════
  const BACKUP_KEYS = ["gt-clients", "gt-products", "gt-invoices", "gt-nextnum", "gt-compta", "gt-custom-cats", "gt-bls", "gt-nextblnum", "gt-avoirs", "gt-nextavoirnum", "gt-ean", "gt-ean-calib"];

  const downloadBackup = async (suffix) => {
    const data = {};
    for (const k of BACKUP_KEYS) data[k] = await load(k, null);
    const now = new Date();
    const stamp = now.toISOString().slice(0, 10) + "_" + String(now.getHours()).padStart(2, "0") + "h" + String(now.getMinutes()).padStart(2, "0");
    const file = { app: "gaec-tisserand-facturation", version: 1, date: now.toISOString(), data };
    const blob = new Blob([JSON.stringify(file, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gaec-tisserand-sauvegarde_" + stamp + (suffix || "") + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    const nbFac = Array.isArray(data["gt-invoices"]) ? data["gt-invoices"].length : 0;
    showMsg("Sauvegarde téléchargée (" + nbFac + " factures)");
  };

  const restoreBackup = (ev) => {
    const f = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let file;
      try { file = JSON.parse(reader.result); } catch (e) { alert("Ce fichier n'est pas une sauvegarde valide."); return; }
      if (!file || file.app !== "gaec-tisserand-facturation" || !file.data) { alert("Ce fichier n'est pas une sauvegarde de l'appli Gaec Tisserand."); return; }
      const d = file.data;
      const nbFac = Array.isArray(d["gt-invoices"]) ? d["gt-invoices"].length : 0;
      const nbCli = Array.isArray(d["gt-clients"]) ? d["gt-clients"].length : 0;
      const nbProd = Array.isArray(d["gt-products"]) ? d["gt-products"].length : 0;
      const dateTxt = file.date ? new Date(file.date).toLocaleString("fr-FR") : "date inconnue";
      const ok = window.confirm("RESTAURER la sauvegarde du " + dateTxt + " ?\n\n" + nbFac + " factures, " + nbCli + " clients, " + nbProd + " produits.\n\nATTENTION : toutes les données actuelles seront REMPLACÉES, sur tous les appareils (PC et téléphone).\nUne copie des données actuelles va d'abord être téléchargée par sécurité.");
      if (!ok) return;
      await downloadBackup("_avant-restauration");
      for (const k of BACKUP_KEYS) { if (d[k] !== undefined && d[k] !== null) await save(k, d[k]); }
      showMsg("Sauvegarde restaurée — rechargement…");
      setTimeout(() => window.location.reload(), 1500);
    };
    reader.readAsText(f);
  };

  const BackupBlock = () => (
    <div style={{ padding: "20px 24px 0" }}>
      <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Sauvegarde des données</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>Télécharge un fichier sur ce PC avec toutes les données (clients, produits, factures, BL, avoirs, codes-barres). À ranger dans un dossier sûr.</div>
        </div>
        <BigBtn onClick={() => downloadBackup("")} icon="⬇️" label="Télécharger une sauvegarde" color={C.accent} />
        <label style={{ padding: "14px 20px", borderRadius: 10, border: "1px solid " + C.border, background: "#fff", cursor: "pointer", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 10, minHeight: 52 }}>
          <Ico n="⬆️" size={22} /> Restaurer
          <input type="file" accept=".json,application/json" onChange={restoreBackup} style={{ display: "none" }} />
        </label>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════════════════════════════════
  // GESTION PAGE (Clients + Products)
  // ═══════════════════════════════════════════════════════════════════════
  const GestionPage = () => (
    <div style={{ padding: "20px 24px", display: "flex", gap: 20 }}>
      {/* CLIENTS */}
      <div style={{ flex: 1, background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", background: C.blueLight, borderBottom: "1px solid " + C.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Mes clients</span>
          <BigBtn onClick={openNewClient} icon="➕" label="Nouveau client" color={C.blue} style={{ fontSize: 14, padding: "10px 16px" }} />
        </div>
        <div style={{ overflow: "auto", maxHeight: "65vh", padding: 10 }}>
          {clients.map(c => (
            <div key={c.id} style={{ padding: "14px 16px", borderRadius: 10, border: "1px solid " + C.border, marginBottom: 6, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 17, fontWeight: 700 }}>{c.nom}</div>
                <div style={{ fontSize: 14, color: C.muted }}>{c.adresse}{c.adresse && " — "}{c.cp}</div>
              </div>
              <button onClick={() => openEditClient(c)} style={{ width: 44, height: 44, borderRadius: 10, border: "1px solid " + C.border, background: "#fff", fontSize: 18, cursor: "pointer" }}><Ico n="✏️" size={18} /></button>
              <button onClick={() => setConfirmDelete({ label: c.nom, action: () => deleteClient(c.id) })} style={{ width: 44, height: 44, borderRadius: 10, border: "2px solid " + C.dangerLight, background: C.dangerLight, fontSize: 18, cursor: "pointer" }}><Ico n="🗑️" size={18} /></button>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <div style={{ flex: 1.5, display: "flex", flexDirection: "column", gap: 14 }}>
        {/* CATEGORIES MANAGEMENT */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", background: C.purpleLight, borderBottom: "1px solid " + C.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Mes catégories</span>
            <BigBtn onClick={() => setShowNewCatInput(true)} icon="➕" label="Nouvelle catégorie" color={C.accent} style={{ fontSize: 14, padding: "10px 16px" }} />
          </div>
          <div style={{ padding: 10, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {showNewCatInput && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 10, border: "2px solid " + C.purple, background: "#fff", width: "100%", marginBottom: 4 }}>
                <input value={newCatName} onChange={e => setNewCatName(e.target.value)} onKeyDown={e => { if (e.key === "Enter") createCategory(); }} style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: "1px solid " + C.border, fontSize: 16, fontFamily: "inherit", outline: "none" }} autoFocus />
                <button onClick={createCategory} style={{ padding: "10px 18px", borderRadius: 8, border: "none", background: C.purple, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Créer</button>
                <button onClick={() => { setShowNewCatInput(false); setNewCatName(""); }} style={{ width: 40, height: 40, borderRadius: 8, border: "none", background: "#eee", fontSize: 16, cursor: "pointer" }}><Ico n="✕" size={18} /></button>
              </div>
            )}
            {categories.map(cat => {
              const count = products.filter(p => p.cat === cat).length;
              return (
                <div key={cat} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, border: "1px solid " + C.border, background: "#fff" }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{cat}</span>
                  <span style={{ fontSize: 12, color: C.muted }}>({count})</span>
                  <button onClick={() => openRenameCat(cat)} title="Renommer" style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid " + C.border, background: C.purpleLight, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico n="✏️" size={18} /></button>
                </div>
              );
            })}
          </div>
        </div>

        {/* PRODUCTS LIST */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden", flex: 1 }}>
          <div style={{ padding: "16px 20px", background: C.blueLight, borderBottom: "1px solid " + C.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Mes produits</span>
            <BigBtn onClick={openNewProduct} icon="➕" label="Nouveau produit" color={C.accent} style={{ fontSize: 14, padding: "10px 16px" }} />
          </div>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid " + C.border }}>
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={{ ...select, fontSize: 16 }}>
              <option value="all">Toutes les catégories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ overflow: "auto", maxHeight: "45vh", padding: 10 }}>
            {filteredProducts.map(p => (
              <div key={p.id} style={{ padding: "12px 14px", borderRadius: 10, border: "1px solid " + C.border, marginBottom: 4, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {p.nom}
                    {p.composite && <span style={{ marginLeft: 6, fontSize: 10, background: "#e8d5f5", color: C.purple, borderRadius: 4, padding: "1px 6px", fontWeight: 700, verticalAlign: "middle" }}>TVA mixte</span>}
                  </div>
                  <div style={{ fontSize: 13, color: C.muted }}>
                    {p.volume > 0 && (p.volume + "cl")} {p.alcool > 0 && ("· " + p.alcool + "°")}
                    {p.composite && p.parts ? (
                      <>{" · "}<strong>{fmt(p.parts.find(x => x.tva === 20)?.prixHT || 0)}</strong>{" (20%) + "}<strong>{fmt(p.parts.find(x => x.tva === 5.5)?.prixHT || 0)}</strong>{" (5,5%)"}</>
                    ) : (
                      <>{" · TVA " + p.tva + "% · "}<strong>{fmt(p.prixHT)}</strong>{" HT"}</>
                    )}
                  </div>
                </div>
                <span style={{ fontSize: 12, color: "#fff", background: C.muted, borderRadius: 6, padding: "2px 8px", fontWeight: 600 }}>{p.cat}</span>
                {/* MOVE BUTTON */}
                {movingProduct === p.id ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <select onChange={e => { if (e.target.value) moveProductToCat(p.id, e.target.value); }} defaultValue="" style={{ padding: "6px 10px", borderRadius: 8, border: "2px solid " + C.purple, fontSize: 14, fontFamily: "inherit", cursor: "pointer" }}>
                      <option value="" disabled>Déplacer vers...</option>
                      {categories.filter(c => c !== p.cat).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <button onClick={() => setMovingProduct(null)} style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "#eee", fontSize: 14, cursor: "pointer" }}><Ico n="✕" size={18} /></button>
                  </div>
                ) : (
                  <button onClick={() => setMovingProduct(p.id)} title="Déplacer" style={{ width: 40, height: 40, borderRadius: 8, border: "2px solid " + C.purpleLight, background: C.purpleLight, fontSize: 16, cursor: "pointer" }}><Ico n="📦" size={18} /></button>
                )}
                <button onClick={() => duplicateProduct(p)} title="Dupliquer" style={{ width: 40, height: 40, borderRadius: 8, border: "2px solid " + C.blueLight, background: C.blueLight, fontSize: 16, cursor: "pointer" }}><Ico n="📋" size={18} /></button>
                <button onClick={() => openEditProduct(p)} style={{ width: 40, height: 40, borderRadius: 8, border: "1px solid " + C.border, background: "#fff", fontSize: 16, cursor: "pointer" }}><Ico n="✏️" size={18} /></button>
                <button onClick={() => setConfirmDelete({ label: p.nom, action: () => deleteProduct(p.id) })} style={{ width: 40, height: 40, borderRadius: 8, border: "2px solid " + C.dangerLight, background: C.dangerLight, fontSize: 16, cursor: "pointer" }}><Ico n="🗑️" size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════════════════════════════════
  // RECAP PAGE — Monthly summary
  // ═══════════════════════════════════════════════════════════════════════
  const MOIS_NOMS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

  const recapData = useMemo(() => {
    if (!recapMonth) return { produits: [], factures: [], totalVol: 0, totalAlc: 0, totalHT: 0, totalTTC: 0 };
    const [ry, rm] = recapMonth.split("-").map(Number);
    // Filter invoices for selected month
    const monthInvoices = savedInvoices.filter(inv => {
      const [iy, im] = inv.date.split("-").map(Number);
      return iy === ry && im === rm;
    });
    // Aggregate products
    const map = {};
    monthInvoices.forEach(inv => {
      inv.lignes.forEach(l => {
        if (!map[l.id]) {
          map[l.id] = { id: l.id, nom: l.nom, volume: l.volume || 0, alcool: l.alcool || 0, tva: l.tva, prixHT: l.prixHT, qte: 0, totalHT: 0, totalTTC: 0 };
        }
        map[l.id].qte += l.qte;
        map[l.id].totalHT += l.prixHT * l.qte;
        // TTC = prix TTC facturé × quantité (comme sur la facture). Anciennes lignes sans prix TTC : même calcul que leur affichage.
        const pTTC = l.prixTTC != null ? l.prixTTC : Math.floor(l.prixHT * (1 + l.tva / 100) * 100) / 100;
        map[l.id].totalTTC += pTTC * l.qte;
      });
    });
    const produits = Object.values(map).sort((a, b) => a.nom.localeCompare(b.nom));
    let totalVol = 0, totalAlc = 0, totalHT = 0, totalTTC = 0;
    produits.forEach(p => {
      const vL = (p.volume / 100) * p.qte;
      p.volTotal = p.volume > 0 ? vL : 0;
      p.alcPur = p.volume > 0 && p.alcool > 0 ? vL * (p.alcool / 100) : 0;
      totalVol += p.volTotal;
      totalAlc += p.alcPur;
      totalHT += p.totalHT;
      p.totalTTC = Math.round(p.totalTTC * 100) / 100;
      totalTTC += p.totalTTC;
    });
    totalTTC = Math.round(totalTTC * 100) / 100;
    return { produits, factures: monthInvoices, totalVol, totalAlc, totalHT, totalTTC };
  }, [recapMonth, savedInvoices]);

  // Available months from saved invoices
  const availableMonths = useMemo(() => {
    const set = new Set();
    savedInvoices.forEach(inv => { set.add(inv.date.substring(0, 7)); });
    // Also add current month
    const d = new Date();
    set.add(d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0"));
    return [...set].sort().reverse();
  }, [savedInvoices]);

  const recapPrintRef = useRef(null);
  const handlePrintRecap = () => {
    const el = recapPrintRef.current; if (!el) return;
    const w = window.open("", "_blank");
    if (!w) { alert("Autorisez les popups pour imprimer"); return; }
    w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Récap mensuel</title><style>@page{size:A4 landscape;margin:12mm 15mm;}*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;color:#222;font-size:10px;}table{width:100%;border-collapse:collapse;font-size:9.5px;margin-top:8px;}th{background:#b8860b;color:#fff;padding:5px 6px;font-weight:700;font-size:8.5px;text-transform:uppercase;}td{padding:4px 6px;border-bottom:1px solid #ddd;}tr:nth-child(even) td{background:#faf6ee;}.right{text-align:right;}.bold{font-weight:700;}.title{font-size:16px;font-weight:700;margin-bottom:4px;}.subtitle{font-size:11px;color:#666;margin-bottom:12px;}.totrow td{background:#f8f0dc !important;font-weight:700;font-size:10px;border-top:2px solid #b8860b;}@media print{body{padding:0;}}</style></head><body>');
    w.document.write(el.innerHTML);
    w.document.write("</body></html>");
    w.document.close(); setTimeout(() => w.print(), 400);
  };

  const exportRecapCSV = () => {
    if (!recapData.produits.length) return;
    const [ry, rm] = recapMonth.split("-").map(Number);
    const moisNom = MOIS_NOMS[rm - 1] + " " + ry;
    const sep = ";";
    const h = ["Produit","Quantité vendue","Volume unitaire (cl)","Alcool (%)","Volume total (L)","Alcool pur (L)","Total HT","Total TTC"].join(sep);
    const rows = recapData.produits.map(p => [p.nom, p.qte, p.volume || "", p.alcool || "", fmtN(p.volTotal), fmtN(p.alcPur), fmtN(p.totalHT), fmtN(p.totalTTC)].join(sep));
    rows.push("");
    rows.push(["TOTAL","","","",fmtN(recapData.totalVol),fmtN(recapData.totalAlc),fmtN(recapData.totalHT),fmtN(recapData.totalTTC)].join(sep));
    const csv = "\uFEFF" + [h,...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "recap_" + moisNom.replace(" ","_") + ".csv"; a.click();
  };

  const RecapPage = () => {
    const [ry, rm] = recapMonth.split("-").map(Number);
    const moisNom = MOIS_NOMS[rm - 1] + " " + ry;
    const rd = recapData;

    return (
      <div style={{ padding: "20px 24px" }}>
        {/* Controls */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Suivi des ventes</span>
          </div>
          <select value={recapMonth} onChange={e => setRecapMonth(e.target.value)} style={{ ...select, width: "auto", fontSize: 18, fontWeight: 700, padding: "12px 18px", color: C.gold }}>
            {availableMonths.map(m => {
              const [y, mo] = m.split("-").map(Number);
              return <option key={m} value={m}>{MOIS_NOMS[mo-1] + " " + y}</option>;
            })}
          </select>
          <BigBtn onClick={handlePrintRecap} icon="🖨️" label="Imprimer" color={C.accent} style={{ padding: "10px 18px" }} />
          <BigBtn onClick={exportRecapCSV} icon="📊" label="Export CSV" color="#eee" textColor={C.text} style={{ padding: "10px 18px" }} />
        </div>

        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: "#fff", border: "1px solid " + C.border, borderRadius: 10, overflow: "hidden", marginBottom: 16 }}>
          {[
            { label: "Factures", value: rd.factures.length, icon: "📄", color: C.blue, bg: C.blueLight },
            { label: "Total HT", value: fmt(rd.totalHT), icon: "💰", color: C.goldDark, bg: C.goldLight },
            { label: "Total TTC", value: fmtTTC2(rd.totalTTC), icon: "💶", color: C.accent, bg: C.accentLight },
            { label: "Volume total", value: fmtN(rd.totalVol) + " L", icon: "🍾", color: C.blue, bg: C.blueLight },
            { label: "Alcool pur", value: fmtN(rd.totalAlc) + " L", icon: "🧪", color: C.purple, bg: C.purpleLight },
          ].map((card, i) => (
            <div key={i} style={{ background: "#fff", padding: "18px 22px", borderLeft: i ? "1px solid " + C.border : "none" }}>
              <div style={{ fontSize: 14, color: C.muted, fontWeight: 600, marginBottom: 6 }}>{card.label}</div>
              <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: -0.4, color: card.color === C.danger && card.value !== "0,00 €" ? C.danger : C.text }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Detail table */}
        <div ref={recapPrintRef} style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", background: C.goldLight, borderBottom: "1px solid " + C.border }}>
            <div className="title" style={{ fontSize: 18, fontWeight: 700, color: C.goldDark }}>{"Suivi des ventes — " + moisNom}</div>
            <div className="subtitle" style={{ fontSize: 13, color: C.muted }}>{rd.factures.length + " facture(s) · " + rd.produits.length + " produit(s) différent(s)"}</div>
          </div>
          {rd.produits.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center", fontSize: 18, color: C.muted }}>Aucune facture enregistrée pour {moisNom}</div>
          ) : (
            <div style={{ overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: C.goldLight }}>
                    {["Produit","Qté vendue","Vol. unitaire","Alcool","Vol. total","Alcool pur vendu","Total HT","Total TTC"].map((h, i) => (
                      <th key={i} style={{ padding: "10px 12px", color: C.muted, background: C.goldLight, borderBottom: "1px solid " + C.border, fontWeight: 600, fontSize: 14, textAlign: i === 0 ? "left" : "right" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rd.produits.map((p, i) => (
                    <tr key={p.id} style={{ background: "#fff" }}>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, fontWeight: 600 }}>{p.nom}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontSize: 16, fontWeight: 700 }}>{p.qte}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", color: C.muted }}>{p.volume > 0 ? p.volume + " cl" : "—"}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", color: C.muted }}>{p.alcool > 0 ? p.alcool + "%" : "—"}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontWeight: 600, color: C.accent }}>{p.volTotal > 0 ? fmtN(p.volTotal) + " L" : "—"}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontWeight: 700, color: C.purple }}>{p.alcPur > 0 ? fmtN(p.alcPur) + " L" : "—"}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontWeight: 700 }}>{fmt(p.totalHT)}</td>
                      <td style={{ padding: "8px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontWeight: 700, color: C.goldDark }}>{fmtTTC2(p.totalTTC)}</td>
                    </tr>
                  ))}
                  {/* TOTAL ROW */}
                  <tr className="totrow" style={{ background: C.goldLight }}>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, fontWeight: 800, fontSize: 15 }}>TOTAL</td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 800, fontSize: 16 }}>{rd.produits.reduce((s, p) => s + p.qte, 0)}</td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent }}></td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent }}></td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 800, color: C.accent, fontSize: 15 }}>{fmtN(rd.totalVol) + " L"}</td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 800, color: C.purple, fontSize: 15 }}>{fmtN(rd.totalAlc) + " L"}</td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 800, fontSize: 15 }}>{fmt(rd.totalHT)}</td>
                    <td style={{ padding: "10px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 800, fontSize: 15, color: C.goldDark }}>{fmtTTC2(rd.totalTTC)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* List of invoices for this month */}
        {rd.factures.length > 0 && (
          <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden", marginTop: 16 }}>
            <div style={{ padding: "14px 18px", background: C.blueLight, borderBottom: "1px solid " + C.border }}>
              <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>{"Factures du mois (" + rd.factures.length + ")"}</span>
            </div>
            <div style={{ padding: 10 }}>
              {rd.factures.map(inv => (
                <div key={inv.id} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid " + C.border, marginBottom: 4, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{inv.num}</span>
                    <span style={{ color: C.muted, marginLeft: 12 }}>{formatDate(inv.date)}</span>
                    <span style={{ color: C.muted, marginLeft: 12 }}>{inv.client.nom}</span>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 16, color: C.gold }}>{fmt(inv.totals.totalTTC)}</span>
                  <BigBtn onClick={() => setViewInvoice(inv)} icon="👁️" label="Voir" color="#eee" textColor={C.text} style={{ fontSize: 13, padding: "6px 12px", minHeight: 36 }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // RECAP ALCOOL PAGE — Monthly alcohol tracking (formula TBD)
  // ═══════════════════════════════════════════════════════════════════════
  // ─── FAMILLE ALCOOL RULES ────
  // Les Cœurs (liqueurs) passent AVANT les autres règles : ils ne doivent jamais compter dans Mirabelle, Poire ou Cerises au Kirsch
  const isCoeur = (n) => /c(œ|oe)ur/i.test(n);
  const FAMILLE_RULES = [
    { famille: "Cœur de cerise", match: function(n) { return isCoeur(n) && /cerise/i.test(n); } },
    { famille: "Cœur de poire", match: function(n) { return isCoeur(n) && /poire/i.test(n); } },
    { famille: "Cœur de mirabelle", match: function(n) { return isCoeur(n) && /mirabelle/i.test(n); } },
    { famille: "Autres Cœurs", match: function(n) { return isCoeur(n); } },
    { famille: "Kirsch", match: function(n) { return /kirsch/i.test(n) && !/cerise/i.test(n); } },
    { famille: "Mirabelle", match: function(n) { return /mirabelle/i.test(n); } },
    { famille: "Poire", match: function(n) { return /poire/i.test(n); } },
    { famille: "Prune", match: function(n) { return /prune/i.test(n); } },
    { famille: "Perle Noire", match: function(n) { return /perle.?noire/i.test(n); } },
    { famille: "Mur'abelle", match: function(n) { return /mur.?abelle/i.test(n); } },
    { famille: "Schrik", match: function(n) { return /schrik/i.test(n); } },
    { famille: "Symphonie", match: function(n) { return /symphonie/i.test(n); } },
    { famille: "Cerises au Kirsch", match: function(n) { return /cerise/i.test(n); } },
    { famille: "Vieille Cuvée", match: function(n) { return /vieille.?cuv/i.test(n); } },
  ];
  const getFamille = (nom) => {
    for (var r of FAMILLE_RULES) { if (r.match(nom)) return r.famille; }
    // Fallback: strip volume (ex: "Griottes 70cl" → "Griottes")
    var base = nom.replace(/\s*\d+\s*cl\b/gi, "").replace(/\s*\(\d+[,%]?\d*%?\)/g, "").replace(/\s+/g, " ").trim();
    return base || nom;
  };

  const recapAlcoolData = useMemo(() => {
    if (!recapAlcoolMonth) return { produits: [], familles: [], factures: [], totalVol: 0, totalAlc: 0, totalQte: 0 };
    const [ry, rm] = recapAlcoolMonth.split("-").map(Number);
    const monthInvoices = savedInvoices.filter(inv => {
      const [iy, im] = inv.date.split("-").map(Number);
      return iy === ry && im === rm;
    });
    // Flat product map
    const map = {};
    monthInvoices.forEach(inv => {
      inv.lignes.forEach(l => {
        if (!map[l.id]) map[l.id] = { id: l.id, nom: l.nom, volume: l.volume || 0, alcool: l.alcool || 0, tva: l.tva, qte: 0 };
        map[l.id].qte += l.qte;
      });
    });
    const produits = Object.values(map).filter(p => p.volume > 0 && p.alcool > 0).sort((a, b) => a.nom.localeCompare(b.nom));
    let totalVol = 0, totalAlc = 0, totalQte = 0;
    produits.forEach(p => {
      p.volTotal = (p.volume / 100) * p.qte;
      p.alcPur = p.volTotal * (p.alcool / 100);
      totalVol += p.volTotal;
      totalAlc += p.alcPur;
      totalQte += p.qte;
    });
    // Group by famille
    const famMap = {};
    produits.forEach(p => {
      const fam = getFamille(p.nom);
      if (!famMap[fam]) famMap[fam] = { famille: fam, degres: new Set(), produits: [], totalQte: 0, totalVol: 0, totalAlcoolPur: 0 };
      famMap[fam].degres.add(p.alcool);
      famMap[fam].totalQte += p.qte;
      famMap[fam].totalVol += p.volTotal;
      famMap[fam].totalAlcoolPur += p.alcPur;
      famMap[fam].produits.push(p);
    });
    const familles = Object.values(famMap).map(f => { f.alcoolLabel = [...f.degres].sort((a,b) => b-a).map(d => d + "°").join(" / "); return f; }).sort((a, b) => b.totalAlcoolPur - a.totalAlcoolPur);
    return { produits, familles, factures: monthInvoices, totalVol, totalAlc, totalQte };
  }, [recapAlcoolMonth, savedInvoices]);

  const recapAlcoolPrintRef = useRef(null);
  const handlePrintRecapAlcool = () => {
    const el = recapAlcoolPrintRef.current; if (!el) return;
    const w = window.open("", "_blank");
    if (!w) { alert("Autorisez les popups pour imprimer"); return; }
    w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Suivi alcool</title><style>@page{size:A4 landscape;margin:12mm 15mm;}*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;color:#222;font-size:10px;}table{width:100%;border-collapse:collapse;font-size:9.5px;margin-top:8px;}th{background:#6a1b9a;color:#fff;padding:5px 6px;font-weight:700;font-size:8.5px;text-transform:uppercase;}td{padding:4px 6px;border-bottom:1px solid #ddd;}tr:nth-child(even) td{background:#faf6ee;}.right{text-align:right;}.bold{font-weight:700;}.title{font-size:16px;font-weight:700;margin-bottom:4px;}.subtitle{font-size:11px;color:#666;margin-bottom:12px;}.totrow td{background:#f3e5f5 !important;font-weight:700;font-size:10px;border-top:2px solid #6a1b9a;}.detail td{font-size:8px;color:#888;padding:2px 6px 2px 24px;}@media print{body{padding:0;}}</style></head><body>');
    w.document.write(el.innerHTML);
    w.document.write("</body></html>");
    w.document.close(); setTimeout(() => w.print(), 400);
  };

  const exportRecapAlcoolCSV = () => {
    if (!recapAlcoolData.familles.length) return;
    const [ry, rm] = recapAlcoolMonth.split("-").map(Number);
    const moisNom = MOIS_NOMS[rm - 1] + " " + ry;
    const sep = ";";
    const h = ["Famille","Degré","Bouteilles","Volume (L)","Alcool pur (L)"].join(sep);
    const rows = [];
    recapAlcoolData.familles.forEach(fam => {
      rows.push([fam.famille, fam.alcoolLabel, fam.totalQte, fmtN(fam.totalVol), fmtN(fam.totalAlcoolPur)].join(sep));
      fam.produits.forEach(p => {
        rows.push(["  ↳ " + p.nom, p.alcool + "°", p.qte, fmtN(p.volTotal), fmtN(p.alcPur)].join(sep));
      });
    });
    rows.push("");
    rows.push(["TOTAL","",recapAlcoolData.totalQte,fmtN(recapAlcoolData.totalVol),fmtN(recapAlcoolData.totalAlc)].join(sep));
    const csv = "\uFEFF" + [h,...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "suivi_alcool_" + moisNom.replace(" ","_") + ".csv"; a.click();
  };

  const RecapAlcoolPage = () => {
    const [ry, rm] = recapAlcoolMonth.split("-").map(Number);
    const moisNom = MOIS_NOMS[rm - 1] + " " + ry;
    const rd = recapAlcoolData;

    return (
      <div style={{ padding: "20px 24px" }}>
        {/* Controls */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Suivi alcool</span>
          <select value={recapAlcoolMonth} onChange={e => setRecapAlcoolMonth(e.target.value)} style={{ ...select, width: "auto", fontSize: 18, fontWeight: 700, padding: "12px 18px", color: C.purple }}>
            {availableMonths.map(m => {
              const [y, mo] = m.split("-").map(Number);
              return <option key={m} value={m}>{MOIS_NOMS[mo-1] + " " + y}</option>;
            })}
          </select>
          <BigBtn onClick={handlePrintRecapAlcool} icon="🖨️" label="Imprimer" color={C.accent} style={{ padding: "10px 18px" }} />
          <BigBtn onClick={exportRecapAlcoolCSV} icon="📊" label="Export CSV" color="#eee" textColor={C.text} style={{ padding: "10px 18px" }} />
        </div>

        {/* KPI */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", background: "#fff", border: "1px solid " + C.border, borderRadius: 10, overflow: "hidden", marginBottom: 16 }}>
          {[
            { label: "Familles", value: rd.familles.length, icon: "🍶", color: C.purple, bg: C.purpleLight },
            { label: "Bouteilles", value: rd.totalQte, icon: "📦", color: C.goldDark, bg: C.goldLight },
            { label: "Volume total", value: fmtN(rd.totalVol) + " L", icon: "🧪", color: C.accent, bg: C.accentLight },
            { label: "Alcool pur", value: fmtN(rd.totalAlc) + " L", icon: "🔥", color: "#d32f2f", bg: C.dangerLight },
          ].map((card, i) => (
            <div key={i} style={{ background: "#fff", padding: "18px 22px", borderLeft: i ? "1px solid " + C.border : "none" }}>
              <div style={{ fontSize: 13, color: C.muted, fontWeight: 600 }}>{card.label}</div>
              <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: -0.4, color: card.color === C.danger && card.value !== "0,00 €" ? C.danger : C.text }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Grouped table */}
        <div ref={recapAlcoolPrintRef} style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden" }}>
          <div className="title" style={{ padding: "14px 18px", background: C.purpleLight, borderBottom: "1px solid " + C.border }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.purple }}>{"Regroupement par alcool — " + moisNom}</div>
            <div className="subtitle" style={{ fontSize: 13, color: C.muted }}>{rd.familles.length + " famille(s), " + rd.totalQte + " bouteille(s)"}</div>
          </div>

          {rd.familles.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center", fontSize: 18, color: C.muted }}>{"Aucune vente d'alcool pour " + moisNom}</div>
          ) : (
            <div style={{ overflow: "auto", maxHeight: 600 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: C.goldLight, position: "sticky", top: 0, zIndex: 10 }}>
                    {["Famille","Degré","Bouteilles","Volume (L)","Alcool pur (L)"].map((h, i) => (
                      <th key={i} style={{ padding: "10px 14px", color: C.muted, background: C.goldLight, borderBottom: "1px solid " + C.border, fontWeight: 600, fontSize: 14, textAlign: i === 0 ? "left" : "right" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rd.familles.map((fam, i) => (
                    <React.Fragment key={fam.famille}>
                      {/* Famille row */}
                      <tr style={{ background: "#fff" }}>
                        <td style={{ padding: "10px 14px", fontWeight: 700, fontSize: 16, borderBottom: "1px solid " + C.border }}>{fam.famille}</td>
                        <td style={{ padding: "10px 14px", textAlign: "right", fontSize: 15, fontWeight: 600, borderBottom: "1px solid " + C.border }}>{fam.alcoolLabel}</td>
                        <td style={{ padding: "10px 14px", textAlign: "right", fontSize: 16, fontWeight: 800, borderBottom: "1px solid " + C.border }}>{fam.totalQte}</td>
                        <td style={{ padding: "10px 14px", textAlign: "right", fontSize: 15, fontWeight: 700, borderBottom: "1px solid " + C.border }}>{fmtN(fam.totalVol)}</td>
                        <td style={{ padding: "10px 14px", textAlign: "right", fontSize: 15, fontWeight: 700, color: C.purple, borderBottom: "1px solid " + C.border }}>{fmtN(fam.totalAlcoolPur)}</td>
                      </tr>
                      {/* Detail rows */}
                      {fam.produits.map((p, j) => (
                        <tr key={p.id} className="detail" style={{ background: "#fff" }}>
                          <td style={{ padding: "4px 14px 4px 32px", fontSize: 13, color: C.muted, borderBottom: j < fam.produits.length - 1 ? "1px dashed " + C.border : "1px solid " + C.border }}>{"↳ " + p.nom}</td>
                          <td style={{ padding: "4px 14px", fontSize: 13, color: C.muted, textAlign: "right", borderBottom: j < fam.produits.length - 1 ? "1px dashed " + C.border : "1px solid " + C.border }}>{p.alcool + "°"}</td>
                          <td style={{ padding: "4px 14px", fontSize: 13, color: C.muted, textAlign: "right", borderBottom: j < fam.produits.length - 1 ? "1px dashed " + C.border : "1px solid " + C.border }}>{p.qte}</td>
                          <td style={{ padding: "4px 14px", fontSize: 13, color: C.muted, textAlign: "right", borderBottom: j < fam.produits.length - 1 ? "1px dashed " + C.border : "1px solid " + C.border }}>{fmtN(p.volTotal)}</td>
                          <td style={{ padding: "4px 14px", fontSize: 13, color: C.muted, textAlign: "right", borderBottom: j < fam.produits.length - 1 ? "1px dashed " + C.border : "1px solid " + C.border }}>{fmtN(p.alcPur)}</td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                  {/* TOTAL */}
                  <tr className="totrow" style={{ background: C.purpleLight }}>
                    <td style={{ padding: "12px 14px", borderTop: "3px solid " + C.purple, fontWeight: 800, fontSize: 16 }}>TOTAL</td>
                    <td style={{ padding: "12px 14px", borderTop: "3px solid " + C.purple }}></td>
                    <td style={{ padding: "12px 14px", borderTop: "3px solid " + C.purple, textAlign: "right", fontWeight: 800, fontSize: 16 }}>{rd.totalQte}</td>
                    <td style={{ padding: "12px 14px", borderTop: "3px solid " + C.purple, textAlign: "right", fontWeight: 800, color: C.accent, fontSize: 15 }}>{fmtN(rd.totalVol) + " L"}</td>
                    <td style={{ padding: "12px 14px", borderTop: "3px solid " + C.purple, textAlign: "right", fontWeight: 800, color: C.purple, fontSize: 15 }}>{fmtN(rd.totalAlc) + " L"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // COMPTA PAGE — Suivi saisie comptable
  // ═══════════════════════════════════════════════════════════════════════
  const ComptaPage = () => {
    const nonSaisies = savedInvoices.filter(inv => !comptaStatus[inv.id]);
    const saisies = savedInvoices.filter(inv => comptaStatus[inv.id]);

    const InvoiceRow = ({ inv }) => {
      const done = !!comptaStatus[inv.id];
      return (
        <div style={{
          padding: "14px 18px", borderRadius: 10, marginBottom: 6,
          border: "2px solid " + (done ? C.accent : "#ffcdd2"),
          background: done ? C.accentLight : "#fff",
          display: "flex", alignItems: "center", gap: 14, transition: "all .2s",
        }}>
          {/* iOS-style toggle */}
          <div onClick={() => toggleCompta(inv.id)} style={{
            width: 64, height: 34, borderRadius: 17, cursor: "pointer",
            background: done ? C.accent : "#ccc", position: "relative",
            transition: "background .25s", flexShrink: 0,
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.15)",
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 10,
              background: "#fff", position: "absolute", top: 3,
              left: done ? 33 : 3, transition: "left .25s",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
            }} />
          </div>

          {/* Invoice info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span style={{ fontSize: 17, fontWeight: 700 }}>{inv.num}</span>
              <span style={{ fontSize: 14, color: C.muted }}>{formatDate(inv.date)}</span>
              <span style={{ fontSize: 14, color: C.muted }}>—</span>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{inv.client.nom}</span>
            </div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>
              {inv.lignes.length + " produit" + (inv.lignes.length > 1 ? "s" : "")}
              {" · TTC : "}<strong style={{ color: C.gold }}>{fmt(inv.totals.totalTTC)}</strong>
            </div>
          </div>

          {/* Status badge */}
          <div onClick={() => toggleCompta(inv.id)} style={{
            padding: "8px 18px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer",
            background: done ? C.accent : C.danger,
            color: "#fff", minWidth: 120, textAlign: "center",
            transition: "all .2s",
          }}>
            {done ? "Saisi" : "À saisir"}
          </div>

          {/* Open button - consultation only */}
          <BigBtn onClick={() => setViewInvoice(inv)} icon="👁️" label="Voir" color="#eee" textColor={C.text} style={{ fontSize: 13, padding: "8px 14px", minHeight: 40 }} />
          {/* Delete button */}
          <button onClick={() => setConfirmDelete({ label: inv.num + " (" + inv.client.nom + ")", action: () => deleteInvoice(inv.id) })} style={{ width: 44, height: 44, borderRadius: 10, border: "none", background: C.dangerLight, color: C.danger, fontSize: 20, cursor: "pointer", flexShrink: 0 }}><Ico n="🗑️" size={18} /></button>
        </div>
      );
    };

    return (
      <div style={{ padding: "20px 24px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Suivi saisie comptable</span>
          <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
            <div style={{ padding: "10px 18px", borderRadius: 10, background: nonSaisies.length > 0 ? C.dangerLight : C.accentLight, border: "1px solid " + (nonSaisies.length > 0 ? "#EBCBD3" : C.border) }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: nonSaisies.length > 0 ? C.danger : C.accent }}>
                {nonSaisies.length > 0 ? ("" + nonSaisies.length + " facture" + (nonSaisies.length > 1 ? "s" : "") + " à saisir") : "Tout est à jour !"}
              </span>
            </div>
            <div style={{ padding: "10px 18px", borderRadius: 10, background: C.accentLight, border: "2px solid " + C.accent }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: C.accent }}>{"" + saisies.length + " saisie" + (saisies.length > 1 ? "s" : "")}</span>
            </div>
          </div>
        </div>

        {/* Non saisies */}
        {nonSaisies.length > 0 && (
          <div style={{ background: C.card, borderRadius: 10, border: "1px solid #EBCBD3", overflow: "hidden", marginBottom: 16 }}>
            <div style={{ padding: "14px 18px", background: C.dangerLight, borderBottom: "1px solid #EBCBD3", display: "flex", alignItems: "center", gap: 10 }}>
              
              <span style={{ fontSize: 18, fontWeight: 700, color: C.danger }}>{"Factures à saisir (" + nonSaisies.length + ")"}</span>
              <span style={{ fontSize: 14, color: C.muted, marginLeft: 8 }}>Glissez le toggle ou cliquez pour valider</span>
            </div>
            <div style={{ padding: 10 }}>
              {nonSaisies.map(inv => <InvoiceRow key={inv.id} inv={inv} />)}
            </div>
          </div>
        )}

        {nonSaisies.length === 0 && savedInvoices.length > 0 && (
          <div style={{ padding: 40, textAlign: "center" }}>
            
            <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Tout est à jour !</div>
            <div style={{ fontSize: 16, color: C.muted, marginTop: 6 }}>Toutes les factures ont été saisies dans le logiciel comptable.</div>
          </div>
        )}

        {savedInvoices.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", fontSize: 18, color: C.muted }}>Aucune facture enregistrée pour le moment</div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // BON DE LIVRAISON PAGE
  // ═══════════════════════════════════════════════════════════════════════
  const [showBLForm, setShowBLForm] = useState(false);
  const [avoirInv, setAvoirInv] = useState(null);
  const BLPage = () => {
    return (
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Bons de livraison</span>
          <div style={{ marginLeft: "auto" }}>
            <BigBtn onClick={async () => { const bl = await saveBL(); if (bl) printBL(bl); }} icon="📦" label="Générer BL depuis la facture en cours" color={C.blue} style={{ fontSize: 14, padding: "10px 16px" }} />
          </div>
        </div>
        {savedBLs.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", fontSize: 18, color: C.muted }}>Aucun bon de livraison. Créez une facture puis générez un BL.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {savedBLs.filter(bl => bl && bl.client && bl.lignes).map(bl => (
              <div key={bl.id} style={{ padding: "14px 18px", borderRadius: 10, border: "1px solid " + C.border, background: "#fff", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>{bl.num}</span>
                    <span style={{ fontSize: 14, color: C.muted }}>{formatDate(bl.date)}</span>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{bl.client.nom}</span>
                  </div>
                  <div style={{ fontSize: 13, color: C.muted }}>{bl.lignes.length + " produit" + (bl.lignes.length > 1 ? "s" : "") + " · Réf: " + bl.invoiceNum}</div>
                </div>
                <BigBtn onClick={() => printBL(bl)} icon="🖨️" label="Imprimer" color={C.blue} style={{ fontSize: 13, padding: "8px 14px", minHeight: 40 }} />
                <button onClick={() => setConfirmDelete({ label: bl.num, action: () => deleteBL(bl.id) })} style={{ width: 44, height: 44, borderRadius: 10, border: "none", background: C.dangerLight, color: C.danger, fontSize: 20, cursor: "pointer" }}><Ico n="🗑️" size={18} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // AVOIR PAGE
  // ═══════════════════════════════════════════════════════════════════════
  const [avoirSource, setAvoirSource] = useState(null);
  const [avoirMotif, setAvoirMotif] = useState("");
  const [avoirLignes, setAvoirLignes] = useState([]);
  const [showAvoirForm, setShowAvoirForm] = useState(false);
  const AvoirPage = () => {
    const openAvoirFrom = (inv) => {
      setAvoirSource(inv);
      setAvoirMotif("");
      setAvoirLignes(inv.lignes.map(l => ({ ...l, qte: 0 })));
      setShowAvoirForm(true);
    };

    const printAvoir = (av) => {
      const w = window.open("", "_blank");
      if (!w) { alert("Autorisez les popups pour imprimer"); return; }
      const rows = av.lignes.map((l, i) => '<tr style="background:' + (i % 2 === 0 ? '#fff' : '#fff5f5') + '"><td style="padding:4px 8px;border:1px solid #ddd;font-weight:600">' + l.nom + '</td><td style="padding:4px 8px;border:1px solid #ddd;text-align:center">' + l.tva + '%</td><td style="padding:4px 8px;border:1px solid #ddd;text-align:center;font-weight:700">' + l.qte + '</td><td style="padding:4px 8px;border:1px solid #ddd;text-align:right">' + fmt(l.prixHT) + '</td><td style="padding:4px 8px;border:1px solid #ddd;text-align:right;font-weight:700;color:#d32f2f">-' + fmt(l.prixHT * l.qte) + '</td></tr>').join("");
      w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + av.num + '</title><style>@page{size:A4;margin:15mm;}body{font-family:Arial;font-size:11px;color:#222;}table{width:100%;border-collapse:collapse;}th{background:#d32f2f;color:#fff;padding:5px 8px;font-size:10px;}</style></head><body>');
      w.document.write('<div style="display:flex;justify-content:space-between;margin-bottom:16px"><div><strong style="font-size:16px">' + EMETTEUR.nom + '</strong><br>' + EMETTEUR.adresse + '</div><div style="text-align:right"><strong>' + av.client.nom + '</strong><br>' + (av.client.adresse || '') + (av.client.cp ? '<br>' + av.client.cp : '') + '</div></div>');
      w.document.write('<div style="display:flex;justify-content:space-between;margin-bottom:14px"><div style="background:#d32f2f;color:#fff;padding:8px 20px;border-radius:4px;font-weight:700;font-size:14px">AVOIR</div><div style="font-size:13px"><strong style="color:#d32f2f">' + av.num + '</strong> — ' + formatDate(av.date) + '</div></div>');
      w.document.write('<div style="font-size:11px;color:#666;margin-bottom:4px">Réf. facture : ' + av.sourceInvoice + '</div>');
      if (av.motif) w.document.write('<div style="font-size:11px;margin-bottom:8px"><strong>Motif :</strong> ' + av.motif + '</div>');
      w.document.write('<table><thead><tr><th style="text-align:left">Produit</th><th>TVA</th><th>Qté</th><th style="text-align:right">PU HT</th><th style="text-align:right">Total HT</th></tr></thead><tbody>' + rows + '</tbody></table>');
      w.document.write('<div style="margin-top:12px;text-align:right;font-size:14px"><strong>Total avoir HT : </strong><span style="color:#d32f2f;font-weight:700">-' + fmt(av.totals.totalHT) + '</span><br><strong>Total avoir TTC : </strong><span style="color:#d32f2f;font-weight:800;font-size:16px">-' + fmtTTC2(av.totals.totalTTC) + '</span></div>');
      w.document.write('</body></html>');
      w.document.close(); setTimeout(() => w.print(), 400);
    };

    return (
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Avoirs / Remboursements</span>
        </div>

        {/* Créer un avoir depuis une facture */}
        {!showAvoirForm ? (
          <>
            <div style={{ background: C.blueLight, borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.blue, marginBottom: 10 }}>Créer un avoir depuis une facture</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 200, overflow: "auto" }}>
                {savedInvoices.map(inv => (
                  <div key={inv.id} onClick={() => openAvoirFrom(inv)} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid " + C.border, background: "#fff", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div><strong>{inv.num}</strong> — {inv.client.nom} — {fmt(inv.totals.totalTTC)}</div>
                    <span style={{ color: C.danger, fontWeight: 700, fontSize: 16 }}><Ico n="↩️" size={18} /></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Liste des avoirs existants */}
            {savedAvoirs.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {savedAvoirs.map(av => (
                  <div key={av.id} style={{ padding: "14px 18px", borderRadius: 10, border: "1px solid #EBCBD3", background: "#fff5f5", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <span style={{ fontSize: 17, fontWeight: 700, color: C.danger }}>{av.num}</span>
                        <span style={{ fontSize: 14, color: C.muted }}>{formatDate(av.date)}</span>
                        <span style={{ fontSize: 15, fontWeight: 600 }}>{av.client.nom}</span>
                      </div>
                      <div style={{ fontSize: 13, color: C.muted }}>{"Réf: " + av.sourceInvoice + (av.motif ? " — " + av.motif : "") + " · "}<strong style={{ color: C.danger }}>{"-" + fmtTTC2(av.totals.totalTTC)}</strong></div>
                    </div>
                    <BigBtn onClick={() => printAvoir(av)} icon="🖨️" label="Imprimer" color={C.danger} style={{ fontSize: 13, padding: "8px 14px", minHeight: 40 }} />
                    <button onClick={() => setConfirmDelete({ label: av.num, action: () => deleteAvoir(av.id) })} style={{ width: 44, height: 44, borderRadius: 10, border: "none", background: C.dangerLight, color: C.danger, fontSize: 20, cursor: "pointer" }}><Ico n="🗑️" size={18} /></button>
                  </div>
                ))}
              </div>
            )}
            {savedAvoirs.length === 0 && savedInvoices.length === 0 && (
              <div style={{ padding: 40, textAlign: "center", fontSize: 18, color: C.muted }}>Aucune facture disponible pour créer un avoir.</div>
            )}
          </>
        ) : (
          /* Formulaire d'avoir */
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #EBCBD3", padding: 20 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.danger, marginBottom: 12 }}>{"Avoir sur " + avoirSource.num + " — " + avoirSource.client.nom}</div>
            <div style={{ marginBottom: 12 }}>
              <span style={label}>Motif de l'avoir</span>
              <input value={avoirMotif} onChange={e => setAvoirMotif(e.target.value)} style={input} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.muted, marginBottom: 8 }}>Sélectionnez les quantités à rembourser :</div>
            {avoirLignes.map((l, i) => (
              <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid " + C.border }}>
                <div style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{l.nom} <span style={{ color: C.muted, fontWeight: 400 }}>({fmt(l.prixHT)} HT × max {avoirSource.lignes[i].qte})</span></div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <button onClick={() => { const u = [...avoirLignes]; if (u[i].qte > 0) u[i] = { ...u[i], qte: u[i].qte - 1 }; setAvoirLignes(u); }} style={{ width: 40, height: 40, borderRadius: "8px 0 0 8px", border: "1px solid " + C.border, background: C.dangerLight, fontSize: 20, cursor: "pointer", color: C.danger }}>−</button>
                  <div style={{ width: 44, height: 40, border: "1px solid " + C.border, borderLeft: "none", borderRight: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800 }}>{l.qte}</div>
                  <button onClick={() => { const u = [...avoirLignes]; if (u[i].qte < avoirSource.lignes[i].qte) u[i] = { ...u[i], qte: u[i].qte + 1 }; setAvoirLignes(u); }} style={{ width: 40, height: 40, borderRadius: "0 8px 8px 0", border: "1px solid " + C.border, background: C.accentLight, fontSize: 20, cursor: "pointer", color: C.accent }}>+</button>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <BigBtn onClick={() => setShowAvoirForm(false)} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
              <BigBtn onClick={async () => {
                const lignesNonNull = avoirLignes.filter(l => l.qte > 0);
                if (lignesNonNull.length === 0) { showMsg("Aucune quantité sélectionnée"); return; }
                const av = await saveAvoir(avoirSource, avoirMotif, lignesNonNull);
                if (av) printAvoir(av);
                setShowAvoirForm(false);
              }} icon="💾" label="Enregistrer l'avoir" color={C.danger} />
            </div>
          </div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // DASHBOARD PAGE
  // ═══════════════════════════════════════════════════════════════════════
  // ═══════════════════════════════════════════════════════════════════════
  // CODES-BARRES EAN-13
  // ═══════════════════════════════════════════════════════════════════════
  const saveEanList = async (u) => { setEanList(u); await save("gt-ean", u); };

  const addEan = async (statut) => {
    const nom = eanForm.nom.trim();
    let code = eanForm.code.replace(/\D/g, "");
    if (!nom) { alert("Indiquez le nom du produit"); return; }
    if (code.length === 12) code = code + eanCheckDigit(code);
    if (!eanIsValid(code)) { alert("Code invalide : il faut 13 chiffres avec une clé de contrôle correcte (ou 12 chiffres, la clé est alors calculée)."); return; }
    const dup = eanList.find(e => e.code === code);
    if (dup) { alert("Ce code est déjà utilisé par : " + dup.nom); return; }
    await saveEanList([...eanList, { id: "ean_" + Date.now(), nom, code, statut: statut || "existant" }]);
    setEanForm({ nom: "", code: "" });
    showMsg("Code-barres ajouté !");
  };

  const generateEan = async () => {
    const nom = eanForm.nom.trim();
    if (!nom) { alert("Indiquez d'abord le nom du nouveau produit"); return; }
    const used = new Set(eanList.map(e => e.code.slice(0, 12)));
    let item = null;
    for (let n = 999; n >= 0; n--) {
      const s = String(n).padStart(3, "0");
      if (!used.has(EAN_PREFIX + s)) { item = s; break; }
    }
    if (!item) { alert("Plus aucun numéro libre sur ce préfixe"); return; }
    const code = mkEan(item);
    await saveEanList([...eanList, { id: "ean_" + Date.now(), nom, code, statut: "nouveau" }]);
    setEanForm({ nom: "", code: "" });
    showMsg("Nouveau code créé : " + code);
  };

  const toggleEanStatut = async (id) => {
    await saveEanList(eanList.map(e => e.id === id ? { ...e, statut: e.statut === "nouveau" ? "existant" : "nouveau" } : e));
  };
  const renameEan = async (e) => {
    const n = window.prompt("Nouveau nom du produit :", e.nom);
    if (n && n.trim()) await saveEanList(eanList.map(x => x.id === e.id ? { ...x, nom: n.trim() } : x));
  };
  const deleteEan = async (id) => {
    await saveEanList(eanList.filter(e => e.id !== id));
    setConfirmDelete(null); showMsg("Code-barres supprimé");
  };

  // Scanner caméra (bibliothèque chargée seulement à l'ouverture)
  useEffect(() => {
    if (!eanScanOpen) return;
    let cancelled = false;
    setEanScanErr("");
    const start = () => {
      if (cancelled) return;
      try {
        const sc = new window.Html5Qrcode("ean-reader", { formatsToSupport: [window.Html5QrcodeSupportedFormats.EAN_13], verbose: false });
        eanScannerRef.current = sc;
        sc.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 280, height: 140 } }, (txt) => {
          const c = String(txt).replace(/\D/g, "");
          setEanForm(f => ({ ...f, code: c }));
          sc.stop().catch(() => {});
          eanScannerRef.current = null;
          setEanScanOpen(false);
          showMsg("Code scanné : " + c);
        }, () => {}).catch(() => setEanScanErr("Impossible d'accéder à la caméra. Autorisez la caméra dans le navigateur, ou tapez le code à la main."));
      } catch (e) { setEanScanErr("Le scanner n'a pas pu démarrer. Tapez le code à la main."); }
    };
    if (window.Html5Qrcode) { setTimeout(start, 200); }
    else {
      const s = document.createElement("script");
      s.src = "https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js";
      s.onload = () => setTimeout(start, 200);
      s.onerror = () => setEanScanErr("Impossible de charger le scanner (connexion internet ?). Tapez le code à la main.");
      document.head.appendChild(s);
    }
    return () => {
      cancelled = true;
      if (eanScannerRef.current) { eanScannerRef.current.stop().catch(() => {}); eanScannerRef.current = null; }
    };
  }, [eanScanOpen]);

  // Planche A4 : 65 étiquettes 38 × 21,2 mm (5 colonnes × 13 lignes) — réf. 118990F
  const printEanSheet = () => {
    const e = eanList.find(x => x.id === eanPrint.id);
    if (!e) { alert("Choisissez un produit"); return; }
    const w = window.open("", "_blank");
    if (!w) { alert("Autorisez les popups pour imprimer"); return; }
    const pages = Math.max(1, Math.min(20, parseInt(eanPrint.pages, 10) || 1));
    const COLS = 5, ROWS = 13, LW = 38, LH = 21.2, GAPX = 2.5;
    const left0 = (210 - COLS * LW - (COLS - 1) * GAPX) / 2 + (parseFloat(eanCalib.dx) || 0);
    const top0 = (297 - ROWS * LH) / 2 + (parseFloat(eanCalib.dy) || 0);
    const nomEsc = e.nom.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const svg = eanPrint.nomChaque ? '<div class="n">' + nomEsc + '</div>' + eanSVGShort(e.code, 31) : eanSVG(e.code, 31);
    let body = "";
    for (let p = 0; p < pages; p++) {
      body += '<div class="page">';
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const first = p === 0 && r === 0 && c === 0 && eanPrint.nomPremiere;
        body += '<div class="lab" style="left:' + (left0 + c * (LW + GAPX)).toFixed(2) + 'mm;top:' + (top0 + r * LH).toFixed(2) + 'mm">' + (first ? '<div class="nom">' + nomEsc + '</div>' : svg) + '</div>';
      }
      body += '</div>';
    }
    w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Codes-barres ' + nomEsc + '</title><style>@page{size:A4 portrait;margin:0;}*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;}.page{position:relative;width:210mm;height:297mm;page-break-after:always;overflow:hidden;}.page:last-child{page-break-after:auto;}.lab{position:absolute;width:' + LW + 'mm;height:' + LH + 'mm;display:flex;flex-direction:column;align-items:center;justify-content:center;}.n{font-size:6.5pt;font-weight:700;line-height:1;margin-bottom:0.6mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:36mm;}.nom{font-size:11pt;font-weight:700;text-align:center;padding:0 2mm;line-height:1.2;}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}}</style></head><body>' + body + '</body></html>');
    w.document.close();
    setTimeout(() => { try { w.print(); } catch (er) {} }, 500);
  };

  const EanPage = () => {
    const nbNouveaux = eanList.filter(e => e.statut === "nouveau").length;
    const formCode = eanForm.code.replace(/\D/g, "");
    const formHint = formCode.length === 0 ? "" : formCode.length === 12 ? "Clé calculée : " + formCode + eanCheckDigit(formCode) : formCode.length === 13 ? (eanIsValid(formCode) ? "✅ Code valide" : "❌ Clé de contrôle incorrecte") : formCode.length + " chiffres (il en faut 12 ou 13)";
    const sel = eanList.find(x => x.id === eanPrint.id);
    const sorted = [...eanList].sort((a, b) => a.nom.localeCompare(b.nom));
    return (
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Codes-barres EAN-13</div>

        {nbNouveaux > 0 && (
          <div style={{ padding: "14px 18px", background: "#fff8e1", border: "2px solid #ffe082", borderRadius: 10, fontSize: 15, lineHeight: 1.5 }}>
            <strong style={{ color: "#e65100" }}>{nbNouveaux} code(s) « À déclarer GS1 »</strong><br />
            Ces codes ont été créés ici. Avant d'imprimer en quantité, vérifiez dans votre espace GS1 France (CodeOnline) qu'ils ne sont pas déjà utilisés, puis déclarez-les. Cliquez ensuite sur « Marquer déclaré ».
          </div>
        )}

        {/* AJOUT */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, padding: 18 }}>
          <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Ajouter un code</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><span style={label}>Nom du produit</span><input value={eanForm.nom} onChange={ev => setEanForm({ ...eanForm, nom: ev.target.value })} style={input} placeholder="ex : Kirsch 70 cl" /></div>
            <div><span style={label}>Code EAN-13</span><input value={eanForm.code} onChange={ev => setEanForm({ ...eanForm, code: ev.target.value })} style={{ ...input, fontFamily: "monospace", letterSpacing: 1 }} placeholder="13 chiffres (ou douchette)" inputMode="numeric" />
              {formHint && <div style={{ fontSize: 13, marginTop: 4, color: formHint.startsWith("❌") ? C.danger : C.muted }}>{formHint}</div>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
            <BigBtn onClick={() => setEanScanOpen(true)} icon="📷" label="Scanner avec la caméra" color={C.blue} />
            <BigBtn onClick={() => addEan("existant")} icon="💾" label="Ajouter ce code" color={C.accent} />
            <BigBtn onClick={generateEan} icon="✨" label="Créer un nouveau code" color={C.accent} />
          </div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 10 }}>
            « Ajouter ce code » : pour un code déjà imprimé sur vos bouteilles (tapé ou scanné). « Créer un nouveau code » : attribue automatiquement le prochain numéro libre (en partant de la fin de la plage, pour éviter les doublons).
          </div>
        </div>

        {/* PLANCHE */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, padding: 18 }}>
          <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Imprimer une planche (65 étiquettes 38 × 21,2 mm)</div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, alignItems: "end" }}>
            <div><span style={label}>Produit</span>
              <select value={eanPrint.id} onChange={ev => setEanPrint({ ...eanPrint, id: ev.target.value })} style={select}>
                <option value="">— Choisir —</option>
                {sorted.map(e => <option key={e.id} value={e.id}>{e.nom + " — " + e.code + (e.statut === "nouveau" ? " (à déclarer)" : "")}</option>)}
              </select>
            </div>
            <div><span style={label}>Nombre de feuilles</span><input type="number" min="1" max="20" value={eanPrint.pages} onChange={ev => setEanPrint({ ...eanPrint, pages: ev.target.value })} style={input} /></div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontSize: 15, cursor: "pointer" }}>
            <input type="checkbox" checked={eanPrint.nomPremiere} onChange={ev => setEanPrint({ ...eanPrint, nomPremiere: ev.target.checked })} style={{ width: 20, height: 20 }} />
            Nom du produit dans la 1re case de la 1re feuille
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, fontSize: 15, cursor: "pointer" }}>
            <input type="checkbox" checked={eanPrint.nomChaque} onChange={ev => setEanPrint({ ...eanPrint, nomChaque: ev.target.checked })} style={{ width: 20, height: 20 }} />
            Nom sur chaque étiquette (au-dessus du code-barres)
          </label>
          {sel && (
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <div style={{ background: "#fff", border: "1px dashed #bbb", width: "38mm", height: "21.2mm", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }} dangerouslySetInnerHTML={{ __html: eanPrint.nomChaque ? '<div style="font-size:6.5pt;font-weight:700;line-height:1;margin-bottom:0.6mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:36mm">' + sel.nom.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</div>' + eanSVGShort(sel.code, 34) : eanSVG(sel.code, 34) }} />
              <BigBtn onClick={printEanSheet} icon="🖨️" label="Imprimer la planche" color={C.accent} />
            </div>
          )}
          <details style={{ marginTop: 14 }}>
            <summary style={{ cursor: "pointer", fontSize: 14, color: C.muted }}>Réglage si l'impression est décalée sur les étiquettes</summary>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 12, alignItems: "end", marginTop: 10 }}>
              <div><span style={label}>Décalage horizontal (mm)</span><input type="number" step="0.5" value={eanCalib.dx} onChange={ev => setEanCalib({ ...eanCalib, dx: ev.target.value })} style={input} /></div>
              <div><span style={label}>Décalage vertical (mm)</span><input type="number" step="0.5" value={eanCalib.dy} onChange={ev => setEanCalib({ ...eanCalib, dy: ev.target.value })} style={input} /></div>
              <BigBtn onClick={async () => { await save("gt-ean-calib", eanCalib); showMsg("Réglage enregistré"); }} icon="💾" label="Enregistrer" color="#eee" textColor={C.text} />
            </div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>Positif = vers la droite / vers le bas. Imprimez toujours à l'échelle 100 % (« Taille réelle »), sans marges.</div>
          </details>
        </div>

        {/* LISTE */}
        <div style={{ background: C.card, borderRadius: 10, border: "1px solid " + C.border, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", background: C.goldLight, borderBottom: "1px solid " + C.border, fontSize: 17, fontWeight: 700 }}>Codes enregistrés ({eanList.length})</div>
          {sorted.map((e, i) => (
            <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 18px", borderBottom: "1px solid " + C.border, background: i % 2 ? C.goldLight : "#fff", flexWrap: "wrap" }}>
              <div style={{ width: 150, height: 77, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: eanSVG(e.code, 38) }} />
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 17, fontWeight: 700 }}>{e.nom}</div>
                <div style={{ fontFamily: "monospace", fontSize: 15, color: C.muted, letterSpacing: 1 }}>{e.code}</div>
              </div>
              <span style={{ padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 700, background: e.statut === "nouveau" ? "#fff3e0" : C.accentLight, color: e.statut === "nouveau" ? "#e65100" : C.accent }}>{e.statut === "nouveau" ? "À déclarer GS1" : "En vente / déclaré"}</span>
              <button onClick={() => toggleEanStatut(e.id)} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid " + C.border, background: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit" }}>{e.statut === "nouveau" ? "Marquer déclaré" : "Repasser à déclarer"}</button>
              <button onClick={() => { setEanPrint({ ...eanPrint, id: e.id }); window.scrollTo({ top: 0, behavior: "smooth" }); }} title="Imprimer" style={{ width: 40, height: 40, borderRadius: 8, border: "none", background: C.blueLight, cursor: "pointer", fontSize: 18 }}><Ico n="🖨️" size={18} /></button>
              <button onClick={() => renameEan(e)} title="Renommer" style={{ width: 40, height: 40, borderRadius: 8, border: "none", background: C.goldLight, cursor: "pointer", fontSize: 18 }}><Ico n="✏️" size={18} /></button>
              <button onClick={() => setConfirmDelete({ label: e.nom + " (" + e.code + ")", action: () => deleteEan(e.id) })} title="Supprimer" style={{ width: 40, height: 40, borderRadius: 8, border: "none", background: C.dangerLight, color: C.danger, cursor: "pointer", fontSize: 18 }}><Ico n="🗑️" size={18} /></button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const dashboardMonthlyData = useMemo(() => {
    const map = {};
    savedInvoices.forEach(inv => {
      const m = inv.date.substring(0, 7);
      if (!map[m]) map[m] = { ht: 0, ttc: 0, count: 0, products: {} };
      map[m].count++;
      map[m].ht += inv.totals.totalHT;
      map[m].ttc += inv.totals.totalTTC;
      inv.lignes.forEach(l => {
        if (!map[m].products[l.nom]) map[m].products[l.nom] = { qte: 0, ht: 0 };
        map[m].products[l.nom].qte += l.qte;
        map[m].products[l.nom].ht += l.prixHT * l.qte;
      });
    });
    savedAvoirs.forEach(av => {
      const m = av.date.substring(0, 7);
      // Un avoir est toujours déduit, même si son mois n'a aucune facture
      if (!map[m]) map[m] = { ht: 0, ttc: 0, count: 0, products: {} };
      map[m].ht -= av.totals.totalHT; map[m].ttc -= av.totals.totalTTC;
    });
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]));
  }, [savedInvoices, savedAvoirs]);

  // ─── PÉRIODE DU TABLEAU DE BORD ────
  // "tout" | "3" | "6" | "12" (derniers mois, mois en cours compris) | "a2026" (année)
  const [dashPeriode, setDashPeriode] = useState("tout");
  const dashPlage = useMemo(() => {
    const cle = (a, m) => a + "-" + String(m).padStart(2, "0");
    const d = new Date();
    const courant = cle(d.getFullYear(), d.getMonth() + 1);
    const ventes = savedInvoices.map(inv => inv.date.substring(0, 7)).sort();
    const premier = ventes[0] || courant;
    const dernier = ventes[ventes.length - 1] || courant;
    let debut, fin;
    const moisAvoirs = savedAvoirs.map(av => av.date.substring(0, 7)).sort();
    if (dashPeriode === "tout") { debut = moisAvoirs[0] && moisAvoirs[0] < premier ? moisAvoirs[0] : premier; fin = dernier > courant ? dernier : courant; }
    else if (dashPeriode[0] === "a") {
      const a = dashPeriode.substring(1);
      debut = a + "-01"; fin = a + "-12";
      if (a === String(d.getFullYear())) { const v = ventes.filter(m => m.substring(0, 4) === a); const der = v[v.length - 1] || courant; fin = der > courant ? der : courant; }
    } else {
      const x = new Date(d.getFullYear(), d.getMonth() - (parseInt(dashPeriode, 10) - 1), 1);
      debut = cle(x.getFullYear(), x.getMonth() + 1); fin = courant;
    }
    // Mois de la période, sans remonter avant la toute première facture
    const mois = [];
    let [a, m] = (debut < premier ? premier : debut).split("-").map(Number);
    while (cle(a, m) <= fin && mois.length < 600) { mois.push(cle(a, m)); m++; if (m > 12) { m = 1; a++; } }
    return { debut, fin, mois, annees: [...new Set([...ventes, ...moisAvoirs].map(x => x.substring(0, 4)))].sort().reverse() };
  }, [dashPeriode, savedInvoices, savedAvoirs]);
  const dansPlage = (date) => { const m = date.substring(0, 7); return m >= dashPlage.debut && m <= dashPlage.fin; };

  // Bouteilles vendues (produits qui ont un volume) et moyenne par mois sur la période
  const dashBouteilles = useMemo(() => {
    const map = {};
    savedInvoices.filter(inv => dansPlage(inv.date)).forEach(inv => inv.lignes.forEach(l => {
      if (!(l.volume > 0)) return;
      if (!map[l.nom]) map[l.nom] = { nom: l.nom, qte: 0 };
      map[l.nom].qte += l.qte;
    }));
    const nb = Math.max(dashPlage.mois.length, 1);
    const liste = Object.values(map).sort((a, b) => b.qte - a.qte || a.nom.localeCompare(b.nom)).map(p => ({ ...p, moyenne: p.qte / nb }));
    const total = liste.reduce((t, p) => t + p.qte, 0);
    return { liste, nb, total, moyenne: total / nb };
  }, [savedInvoices, dashPlage]);

  const dashboardTopProducts = useMemo(() => {
    const map = {};
    savedInvoices.filter(inv => dansPlage(inv.date)).forEach(inv => inv.lignes.forEach(l => {
      if (!map[l.nom]) map[l.nom] = { nom: l.nom, qte: 0, ht: 0 };
      map[l.nom].qte += l.qte; map[l.nom].ht += l.prixHT * l.qte;
    }));
    const tous = Object.values(map).sort((a, b) => b.ht - a.ht);
    return { top: tous.slice(0, 10), tous };
  }, [savedInvoices, dashPlage]);

  const DashboardPage = () => {
    const MOIS = ["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Août","Sep","Oct","Nov","Déc"];
    const monthlyData = dashboardMonthlyData.filter(([m]) => dansPlage(m));
    // Sur une période choisie, les mois sans vente apparaissent aussi (à zéro)
    const chartData = dashPeriode === "tout" ? monthlyData : [...new Set([...dashPlage.mois, ...monthlyData.map(([m]) => m)])].sort().map(m => monthlyData.find(([x]) => x === m) || [m, { ht: 0, ttc: 0, count: 0 }]);

    const totalCA = monthlyData.reduce((s, [, d]) => s + d.ttc, 0);
    const totalHT = monthlyData.reduce((s, [, d]) => s + d.ht, 0);
    const totalFactures = monthlyData.reduce((s, [, d]) => s + d.count, 0);
    const totalAvoirs = savedAvoirs.filter(a => dansPlage(a.date)).reduce((s, a) => s + a.totals.totalTTC, 0);
    const maxTTC = Math.max(...monthlyData.map(([, d]) => d.ttc), 1);
    const topProducts = dashboardTopProducts.top;
    const topMax = topProducts.length > 0 && topProducts[0].ht > 0 ? topProducts[0].ht : 1;
    const nomMois = (m) => MOIS_NOMS[parseInt(m.substring(5), 10) - 1] + " " + m.substring(0, 4);
    const pDebut = dashPlage.mois[0], pFin = dashPlage.mois[dashPlage.mois.length - 1];
    const textePeriode = !pDebut ? "" : pDebut === pFin ? nomMois(pDebut) : nomMois(pDebut) + " à " + nomMois(pFin);

    // Camembert : les 10 premiers produits, mêmes numéros que les colonnes. Le cercle entier = le top 10
    const COULEURS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#e34948", "#4fb3d9", "#8a5a2b"];
    const parts = topProducts.filter(p => p.ht > 0).map((p, i) => ({ nom: p.nom, ht: p.ht, num: i + 1, couleur: COULEURS[i], encre: [1, 6, 7, 8, 10].includes(i + 1) ? "#fff" : "#17231D" }));
    const totalParts = parts.reduce((t, p) => t + p.ht, 0);
    const totalVentes = dashboardTopProducts.tous.filter(p => p.ht > 0).reduce((t, p) => t + p.ht, 0);
    let angle = -Math.PI / 2;
    parts.forEach(p => {
      const a = p.ht / totalParts * 2 * Math.PI, f = angle + a, mi = angle + a / 2;
      const pt = (x, ray) => (100 + ray * Math.cos(x)).toFixed(2) + " " + (100 + ray * Math.sin(x)).toFixed(2);
      p.pct = p.ht / totalParts * 100;
      p.chemin = "M100 100L" + pt(angle, 96) + "A96 96 0 " + (a > Math.PI ? 1 : 0) + " 1 " + pt(f, 96) + "Z";
      p.x = 100 + 68 * Math.cos(mi); p.y = 100 + 68 * Math.sin(mi);
      angle = f;
    });
    const fmtPct = (n) => n.toFixed(1).replace(".", ",") + " %";
    const fmtMoy = (n) => n.toFixed(1).replace(".", ",");

    return (
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5, marginRight: "auto" }}>Tableau de bord</div>
          <div style={{ display: "flex", border: "1px solid #C5CEC8", borderRadius: 8, overflow: "hidden", background: "#fff" }}>
            {[["tout", "Tout"], ["3", "3 derniers mois"], ["6", "6 derniers mois"], ["12", "12 derniers mois"]].map(([v, lb], i) => (
              <button key={v} aria-pressed={dashPeriode === v} onClick={() => setDashPeriode(v)} style={{
                minHeight: 46, padding: "0 16px", border: "none", borderLeft: i ? "1px solid #C5CEC8" : "none", cursor: "pointer", fontFamily: "inherit", fontSize: 16, fontWeight: 600,
                background: dashPeriode === v ? C.accent : "#fff", color: dashPeriode === v ? "#fff" : C.text,
              }}>{lb}</button>
            ))}
          </div>
          <select aria-label="Année" value={dashPeriode[0] === "a" ? dashPeriode : ""} onChange={e => setDashPeriode(e.target.value || "tout")} style={{
            minHeight: 48, padding: "0 12px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 16, fontWeight: 600,
            border: dashPeriode[0] === "a" ? "2px solid " + C.accent : "1px solid #C5CEC8", background: dashPeriode[0] === "a" ? C.accentLight : "#fff", color: C.text,
          }}>
            <option value="">Par année</option>
            {dashPlage.annees.map(a => <option key={a} value={"a" + a}>{"Année " + a}</option>)}
          </select>
        </div>
        <div style={{ fontSize: 16, color: C.muted, marginBottom: 16 }}>{textePeriode}</div>

        {/* KPI */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", background: "#fff", border: "1px solid " + C.border, borderRadius: 10, overflow: "hidden", marginBottom: 20 }}>
          {[
            { label: "CA Total TTC", value: fmtTTC2(totalCA), icon: "💰", color: C.goldDark, bg: C.goldLight },
            { label: "Total HT", value: fmt(totalHT), icon: "📊", color: C.accent, bg: C.accentLight },
            { label: "Factures", value: totalFactures, icon: "📄", color: C.blue, bg: C.blueLight },
            { label: "Avoirs TTC", value: totalAvoirs > 0 ? "-" + fmtTTC2(totalAvoirs) : "0,00 €", icon: "↩️", color: C.danger, bg: C.dangerLight },
          ].map((card, i) => (
            <div key={i} style={{ background: "#fff", padding: "18px 22px", borderLeft: i ? "1px solid " + C.border : "none" }}>
              <div style={{ fontSize: 14, color: C.muted, fontWeight: 600, marginBottom: 6 }}>{card.label}</div>
              <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: -0.4, color: card.color === C.danger && card.value !== "0,00 €" ? C.danger : C.text }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Graphique ventes mensuelles */}
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid " + C.border, padding: 20, marginBottom: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Chiffre d'affaires mensuel (TTC)</div>
          {monthlyData.length === 0 ? (
            <div style={{ padding: 20, textAlign: "center", color: C.muted }}>Aucune vente sur cette période</div>
          ) : (
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 262, paddingTop: 10, overflowX: "auto" }}>
              {chartData.map(([month, data]) => {
                const [y, m] = month.split("-");
                const pct = (data.ttc / maxTTC) * 100;
                return (
                  <div key={month} style={{ flex: "1 0 66px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.goldDark, whiteSpace: "nowrap" }}>{fmtTTC2(data.ttc)}</div>
                    <div style={{ width: "100%", maxWidth: 84, background: C.accent, borderRadius: "4px 4px 0 0", height: data.count > 0 || data.ttc > 0 ? Math.max(pct * 1.6, 4) : 0, transition: "height .5s" }} />
                    <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{MOIS[parseInt(m) - 1]}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{y}</div>
                    <div style={{ fontSize: 12, color: C.blue }}>{data.count + " fac."}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Top 10 produits : colonnes + camembert */}
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "stretch", marginBottom: 20 }}>
          <div style={{ flex: "2 1 600px", minWidth: 0, background: "#fff", borderRadius: 10, border: "1px solid " + C.border, padding: 20 }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Top 10 produits (CA HT)</div>
            {topProducts.length === 0 ? (
              <div style={{ padding: 20, textAlign: "center", color: C.muted }}>Aucune vente sur cette période</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <div style={{ display: "flex", gap: 4, minWidth: topProducts.length * 63 }}>
                  {topProducts.map((p, i) => (
                    <div key={p.nom} title={p.nom + " : " + fmt(p.ht) + " HT, " + p.qte + " vendus"} style={{ flex: "1 1 0", minWidth: 0, maxWidth: 130, textAlign: "center" }}>
                      <div style={{ height: 230, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", borderBottom: "1px solid #C5CEC8" }}>
                        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", letterSpacing: -0.3, marginBottom: 4 }}>{Math.round(p.ht) + " €"}</div>
                        <div style={{ width: "72%", maxWidth: 64, height: Math.max(p.ht / topMax * 200, 3), background: C.accent, borderRadius: "4px 4px 0 0", transition: "height .4s" }} />
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: C.muted, marginTop: 6 }}>{i + 1}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.25, overflowWrap: "anywhere" }}>{p.nom}</div>
                      <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>{p.qte + " vendus"}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0, background: "#fff", borderRadius: 10, border: "1px solid " + C.border, padding: 20 }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Répartition du top 10 (CA HT)</div>
            {parts.length > 0 && <div style={{ fontSize: 14, color: C.muted, marginBottom: 14 }}>{"Ces produits font " + fmtPct(totalParts / totalVentes * 100) + " de toutes les ventes."}</div>}
            {parts.length === 0 ? (
              <div style={{ padding: 20, textAlign: "center", color: C.muted }}>Aucune vente sur cette période</div>
            ) : (
              <>
                <svg viewBox="0 0 200 200" role="img" aria-label="Répartition du chiffre d'affaires entre les 10 premiers produits" style={{ display: "block", width: "100%", maxWidth: 230, margin: "0 auto 16px" }}>
                  {parts.length === 1 ? <circle cx="100" cy="100" r="96" fill={parts[0].couleur} /> : parts.map(p => (
                    <path key={p.nom} d={p.chemin} fill={p.couleur} stroke="#fff" strokeWidth="2" strokeLinejoin="round"><title>{p.nom + " : " + fmt(p.ht) + " HT, " + fmtPct(p.pct)}</title></path>
                  ))}
                  {parts.length > 1 && parts.filter(p => p.pct >= 4).map(p => (
                    <text key={p.nom} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="700" fill={p.encre} style={{ pointerEvents: "none" }}>{p.num}</text>
                  ))}
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {parts.map(p => (
                    <div key={p.nom} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14 }}>
                      <span style={{ width: 14, height: 14, borderRadius: 3, background: p.couleur, flexShrink: 0 }} />
                      <span style={{ flex: 1, minWidth: 0 }}>{p.num + ". " + p.nom}</span>
                      <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{fmtPct(p.pct)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Moyenne mensuelle par bouteille */}
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid " + C.border, padding: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Bouteilles vendues par mois en moyenne</div>
          <div style={{ fontSize: 15, color: C.muted, margin: "4px 0 14px" }}>{"Moyenne calculée sur " + dashBouteilles.nb + " mois. Le mois en cours compte comme un mois entier."}</div>
          {dashBouteilles.liste.length === 0 ? (
            <div style={{ padding: 20, textAlign: "center", color: C.muted }}>Aucune vente sur cette période</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 16 }}>
              <thead>
                <tr>
                  {["Bouteille", "Total vendu", "Moyenne par mois"].map((h, i) => (
                    <th key={h} style={{ padding: "10px 12px", textAlign: i ? "right" : "left", color: C.muted, background: C.goldLight, borderBottom: "1px solid " + C.border, fontWeight: 600, fontSize: 14 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dashBouteilles.liste.map(p => (
                  <tr key={p.nom}>
                    <td style={{ padding: "9px 12px", borderBottom: "1px solid " + C.border, fontWeight: 600 }}>{p.nom}</td>
                    <td style={{ padding: "9px 12px", borderBottom: "1px solid " + C.border, textAlign: "right" }}>{p.qte}</td>
                    <td style={{ padding: "9px 12px", borderBottom: "1px solid " + C.border, textAlign: "right", fontWeight: 700, fontSize: 18 }}>{fmtMoy(p.moyenne)}</td>
                  </tr>
                ))}
                <tr style={{ background: C.goldLight }}>
                  <td style={{ padding: "11px 12px", borderTop: "2px solid " + C.accent, fontWeight: 700 }}>Toutes les bouteilles</td>
                  <td style={{ padding: "11px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 700 }}>{dashBouteilles.total}</td>
                  <td style={{ padding: "11px 12px", borderTop: "2px solid " + C.accent, textAlign: "right", fontWeight: 700, fontSize: 18 }}>{fmtMoy(dashBouteilles.moyenne)}</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════════════
  return loading ? (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "'Public Sans', system-ui, sans-serif", fontSize: 22, color: C.gold }}>Chargement...</div>
  ) : (
    <div style={{ fontFamily: "'Public Sans', system-ui, sans-serif", fontVariantNumeric: "tabular-nums", background: C.bg, minHeight: "100vh", color: C.text, display: "flex", alignItems: "flex-start" }}>
      <style>{".gt-nav:hover{background:rgba(255,255,255,.08)!important}.gt-nav[aria-current=page]{background:#fff!important}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #7DB79C;outline-offset:1px}@media(max-width:1180px){.gt-side{width:76px!important;padding:14px 10px!important}.gt-txt{display:none!important}.gt-nav{justify-content:center;position:relative}.gt-badge{position:absolute;top:2px;right:2px}}"}</style>
      {/* NAV */}
      <nav className="gt-side" style={{ width: 236, flexShrink: 0, boxSizing: "border-box", background: C.side, color: "#fff", position: "sticky", top: 0, height: "100vh", overflowY: "auto", padding: "20px 14px", display: "flex", flexDirection: "column" }}>
        <img src={"data:image/png;base64," + LOGO_B64} alt="" style={{ width: "100%", maxWidth: 122, display: "block", margin: "0 auto 8px", filter: "invert(1)", mixBlendMode: "screen" }} />
        <div className="gt-txt" style={{ fontSize: 20, fontWeight: 700, textAlign: "center", marginBottom: 14 }}>Gaec Tisserand</div>
        {[
          { titre: "Vendre", tabs: [{ id: "facture", icon: "📝", label: "Facture" }, { id: "bl", icon: "📦", label: "BL" }, { id: "avoir", icon: "↩️", label: "Avoir" }, { id: "apercu", icon: "🖨️", label: "Imprimer" }] },
          { titre: "Suivre", tabs: [{ id: "compta", icon: "✅", label: "Saisie compta" }, { id: "recap", icon: "📊", label: "Suivi ventes" }, { id: "recapAlcool", icon: "🧪", label: "Suivi alcool" }, { id: "dashboard", icon: "📈", label: "Dashboard" }] },
          { titre: "Régler", tabs: [{ id: "gestion", icon: "⚙️", label: "Gérer" }, { id: "ean", icon: "🏷️", label: "Codes-barres" }] },
        ].map(groupe => (
          <div key={groupe.titre} style={{ marginBottom: 12 }}>
            <div className="gt-txt" style={{ fontSize: 14, color: "#93AEA1", padding: "4px 12px" }}>{groupe.titre}</div>
            {groupe.tabs.map(tab => (
              <button key={tab.id} title={tab.label} className="gt-nav" aria-current={page === tab.id ? "page" : undefined} onClick={() => {
              if (tab.id === "facture") {
                setLignes([]); setClientId(""); setVenteDirecteClient(null); setDateFacture(today());
                var y = new Date().getFullYear();
                setInvoiceNum("FAC-" + y + "-" + String(nextNum).padStart(4, "0"));
              }
              setPage(tab.id);
            }} style={{
                width: "100%", minHeight: 42, padding: "8px 12px", border: "none", borderRadius: 8, background: "transparent", cursor: "pointer",
                fontFamily: "inherit", fontSize: 17, fontWeight: page === tab.id ? 700 : 500, textAlign: "left",
                color: page === tab.id ? C.side : C.sideText, display: "flex", alignItems: "center", gap: 11,
              }}>
                <Ico n={tab.icon} size={20} /><span className="gt-txt">{tab.label}</span>
                {tab.id === "compta" && unsavedComptaCount > 0 && (
                  <span className="gt-badge" style={{ marginLeft: "auto", background: "#C8335A", color: "#fff", borderRadius: 11, minWidth: 22, height: 22, padding: "0 6px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{unsavedComptaCount}</span>
                )}
              </button>
            ))}
          </div>
        ))}
        <button className="gt-nav" title="Historique" onClick={() => setShowHistoryModal(true)} style={{ marginTop: "auto", minHeight: 44, padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,.28)", background: "transparent", color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 11 }}>
          <Ico n="📋" size={20} /><span className="gt-txt">Historique ({savedInvoices.length})</span>
        </button>
        <div className="gt-txt" style={{ fontSize: 13, color: "#93AEA1", textAlign: "center", marginTop: 8 }}>v2.7.2</div>
      </nav>
      <main style={{ flex: 1, minWidth: 0 }}>

      {/* COMPTA ALERT BANNER */}
      {unsavedComptaCount > 0 && page !== "compta" && (
        <div onClick={() => setPage("compta")} style={{ background: C.dangerLight, color: C.danger, borderBottom: "1px solid #EBCBD3", padding: "10px 24px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <Ico n="⚠️" size={20} />
          <span style={{ fontSize: 16, fontWeight: 600 }}>{unsavedComptaCount + " facture" + (unsavedComptaCount > 1 ? "s" : "") + " à saisir dans le logiciel comptable"}</span>
          <span style={{ marginLeft: "auto", fontSize: 16, fontWeight: 600, textDecoration: "underline" }}>Voir le suivi</span>
        </div>
      )}

      {/* TOAST */}
      {msg && (
        <div style={{ position: "fixed", top: 80, left: "50%", transform: "translateX(-50%)", background: C.accent, color: "#fff", padding: "14px 28px", borderRadius: 10, fontSize: 18, fontWeight: 700, boxShadow: "0 8px 30px rgba(0,0,0,0.3)", zIndex: 999, animation: "none" }}>
          {msg}
        </div>
      )}

      {page === "facture" && FacturePage()}
      {page === "compta" && ComptaPage()}
      {page === "recap" && RecapPage()}
      {page === "recapAlcool" && RecapAlcoolPage()}
      {page === "gestion" && <>{BackupBlock()}{GestionPage()}</>}
      {page === "bl" && BLPage()}
      {page === "avoir" && AvoirPage()}
      {page === "dashboard" && DashboardPage()}
      {page === "ean" && EanPage()}
      {page === "apercu" && ApercuPage()}
      </main>

      {/* VENTE DIRECTE MODAL */}
      <Modal show={showVenteDirecte} title="Vente directe — Client particulier" onClose={() => { setShowVenteDirecte(false); if (!venteDirecteClient) setClientId(""); }}>
        <p style={{ fontSize: 15, color: C.muted, marginBottom: 16 }}>Saisissez les coordonnées du client pour cette vente à la ferme.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><span style={label}>Prénom</span><input value={venteDirecteForm.prenom} onChange={e => setVenteDirecteForm({...venteDirecteForm, prenom: e.target.value})} style={input} /></div>
            <div><span style={label}>Nom *</span><input value={venteDirecteForm.nom} onChange={e => setVenteDirecteForm({...venteDirecteForm, nom: e.target.value})} style={input} /></div>
          </div>
          <div><span style={label}>Adresse</span><input value={venteDirecteForm.adresse} onChange={e => setVenteDirecteForm({...venteDirecteForm, adresse: e.target.value})} style={input} /></div>
          <div><span style={label}>Code postal + Ville</span><input value={venteDirecteForm.cp} onChange={e => setVenteDirecteForm({...venteDirecteForm, cp: e.target.value})} style={input} /></div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
          <BigBtn onClick={() => { setShowVenteDirecte(false); if (!venteDirecteClient) setClientId(""); }} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
          <BigBtn onClick={confirmVenteDirecte} icon="✅" label="Valider et facturer" color={C.blue} />
        </div>
      </Modal>

      {/* CLIENT MODAL */}
      <Modal show={showClientModal} title={editingItem ? "Modifier le client" : "Nouveau client"} onClose={() => setShowClientModal(false)}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div><span style={label}>Nom du client *</span><input value={clientForm.nom} onChange={e => setClientForm({...clientForm, nom: e.target.value})} style={input} /></div>
          <div><span style={label}>Adresse</span><input value={clientForm.adresse} onChange={e => setClientForm({...clientForm, adresse: e.target.value})} style={input} /></div>
          <div><span style={label}>Code postal + Ville</span><input value={clientForm.cp} onChange={e => setClientForm({...clientForm, cp: e.target.value})} style={input} /></div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
          <BigBtn onClick={() => setShowClientModal(false)} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
          <BigBtn onClick={saveClient} icon="💾" label="Enregistrer" color={C.blue} />
        </div>
      </Modal>

      {/* PRODUCT MODAL */}
      <Modal show={showProductModal} title={editingItem ? "Modifier le produit" : "Nouveau produit"} onClose={() => setShowProductModal(false)}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div><span style={label}>Nom du produit *</span><input value={productForm.nom} onChange={e => setProductForm({...productForm, nom: e.target.value})} style={input} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><span style={label}>Catégorie</span>
              <select value={productForm.cat} onChange={e => setProductForm({...productForm, cat: e.target.value})} style={select}>
                {[...categories, "Nouvelle catégorie"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {productForm.cat === "Nouvelle catégorie" && <input onChange={e => setProductForm({...productForm, cat: e.target.value})} style={{ ...input, marginTop: 8 }} />}
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "10px 16px", borderRadius: 10, background: productForm.composite ? C.purpleLight : C.goldLight, border: "2px solid " + (productForm.composite ? C.purple : C.border) }}>
                <input type="checkbox" checked={productForm.composite} onChange={e => setProductForm({...productForm, composite: e.target.checked})} style={{ width: 20, height: 20, cursor: "pointer" }} />
                <span style={{ fontSize: 15, fontWeight: 600, color: productForm.composite ? C.purple : C.muted }}>TVA mixte (20% + 5,5%)</span>
              </label>
            </div>
          </div>
          {productForm.composite ? (
            <div style={{ background: C.purpleLight, borderRadius: 10, padding: 16, border: "2px solid " + C.purple }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.purple, marginBottom: 10 }}>Ce produit a deux taux de TVA</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><span style={label}>Prix HT part 20% (€) *</span><input value={productForm.prixHT20} onChange={e => setProductForm({...productForm, prixHT20: e.target.value})} style={input} /></div>
                <div><span style={label}>Prix TTC part 20% (€) *</span><input value={productForm.prixTTC20} onChange={e => setProductForm({...productForm, prixTTC20: e.target.value})} style={input} /></div>
                <div><span style={label}>Prix HT part 5,5% (€) *</span><input value={productForm.prixHT55} onChange={e => setProductForm({...productForm, prixHT55: e.target.value})} style={input} /></div>
                <div><span style={label}>Prix TTC part 5,5% (€) *</span><input value={productForm.prixTTC55} onChange={e => setProductForm({...productForm, prixTTC55: e.target.value})} style={input} /></div>
              </div>
              {(productForm.prixHT20 || productForm.prixHT55) && (
                <div style={{ marginTop: 8, fontSize: 14, color: C.purple, fontWeight: 600 }}>
                  {"Total HT : " + fmt((parseFloat((productForm.prixHT20 || "0").replace(",", ".")) || 0) + (parseFloat((productForm.prixHT55 || "0").replace(",", ".")) || 0)) + " · Total TTC : " + fmt((parseFloat((productForm.prixTTC20 || "0").replace(",", ".")) || 0) + (parseFloat((productForm.prixTTC55 || "0").replace(",", ".")) || 0))}
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div><span style={label}>TVA (%)</span>
                <select value={productForm.tva} onChange={e => setProductForm({...productForm, tva: e.target.value})} style={select}>
                  <option value="20">20%</option><option value="5.5">5,5%</option>
                </select>
              </div>
              <div><span style={label}>Prix HT (€) *</span><input value={productForm.prixHT} onChange={e => setProductForm({...productForm, prixHT: e.target.value})} style={input} /></div>
              <div><span style={label}>Prix TTC (€) *</span><input value={productForm.prixTTC} onChange={e => setProductForm({...productForm, prixTTC: e.target.value})} style={input} /></div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><span style={label}>Volume (cl)</span><input value={productForm.volume} onChange={e => setProductForm({...productForm, volume: e.target.value})} style={input} /></div>
            <div><span style={label}>Alcool (%)</span><input value={productForm.alcool} onChange={e => setProductForm({...productForm, alcool: e.target.value})} style={input} /></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
          <BigBtn onClick={() => setShowProductModal(false)} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
          <BigBtn onClick={saveProduct} icon="💾" label="Enregistrer" color={C.accent} />
        </div>
      </Modal>

      {/* HISTORY MODAL */}
      <Modal show={showHistoryModal} title="Historique des factures" onClose={() => setShowHistoryModal(false)} wide>
        {savedInvoices.length === 0 ? <p style={{ fontSize: 18, color: C.muted, textAlign: "center", padding: 30 }}>Aucune facture enregistrée pour le moment</p> : (() => {
          const MOIS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
          const grouped = {};
          savedInvoices.forEach(inv => {
            const [y, m] = inv.date.split("-");
            if (!grouped[y]) grouped[y] = {};
            if (!grouped[y][m]) grouped[y][m] = [];
            grouped[y][m].push(inv);
          });
          const years = Object.keys(grouped).sort((a, b) => b - a);
          return (
            <div>
              {years.map(year => (
                <div key={year} style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.goldDark, padding: "10px 0", borderBottom: "3px solid " + C.gold, marginBottom: 12 }}>{year}</div>
                  {Object.keys(grouped[year]).sort((a, b) => b - a).map(month => {
                    const invs = grouped[year][month];
                    const monthTotal = invs.reduce((s, i) => s + i.totals.totalTTC, 0);
                    return (
                      <div key={month} style={{ marginBottom: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: C.goldLight, borderRadius: 10, marginBottom: 6 }}>
                          <span style={{ fontSize: 16, fontWeight: 700, color: C.goldDark }}>{MOIS[parseInt(month) - 1]}</span>
                          <span style={{ fontSize: 14, color: C.muted }}>{invs.length + " facture" + (invs.length > 1 ? "s" : "")}</span>
                          <span style={{ marginLeft: "auto", fontSize: 16, fontWeight: 700, color: C.gold }}>{fmtTTC2(monthTotal)}</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 10 }}>
                          {invs.map(inv => (
                            <div key={inv.id} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid " + C.border, background: "#fff", display: "flex", alignItems: "center", gap: 12 }}>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                  <span style={{ fontSize: 16, fontWeight: 700 }}>{inv.num}</span>
                                  <span style={{ fontSize: 13, color: C.muted }}>{formatDate(inv.date)}</span>
                                  <span style={{ fontSize: 14, fontWeight: 600 }}>{inv.client.nom}</span>
                                </div>
                              </div>
                              <div style={{ fontSize: 18, fontWeight: 700, color: C.gold }}>{fmtTTC2(inv.totals.totalTTC)}</div>
                              {comptaStatus[inv.id] && <span style={{ fontSize: 12, background: C.accentLight, color: C.accent, padding: "2px 8px", borderRadius: 6, fontWeight: 700 }}>Saisi</span>}
                              <BigBtn onClick={() => setViewInvoice(inv)} icon="👁️" label="Voir" color="#eee" textColor={C.text} style={{ fontSize: 13, padding: "6px 12px" }} />
                              <button onClick={() => setConfirmDelete({ label: inv.num, action: () => deleteInvoice(inv.id) })} style={{ width: 36, height: 36, borderRadius: 8, border: "none", background: C.dangerLight, color: C.danger, fontSize: 16, cursor: "pointer" }}><Ico n="🗑️" size={18} /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          );
        })()}
      </Modal>

      {/* CATEGORY RENAME MODAL */}
      <Modal show={showCatRenameModal} title="Renommer la catégorie" onClose={() => setShowCatRenameModal(false)}>
        <div style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 16, color: C.muted, marginBottom: 16 }}>Tous les produits de la catégorie <strong>"{catRenameForm.oldName}"</strong> seront mis à jour.</p>
          <span style={label}>Nouveau nom</span>
          <input value={catRenameForm.newName} onChange={e => setCatRenameForm({...catRenameForm, newName: e.target.value})} style={input} placeholder="Nouveau nom de catégorie" />
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <BigBtn onClick={() => setShowCatRenameModal(false)} icon="↩" label="Annuler" color="#eee" textColor={C.text} />
          <BigBtn onClick={renameCategory} icon="💾" label="Renommer" color={C.accent} />
        </div>
      </Modal>

      {/* VIEW INVOICE MODAL (read-only) */}
      <Modal show={!!viewInvoice} title={viewInvoice ? "" + viewInvoice.num + " — Consultation" : ""} onClose={() => setViewInvoice(null)} wide>
        {viewInvoice && (() => {
          const inv = viewInvoice;
          const t = inv.totals;
          const printViewInvoice = () => {
            const w = window.open("", "_blank");
            if (!w) { alert("Autorisez les popups pour imprimer"); return; }
            w.document.write(buildFactureHTML(inv));
            w.document.close(); setTimeout(() => w.print(), 500);
          };
          return (
            <div>
              {/* Print button */}
              <div style={{ marginBottom: 16 }}>
                <BigBtn onClick={printViewInvoice} icon="🖨️" label="Imprimer cette facture" color={C.accent} />
              </div>
              {/* Client */}
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <div style={{ flex: 1, background: C.blueLight, borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.blue, textTransform: "uppercase" }}>Client</div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{inv.client.nom}</div>
                  {inv.client.adresse && <div style={{ fontSize: 14, color: C.muted }}>{inv.client.adresse}</div>}
                  {inv.client.cp && <div style={{ fontSize: 14, color: C.muted }}>{inv.client.cp}</div>}
                </div>
                <div style={{ background: C.goldLight, borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>Date</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: C.gold, marginTop: 4 }}>{formatDate(inv.date)}</div>
                </div>
              </div>
              {/* Lignes */}
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
                <thead>
                  <tr style={{ background: C.text, color: "#fff" }}>
                    <th style={{ padding: "8px 12px", textAlign: "left", fontSize: 13 }}>Produit</th>
                    <th style={{ padding: "8px 12px", textAlign: "center", fontSize: 13 }}>Vol.</th>
                    <th style={{ padding: "8px 12px", textAlign: "center", fontSize: 13 }}>TVA</th>
                    <th style={{ padding: "8px 12px", textAlign: "center", fontSize: 13 }}>Qté</th>
                    <th style={{ padding: "8px 12px", textAlign: "right", fontSize: 13 }}>PU HT</th>
                    <th style={{ padding: "8px 12px", textAlign: "right", fontSize: 13 }}>Total HT</th>
                  </tr>
                </thead>
                <tbody>
                  {inv.lignes.map((l, i) => (
                    <tr key={l.id || i} style={{ background: "#fff" }}>
                      <td style={{ padding: "6px 12px", fontWeight: 600, borderBottom: "1px solid " + C.border }}>{l.nom}</td>
                      <td style={{ padding: "6px 12px", textAlign: "center", borderBottom: "1px solid " + C.border }}>{l.volume > 0 ? l.volume + " cl" : ""}</td>
                      <td style={{ padding: "6px 12px", textAlign: "center", borderBottom: "1px solid " + C.border }}>{l.tva + "%"}</td>
                      <td style={{ padding: "6px 12px", textAlign: "center", fontWeight: 700, borderBottom: "1px solid " + C.border }}>{l.qte}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid " + C.border }}>{fmt(l.prixHT)}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", fontWeight: 700, borderBottom: "1px solid " + C.border }}>{fmt(l.prixHT * l.qte)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Totaux */}
              <div style={{ background: C.text, borderRadius: 10, padding: 20, color: "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, marginBottom: 4 }}><span style={{ opacity: 0.7 }}>Total HT</span><span style={{ fontWeight: 700 }}>{fmt(t.totalHT)}</span></div>
                {t.tva20 > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, opacity: 0.6 }}><span>TVA 20%</span><span>{fmt(t.tva20)}</span></div>}
                {t.tva55 > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, opacity: 0.6 }}><span>TVA 5,5%</span><span>{fmt(t.tva55)}</span></div>}
                <div style={{ height: 2, background: "rgba(255,255,255,0.2)", margin: "8px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}><span style={{ fontWeight: 700 }}>TOTAL TTC</span><span style={{ fontWeight: 800, color: "#f5d98e" }}>{fmtTTC2(t.totalTTC)}</span></div>
              </div>
            </div>
          );
        })()}
      </Modal>

      <ConfirmModal />

      {/* SCANNER EAN */}
      <Modal show={eanScanOpen} title="Scanner un code-barres" onClose={() => setEanScanOpen(false)}>
        <div style={{ fontSize: 15, color: C.muted, marginBottom: 12 }}>Présentez le code-barres de la bouteille devant la caméra.</div>
        <div id="ean-reader" style={{ width: "100%", minHeight: 240, background: "#000", borderRadius: 10, overflow: "hidden" }} />
        {eanScanErr && <div style={{ marginTop: 12, color: C.danger, fontWeight: 600 }}>{eanScanErr}</div>}
      </Modal>

      {/* BL PROMPT MODAL */}
      <Modal show={!!blPrompt} title="Bon de livraison" onClose={() => setBLPrompt(null)}>
        {blPrompt && (
          <div>
            <div style={{ fontSize: 17, color: C.text, lineHeight: 1.6, marginBottom: 20 }}>
              Voulez-vous générer un bon de livraison pour la facture <strong>{blPrompt.invoiceNum}</strong> ?
              <br />Client : <strong>{blPrompt.client.nom}</strong>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <BigBtn onClick={() => setBLPrompt(null)} icon="✕" label="Non, pas de BL" color="#eee" textColor={C.text} />
              <BigBtn onClick={async () => {
                const bl = await saveBL(blPrompt);
                setBLPrompt(null);
                if (bl) setTimeout(() => printBL(bl), 300);
              }} icon="📦" label="Oui, générer le BL" color={C.blue} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
