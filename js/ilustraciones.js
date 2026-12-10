/* Ilustraciones de producto (línea blanca, estilo grabado). Se reemplazan por las fotos reales de Franco. */
(function () {
  "use strict";
  const A = 'fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';

  function teclas() {
    let s = "";
    for (let f = 0; f < 4; f++) {
      for (let c = 0; c < 12; c++) {
        s += `<rect x="${33 + c * 11.3}" y="${82 + f * 11.5}" width="8" height="8" rx="1.6"/>`;
      }
    }
    return s + `<rect x="62" y="128" width="76" height="8" rx="1.6"/>`;
  }

  const D = {
    auriculares: `<path d="M48 112 V98 a52 52 0 0 1 104 0 V112"/><path d="M56 104 a44 44 0 0 1 88 0" opacity=".5"/>
      <rect x="36" y="106" width="28" height="52" rx="12"/><rect x="136" y="106" width="28" height="52" rx="12"/>
      <path d="M44 118 v28 M156 118 v28" opacity=".55"/>`,
    inear: `<rect x="58" y="112" width="84" height="54" rx="24"/><path d="M58 132 h84" opacity=".6"/><circle cx="100" cy="150" r="2.5"/>
      <circle cx="78" cy="70" r="15"/><path d="M84 83 l7 30" /><circle cx="122" cy="70" r="15"/><path d="M116 83 l-7 30"/>
      <circle cx="78" cy="70" r="6" opacity=".5"/><circle cx="122" cy="70" r="6" opacity=".5"/>`,
    parlante: `<rect x="34" y="70" width="132" height="76" rx="30"/><circle cx="100" cy="108" r="26"/><circle cx="100" cy="108" r="11"/>
      <path d="M52 92 v32 M148 92 v32" opacity=".5"/><path d="M60 70 c0 -22 80 -22 80 0" opacity=".6"/>
      <circle cx="64" cy="108" r="2"/><circle cx="136" cy="108" r="2"/>`,
    reloj: `<path d="M78 66 l4 -30 h36 l4 30 M78 150 l4 30 h36 l4 -30"/><rect x="64" y="62" width="72" height="92" rx="20"/>
      <rect x="73" y="72" width="54" height="72" rx="12" opacity=".6"/><path d="M136 94 h7 v16 h-7"/>
      <path d="M100 92 v17 l11 7"/><circle cx="100" cy="108" r="2.5"/>`,
    teclado: `<rect x="24" y="72" width="152" height="74" rx="9"/><g stroke-width="2.2">${teclas()}</g>`,
    mouse: `<rect x="66" y="56" width="68" height="108" rx="34"/><path d="M100 56 v40 M66 96 h68" opacity=".7"/>
      <rect x="96" y="68" width="8" height="16" rx="4"/><path d="M100 56 c0 -18 14 -26 30 -30" opacity=".6"/>`,
    powerbank: `<rect x="62" y="38" width="76" height="126" rx="16"/><rect x="88" y="30" width="24" height="8" rx="3"/>
      <path d="M104 70 l-14 26 h18 l-12 26" /><circle cx="84" cy="146" r="3"/><circle cx="96" cy="146" r="3"/><circle cx="108" cy="146" r="3"/><circle cx="120" cy="146" r="3" opacity=".4"/>`,
    joystick: `<path d="M62 76 h76 c20 0 30 14 34 36 c4 22 2 44 -12 46 c-12 2 -20 -14 -30 -24 h-60 c-10 10 -18 26 -30 24 c-14 -2 -16 -24 -12 -46 c4 -22 14 -36 34 -36 z"/>
      <path d="M60 98 v20 M50 108 h20"/><circle cx="140" cy="98" r="4"/><circle cx="152" cy="110" r="4"/><circle cx="128" cy="110" r="4"/><circle cx="140" cy="122" r="4"/>
      <circle cx="84" cy="128" r="9"/><circle cx="116" cy="128" r="9"/>`,
    cargador: `<rect x="60" y="58" width="80" height="80" rx="14"/><path d="M86 58 v-22 M114 58 v-22"/>
      <rect x="80" y="112" width="14" height="6" rx="3"/><rect x="106" y="112" width="14" height="6" rx="3"/>
      <path d="M100 138 v14 c0 14 -24 14 -24 30" opacity=".7"/><path d="M90 82 h20" opacity=".5"/>`,
    perfume1: `<path d="M100 76 l34 14 l12 34 l-12 34 l-34 14 l-34 -14 l-12 -34 l12 -34 z"/><path d="M66 90 l34 18 l34 -18 M54 124 h92 M66 158 l34 -18 l34 18 M100 108 v32" opacity=".55"/>
      <rect x="90" y="60" width="20" height="16" rx="3"/><rect x="86" y="42" width="28" height="18" rx="4"/>
      <path d="M114 50 c18 0 18 -14 30 -16"/><ellipse cx="156" cy="32" rx="13" ry="10"/>`,
    perfume2: `<rect x="66" y="84" width="68" height="96" rx="8"/><path d="M76 96 v72" opacity=".45"/><rect x="88" y="70" width="24" height="14" rx="2"/>
      <path d="M84 44 h32 l6 26 h-44 z"/><path d="M80 130 h40" opacity=".5"/>`,
    perfume3: `<ellipse cx="100" cy="128" rx="48" ry="44"/><path d="M68 112 c10 -10 22 -14 32 -14" opacity=".5"/><rect x="90" y="72" width="20" height="14" rx="2"/>
      <rect x="82" y="46" width="36" height="26" rx="6"/><path d="M82 128 h36" opacity=".45"/>`,
    perfume4: `<path d="M70 90 h60 l10 84 h-80 z"/><path d="M78 102 l-6 60" opacity=".45"/><rect x="90" y="76" width="20" height="14" rx="2"/>
      <circle cx="100" cy="58" r="18"/><path d="M92 52 a9 9 0 0 1 10 -6" opacity=".5"/>`
  };

  window.FMIlus = function (nombre) {
    const d = D[nombre] || D.perfume1;
    return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><g ${A}>${d}</g></svg>`;
  };
  window.FMIlus.lista = Object.keys(D);
})();
