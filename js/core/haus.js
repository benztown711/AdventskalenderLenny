// Lebkuchenhaus der Sportvg Feuerbach (Kulisse hinter den Türchen). Nur Zeichnung, kein Vereinslogo.
export const HAUS_SVG = `<svg viewBox="0 0 440 620" xmlns="http://www.w3.org/2000/svg" focusable="false" preserveAspectRatio="xMidYMid meet" style="overflow:visible">
  <defs>
    <pattern id="haus-streifen" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="17" height="34" fill="#fff"/></pattern>
    <pattern id="haus-trikot" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="4.5" height="9" fill="#fff"/></pattern>
    <radialGradient id="haus-glut" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffc247"/></radialGradient>
  </defs>
  <path d="M-700 572 Q-300 540 0 566 Q80 546 160 560 T300 556 T440 562 Q700 538 1140 570 V680 H-700Z" fill="#c9dcf5"/>
  <path d="M-700 590 Q-300 566 0 584 Q90 562 170 576 T310 572 T440 580 Q700 560 1140 588 V680 H-700Z" fill="#eaf3ff"/>
  <rect x="318" y="84" width="34" height="110" fill="#8c3b2a"/><path d="M318 110h34M318 136h34M318 162h34M335 84v26M326 110v26M344 110v26M335 136v26M326 162v26M344 162v26" stroke="#c9694f" stroke-width="2" fill="none"/>
  <rect x="311" y="72" width="48" height="16" rx="8" fill="#fff"/>
  <g class="haus-rauch" fill="#fff"><circle cx="335" cy="56" r="8"/><circle cx="346" cy="36" r="10"/><circle cx="336" cy="12" r="12"/></g>
  <rect x="50" y="256" width="340" height="304" rx="5" fill="#b06a3b" stroke="#7a4524" stroke-width="3"/>
  <rect x="50" y="256" width="340" height="304" rx="5" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round" opacity=".9"/>
  <path d="M16 268 L220 68 L424 268Z" fill="#d7192d"/>
  <path d="M16 268 L220 68 L424 268Z" fill="url(#haus-streifen)"/>
  <path d="M16 268 L220 68 L424 268" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
  <g fill="#fff"><circle cx="31" cy="266" r="11"/><circle cx="53" cy="266" r="11"/><circle cx="75" cy="266" r="11"/><circle cx="97" cy="266" r="11"/><circle cx="119" cy="266" r="11"/><circle cx="141" cy="266" r="11"/><circle cx="163" cy="266" r="11"/><circle cx="185" cy="266" r="11"/><circle cx="207" cy="266" r="11"/><circle cx="229" cy="266" r="11"/><circle cx="251" cy="266" r="11"/><circle cx="273" cy="266" r="11"/><circle cx="295" cy="266" r="11"/><circle cx="317" cy="266" r="11"/><circle cx="339" cy="266" r="11"/><circle cx="361" cy="266" r="11"/><circle cx="383" cy="266" r="11"/><circle cx="405" cy="266" r="11"/></g>
  <rect x="66" y="290" width="308" height="112" rx="18" fill="#fff" stroke="#d7192d" stroke-width="5"/>
  <g font-family="'Baloo 2','Nunito','Trebuchet MS',system-ui,sans-serif" font-weight="800" font-size="52" fill="#d7192d" text-anchor="middle">
    <text x="220" y="340" textLength="218" lengthAdjust="spacingAndGlyphs">Sportvg</text>
    <text x="220" y="388" textLength="276" lengthAdjust="spacingAndGlyphs">Feuerbach</text>
  </g>
  <g stroke="#fff" stroke-width="5" fill="url(#haus-glut)"><rect x="80" y="430" width="62" height="62" rx="4"/><rect x="298" y="430" width="62" height="62" rx="4"/></g>
  <path d="M111 430v62M80 461h62M329 430v62M298 461h62" stroke="#fff" stroke-width="4"/>
  <path d="M188 562V506a32 32 0 0 1 64 0V562Z" fill="#5a3220" stroke="#fff" stroke-width="5"/>
  <circle cx="240" cy="536" r="4.5" fill="#ffd166"/>
  <g fill="none" stroke-linecap="round" stroke-width="9"><path d="M60 566V520a13 13 0 0 1 26 0" stroke="#fff"/><path d="M60 566V520a13 13 0 0 1 26 0" stroke="#d7192d" stroke-dasharray="6 7"/>
  <path d="M380 566V520a13 13 0 0 0-26 0" stroke="#fff"/><path d="M380 566V520a13 13 0 0 0-26 0" stroke="#d7192d" stroke-dasharray="6 7"/></g>
  <g transform="translate(414 0)" stroke="#b06a3b" stroke-width="8" stroke-linecap="round" fill="#b06a3b">
    <path d="M-14 528l-11 9M14 528l11 9M-7 562l-4 -3M7 562l4 -3" fill="none"/>
    <circle cx="0" cy="512" r="12" stroke="none"/>
    <rect x="-13" y="524" width="26" height="32" rx="6" fill="#d7192d" stroke="none"/><rect x="-13" y="524" width="26" height="32" rx="6" fill="url(#haus-trikot)" stroke="none"/>
    <path d="M-6 556v8M6 556v8" fill="none"/>
    <circle cx="-4" cy="510" r="1.9" fill="#fff" stroke="none"/><circle cx="4" cy="510" r="1.9" fill="#fff" stroke="none"/><path d="M-4.5 516q4.5 4.5 9 0" fill="none" stroke="#fff" stroke-width="2"/>
  </g>
  <g fill="#fff" stroke="#243a8a" stroke-width="2.5"><circle cx="150" cy="578" r="13"/><circle cx="296" cy="580" r="13"/></g>
  <g fill="#243a8a"><path d="M150 570l6 4.5-2.3 7h-7.4l-2.3-7z"/><path d="M296 572l6 4.5-2.3 7h-7.4l-2.3-7z"/></g>
</svg>`;
