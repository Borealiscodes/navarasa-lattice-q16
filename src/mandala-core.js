export const Q16_ONE = 65536;
export const Q16_INV_SQRT2 = 46341; // round(65536 / sqrt(2))

// Exact 45-degree unit vectors in Q16.16 fixed-point integers (FP_OPS = 0)
const OCTANT_VECTORS_Q16 = [
  { dx: 0, dy: -Q16_ONE },              // 0°   (North)
  { dx: Q16_INV_SQRT2, dy: -Q16_INV_SQRT2 }, // 45°  (North-East)
  { dx: Q16_ONE, dy: 0 },               // 90°  (East)
  { dx: Q16_INV_SQRT2, dy: Q16_INV_SQRT2 },  // 135° (South-East)
  { dx: 0, dy: Q16_ONE },               // 180° (South)
  { dx: -Q16_INV_SQRT2, dy: Q16_INV_SQRT2 }, // 225° (South-West)
  { dx: -Q16_ONE, dy: 0 },              // 270° (West)
  { dx: -Q16_INV_SQRT2, dy: -Q16_INV_SQRT2 } // 315° (North-West)
];

export const CONTROL_RINGS = [
  { symbol: 'Λ', id: 'LAMBDA', name: 'Holonomy Regulation', radiusPx: 148 },
  { symbol: 'Φ', id: 'PHI', name: 'Phase Alignment', radiusPx: 184 },
  { symbol: 'Δ', id: 'DELTA', name: 'Perimeter Salience Guard', radiusPx: 220 }
];

export const NAVARASA_NODES = [
  { axis: 0, id: 'SANTA', label: 'Śānta', gloss: 'Equilibrium Core', color: '#FFFFFF', braille: '⠀', ratio:, octant: null },
  { axis: 1, id: 'SRNGARA', label: 'Śṛṅgāra', gloss: 'Aesthetic Grace', color: '#F472B6', braille: '⠁', ratio:, octant: 0 },
  { axis: 2, id: 'VIRA', label: 'Vīra', gloss: 'Heroic Resolve', color: '#FACC15', braille: '⠃', ratio:, octant: 1 },
  { axis: 3, id: 'RAUDRA', label: 'Raudra', gloss: 'Fierce Energy', color: '#EF4444', braille: '⠉', ratio:, octant: 2 },
  { axis: 4, id: 'ADBHUTA', label: 'Adbhuta', gloss: 'Wonder & Awe', color: '#6366F1', braille: '⠙', ratio:, octant: 3 },
  { axis: 5, id: 'BIBHATSA', label: 'Bībhatsa', gloss: 'Aversion Boundary', color: '#22C55E', braille: '⠑', ratio:, octant: 4 },
  { axis: 6, id: 'BHAYA', label: 'Bhaya', gloss: 'Vigilant Caution', color: '#A855F7', braille: '⠋', ratio:, octant: 5 },
  { axis: 7, id: 'KARUNA', label: 'Karuṇā', gloss: 'Compassion', color: '#38BDF8', braille: '⠛', ratio:, octant: 6 },
  { axis: 8, id: 'HASYA', label: 'Hāsya', gloss: 'Joy & Levity', color: '#FDE047', braille: '⠓', ratio:, octant: 7 }
];

export function computeLatticeCoordinates(petalRadiusPx = 104) {
  return NAVARASA_NODES.map((node) => {
    if (node.octant === null) {
      return { ...node, xQ16: 0, yQ16: 0, xPx: 0, yPx: 0 };
    }
    const vec = OCTANT_VECTORS_Q16[node.octant];
    const xQ16 = vec.dx * petalRadiusPx;
    const yQ16 = vec.dy * petalRadiusPx;
    return {
      ...node,
      xQ16,
      yQ16,
      xPx: Math.round(xQ16 / Q16_ONE),
      yPx: Math.round(yQ16 / Q16_ONE)
    };
  });
}
