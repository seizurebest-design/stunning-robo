/* ============================================================
   Clay-style component illustrations (inline SVG, no external assets)
   ============================================================ */

window.KITGHOR_ART = (() => {
  let uid = 0;
  const wrap = (body, extraDefs = '') => {
    const id = `clay${++uid}`;
    return `<svg viewBox="0 0 160 130" role="img" aria-hidden="true" class="clay-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E7E9F6"/></linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B3B70"/><stop offset="1" stop-color="#1C1C3A"/></linearGradient>
        <linearGradient id="${id}lime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7F65B"/><stop offset="1" stop-color="#95D913"/></linearGradient>
        <linearGradient id="${id}yel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFDA72"/><stop offset="1" stop-color="#F5AE12"/></linearGradient>
        <linearGradient id="${id}pur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B79BFF"/><stop offset="1" stop-color="#7C4DF0"/></linearGradient>
        <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#55557F" flood-opacity=".22"/></filter>
        ${extraDefs.replace(/§/g, '#' + id)}
      </defs>
      ${body.replace(/§/g, '#' + id)}
    </svg>`;
  };

  const header = (id, x, y, w, n = 12) => Array.from({ length: n }, (_, i) =>
    `<rect x="${x + i * (w / n)}" y="${y}" width="${(w / n) * 0.52}" height="6" rx="2" fill="#2A2A4F"/>`).join('');

  const ICONS = {
    arduino: () => wrap(`
      <ellipse cx="80" cy="114" rx="55" ry="9" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(-6 80 65)">
        <rect x="24" y="24" width="112" height="76" rx="14" fill="url(§b)"/>
        <rect x="28" y="28" width="104" height="68" rx="11" fill="none" stroke="#5C5C96" stroke-width="1.5" opacity=".6"/>
        <rect x="12" y="42" width="16" height="24" rx="4" fill="#C9CFE0"/>
        <rect x="14" y="46" width="11" height="16" rx="2" fill="#8B93AC"/>
        ${header('', 34, 26, 92, 13)}${header('', 34, 92, 92, 13)}
        <rect x="60" y="44" width="38" height="24" rx="6" fill="#16162D" stroke="#4D4D7C" stroke-width="1.2"/>
        <circle cx="68" cy="50" r="2" fill="#FFC22E"/>
        <rect x="110" y="44" width="14" height="14" rx="4" fill="#C7CFE0"/>
        <circle cx="117" cy="51" r="3" fill="#A6E61E"/>
        <circle cx="44" cy="62" r="4" fill="url(§lime)"/>
        <rect x="32" y="74" width="26" height="8" rx="4" fill="#55557F"/>
        <rect x="96" y="74" width="28" height="8" rx="4" fill="#55557F"/>
        <path d="M32 32h30" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".22"/>
      </g>`),

    driver: () => wrap(`
      <ellipse cx="80" cy="114" rx="52" ry="9" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(5 80 65)">
        <rect x="26" y="24" width="108" height="78" rx="14" fill="#2E7D8B"/>
        <rect x="30" y="28" width="100" height="70" rx="11" fill="#3A9AAA"/>
        <path d="M34 32h50" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        <rect x="54" y="38" width="48" height="34" rx="6" fill="#BCC4D6"/>
        <rect x="58" y="42" width="40" height="26" rx="4" fill="#D6DCE8"/>
        <path d="M62 46v18M70 46v18M78 46v18M86 46v18M94 46v18" stroke="#A2ACC2" stroke-width="2"/>
        <rect x="34" y="82" width="42" height="14" rx="4" fill="#1C1C3A"/>
        <circle cx="42" cy="89" r="3" fill="#A6E61E"/><circle cx="55" cy="89" r="3" fill="#FFC22E"/><circle cx="68" cy="89" r="3" fill="#55557F"/>
        <rect x="108" y="44" width="20" height="36" rx="5" fill="#1C1C3A"/>
        <circle cx="118" cy="54" r="3.5" fill="#C9CFE0"/><circle cx="118" cy="70" r="3.5" fill="#C9CFE0"/>
        <rect x="36" y="32" width="16" height="6" rx="3" fill="#A6E61E"/>
      </g>`),

    chassis: () => wrap(`
      <ellipse cx="80" cy="116" rx="58" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)">
        <rect x="24" y="46" width="112" height="46" rx="16" fill="#D4DCF2" stroke="#AEBBE0" stroke-width="2"/>
        <path d="M32 52h96" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        <rect x="52" y="34" width="56" height="30" rx="10" fill="#8B5CF6"/>
        <rect x="58" y="38" width="44" height="10" rx="5" fill="#fff" opacity=".22"/>
        <rect x="16" y="54" width="24" height="28" rx="8" fill="url(§yel)"/>
        <rect x="120" y="54" width="24" height="28" rx="8" fill="url(§yel)"/>
        <circle cx="28" cy="92" r="22" fill="#1C1C3A"/>
        <circle cx="28" cy="92" r="13" fill="#55557F"/>
        <circle cx="28" cy="92" r="6" fill="#C9CFE0"/>
        <circle cx="132" cy="92" r="22" fill="#1C1C3A"/>
        <circle cx="132" cy="92" r="13" fill="#55557F"/>
        <circle cx="132" cy="92" r="6" fill="#C9CFE0"/>
        <circle cx="80" cy="98" r="9" fill="#A6E61E"/>
        <circle cx="80" cy="98" r="4" fill="#fff" opacity=".5"/>
      </g>`),

    battery: () => wrap(`
      <ellipse cx="80" cy="114" rx="52" ry="9" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)">
        <rect x="22" y="40" width="116" height="58" rx="16" fill="#1C1C3A"/>
        <rect x="26" y="44" width="108" height="50" rx="13" fill="#2C2C55"/>
        ${[0,1,2,3].map(i => `
          <rect x="${30 + i * 26}" y="49" width="22" height="40" rx="8" fill="${i % 2 ? 'url(§yel)' : 'url(§lime)'}"/>
          <rect x="${33 + i * 26}" y="53" width="7" height="30" rx="4" fill="#fff" opacity=".38"/>
          <rect x="${38 + i * 26}" y="45" width="6" height="5" rx="2" fill="#D2D8E8"/>`).join('')}
        <path d="M138 68c14 0 14 18 6 24" fill="none" stroke="#55557F" stroke-width="4" stroke-linecap="round"/>
        <rect x="136" y="88" width="12" height="8" rx="3" fill="#1C1C3A"/>
        <circle cx="150" cy="92" r="3" fill="#C9CFE0"/>
        <path d="M30 48h100" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".18"/>
      </g>`),

    wires: () => wrap(`
      <ellipse cx="80" cy="114" rx="50" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" fill="none" stroke-width="7" stroke-linecap="round">
        <path d="M40 92 C38 48 74 44 88 30" stroke="#A6E61E"/>
        <path d="M56 96 C56 54 96 58 112 34" stroke="#8B5CF6"/>
        <path d="M74 98 C78 60 118 62 128 42" stroke="#FFC22E"/>
        <path d="M30 86 C28 52 54 38 66 26" stroke="#FF6B7A"/>
      </g>
      <g fill="#1C1C3A">
        <rect x="34" y="88" width="12" height="10" rx="3"/><rect x="50" y="92" width="12" height="10" rx="3"/>
        <rect x="68" y="94" width="12" height="10" rx="3"/><rect x="24" y="82" width="12" height="10" rx="3"/>
        <rect x="84" y="24" width="12" height="10" rx="3"/><rect x="106" y="28" width="12" height="10" rx="3"/>
        <rect x="124" y="36" width="12" height="10" rx="3"/><rect x="60" y="20" width="12" height="10" rx="3"/>
      </g>`),

    irsensor: () => wrap(`
      <ellipse cx="80" cy="114" rx="48" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(-5 80 65)">
        <rect x="46" y="20" width="68" height="90" rx="14" fill="#2E7D8B"/>
        <rect x="50" y="24" width="60" height="82" rx="11" fill="#3AA0AE"/>
        <path d="M54 28h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        <circle cx="66" cy="46" r="9" fill="#1C1C3A"/><circle cx="66" cy="46" r="4" fill="#55557F"/>
        <circle cx="94" cy="46" r="9" fill="#1C1C3A"/><circle cx="94" cy="46" r="4" fill="#55557F"/>
        <rect x="67" y="65" width="26" height="22" rx="5" fill="#1C1C3A"/>
        <circle cx="80" cy="76" r="5" fill="#C9CFE0"/>
        <path d="M72 76h16" stroke="#A6E61E" stroke-width="2"/>
        <circle cx="80" cy="96" r="4" fill="url(§lime)"/>
        ${header('', 56, 100, 48, 6)}
      </g>`),

    irarray: () => wrap(`
      <ellipse cx="80" cy="114" rx="58" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)">
        <rect x="16" y="42" width="128" height="48" rx="14" fill="#1C1C3A"/>
        <rect x="20" y="46" width="120" height="40" rx="11" fill="#2E2E5E"/>
        ${[0,1,2,3,4].map(i => `
          <circle cx="${36 + i * 22}" cy="62" r="6" fill="#111127"/><circle cx="${36 + i * 22}" cy="62" r="2.5" fill="#55557F"/>
          <circle cx="${36 + i * 22}" cy="78" r="3" fill="${i === 2 ? '#A6E61E' : '#FFC22E'}"/>`).join('')}
        <path d="M24 50h112" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".2"/>
      </g>`),

    color: () => wrap(`
      <ellipse cx="80" cy="114" rx="48" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)">
        <rect x="28" y="26" width="104" height="80" rx="14" fill="#2E7D8B"/>
        <rect x="32" y="30" width="96" height="72" rx="11" fill="#3AA0AE"/>
        <rect x="56" y="44" width="48" height="40" rx="9" fill="#1C1C3A"/>
        <circle cx="80" cy="64" r="13" fill="#D6DCE8"/>
        <circle cx="80" cy="64" r="7" fill="#A6E61E" opacity=".85"/>
        <circle cx="42" cy="42" r="5" fill="#fff"/><circle cx="118" cy="42" r="5" fill="#fff"/>
        <circle cx="42" cy="88" r="5" fill="#fff"/><circle cx="118" cy="88" r="5" fill="#fff"/>
      </g>`),

    ultrasonic: () => wrap(`
      <ellipse cx="80" cy="114" rx="52" ry="9" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(-4 80 65)">
        <rect x="18" y="28" width="124" height="74" rx="16" fill="#2E7D8B"/>
        <rect x="22" y="32" width="116" height="66" rx="13" fill="#3AA0AE"/>
        <path d="M28 36h104" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        <circle cx="54" cy="64" r="21" fill="#C9CFE0"/><circle cx="54" cy="64" r="16" fill="#E4E8F3"/><circle cx="54" cy="64" r="8" fill="#AEB8CE"/>
        <circle cx="106" cy="64" r="21" fill="#C9CFE0"/><circle cx="106" cy="64" r="16" fill="#E4E8F3"/><circle cx="106" cy="64" r="8" fill="#AEB8CE"/>
        <rect x="68" y="84" width="24" height="10" rx="4" fill="#1C1C3A"/>
        <circle cx="80" cy="89" r="2.5" fill="#FFC22E"/>
        ${header('', 38, 92, 84, 8)}
      </g>`),

    bluetooth: () => wrap(`
      <ellipse cx="80" cy="114" rx="48" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(6 80 65)">
        <rect x="34" y="30" width="88" height="66" rx="13" fill="#1C1C3A"/>
        <rect x="38" y="34" width="80" height="58" rx="10" fill="#2D5AA8"/>
        <path d="M42 38h60" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>
        <rect x="48" y="46" width="34" height="30" rx="6" fill="#16162D"/>
        <path d="M92 44v34" stroke="#C9CFE0" stroke-width="3" stroke-linecap="round"/>
        <circle cx="110" cy="48" r="4" fill="url(§lime)"/>
        <rect x="96" y="72" width="16" height="10" rx="3" fill="#1C1C3A"/>
      </g>
      <g fill="none" stroke="#8B5CF6" stroke-width="3" stroke-linecap="round" opacity=".85">
        <path d="M126 30a20 20 0 0 1 0 28"/><path d="M133 22a31 31 0 0 1 0 44"/>
      </g>`),

    phone: () => wrap(`
      <ellipse cx="80" cy="116" rx="38" ry="8" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)" transform="rotate(-8 80 65)">
        <rect x="48" y="14" width="64" height="100" rx="16" fill="#1C1C3A"/>
        <rect x="53" y="20" width="54" height="88" rx="12" fill="#EFEFFA"/>
        <rect x="68" y="24" width="24" height="4" rx="2" fill="#55557F"/>
        <rect x="60" y="36" width="40" height="26" rx="7" fill="url(§pur)"/>
        <path d="M80 42l6 7h-4v7h-4v-7h-4z" fill="#fff"/>
        <circle cx="80" cy="82" r="17" fill="#1C1C3A"/>
        <path d="M80 69v26M67 82h26" stroke="#A6E61E" stroke-width="4" stroke-linecap="round"/>
        <circle cx="80" cy="82" r="5" fill="#FFC22E"/>
        <circle cx="80" cy="104" r="3" fill="#55557F"/>
      </g>`),

    kit: () => wrap(`
      <ellipse cx="80" cy="114" rx="55" ry="9" fill="#C7CBDE" opacity=".5"/>
      <g filter="url(§s)">
        <rect x="22" y="42" width="116" height="64" rx="16" fill="url(§pur)"/>
        <rect x="22" y="42" width="116" height="22" rx="12" fill="#9E7BF8"/>
        <rect x="68" y="42" width="24" height="64" fill="#FFC22E"/>
        <path d="M72 42c0-14 16-14 16 0" fill="none" stroke="#1C1C3A" stroke-width="4"/>
        <circle cx="48" cy="78" r="8" fill="#A6E61E"/><circle cx="112" cy="78" r="8" fill="#A6E61E"/>
      </g>`)
  };

  function icon(name) {
    return ICONS[name] ? ICONS[name]() : ICONS.arduino();
  }

  return { icon, names: Object.keys(ICONS) };
})();
