import { decompress } from 'wawoff2';
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'fs';

// woff2 → ArrayBuffer → opentype.Font
const woff2Buffer = readFileSync('public/fonts/NotoSansJP-Bold.woff2');
const sfntBuffer = await decompress(woff2Buffer);
const arrayBuf = sfntBuffer.buffer.slice(sfntBuffer.byteOffset, sfntBuffer.byteOffset + sfntBuffer.byteLength);
const font = opentype.parse(arrayBuf);

// typeface.js JSON形式に変換
// 必要な文字だけ抽出: あんず。（および基本ラテン文字）
const chars = 'あんず。';
const glyphs = {};
const scale = (1000 / font.unitsPerEm);

for (const char of chars) {
  const glyph = font.charToGlyph(char);
  const path = glyph.getPath(0, 0, 1000);
  const cmds = path.commands.map(cmd => {
    if (cmd.type === 'M') return { type: 'M', x: cmd.x * scale, y: -cmd.y * scale };
    if (cmd.type === 'L') return { type: 'L', x: cmd.x * scale, y: -cmd.y * scale };
    if (cmd.type === 'C') return { type: 'C', x1: cmd.x1 * scale, y1: -cmd.y1 * scale, x2: cmd.x2 * scale, y2: -cmd.y2 * scale, x: cmd.x * scale, y: -cmd.y * scale };
    if (cmd.type === 'Q') return { type: 'Q', x1: cmd.x1 * scale, y1: -cmd.y1 * scale, x: cmd.x * scale, y: -cmd.y * scale };
    if (cmd.type === 'Z') return { type: 'Z' };
  });
  const unicode = char.codePointAt(0);
  glyphs[char] = {
    ha: Math.round(glyph.advanceWidth * scale),
    x_min: Math.round((glyph.xMin || 0) * scale),
    x_max: Math.round((glyph.xMax || 0) * scale),
    o: cmds.map(cmd => {
      if (!cmd) return '';
      if (cmd.type === 'M') return `m ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)} `;
      if (cmd.type === 'L') return `l ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)} `;
      if (cmd.type === 'C') return `b ${cmd.x1.toFixed(2)} ${cmd.y1.toFixed(2)} ${cmd.x2.toFixed(2)} ${cmd.y2.toFixed(2)} ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)} `;
      if (cmd.type === 'Q') return `q ${cmd.x1.toFixed(2)} ${cmd.y1.toFixed(2)} ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)} `;
      if (cmd.type === 'Z') return 'z ';
      return '';
    }).join('').trim(),
  };
}

// Three.js typeface format
const typefaceJson = {
  glyphs,
  familyName: font.names.fontFamily?.en || 'NotoSansJP',
  ascender: Math.round(font.ascender * scale),
  descender: Math.round(font.descender * scale),
  underlineThickness: 50,
  underlinePosition: -100,
  boundingBox: {
    yMin: Math.round((font.tables.head?.yMin || 0) * scale),
    xMin: Math.round((font.tables.head?.xMin || 0) * scale),
    yMax: Math.round((font.tables.head?.yMax || 0) * scale),
    xMax: Math.round((font.tables.head?.xMax || 0) * scale),
  },
  resolution: 1000,
  original_font_information: {},
};

writeFileSync('public/fonts/NotoSansJP-Bold.json', JSON.stringify(typefaceJson));
console.log('Done! Glyphs:', Object.keys(glyphs));
