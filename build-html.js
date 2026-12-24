// Compile les 2 applis :
//   facture-app.jsx + gabarit-facturation.html -> gaec-tisserand-facturation.html
//   vente-directe-mobile.jsx + gabarit-vente-directe.html -> gaec-tisserand-vente-directe.html
// Usage : npm install @babel/core @babel/preset-react ; node build-html.js facture-app.jsx gabarit-facturation.html sortie.html
const fs=require("fs"),babel=require("@babel/core");
const [,,src,tpl,out]=process.argv;
const brut=fs.readFileSync(src,"utf8");
const nom=(brut.match(/export default function (\w+)/)||[])[1]; if(!nom) throw new Error("composant principal introuvable");
let s=brut.replace(/^import .*from "react";\s*$/m,"").replace(/export default function/,"function").replace(/^export default \w+;?\s*$/m,"");
// Les 3 fonctions de stockage factices de la source sont remplacees par Firebase (dans le gabarit)
for(const r of [/^async function load\(k, fb\).*\n/m,/^async function save\(k, d\).*\n/m,/^function subscribe\(k, cb\).*\n/m]){ if(!r.test(s)) throw new Error("fonction de stockage introuvable: "+r); s=s.replace(r,""); }
s+='\nReactDOM.render(React.createElement('+nom+'), document.getElementById("root"));\n';
const code=babel.transformSync(s,{presets:[["@babel/preset-react",{runtime:"classic"}]],configFile:false,babelrc:false,compact:false}).code;
const t=fs.readFileSync(tpl,"utf8"); if(t.split("/*__APP__*/").length!==2) throw new Error("gabarit invalide");
fs.writeFileSync(out,t.replace("/*__APP__*/",()=>code));
