/*
 * Sound Mechanics – articulation diagrams
 * ---------------------------------------
 * Builds simplified SVG pictures of the mouth (side view) and the lips (front view)
 * from a few numbers: tongue height at the front/back, jaw opening, lip shape,
 * and whether air goes through the nose. These are teaching sketches, not medical
 * drawings – they show the IMPORTANT difference between sounds.
 */
(function (root) {
  // yF / yB: tongue top at the front / back (smaller = higher; the palate is at ~95)
  // jaw: 0 (closed) → 1 (wide open); lips: lip shape; p: lip protrusion (rounding)
  const PRESETS = {
    an:  { yF: 134, yB: 128, jaw: 1.0, lips: 'open',        p: 1, nasal: true,  checks: ['Lips: open and relaxed', 'Tongue: low and back', 'Air: mouth + nose'] },
    on:  { yF: 132, yB: 110, jaw: 0.4, lips: 'round',       p: 6, nasal: true,  checks: ['Lips: rounded, pushed forward', 'Tongue: pulled back', 'Air: mouth + nose'] },
    in:  { yF: 113, yB: 130, jaw: 0.6, lips: 'spread',      p: -2, nasal: true, checks: ['Lips: slightly spread', 'Tongue: forward', 'Air: mouth + nose'] },
    un:  { yF: 113, yB: 130, jaw: 0.6, lips: 'round-open',  p: 4, nasal: true,  checks: ['Lips: slightly rounded', 'Tongue: forward (like /ɛ̃/)', 'Air: mouth + nose'] },
    r:   { yF: 137, yB: 103, jaw: 0.35, lips: 'neutral',    p: 0, nasal: false, friction: true, tipDown: true, checks: ['Tongue tip: down, behind lower teeth', 'Back of tongue: raised to the uvula', 'Air: soft friction at the back'] },
    ou:  { yF: 134, yB: 104, jaw: 0.1, lips: 'tight-round', p: 9, nasal: false, checks: ['Lips: tightly rounded, forward', 'Tongue: high and back', 'Air: mouth only'] },
    eu:  { yF: 108, yB: 132, jaw: 0.3, lips: 'round',       p: 5, nasal: false, checks: ['Lips: rounded', 'Tongue: high and forward', 'Air: mouth only'] },
    ai:  { yF: 116, yB: 134, jaw: 0.55, lips: 'neutral',    p: 0, nasal: false, checks: ['Lips: relaxed', 'Tongue: forward, mid height', 'Air: mouth only'] },
    eau: { yF: 132, yB: 108, jaw: 0.3, lips: 'round',       p: 6, nasal: false, checks: ['Lips: small round "o"', 'Tongue: back, mid-high', 'Air: mouth only'] },
    a:   { yF: 138, yB: 132, jaw: 1.0, lips: 'open',        p: 0, nasal: false, checks: [] }
  };

  function side(cfg, uid) {
    const o = Math.round(cfg.jaw * 16);       // jaw opening offset
    const p = cfg.p || 0;                      // lip protrusion
    const tipY = cfg.tipDown ? 128 + o : Math.min(cfg.yF + 8, 128 + o);
    const tipX = 78;
    const velum = cfg.nasal
      ? 'M165 95 Q186 104 190 124'            // lowered: nose passage open
      : 'M165 95 Q194 92 214 90';             // raised: touches the back wall, nose closed
    const uvula = cfg.nasal ? '<circle cx="190" cy="127" r="3.5" class="d-uvula"/>' : '<circle cx="208" cy="96" r="3.5" class="d-uvula"/>';
    const tongue = `M${tipX} ${tipY} C${tipX + 10} ${tipY - 8} 92 ${cfg.yF} 110 ${cfg.yF} C130 ${cfg.yF} 150 ${cfg.yB} 168 ${cfg.yB} C190 ${cfg.yB} 203 ${cfg.yB + 22} 205 162 L207 206 C160 200 112 194 ${tipX + 8} ${tipY + 16} Z`;
    const mouthY = 118 + o / 2;
    const oral = `M204 190 C204 150 ${180} ${Math.min(cfg.yB, cfg.yF) - 2} 140 ${Math.round((Math.min(cfg.yF, cfg.yB) + 95) / 2)} S80 ${mouthY} 26 ${mouthY}`;
    const nasalPath = 'M204 190 C206 150 209 118 205 100 C200 82 185 76 160 76 L80 78 C62 80 52 86 34 90';
    const friction = cfg.friction
      ? `<path class="d-friction" d="M178 ${cfg.yB - 1} q4 -4 8 0 t8 0 t8 0"/><text x="176" y="${cfg.yB + 18}" class="d-label d-label-strong">friction</text>`
      : '';
    return `
<svg viewBox="0 0 250 215" class="sm-diagram" role="img" aria-labelledby="${uid}-t">
  <title id="${uid}-t">Side view of the mouth</title>
  <defs>
    <marker id="${uid}-ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="d-arrowhead"/></marker>
  </defs>
  <!-- head -->
  <path class="d-head" d="M100 0 C84 18 74 38 72 56 C64 64 50 74 40 86 C37 90 41 94 52 95 L60 97 L66 104 L66 150 ${66 - p} ${150 + o} C62 ${166 + o} 66 ${186 + o} 100 ${194 + o / 2} C130 200 150 206 160 215 L250 215 L250 0 Z"/>
  <!-- nasal cavity -->
  <path class="d-nasal ${cfg.nasal ? 'on' : ''}" d="M58 90 C62 72 90 66 150 64 C190 63 210 68 216 82 L216 92 L166 93 C130 92 95 92 72 104 Z"/>
  <!-- back wall of the throat -->
  <path class="d-wall" d="M216 60 L216 215"/>
  <!-- palate -->
  <path class="d-palate" d="M70 108 Q88 95 120 94 L165 95"/>
  <path class="d-velum" d="${velum}"/>
  ${uvula}
  <!-- teeth -->
  <rect x="66" y="104" width="7" height="11" rx="2" class="d-teeth"/>
  <rect x="67" y="${124 + o}" width="7" height="11" rx="2" class="d-teeth"/>
  <!-- tongue -->
  <path class="d-tongue" d="${tongue}"/>
  <!-- lips -->
  <path class="d-lip" d="M60 98 C52 100 ${48 - p} 106 ${50 - p} 113 C56 116 62 116 68 114 L68 104 Z"/>
  <path class="d-lip" d="M68 ${121 + o} C60 ${120 + o} ${48 - p} ${123 + o} ${50 - p} ${130 + o} C53 ${139 + o} 60 ${143 + o} 68 ${146 + o} Z"/>
  <!-- airflow -->
  <path class="d-air d-air-oral" d="${oral}" marker-end="url(#${uid}-ar)"/>
  ${cfg.nasal ? `<path class="d-air d-air-nasal" d="${nasalPath}" marker-end="url(#${uid}-ar)"/>` : ''}
  ${friction}
  <!-- labels -->
  <text x="112" y="58" class="d-label">nasal cavity</text>
  <text x="110" y="${cfg.yF + 32}" class="d-label">tongue</text>
  <path class="d-leader" d="M150 ${cfg.nasal ? 86 : 86} L${cfg.nasal ? 182 : 188} ${cfg.nasal ? 106 : 93}"/>
  <text x="104" y="89" class="d-label">${cfg.nasal ? 'soft palate DOWN' : 'soft palate UP'}</text>
  <text x="4" y="${mouthY - 8}" class="d-label">lips</text>
  ${cfg.friction ? '<text x="222" y="100" class="d-label d-label-strong">uvula</text>' : ''}
</svg>`;
  }

  const LIP_SHAPES = {
    'open':        { rx: 24, ry: 15, mouth: [20, 11] },
    'round':       { rx: 13, ry: 12, mouth: [7, 7] },
    'tight-round': { rx: 11, ry: 11, mouth: [4, 4] },
    'round-open':  { rx: 15, ry: 12, mouth: [9, 8] },
    'spread':      { rx: 28, ry: 8,  mouth: [24, 4] },
    'neutral':     { rx: 22, ry: 10, mouth: [17, 6] }
  };

  function lipsFront(shape) {
    const s = LIP_SHAPES[shape] || LIP_SHAPES.neutral;
    return `
<svg viewBox="0 0 80 46" class="sm-lips" role="img" aria-label="Lips, front view: ${shape.replace('-', ' ')}">
  <ellipse cx="40" cy="23" rx="${s.rx + 6}" ry="${s.ry + 4}" class="l-lip"/>
  <ellipse cx="40" cy="23" rx="${s.mouth[0]}" ry="${s.mouth[1]}" class="l-mouth"/>
</svg>`;
  }

  let counter = 0;
  /** Returns HTML for a diagram id (an, on, in, un, r, ou, oi, eu, ai, eau). */
  function render(id) {
    counter++;
    if (id === 'oi') {
      // /wa/ is a movement: rounded /w/ (like ou) → open /a/
      return `
<div class="sm-diagram-pair">
  <figure>${side(PRESETS.ou, 'dg' + counter + 'a')}<figcaption>1. start: lips round (w)</figcaption></figure>
  <div class="sm-diagram-arrow" aria-hidden="true">→</div>
  <figure>${side(PRESETS.a, 'dg' + counter + 'b')}<figcaption>2. open to "a"</figcaption></figure>
</div>
<div class="sm-lips-row">${lipsFront('tight-round')}<span>→</span>${lipsFront('open')}</div>
<ul class="sm-checks"><li>Lips: rounded → open</li><li>Tongue: back → low</li><li>Air: mouth only</li></ul>`;
    }
    const cfg = PRESETS[id];
    if (!cfg) return '';
    return `
<figure class="sm-diagram-single">${side(cfg, 'dg' + counter)}</figure>
<div class="sm-lips-row"><span class="sm-lips-label">Lips from the front</span>${lipsFront(cfg.lips)}</div>
<ul class="sm-checks">${cfg.checks.map((c) => `<li>${c}</li>`).join('')}</ul>`;
  }

  root.SM_diagrams = { render, PRESETS };
})(window);
