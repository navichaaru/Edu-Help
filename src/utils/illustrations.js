/**
 * Crisp, friendly, storybook-style inline SVG illustrations for edu-help.
 * All graphics are self-contained and render consistently across tablets and browsers.
 */

function wrap(inner, viewBox = "0 0 120 120") {
  return `<svg viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

const icons = {
  /* ---------------- Fruits & Food ---------------- */
  apple: wrap(`
    <path d="M60 36 C56 22, 42 24, 34 33 C20 48, 24 86, 43 99 C51 104, 57 101, 60 99 C63 101, 69 104, 77 99 C96 86, 100 48, 86 33 C78 24, 64 22, 60 36 Z" fill="#E8534F"/>
    <path d="M40 46 C36 56, 37 68, 42 75" stroke="#FF9B98" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 34 C60 24, 64 16, 70 13" stroke="#7A5230" stroke-width="6" stroke-linecap="round"/>
    <path d="M63 24 C74 14, 88 18, 86 30 C76 34, 67 31, 63 24 Z" fill="#4CAF6A"/>
  `),
  banana: wrap(`
    <path d="M24 78 C46 96, 86 84, 98 42 C100 34, 92 26, 86 32 C76 58, 52 72, 28 68 C20 67, 18 73, 24 78 Z" fill="#FFD13B" stroke="#E5A900" stroke-width="4" stroke-linejoin="round"/>
    <path d="M88 30 L94 22" stroke="#7A5230" stroke-width="6" stroke-linecap="round"/>
  `),
  orange: wrap(`
    <circle cx="60" cy="66" r="36" fill="#F78C2B"/>
    <circle cx="46" cy="54" r="6" fill="#FFC380" fill-opacity="0.65"/>
    <path d="M60 30 L60 18" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 26 C72 16, 86 20, 82 32 C72 34, 65 31, 60 26 Z" fill="#4CAF6A"/>
  `),
  grapes: wrap(`
    <path d="M60 26 C60 18, 65 14, 72 13" stroke="#7A5230" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 24 C46 18, 38 24, 42 33 C51 35, 58 31, 60 24 Z" fill="#52B788"/>
    <circle cx="44" cy="46" r="13" fill="#8B5CF6"/>
    <circle cx="60" cy="46" r="13" fill="#9D74F7"/>
    <circle cx="76" cy="46" r="13" fill="#8B5CF6"/>
    <circle cx="52" cy="65" r="13" fill="#7C4CE8"/>
    <circle cx="68" cy="65" r="13" fill="#8B5CF6"/>
    <circle cx="60" cy="84" r="13" fill="#7C4CE8"/>
  `),
  mango: wrap(`
    <path d="M68 26 C40 24, 24 52, 34 80 C42 98, 68 102, 82 86 C96 70, 94 28, 68 26 Z" fill="#FFA928"/>
    <path d="M44 46 C38 58, 40 72, 48 80" stroke="#FFE082" stroke-width="6" stroke-linecap="round"/>
    <path d="M68 26 C70 18, 76 14, 82 14" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M72 22 C84 14, 96 20, 92 30 C82 32, 76 28, 72 22 Z" fill="#4CAF6A"/>
  `),
  watermelon: wrap(`
    <path d="M16 44 A44 44 0 0 0 104 44 Z" fill="#3E9C67"/>
    <path d="M24 44 A36 36 0 0 0 96 44 Z" fill="#E8534F"/>
    <circle cx="44" cy="56" r="3.2" fill="#2F3542"/>
    <circle cx="60" cy="64" r="3.2" fill="#2F3542"/>
    <circle cx="76" cy="56" r="3.2" fill="#2F3542"/>
    <circle cx="52" cy="70" r="3" fill="#2F3542"/>
    <circle cx="68" cy="70" r="3" fill="#2F3542"/>
  `),
  berry: wrap(`
    <path d="M60 98 C34 80, 30 48, 42 38 C50 32, 70 32, 78 38 C90 48, 86 80, 60 98 Z" fill="#E84A5F"/>
    <path d="M44 36 L60 24 L76 36 L60 42 Z" fill="#4CAF6A"/>
    <circle cx="52" cy="56" r="2.5" fill="#FFE6A7"/>
    <circle cx="68" cy="56" r="2.5" fill="#FFE6A7"/>
    <circle cx="60" cy="72" r="2.5" fill="#FFE6A7"/>
  `),
  pineapple: wrap(`
    <path d="M60 14 L52 38 L68 38 Z" fill="#3E9C67"/>
    <path d="M42 22 L56 40 L44 44 Z" fill="#52B788"/>
    <path d="M78 22 L64 40 L76 44 Z" fill="#52B788"/>
    <ellipse cx="60" cy="72" rx="26" ry="32" fill="#F4B41A"/>
    <path d="M42 56 L78 86 M78 56 L42 86 M46 46 L74 72 M74 46 L46 72" stroke="#D98A00" stroke-width="3.5" stroke-linecap="round"/>
  `),

  /* ---------------- Vegetables ---------------- */
  carrot: wrap(`
    <path d="M60 16 L54 34 L66 34 Z M46 22 L56 36 M74 22 L64 36" stroke="#3E9C67" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 36 C40 30, 80 30, 80 36 L65 102 C63 108, 57 108, 55 102 Z" fill="#F77F2B"/>
    <line x1="48" y1="52" x2="64" y2="52" stroke="#D95D16" stroke-width="4" stroke-linecap="round"/>
    <line x1="52" y1="68" x2="66" y2="68" stroke="#D95D16" stroke-width="4" stroke-linecap="round"/>
  `),
  tomato: wrap(`
    <circle cx="60" cy="66" r="36" fill="#E64B45"/>
    <path d="M46 34 L60 22 L74 34 L60 40 Z" fill="#3E9C67"/>
    <path d="M42 54 C38 62, 40 72, 45 78" stroke="#FF9B98" stroke-width="5.5" stroke-linecap="round"/>
  `),
  potato: wrap(`
    <ellipse cx="60" cy="64" rx="38" ry="28" transform="rotate(-12 60 64)" fill="#D9A86C" stroke="#B88346" stroke-width="4"/>
    <circle cx="44" cy="58" r="3" fill="#9A6B32"/>
    <circle cx="72" cy="54" r="3" fill="#9A6B32"/>
    <circle cx="62" cy="74" r="3" fill="#9A6B32"/>
  `),
  broccoli: wrap(`
    <rect x="50" y="64" width="20" height="38" rx="8" fill="#6BBF59"/>
    <circle cx="42" cy="52" r="20" fill="#2E8B57"/>
    <circle cx="78" cy="52" r="20" fill="#2E8B57"/>
    <circle cx="60" cy="38" r="22" fill="#3E9C67"/>
  `),
  corn: wrap(`
    <ellipse cx="60" cy="56" rx="20" ry="38" fill="#FFD13B"/>
    <path d="M46 42 L74 42 M44 56 L76 56 M46 70 L74 70 M60 24 L60 88" stroke="#E59F00" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M36 62 C36 90, 52 104, 60 104 C52 88, 48 76, 36 62 Z" fill="#4CAF6A"/>
    <path d="M84 62 C84 90, 68 104, 60 104 C68 88, 72 76, 84 62 Z" fill="#3E9C67"/>
  `),
  pea: wrap(`
    <path d="M22 72 C34 40, 74 30, 98 44 C92 76, 54 90, 22 72 Z" fill="#4CAF6A" stroke="#2E7D47" stroke-width="4"/>
    <circle cx="44" cy="64" r="10" fill="#81E69C"/>
    <circle cx="64" cy="57" r="10" fill="#81E69C"/>
    <circle cx="82" cy="50" r="9" fill="#81E69C"/>
  `),
  onion: wrap(`
    <path d="M60 16 C56 28, 30 42, 30 70 C30 92, 44 102, 60 102 C76 102, 90 92, 90 70 C90 42, 64 28, 60 16 Z" fill="#B565A7"/>
    <path d="M60 26 C52 44, 48 74, 60 100 M60 26 C68 44, 72 74, 60 100" stroke="#D99ACE" stroke-width="4"/>
    <path d="M56 16 L60 8 L64 16" stroke="#4CAF6A" stroke-width="4.5" stroke-linecap="round"/>
  `),
  pumpkin: wrap(`
    <path d="M60 26 C60 18, 66 14, 70 16" stroke="#5C4033" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="42" cy="66" rx="22" ry="30" fill="#EB7B26"/>
    <ellipse cx="78" cy="66" rx="22" ry="30" fill="#EB7B26"/>
    <ellipse cx="60" cy="66" rx="22" ry="33" fill="#FF9234"/>
  `),

  /* ---------------- Animals ---------------- */
  cat: wrap(`
    <polygon points="28,50 34,20 54,38" fill="#F2A65A"/>
    <polygon points="92,50 86,20 66,38" fill="#F2A65A"/>
    <polygon points="34,44 37,28 48,39" fill="#FFCBD2"/>
    <polygon points="86,44 83,28 72,39" fill="#FFCBD2"/>
    <circle cx="60" cy="64" r="35" fill="#F6B56A"/>
    <circle cx="47" cy="59" r="5" fill="#2F3542"/>
    <circle cx="73" cy="59" r="5" fill="#2F3542"/>
    <polygon points="55,68 65,68 60,74" fill="#E86F7A"/>
    <path d="M52 77 Q60 84 68 77" stroke="#2F3542" stroke-width="3.5" stroke-linecap="round"/>
  `),
  dog: wrap(`
    <ellipse cx="26" cy="62" rx="14" ry="26" fill="#8C5A3C"/>
    <ellipse cx="94" cy="62" rx="14" ry="26" fill="#8C5A3C"/>
    <circle cx="60" cy="60" r="34" fill="#C68B59"/>
    <ellipse cx="60" cy="72" rx="16" ry="12" fill="#F3D5B5"/>
    <circle cx="48" cy="54" r="4.5" fill="#2F3542"/>
    <circle cx="72" cy="54" r="4.5" fill="#2F3542"/>
    <ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#2F3542"/>
    <path d="M54 78 Q60 83 66 78" stroke="#2F3542" stroke-width="3.5" stroke-linecap="round"/>
  `),
  elephant: wrap(`
    <ellipse cx="29" cy="56" rx="18" ry="25" fill="#9AA8C7"/>
    <ellipse cx="91" cy="56" rx="18" ry="25" fill="#9AA8C7"/>
    <ellipse cx="29" cy="58" rx="11" ry="16" fill="#F5C6CE"/>
    <ellipse cx="91" cy="58" rx="11" ry="16" fill="#F5C6CE"/>
    <circle cx="60" cy="56" r="29" fill="#AEBAD6"/>
    <path d="M60 64 C60 84, 62 96, 75 96 C82 96, 84 88, 78 85" stroke="#AEBAD6" stroke-width="14" stroke-linecap="round"/>
    <circle cx="48" cy="50" r="4.5" fill="#2F3542"/>
    <circle cx="72" cy="50" r="4.5" fill="#2F3542"/>
  `),
  lion: wrap(`
    <circle cx="60" cy="60" r="40" fill="#D97B29"/>
    <circle cx="34" cy="34" r="10" fill="#F2B84B"/>
    <circle cx="86" cy="34" r="10" fill="#F2B84B"/>
    <circle cx="60" cy="60" r="27" fill="#F7C96B"/>
    <circle cx="50" cy="55" r="4" fill="#2F3542"/>
    <circle cx="70" cy="55" r="4" fill="#2F3542"/>
    <polygon points="55,63 65,63 60,69" fill="#8C4A19"/>
    <path d="M52 74 Q60 80 68 74" stroke="#8C4A19" stroke-width="3.5" stroke-linecap="round"/>
  `),
  cow: wrap(`
    <ellipse cx="28" cy="44" rx="13" ry="8" transform="rotate(-20 28 44)" fill="#F8FAFC" stroke="#334155" stroke-width="3.5"/>
    <ellipse cx="92" cy="44" rx="13" ry="8" transform="rotate(20 92 44)" fill="#F8FAFC" stroke="#334155" stroke-width="3.5"/>
    <path d="M38 30 Q36 18 44 22 M82 30 Q84 18 76 22" stroke="#D9A86C" stroke-width="6" stroke-linecap="round"/>
    <circle cx="60" cy="58" r="32" fill="#FFFFFF" stroke="#334155" stroke-width="4"/>
    <circle cx="46" cy="44" r="10" fill="#334155"/>
    <ellipse cx="60" cy="76" rx="22" ry="14" fill="#FBB1C8"/>
    <circle cx="48" cy="56" r="4" fill="#1E293B"/>
    <circle cx="72" cy="56" r="4" fill="#1E293B"/>
    <circle cx="53" cy="75" r="3" fill="#8C3B59"/>
    <circle cx="67" cy="75" r="3" fill="#8C3B59"/>
  `),
  monkey: wrap(`
    <circle cx="24" cy="58" r="12" fill="#8C5A3C"/>
    <circle cx="96" cy="58" r="12" fill="#8C5A3C"/>
    <circle cx="24" cy="58" r="6" fill="#F2C89B"/>
    <circle cx="96" cy="58" r="6" fill="#F2C89B"/>
    <circle cx="60" cy="58" r="34" fill="#8C5A3C"/>
    <circle cx="48" cy="52" r="14" fill="#F2C89B"/>
    <circle cx="72" cy="52" r="14" fill="#F2C89B"/>
    <ellipse cx="60" cy="72" rx="22" ry="16" fill="#F2C89B"/>
    <circle cx="48" cy="52" r="4" fill="#2F3542"/>
    <circle cx="72" cy="52" r="4" fill="#2F3542"/>
    <path d="M50 74 Q60 82 70 74" stroke="#5C3A21" stroke-width="3.5" stroke-linecap="round"/>
  `),
  pig: wrap(`
    <polygon points="28,44 26,22 46,32" fill="#F497B6"/>
    <polygon points="92,44 94,22 74,32" fill="#F497B6"/>
    <circle cx="60" cy="62" r="35" fill="#FBB1C8"/>
    <ellipse cx="60" cy="70" rx="16" ry="12" fill="#F48FB1"/>
    <circle cx="54" cy="70" r="3" fill="#8C3B59"/>
    <circle cx="66" cy="70" r="3" fill="#8C3B59"/>
    <circle cx="46" cy="54" r="4.5" fill="#2F3542"/>
    <circle cx="74" cy="54" r="4.5" fill="#2F3542"/>
  `),
  zebra: wrap(`
    <circle cx="60" cy="62" r="32" fill="#F8FAFC" stroke="#334155" stroke-width="4"/>
    <path d="M38 40 L48 52 M82 40 L72 52 M30 58 L44 62 M90 58 L76 62 M60 30 L60 44" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="76" rx="18" ry="12" fill="#CBD5E1"/>
    <circle cx="48" cy="56" r="4" fill="#1E293B"/>
    <circle cx="72" cy="56" r="4" fill="#1E293B"/>
  `),
  fish: wrap(`
    <polygon points="86,60 108,38 108,82" fill="#2A9D8F"/>
    <ellipse cx="55" cy="60" rx="36" ry="24" fill="#3CC4B3"/>
    <circle cx="36" cy="54" r="5" fill="#FFFFFF"/>
    <circle cx="35" cy="54" r="2.8" fill="#263238"/>
    <path d="M22 65 Q30 70 36 65" stroke="#1E6E64" stroke-width="3.5" stroke-linecap="round"/>
  `),
  whale: wrap(`
    <path d="M22 68 C22 42, 46 34, 68 42 C82 47, 88 58, 96 58 C100 50, 108 46, 108 54 C108 60, 102 64, 98 66 C106 70, 106 78, 96 76 C88 74, 84 82, 64 84 C38 86, 22 82, 22 68 Z" fill="#4A8FE7"/>
    <circle cx="40" cy="60" r="4" fill="#1E293B"/>
    <path d="M52 34 C50 22, 42 18, 38 22 M54 34 C56 22, 64 18, 68 22" stroke="#8ECAE6" stroke-width="4.5" stroke-linecap="round"/>
  `),

  /* ---------------- Birds ---------------- */
  duck: wrap(`
    <ellipse cx="64" cy="76" rx="34" ry="23" fill="#FFD13B"/>
    <circle cx="45" cy="46" r="20" fill="#FFD13B"/>
    <path d="M20 47 C16 42, 26 39, 32 45 C26 52, 18 52, 20 47 Z" fill="#F2852C"/>
    <circle cx="41" cy="42" r="4" fill="#2F3542"/>
    <path d="M24 98 Q42 92 60 98 Q78 104 96 98" stroke="#64B5F6" stroke-width="5" stroke-linecap="round"/>
  `),
  owl: wrap(`
    <ellipse cx="60" cy="66" rx="32" ry="36" fill="#8C6239"/>
    <ellipse cx="60" cy="76" rx="20" ry="20" fill="#E6C9A8"/>
    <circle cx="47" cy="50" r="13" fill="#FFFFFF"/>
    <circle cx="73" cy="50" r="13" fill="#FFFFFF"/>
    <circle cx="47" cy="50" r="6" fill="#2F3542"/>
    <circle cx="73" cy="50" r="6" fill="#2F3542"/>
    <polygon points="55,60 65,60 60,69" fill="#F4A21A"/>
    <polygon points="34,34 42,20 48,36" fill="#8C6239"/>
    <polygon points="86,34 78,20 72,36" fill="#8C6239"/>
  `),
  parrot: wrap(`
    <ellipse cx="62" cy="64" rx="24" ry="34" fill="#3E9C67"/>
    <circle cx="56" cy="40" r="18" fill="#52B788"/>
    <path d="M38 40 C28 40, 26 52, 36 56 L42 46 Z" fill="#FFD13B"/>
    <circle cx="52" cy="38" r="4" fill="#1E293B"/>
    <path d="M62 56 C78 58, 86 74, 72 88" fill="#E65F5C"/>
    <path d="M66 94 L76 110 M58 94 L62 110" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
  `),
  peacock: wrap(`
    <circle cx="60" cy="58" r="42" fill="#2A9D8F"/>
    <circle cx="34" cy="34" r="7" fill="#3B82C4" stroke="#FFD13B" stroke-width="3"/>
    <circle cx="60" cy="24" r="7" fill="#3B82C4" stroke="#FFD13B" stroke-width="3"/>
    <circle cx="86" cy="34" r="7" fill="#3B82C4" stroke="#FFD13B" stroke-width="3"/>
    <circle cx="26" cy="58" r="7" fill="#3B82C4" stroke="#FFD13B" stroke-width="3"/>
    <circle cx="94" cy="58" r="7" fill="#3B82C4" stroke="#FFD13B" stroke-width="3"/>
    <ellipse cx="60" cy="78" rx="16" ry="22" fill="#2563EB"/>
    <circle cx="60" cy="54" r="12" fill="#2563EB"/>
    <polygon points="56,58 64,58 60,65" fill="#FFD13B"/>
    <circle cx="56" cy="52" r="2.5" fill="#FFFFFF"/>
    <circle cx="64" cy="52" r="2.5" fill="#FFFFFF"/>
  `),
  penguin: wrap(`
    <ellipse cx="60" cy="64" rx="28" ry="38" fill="#2D3748"/>
    <ellipse cx="60" cy="70" rx="18" ry="28" fill="#FFFFFF"/>
    <circle cx="51" cy="48" r="4" fill="#1A202C"/>
    <circle cx="69" cy="48" r="4" fill="#1A202C"/>
    <polygon points="54,54 66,54 60,62" fill="#F78C2B"/>
    <ellipse cx="48" cy="100" rx="9" ry="5" fill="#F78C2B"/>
    <ellipse cx="72" cy="100" rx="9" ry="5" fill="#F78C2B"/>
  `),
  crow: wrap(`
    <ellipse cx="64" cy="72" rx="28" ry="20" fill="#374151"/>
    <circle cx="46" cy="48" r="16" fill="#374151"/>
    <polygon points="22,48 34,43 34,53" fill="#F59E0B"/>
    <circle cx="44" cy="46" r="3.5" fill="#FFFFFF"/>
    <circle cx="44" cy="46" r="1.8" fill="#111827"/>
    <path d="M56 90 L52 104 M70 90 L74 104" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
  `),
  chicken: wrap(`
    <path d="M44 26 C44 18, 54 18, 54 26 C58 20, 66 22, 64 30" fill="#E65F5C"/>
    <ellipse cx="64" cy="72" rx="28" ry="24" fill="#FFF7E6" stroke="#E5D3B3" stroke-width="4"/>
    <circle cx="48" cy="46" r="16" fill="#FFF7E6" stroke="#E5D3B3" stroke-width="4"/>
    <polygon points="26,48 36,43 36,53" fill="#F78C2B"/>
    <circle cx="46" cy="44" r="3.5" fill="#2F3542"/>
  `),
  swan: wrap(`
    <path d="M48 72 C48 44, 42 30, 52 24 C60 20, 66 28, 60 36" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="64" cy="76" rx="30" ry="20" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3.5"/>
    <polygon points="62,28 72,31 62,35" fill="#F78C2B"/>
    <circle cx="55" cy="28" r="2.5" fill="#1E293B"/>
    <path d="M22 96 Q42 90 60 96 Q78 102 98 96" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>
  `),

  /* ---------------- Vehicles ---------------- */
  car: wrap(`
    <path d="M24 62 L36 38 L84 38 L96 62 Z" fill="#E65F5C"/>
    <rect x="14" y="58" width="92" height="28" rx="12" fill="#E65F5C"/>
    <rect x="40" y="44" width="18" height="14" rx="3" fill="#DDF3FF"/>
    <rect x="64" y="44" width="18" height="14" rx="3" fill="#DDF3FF"/>
    <circle cx="36" cy="86" r="12" fill="#334155"/>
    <circle cx="36" cy="86" r="5" fill="#CBD5E1"/>
    <circle cx="84" cy="86" r="12" fill="#334155"/>
    <circle cx="84" cy="86" r="5" fill="#CBD5E1"/>
  `),
  bus: wrap(`
    <rect x="16" y="34" width="88" height="48" rx="10" fill="#F4C430"/>
    <rect x="24" y="44" width="18" height="16" rx="3" fill="#E0F2FE"/>
    <rect x="48" y="44" width="18" height="16" rx="3" fill="#E0F2FE"/>
    <rect x="72" y="44" width="22" height="16" rx="3" fill="#E0F2FE"/>
    <circle cx="34" cy="84" r="10" fill="#334155"/>
    <circle cx="84" cy="84" r="10" fill="#334155"/>
  `),
  train: wrap(`
    <rect x="22" y="40" width="44" height="42" rx="8" fill="#3B82C4"/>
    <rect x="64" y="54" width="36" height="28" rx="8" fill="#E65F5C"/>
    <rect x="74" y="32" width="12" height="22" rx="4" fill="#334155"/>
    <circle cx="84" cy="22" r="7" fill="#CBD5E1"/>
    <rect x="30" y="48" width="24" height="16" rx="4" fill="#E0F2FE"/>
    <circle cx="36" cy="86" r="10" fill="#334155"/>
    <circle cx="62" cy="86" r="10" fill="#334155"/>
    <circle cx="86" cy="86" r="10" fill="#334155"/>
  `),
  airplane: wrap(`
    <path d="M18 62 L52 54 L76 22 L88 26 L74 54 L98 52 L106 42 L110 46 L102 64 L74 68 L84 94 L72 96 L52 68 L22 72 Z" fill="#4DA8DA"/>
    <circle cx="40" cy="61" r="3.5" fill="#FFFFFF"/>
    <circle cx="52" cy="59" r="3.5" fill="#FFFFFF"/>
  `),
  boat: wrap(`
    <path d="M18 66 L102 66 L88 90 L32 90 Z" fill="#3B82C4"/>
    <rect x="36" y="44" width="46" height="22" rx="6" fill="#FFFFFF" stroke="#3B82C4" stroke-width="4"/>
    <rect x="52" y="28" width="14" height="16" rx="3" fill="#E65F5C"/>
    <path d="M14 98 Q36 92 60 98 Q84 104 106 98" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>
  `),
  firetruck: wrap(`
    <rect x="16" y="42" width="88" height="42" rx="10" fill="#DC2626"/>
    <rect x="76" y="50" width="22" height="16" rx="4" fill="#DBEAFE"/>
    <rect x="22" y="34" width="54" height="8" rx="4" fill="#E2E8F0"/>
    <circle cx="86" cy="38" r="5" fill="#FACC15"/>
    <circle cx="34" cy="86" r="10" fill="#1E293B"/>
    <circle cx="84" cy="86" r="10" fill="#1E293B"/>
  `),
  bicycle: wrap(`
    <circle cx="32" cy="78" r="18" stroke="#334155" stroke-width="6"/>
    <circle cx="88" cy="78" r="18" stroke="#334155" stroke-width="6"/>
    <path d="M32 78 L54 50 L82 50 L88 78 M54 50 L60 78 L32 78 M76 38 L88 38" stroke="#3E9C67" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="46" y1="48" x2="60" y2="48" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
  `),
  van: wrap(`
    <rect x="18" y="42" width="84" height="42" rx="12" fill="#3F9B8B"/>
    <rect x="28" y="50" width="22" height="16" rx="4" fill="#D8F3F0"/>
    <rect x="56" y="50" width="20" height="16" rx="4" fill="#D8F3F0"/>
    <path d="M82 50 L94 50 L96 66 L82 66 Z" fill="#D8F3F0"/>
    <circle cx="38" cy="86" r="11" fill="#364152"/>
    <circle cx="82" cy="86" r="11" fill="#364152"/>
  `),

  /* ---------------- Letters, Counting & Everyday Shape Examples ---------------- */
  ball: wrap(`
    <circle cx="60" cy="60" r="44" fill="#4A90E2"/>
    <path d="M22 46 C42 54, 78 54, 98 46" stroke="#FFE066" stroke-width="11" stroke-linecap="round"/>
    <path d="M24 76 C45 68, 75 68, 96 76" stroke="#FF7B72" stroke-width="11" stroke-linecap="round"/>
    <circle cx="44" cy="36" r="7" fill="#FFFFFF" fill-opacity="0.45"/>
  `),
  hat: wrap(`
    <ellipse cx="60" cy="82" rx="46" ry="13" fill="#E06D43"/>
    <path d="M32 80 C32 42, 42 30, 60 30 C78 30, 88 42, 88 80 Z" fill="#F2855B"/>
    <rect x="33" y="64" width="54" height="11" rx="5" fill="#FFD166"/>
  `),
  icecream: wrap(`
    <polygon points="40,62 80,62 60,108" fill="#E6A962"/>
    <circle cx="47" cy="52" r="16" fill="#FF9EBB"/>
    <circle cx="73" cy="52" r="16" fill="#FFE082"/>
    <circle cx="60" cy="36" r="17" fill="#FF7AA8"/>
    <circle cx="60" cy="18" r="6" fill="#E64B4B"/>
  `),
  juice: wrap(`
    <rect x="36" y="34" width="48" height="68" rx="10" fill="#FFE7B3" stroke="#E0A13B" stroke-width="4"/>
    <rect x="41" y="52" width="38" height="45" rx="6" fill="#FF9F1C"/>
    <path d="M68 34 L76 14 L88 18" stroke="#E65F5C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  `),
  kite: wrap(`
    <polygon points="60,14 94,50 60,86 26,50" fill="#4DA8DA"/>
    <polygon points="60,14 94,50 60,50" fill="#FF7B72"/>
    <polygon points="60,50 60,86 26,50" fill="#FFD166"/>
    <path d="M60 86 C56 98, 70 100, 66 112" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
  `),
  moon: wrap(`
    <path d="M78 24 C50 24, 30 44, 30 68 C30 90, 48 104, 72 100 C54 94, 48 76, 54 56 C59 40, 69 30, 78 24 Z" fill="#FFD166"/>
    <circle cx="88" cy="46" r="5" fill="#FFE8A3"/>
  `),
  nest: wrap(`
    <ellipse cx="47" cy="54" rx="11" ry="14" fill="#8ECAE6"/>
    <ellipse cx="73" cy="54" rx="11" ry="14" fill="#BDE0FE"/>
    <ellipse cx="60" cy="56" rx="11" ry="14" fill="#A2D2FF"/>
    <path d="M22 62 C22 86, 40 96, 60 96 C80 96, 98 86, 98 62 Z" fill="#A47148"/>
  `),
  queen: wrap(`
    <path d="M24 84 L32 36 L50 56 L60 30 L70 56 L88 36 L96 84 Z" fill="#F4C430"/>
    <rect x="24" y="80" width="72" height="12" rx="6" fill="#E0A800"/>
    <circle cx="60" cy="27" r="7" fill="#4DA8DA"/>
  `),
  rainbow: wrap(`
    <path d="M18 86 A42 42 0 0 1 102 86" stroke="#E8534F" stroke-width="10" stroke-linecap="round"/>
    <path d="M28 86 A32 32 0 0 1 92 86" stroke="#F79D2B" stroke-width="10" stroke-linecap="round"/>
    <path d="M38 86 A22 22 0 0 1 82 86" stroke="#FFD166" stroke-width="10" stroke-linecap="round"/>
    <path d="M48 86 A12 12 0 0 1 72 86" stroke="#4DA8DA" stroke-width="10" stroke-linecap="round"/>
  `),
  sun: wrap(`
    <g stroke="#F7A81B" stroke-width="7" stroke-linecap="round">
      <line x1="60" y1="12" x2="60" y2="24"/><line x1="60" y1="96" x2="60" y2="108"/>
      <line x1="12" y1="60" x2="24" y2="60"/><line x1="96" y1="60" x2="108" y2="60"/>
      <line x1="26" y1="26" x2="35" y2="35"/><line x1="85" y1="85" x2="94" y2="94"/>
      <line x1="94" y1="26" x2="85" y2="35"/><line x1="35" y1="85" x2="26" y2="94"/>
    </g>
    <circle cx="60" cy="60" r="28" fill="#FFD13B"/>
    <circle cx="51" cy="56" r="3.5" fill="#7A4E00"/><circle cx="69" cy="56" r="3.5" fill="#7A4E00"/>
    <path d="M52 67 Q60 73 68 67" stroke="#7A4E00" stroke-width="3.5" stroke-linecap="round"/>
  `),
  tree: wrap(`
    <rect x="51" y="72" width="18" height="34" rx="5" fill="#8C5A3C"/>
    <circle cx="42" cy="58" r="22" fill="#4CAF6A"/>
    <circle cx="78" cy="58" r="22" fill="#43A05F"/>
    <circle cx="60" cy="40" r="25" fill="#52B788"/>
  `),
  umbrella: wrap(`
    <path d="M20 62 C20 34, 40 22, 60 22 C80 22, 100 34, 100 62 Z" fill="#4A90D9"/>
    <path d="M40 62 C40 38, 50 22, 60 22 C70 22, 80 38, 80 62 Z" fill="#FF7B72"/>
    <path d="M60 62 L60 94 C60 102, 72 102, 72 94" stroke="#6D4C3D" stroke-width="6" stroke-linecap="round"/>
  `),
  xylophone: wrap(`
    <rect x="20" y="32" width="14" height="58" rx="6" fill="#E8534F"/>
    <rect x="38" y="36" width="14" height="50" rx="6" fill="#F79D2B"/>
    <rect x="56" y="40" width="14" height="42" rx="6" fill="#FFD166"/>
    <rect x="74" y="44" width="14" height="34" rx="6" fill="#52B788"/>
    <rect x="92" y="48" width="14" height="26" rx="6" fill="#4DA8DA"/>
  `),
  yarn: wrap(`
    <circle cx="60" cy="58" r="34" fill="#EC6B99"/>
    <path d="M32 46 Q60 34 88 50 M28 62 Q60 50 92 66 M36 78 Q62 70 84 80" stroke="#FFB3CE" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 88 C88 94, 98 88, 102 98" stroke="#EC6B99" stroke-width="6" stroke-linecap="round"/>
  `),
  star: wrap(`
    <path d="M60 14 L73 43 L105 46 L81 67 L88 98 L60 82 L32 98 L39 67 L15 46 L47 43 Z" fill="#FFC82C" stroke="#E59F00" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="51" cy="58" r="3.5" fill="#7A4E00"/><circle cx="69" cy="58" r="3.5" fill="#7A4E00"/>
    <path d="M53 68 Q60 73 67 68" stroke="#7A4E00" stroke-width="3.2" stroke-linecap="round"/>
  `),
  balloon: wrap(`
    <ellipse cx="60" cy="48" rx="28" ry="34" fill="#8B5CF6"/>
    <polygon points="55,81 65,81 60,88" fill="#7C4CE8"/>
    <path d="M60 88 C55 98, 66 104, 60 112" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
  `),
  flower: wrap(`
    <circle cx="60" cy="34" r="16" fill="#F472B6"/><circle cx="84" cy="52" r="16" fill="#F472B6"/>
    <circle cx="75" cy="80" r="16" fill="#F472B6"/><circle cx="45" cy="80" r="16" fill="#F472B6"/>
    <circle cx="36" cy="52" r="16" fill="#F472B6"/><circle cx="60" cy="60" r="17" fill="#FFD13B"/>
  `),
  leaf: wrap(`
    <path d="M26 90 C24 44, 56 22, 94 24 C94 64, 72 94, 26 90 Z" fill="#4CAF6A"/>
    <path d="M24 92 L82 36" stroke="#2D7A46" stroke-width="5" stroke-linecap="round"/>
  `),
  heart: wrap(`
    <path d="M60 98 C24 74, 18 46, 32 32 C43 21, 56 26, 60 36 C64 26, 77 21, 88 32 C102 46, 96 74, 60 98 Z" fill="#EC5B7E"/>
  `),
  block: wrap(`
    <rect x="24" y="24" width="72" height="72" rx="14" fill="#4A90E2"/>
    <rect x="34" y="34" width="52" height="52" rx="8" fill="#6BA8EE"/>
    <circle cx="60" cy="60" r="14" fill="#FFD166"/>
  `),
  clock: wrap(`
    <circle cx="60" cy="60" r="42" fill="#FFFFFF" stroke="#E65F5C" stroke-width="9"/>
    <line x1="60" y1="60" x2="60" y2="34" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="78" y2="66" stroke="#E65F5C" stroke-width="5" stroke-linecap="round"/>
  `),
  window: wrap(`
    <rect x="22" y="22" width="76" height="76" rx="10" fill="#B8E1FF" stroke="#3B82C4" stroke-width="8"/>
    <line x1="60" y1="22" x2="60" y2="98" stroke="#3B82C4" stroke-width="7"/>
    <line x1="22" y1="60" x2="98" y2="60" stroke="#3B82C4" stroke-width="7"/>
  `),
  gift: wrap(`
    <rect x="24" y="40" width="72" height="58" rx="8" fill="#4DA8DA"/>
    <rect x="53" y="40" width="14" height="58" fill="#FFD166"/>
    <rect x="24" y="62" width="72" height="14" fill="#FFD166"/>
    <path d="M60 40 C42 22, 34 36, 48 40 M60 40 C78 22, 86 36, 72 40" stroke="#E65F5C" stroke-width="7" stroke-linecap="round"/>
  `),
  cracker: wrap(`
    <rect x="24" y="24" width="72" height="72" rx="10" fill="#F2B866" stroke="#D99438" stroke-width="5"/>
    <circle cx="44" cy="44" r="4" fill="#B87624"/><circle cx="76" cy="44" r="4" fill="#B87624"/>
    <circle cx="60" cy="60" r="4" fill="#B87624"/>
    <circle cx="44" cy="76" r="4" fill="#B87624"/><circle cx="76" cy="76" r="4" fill="#B87624"/>
  `),
  pizza: wrap(`
    <polygon points="60,18 98,94 22,94" fill="#FFD166"/>
    <path d="M22 94 Q60 104 98 94" stroke="#D98A3C" stroke-width="12" stroke-linecap="round"/>
    <circle cx="56" cy="56" r="7" fill="#E65F5C"/><circle cx="72" cy="76" r="7" fill="#E65F5C"/>
  `),
  sailboat: wrap(`
    <polygon points="58,18 92,70 58,70" fill="#52B788"/>
    <polygon points="52,28 28,70 52,70" fill="#FFD166"/>
    <path d="M20 76 L100 76 L88 96 L32 96 Z" fill="#4A90E2"/>
  `),
  tent: wrap(`
    <polygon points="60,20 102,94 18,94" fill="#3E9C67"/>
    <polygon points="60,54 76,94 44,94" fill="#1E4D33"/>
  `),
  starfish: wrap(`
    <path d="M60 18 L72 44 L100 48 L79 68 L85 96 L60 82 L35 96 L41 68 L20 48 L48 44 Z" fill="#F2855B"/>
  `),
  wand: wrap(`
    <line x1="22" y1="98" x2="66" y2="54" stroke="#8B5CF6" stroke-width="9" stroke-linecap="round"/>
    <path d="M74 18 L81 35 L100 37 L86 49 L90 67 L74 58 L58 67 L62 49 L48 37 L67 35 Z" fill="#FFD13B"/>
  `),
  card: wrap(`
    <rect x="20" y="28" width="80" height="64" rx="10" fill="#FFFFFF" stroke="#E06390" stroke-width="5"/>
    <path d="M60 76 C44 64, 42 52, 48 46 C53 41, 58 44, 60 48 C62 44, 67 41, 72 46 C78 52, 76 64, 60 76 Z" fill="#EC5B7E"/>
  `),
  pillow: wrap(`
    <path d="M60 94 C28 74, 22 48, 34 36 C44 26, 56 32, 60 40 C64 32, 76 26, 86 36 C98 48, 92 74, 60 94 Z" fill="#F9A8D4" stroke="#E06390" stroke-width="5"/>
  `),
  book: wrap(`
    <rect x="26" y="22" width="68" height="76" rx="8" fill="#7C5CE0"/>
    <rect x="26" y="22" width="14" height="76" rx="4" fill="#5D3FD3"/>
    <rect x="48" y="38" width="34" height="12" rx="4" fill="#FFD166"/>
  `),
  door: wrap(`
    <rect x="34" y="18" width="52" height="86" rx="6" fill="#C68B59" stroke="#8C5A3C" stroke-width="5"/>
    <circle cx="74" cy="62" r="5" fill="#FFD166"/>
  `),
  egg: wrap(`
    <ellipse cx="60" cy="62" rx="28" ry="38" fill="#FFE8C2" stroke="#E5B97A" stroke-width="5"/>
  `),
  mirror: wrap(`
    <ellipse cx="60" cy="48" rx="24" ry="30" fill="#B8E1FF" stroke="#2A9D8F" stroke-width="7"/>
    <rect x="54" y="78" width="12" height="28" rx="6" fill="#2A9D8F"/>
  `),
  gem: wrap(`
    <polygon points="60,16 94,60 60,104 26,60" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
    <polygon points="60,28 80,60 60,92 40,60" fill="#BAE6FD"/>
  `),
  sign: wrap(`
    <polygon points="60,16 102,60 60,104 18,60" fill="#FACC15" stroke="#CA8A04" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="60" cy="60" r="10" fill="#334155"/>
  `),
  croissant: wrap(`
    <path d="M22 76 C26 42, 94 42, 98 76 C84 62, 36 62, 22 76 Z" fill="#E5A24C" stroke="#C67D28" stroke-width="4" stroke-linejoin="round"/>
  `),
  house: wrap(`
    <polygon points="60,18 100,52 90,98 30,98 20,52" fill="#4DA8DA"/>
    <rect x="50" y="66" width="20" height="32" rx="4" fill="#FFD166"/>
  `),
  badge: wrap(`
    <polygon points="60,16 98,44 84,96 36,96 22,44" fill="#F4C430" stroke="#D99400" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="60" cy="58" r="14" fill="#FFFFFF"/>
  `),
  honeycomb: wrap(`
    <polygon points="60,16 94,36 94,76 60,96 26,76 26,36" fill="#F5B800" stroke="#D98A00" stroke-width="5"/>
    <polygon points="60,34 78,44 78,66 60,76 42,66 42,44" fill="#FFE066"/>
  `),
  nut: wrap(`
    <polygon points="60,18 96,39 96,81 60,102 24,81 24,39" fill="#94A3B8" stroke="#475569" stroke-width="5"/>
    <circle cx="60" cy="60" r="16" fill="#FFFFFF" stroke="#475569" stroke-width="4"/>
  `),
  tile: wrap(`
    <polygon points="60,18 96,39 96,81 60,102 24,81 24,39" fill="#38BDF8" stroke="#0284C7" stroke-width="5"/>
    <polygon points="60,34 80,46 80,74 60,86 40,74 40,46" fill="#BAE6FD"/>
  `),

  /* ---------------- Colors (Paint Splashes) ---------------- */
  color_red: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#E84A4A"/>
    <circle cx="44" cy="48" r="7" fill="#FF9E9E" fill-opacity="0.7"/>
  `),
  color_blue: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#3B82D6"/>
    <circle cx="44" cy="48" r="7" fill="#A5D4FF" fill-opacity="0.7"/>
  `),
  color_yellow: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#F4C430"/>
    <circle cx="44" cy="48" r="7" fill="#FFF3B0" fill-opacity="0.8"/>
  `),
  color_green: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#3CA36B"/>
    <circle cx="44" cy="48" r="7" fill="#9EE6BD" fill-opacity="0.7"/>
  `),
  color_orange: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#F2852C"/>
    <circle cx="44" cy="48" r="7" fill="#FFD0A1" fill-opacity="0.75"/>
  `),
  color_purple: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#8A5CE6"/>
    <circle cx="44" cy="48" r="7" fill="#D5C2FF" fill-opacity="0.75"/>
  `),
  color_pink: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#EB6CA0"/>
    <circle cx="44" cy="48" r="7" fill="#FFC4DC" fill-opacity="0.75"/>
  `),
  color_brown: wrap(`
    <path d="M60 18 C78 18, 92 32, 92 48 C102 56, 102 74, 88 82 C84 96, 66 104, 52 96 C34 100, 18 86, 22 68 C14 52, 24 34, 40 32 C44 22, 52 18, 60 18 Z" fill="#8C5A3C"/>
    <circle cx="44" cy="48" r="7" fill="#D7B198" fill-opacity="0.7"/>
  `),

  /* ---------------- Body Parts ---------------- */
  eyes: wrap(`
    <ellipse cx="38" cy="60" rx="22" ry="18" fill="#FFFFFF" stroke="#334155" stroke-width="5"/>
    <ellipse cx="82" cy="60" rx="22" ry="18" fill="#FFFFFF" stroke="#334155" stroke-width="5"/>
    <circle cx="42" cy="60" r="9" fill="#3B82C4"/>
    <circle cx="86" cy="60" r="9" fill="#3B82C4"/>
    <circle cx="42" cy="60" r="4.5" fill="#1E293B"/>
    <circle cx="86" cy="60" r="4.5" fill="#1E293B"/>
    <circle cx="45" cy="57" r="2.2" fill="#FFFFFF"/>
    <circle cx="89" cy="57" r="2.2" fill="#FFFFFF"/>
  `),
  ears: wrap(`
    <path d="M62 22 C84 22, 94 42, 86 64 C80 80, 76 96, 60 98 C46 98, 40 86, 46 74" fill="#F6C59F" stroke="#C98A5B" stroke-width="6" stroke-linecap="round"/>
    <path d="M62 38 C74 38, 78 52, 70 64 C64 72, 58 72, 56 64" stroke="#C98A5B" stroke-width="5" stroke-linecap="round"/>
  `),
  nose: wrap(`
    <path d="M60 24 C60 44, 78 64, 78 78 C78 90, 68 94, 60 90 C52 94, 42 90, 42 78 C42 68, 48 58, 54 48" fill="#F6C59F" stroke="#C98A5B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="51" cy="81" r="4" fill="#C98A5B"/>
    <circle cx="69" cy="81" r="4" fill="#C98A5B"/>
  `),
  mouth: wrap(`
    <path d="M22 52 Q60 44 98 52 C94 86, 78 96, 60 96 C42 96, 26 86, 22 52 Z" fill="#E8534F" stroke="#B8322E" stroke-width="4"/>
    <path d="M32 54 Q60 50 88 54 L84 65 Q60 68 36 65 Z" fill="#FFFFFF"/>
    <ellipse cx="60" cy="84" rx="18" ry="8" fill="#FF9EB5"/>
  `),
  hand: wrap(`
    <path d="M38 102 L38 66 L26 52 C22 47, 29 40, 34 45 L44 56 L44 26 C44 19, 54 19, 54 26 L54 52 L58 20 C58 13, 68 13, 68 20 L68 52 L73 24 C73 17, 83 17, 83 24 L82 56 L88 34 C90 28, 99 31, 97 38 L88 74 C85 90, 74 102, 58 102 Z" fill="#F6C59F" stroke="#C98A5B" stroke-width="4" stroke-linejoin="round"/>
  `),
  foot: wrap(`
    <path d="M44 46 C44 30, 78 30, 82 50 C86 72, 74 96, 58 98 C44 100, 38 86, 42 70 Z" fill="#F6C59F" stroke="#C98A5B" stroke-width="4"/>
    <circle cx="44" cy="28" r="8" fill="#F6C59F" stroke="#C98A5B" stroke-width="3.5"/>
    <circle cx="58" cy="24" r="6.5" fill="#F6C59F" stroke="#C98A5B" stroke-width="3.5"/>
    <circle cx="70" cy="26" r="5.5" fill="#F6C59F" stroke="#C98A5B" stroke-width="3.5"/>
    <circle cx="80" cy="32" r="5" fill="#F6C59F" stroke="#C98A5B" stroke-width="3.5"/>
  `),
  head: wrap(`
    <circle cx="60" cy="64" r="36" fill="#F6C59F" stroke="#C98A5B" stroke-width="4"/>
    <path d="M26 56 C28 30, 46 22, 60 22 C76 22, 92 32, 94 56 C84 44, 70 40, 60 40 C48 40, 36 44, 26 56 Z" fill="#5C4033"/>
    <circle cx="47" cy="62" r="4.5" fill="#2F3542"/>
    <circle cx="73" cy="62" r="4.5" fill="#2F3542"/>
    <path d="M48 78 Q60 88 72 78" stroke="#C95A4B" stroke-width="4.5" stroke-linecap="round"/>
  `),

  /* ---------------- Weather & Nature ---------------- */
  cloud: wrap(`
    <path d="M32 86 H88 C99 86 106 78 106 68 C106 58 98 51 89 51 C86 35 72 24 56 24 C40 24 28 35 26 50 C18 52 14 60 14 68 C14 78 22 86 32 86 Z" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="5"/>
  `),
  rain: wrap(`
    <path d="M32 64 H88 C98 64 104 57 104 48 C104 40 97 34 89 34 C86 21 73 14 58 14 C44 14 33 23 30 35 C22 37 16 44 16 51 C16 58 23 64 32 64 Z" fill="#BAE6FD" stroke="#38BDF8" stroke-width="4.5"/>
    <line x1="38" y1="76" x2="32" y2="96" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="76" x2="54" y2="98" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
    <line x1="82" y1="76" x2="76" y2="96" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
  `),
  snow: wrap(`
    <g stroke="#38BDF8" stroke-width="7" stroke-linecap="round">
      <line x1="60" y1="16" x2="60" y2="104"/>
      <line x1="16" y1="60" x2="104" y2="60"/>
      <line x1="29" y1="29" x2="91" y2="91"/>
      <line x1="91" y1="29" x2="29" y2="91"/>
    </g>
    <circle cx="60" cy="60" r="12" fill="#E0F2FE" stroke="#38BDF8" stroke-width="5"/>
  `),

  /* ---------------- Food & Snacks ---------------- */
  milk: wrap(`
    <path d="M36 44 L48 22 H72 L84 44 V98 C84 102 80 104 76 104 H44 C40 104 36 102 36 98 Z" fill="#FFFFFF" stroke="#60A5FA" stroke-width="5" stroke-linejoin="round"/>
    <rect x="38" y="54" width="44" height="24" fill="#DBEAFE"/>
    <circle cx="60" cy="66" r="7" fill="#3B82C4"/>
  `),
  bread: wrap(`
    <path d="M24 54 C18 32, 36 22, 60 22 C84 22, 102 32, 96 54 L92 96 C92 100 88 102 84 102 H36 C32 102 28 100 28 96 Z" fill="#F4C983" stroke="#C68B59" stroke-width="6" stroke-linejoin="round"/>
    <rect x="38" y="46" width="44" height="46" rx="6" fill="#FFF3D6"/>
  `),
  cheese: wrap(`
    <path d="M18 76 L62 28 L104 62 L104 92 L18 92 Z" fill="#FFD13B" stroke="#E59F00" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="46" cy="76" r="7" fill="#E59F00"/>
    <circle cx="76" cy="74" r="9" fill="#E59F00"/>
    <circle cx="66" cy="54" r="5" fill="#E59F00"/>
  `),
  cake: wrap(`
    <rect x="24" y="54" width="72" height="44" rx="10" fill="#FDE68A" stroke="#D99438" stroke-width="4"/>
    <path d="M24 62 Q36 74 48 62 Q60 74 72 62 Q84 74 96 62 V54 H24 Z" fill="#F472B6"/>
    <rect x="56" y="28" width="8" height="26" rx="3" fill="#60A5FA"/>
    <path d="M60 12 C66 20, 66 28, 60 28 C54 28, 54 20, 60 12 Z" fill="#F97316"/>
  `),
  cookie: wrap(`
    <circle cx="60" cy="60" r="40" fill="#D99B58" stroke="#A86E34" stroke-width="5"/>
    <circle cx="44" cy="46" r="6" fill="#5C3A21"/>
    <circle cx="74" cy="44" r="5.5" fill="#5C3A21"/>
    <circle cx="60" cy="64" r="6.5" fill="#5C3A21"/>
    <circle cx="42" cy="74" r="5" fill="#5C3A21"/>
    <circle cx="78" cy="74" r="6" fill="#5C3A21"/>
  `),
  bowl: wrap(`
    <path d="M28 54 C30 34, 46 28, 60 28 C74 28, 90 34, 92 54 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
    <path d="M18 54 H102 C100 84, 84 96, 60 96 C36 96, 20 84, 18 54 Z" fill="#E65F5C"/>
    <rect x="44" y="94" width="32" height="8" rx="4" fill="#B8322E"/>
  `)
};

export function getShape(shapeId, color, outlineOnly = false) {
  const fill = outlineOnly ? "none" : color;
  const stroke = outlineOnly ? color : color;
  const dash = outlineOnly ? 'stroke-dasharray="8 6" stroke-width="6"' : "";

  switch (shapeId) {
    case "circle":
      return wrap(`<circle cx="60" cy="60" r="44" fill="${fill}" stroke="${stroke}" ${dash}/>`);
    case "square":
      return wrap(`<rect x="18" y="18" width="84" height="84" rx="10" fill="${fill}" stroke="${stroke}" ${dash}/>`);
    case "triangle":
      return wrap(`<polygon points="60,16 104,98 16,98" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="8"'}/>`);
    case "star":
      return wrap(`<path d="M60 12 L73 42 L106 46 L81 67 L89 100 L60 83 L31 100 L39 67 L14 46 L47 42 Z" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="5"'}/>`);
    case "heart":
      return wrap(`<path d="M60 102 C22 76, 14 46, 30 30 C42 18, 56 24, 60 35 C64 24, 78 18, 90 30 C106 46, 98 76, 60 102 Z" fill="${fill}" stroke="${stroke}" ${dash}/>`);
    case "rectangle":
      return wrap(`<rect x="10" y="28" width="100" height="64" rx="10" fill="${fill}" stroke="${stroke}" ${dash}/>`);
    case "oval":
      return wrap(`<ellipse cx="60" cy="60" rx="34" ry="46" fill="${fill}" stroke="${stroke}" ${dash}/>`);
    case "diamond":
      return wrap(`<polygon points="60,14 98,60 60,106 22,60" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="6"'}/>`);
    case "crescent":
      return wrap(`<path d="M82 22 C48 20, 24 44, 24 68 C24 94, 48 106, 80 98 C58 94, 50 74, 56 54 C61 38, 72 28, 82 22 Z" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${dash}/>`);
    case "pentagon":
      return wrap(`<polygon points="60,14 104,46 88,100 32,100 16,46" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="6"'}/>`);
    case "hexagon":
      return wrap(`<polygon points="60,14 100,37 100,83 60,106 20,83 20,37" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="6"'}/>`);
    case "semicircle":
      return wrap(`<path d="M14 82 A46 46 0 0 1 106 82 Z" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" ${outlineOnly ? dash : 'stroke-width="6"'}/>`);
    default:
      return wrap(`<circle cx="60" cy="60" r="44" fill="${fill}" stroke="${stroke}" ${dash}/>`);
  }
}

export function getIcon(name) {
  return icons[name] || icons.star;
}
