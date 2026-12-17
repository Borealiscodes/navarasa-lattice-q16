import { mkdirSync, writeFileSync } from 'node:fs';
import { renderMandalaSVG } from '../src/render-svg.js';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/avatar-512.svg', renderMandalaSVG({ mode: 'avatar', size: 512 }), 'utf8');
writeFileSync('dist/diagram-512.svg', renderMandalaSVG({ mode: 'diagram', size: 512 }), 'utf8');
console.log('Generated dist/avatar-512.svg and dist/diagram-512.svg');
