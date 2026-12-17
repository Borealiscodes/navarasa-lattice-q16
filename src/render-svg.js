import { CONTROL_RINGS, computeLatticeCoordinates } from './mandala-core.js';

export function renderMandalaSVG({ mode = 'avatar', size = 512 } = {}) {
  const nodes = computeLatticeCoordinates(104);
  const half = size >> 1;
  const isAvatar = mode === 'avatar';

  const ringMarkup = CONTROL_RINGS.map((ring) => {
    const stroke = ring.id === 'DELTA' ? '#38BDF8' : ring.id === 'PHI' ? '#818CF8' : '#34D399';
    const dash = ring.id === 'PHI' ? 'stroke-dasharray="6 4"' : '';
    return `<circle cx="0" cy="0" r="${ring.radiusPx}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-opacity="0.75" ${dash} />`;
  }).join('\n    ');

  const spokeMarkup = nodes
    .filter((n) => n.octant !== null)
    .map(
      (n) =>
        `<line x1="0" y1="0" x2="${n.xPx}" y2="${n.yPx}" stroke="${n.color}" stroke-width="1.5" stroke-opacity="0.45" />`
    )
    .join('\n    ');

  const petalMarkup = nodes
    .filter((n) => n.octant !== null)
    .map((n) => {
      const labelBlock = isAvatar
        ? ''
        : `<text x="${n.xPx}" y="${n.yPx + 4}" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="11" font-weight="600">${n.label}</text>`;
      return `
    <g>
      <circle cx="${n.xPx}" cy="${n.yPx}" r="28" fill="${n.color}" fill-opacity="0.22" stroke="${n.color}" stroke-width="2" />
      <circle cx="${n.xPx}" cy="${n.yPx}" r="5" fill="${n.color}" />
      ${labelBlock}
    </g>`;
    })
    .join('\n');

  const centerNode = nodes.find((n) => n.id === 'SANTA');
  const centerLabel = isAvatar
    ? `<text x="0" y="6" text-anchor="middle" fill="#0F172A" font-family="system-ui, sans-serif" font-size="18" font-weight="700">Ω</text>`
    : `<text x="0" y="-2" text-anchor="middle" fill="#0F172A" font-family="system-ui, sans-serif" font-size="12" font-weight="700">${centerNode.label}</text>
       <text x="0" y="12" text-anchor="middle" fill="#1E293B" font-family="system-ui, sans-serif" font-size="10" font-weight="600">Ω CORE</text>`;

  const bannerMarkup = isAvatar
    ? ''
    : `<text x="0" y="-234" text-anchor="middle" fill="#E2E8F0" font-family="monospace" font-size="12" letter-spacing="1.5">NAVARASA-LATTICE-Q16 • 9D EQUILIBRIUM TOPOLOGY</text>
       <text x="0" y="242" text-anchor="middle" fill="#94A3B8" font-family="monospace" font-size="11">[Δ SALIENCE] • [Φ PHASE] • [Λ HOLONOMY] • [Ω ŚĀNTA]</text>`;

  return `<svg xmlns="http://w3.org" viewBox="${-half} ${-half} ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="9D Radial Navarasa Mandala">
  <defs>
    <radialGradient id="voidBg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1E1B4B" />
      <stop offset="70%" stop-color="#0F172A" />
      <stop offset="100%" stop-color="#020617" />
    </radialGradient>
  </defs>
  <rect x="${-half}" y="${-half}" width="${size}" height="${size}" fill="url(#voidBg)" />
  <g>
    ${ringMarkup}
    ${spokeMarkup}
    ${petalMarkup}
    <circle cx="0" cy="0" r="36" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2.5" />
    ${centerLabel}
    ${bannerMarkup}
  </g>
</svg>`;
}
