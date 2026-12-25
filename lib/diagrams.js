const SVG_NS = 'http://www.w3.org/2000/svg';

export const SUPPORTED_DIAGRAM_TYPES = Object.freeze([
  'fraction-grid',
  'angle-figure',
  'shape-sequence',
  'cube-net',
  'symmetry-shape',
  'coordinate-grid'
]);

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    node.setAttribute(key, String(value));
  }
  if (text !== null) {
    node.textContent = String(text);
  }
  return node;
}

function drawFractionGrid(svg, spec) {
  const rows = Math.max(1, Number(spec.rows) || 1);
  const cols = Math.max(1, Number(spec.cols) || 1);
  const shaded = Math.max(0, Math.min(rows * cols, Number(spec.shaded) || 0));

  const padX = 50;
  const padY = 16;
  const totalW = 220;
  const totalH = 88;
  const cellW = totalW / cols;
  const cellH = totalH / rows;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const idx = r * cols + c;
      const isShaded = idx < shaded;
      svg.appendChild(svgEl('rect', {
        x: (padX + c * cellW).toFixed(2),
        y: (padY + r * cellH).toFixed(2),
        width: cellW.toFixed(2),
        height: cellH.toFixed(2),
        fill: isShaded ? 'var(--blue, #3558d6)' : 'var(--bg-cream, #f5f1e7)',
        'fill-opacity': isShaded ? '0.82' : '1',
        stroke: 'var(--ink, #1f2846)',
        'stroke-width': '1.6'
      }));
    }
  }
  svg.appendChild(svgEl('rect', {
    x: padX,
    y: padY,
    width: totalW,
    height: totalH,
    fill: 'none',
    stroke: 'var(--ink, #1f2846)',
    'stroke-width': '2.4',
    rx: '2'
  }));
}

function drawAngleFigure(svg, spec) {
  const labels = Array.isArray(spec.labels) ? spec.labels : [];
  const ink = 'var(--ink, #1f2846)';
  const accent = 'var(--blue, #3558d6)';
  const fillSoft = 'var(--bg-cream, #f5f1e7)';

  if (spec.kind === 'straight') {
    svg.appendChild(svgEl('line', { x1: 36, y1: 96, x2: 284, y2: 96, stroke: ink, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('line', { x1: 160, y1: 96, x2: 224, y2: 24, stroke: ink, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('path', { d: 'M 122 96 A 38 38 0 0 1 185 68', fill: 'none', stroke: accent, 'stroke-width': 2 }));
    svg.appendChild(svgEl('path', { d: 'M 185 68 A 38 38 0 0 1 198 96', fill: 'none', stroke: ink, 'stroke-dasharray': '3 3', 'stroke-width': 1.8 }));
    svg.appendChild(svgEl('circle', { cx: 160, cy: 96, r: 3.5, fill: ink }));
    svg.appendChild(svgEl('text', { x: 112, y: 66, fill: accent, 'font-size': 15, 'font-weight': 800, 'text-anchor': 'middle' }, labels[0] || '?'));
    svg.appendChild(svgEl('text', { x: 218, y: 80, fill: ink, 'font-size': 15, 'font-weight': 800, 'text-anchor': 'start' }, labels[1] || '?'));
    return;
  }

  if (spec.kind === 'right') {
    svg.appendChild(svgEl('line', { x1: 110, y1: 98, x2: 235, y2: 98, stroke: ink, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('line', { x1: 110, y1: 98, x2: 110, y2: 16, stroke: ink, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('line', { x1: 110, y1: 98, x2: 205, y2: 32, stroke: ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('path', { d: 'M 110 82 H 126 V 98', fill: 'none', stroke: ink, 'stroke-width': 1.8 }));
    svg.appendChild(svgEl('path', { d: 'M 110 56 A 42 42 0 0 1 144 74', fill: 'none', stroke: accent, 'stroke-width': 2 }));
    svg.appendChild(svgEl('text', { x: 135, y: 48, fill: accent, 'font-size': 14, 'font-weight': 800 }, labels[0] || '?'));
    svg.appendChild(svgEl('text', { x: 176, y: 82, fill: ink, 'font-size': 14, 'font-weight': 800 }, labels[1] || '?'));
    return;
  }

  // triangle
  svg.appendChild(svgEl('polygon', {
    points: '70,100 250,100 175,20',
    fill: fillSoft,
    stroke: ink,
    'stroke-width': 2.4,
    'stroke-linejoin': 'round'
  }));
  svg.appendChild(svgEl('text', { x: 98, y: 92, fill: ink, 'font-size': 14, 'font-weight': 800 }, labels[0] || '?'));
  svg.appendChild(svgEl('text', { x: 204, y: 92, fill: ink, 'font-size': 14, 'font-weight': 800 }, labels[1] || '?'));
  svg.appendChild(svgEl('text', { x: 172, y: 48, fill: accent, 'font-size': 15, 'font-weight': 800, 'text-anchor': 'middle' }, labels[2] || '?'));
}

function drawGlyph(svg, step, cx, cy) {
  const ink = 'var(--ink, #1f2846)';
  const accent = 'var(--blue, #3558d6)';
  const bg = 'var(--bg-surface, #ffffff)';
  const fillMode = step.fill || 'outline';
  const fill = fillMode === 'solid' ? accent : bg;
  const rotate = Number(step.rotate) || 0;

  const g = svgEl('g', { transform: `translate(${cx} ${cy}) rotate(${rotate})` });

  if (step.shape === 'arrow') {
    g.appendChild(svgEl('path', {
      d: 'M 0 -22 L 16 -2 H 6 V 20 H -6 V -2 H -16 Z',
      fill: fillMode === 'outline' ? bg : accent,
      stroke: ink,
      'stroke-width': 2,
      'stroke-linejoin': 'round'
    }));
  } else if (step.shape === 'triangle') {
    g.appendChild(svgEl('polygon', {
      points: '0,-20 19,15 -19,15',
      fill,
      stroke: ink,
      'stroke-width': 2,
      'stroke-linejoin': 'round'
    }));
    if (fillMode === 'half') {
      g.appendChild(svgEl('polygon', { points: '0,-20 0,15 -19,15', fill: accent }));
    }
  } else if (step.shape === 'diamond') {
    g.appendChild(svgEl('polygon', {
      points: '0,-20 18,0 0,20 -18,0',
      fill,
      stroke: ink,
      'stroke-width': 2,
      'stroke-linejoin': 'round'
    }));
    if (fillMode === 'half') {
      g.appendChild(svgEl('polygon', { points: '0,-20 0,20 -18,0', fill: accent }));
    }
  } else if (step.shape === 'circle') {
    g.appendChild(svgEl('circle', { r: 17, fill, stroke: ink, 'stroke-width': 2 }));
    if (fillMode === 'half') {
      g.appendChild(svgEl('path', { d: 'M 0 -17 A 17 17 0 0 0 0 17 Z', fill: accent }));
    }
  } else {
    // square default
    g.appendChild(svgEl('rect', { x: -16, y: -16, width: 32, height: 32, fill, stroke: ink, 'stroke-width': 2 }));
    if (fillMode === 'half') {
      g.appendChild(svgEl('rect', { x: -16, y: -16, width: 16, height: 32, fill: accent }));
    }
  }

  svg.appendChild(g);

  if (Number.isInteger(step.dots) && step.dots > 0) {
    const count = Math.min(4, step.dots);
    const startX = cx - ((count - 1) * 9) / 2;
    for (let i = 0; i < count; i += 1) {
      svg.appendChild(svgEl('circle', {
        cx: startX + i * 9,
        cy: cy + 28,
        r: 2.8,
        fill: ink
      }));
    }
  }
}

function drawShapeSequence(svg, spec) {
  const steps = Array.isArray(spec.steps) ? spec.steps.slice(0, 3) : [];
  const boxW = 64;
  const boxH = 82;
  const gap = 12;
  const startX = (320 - (4 * boxW + 3 * gap)) / 2;
  const y = 20;

  for (let i = 0; i < 4; i += 1) {
    const x = startX + i * (boxW + gap);
    const isMissing = i === 3;
    svg.appendChild(svgEl('rect', {
      x,
      y,
      width: boxW,
      height: boxH,
      rx: 8,
      fill: isMissing ? 'var(--bg-surface, #ffffff)' : 'var(--bg-cream, #f5f1e7)',
      stroke: isMissing ? 'var(--blue, #3558d6)' : 'var(--line, #cbd2e1)',
      'stroke-width': isMissing ? 2.2 : 1.5,
      'stroke-dasharray': isMissing ? '5 4' : null
    }));

    svg.appendChild(svgEl('text', {
      x: x + boxW / 2,
      y: y + 14,
      fill: 'var(--muted, #5a647a)',
      'font-size': 10,
      'font-weight': 800,
      'text-anchor': 'middle'
    }, isMissing ? '4' : String(i + 1)));

    if (isMissing) {
      svg.appendChild(svgEl('text', {
        x: x + boxW / 2,
        y: y + 52,
        fill: 'var(--blue, #3558d6)',
        'font-size': 28,
        'font-weight': 900,
        'text-anchor': 'middle'
      }, '?'));
    } else if (steps[i]) {
      drawGlyph(svg, steps[i], x + boxW / 2, y + 44);
    }
  }
}

function drawCubeNet(svg, spec) {
  const f = spec.faces || {};
  const size = 28;
  const ox = 118;
  const oy = 4;
  const cells = [
    { key: 'top', col: 1, row: 0 },
    { key: 'left', col: 0, row: 1 },
    { key: 'center', col: 1, row: 1 },
    { key: 'right', col: 2, row: 1 },
    { key: 'bottom', col: 1, row: 2 },
    { key: 'farBottom', col: 1, row: 3 }
  ];

  for (const cell of cells) {
    const x = ox + cell.col * size;
    const y = oy + cell.row * size;
    const isCenter = cell.key === 'center';
    svg.appendChild(svgEl('rect', {
      x,
      y,
      width: size,
      height: size,
      fill: isCenter ? 'var(--blue, #3558d6)' : 'var(--bg-cream, #f5f1e7)',
      'fill-opacity': isCenter ? '0.18' : '1',
      stroke: 'var(--ink, #1f2846)',
      'stroke-width': 1.8
    }));
    svg.appendChild(svgEl('text', {
      x: x + size / 2,
      y: y + size / 2 + 5,
      fill: 'var(--ink, #1f2846)',
      'font-size': 13,
      'font-weight': 800,
      'text-anchor': 'middle'
    }, f[cell.key] ?? ''));
  }
}

function drawSymmetryShape(svg, spec) {
  const ink = 'var(--ink, #1f2846)';
  const accent = 'var(--blue, #3558d6)';
  const fillSoft = 'var(--bg-cream, #f5f1e7)';

  if (spec.shape === 'isosceles-triangle') {
    svg.appendChild(svgEl('polygon', { points: '160,18 96,102 224,102', fill: fillSoft, stroke: ink, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  } else if (spec.shape === 'rectangle') {
    svg.appendChild(svgEl('rect', { x: 86, y: 28, width: 148, height: 64, fill: fillSoft, stroke: ink, 'stroke-width': 2.5 }));
  } else if (spec.shape === 'rhombus') {
    svg.appendChild(svgEl('polygon', { points: '160,14 226,60 160,106 94,60', fill: fillSoft, stroke: ink, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  } else if (spec.shape === 'arrow') {
    svg.appendChild(svgEl('path', { d: 'M 90 42 H 178 V 22 L 236 60 L 178 98 V 78 H 90 Z', fill: fillSoft, stroke: ink, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  } else if (spec.shape === 'letter-H') {
    svg.appendChild(svgEl('path', { d: 'M 116 18 H 138 V 50 H 182 V 18 H 204 V 102 H 182 V 70 H 138 V 102 H 116 Z', fill: fillSoft, stroke: ink, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
  } else {
    // regular-hexagon
    svg.appendChild(svgEl('polygon', {
      points: '160,14 202,37 202,83 160,106 118,83 118,37',
      fill: fillSoft,
      stroke: ink,
      'stroke-width': 2.5,
      'stroke-linejoin': 'round'
    }));
  }

  if (spec.showMirror) {
    svg.appendChild(svgEl('line', { x1: 160, y1: 6, x2: 160, y2: 114, stroke: accent, 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
  }
}

function drawCoordinateGrid(svg, spec) {
  const max = Math.max(2, Number(spec.max) || 6);
  const points = Array.isArray(spec.points) ? spec.points : [];
  const ink = 'var(--ink, #1f2846)';
  const accent = 'var(--blue, #3558d6)';
  const line = 'var(--line, #cbd2e1)';

  const ox = 106;
  const oy = 100;
  const size = 84;
  const step = size / max;

  for (let i = 0; i <= max; i += 1) {
    const gx = ox + i * step;
    const gy = oy - i * step;
    svg.appendChild(svgEl('line', { x1: gx, y1: oy, x2: gx, y2: oy - size, stroke: i === 0 ? ink : line, 'stroke-width': i === 0 ? 2 : 1 }));
    svg.appendChild(svgEl('line', { x1: ox, y1: gy, x2: ox + size, y2: gy, stroke: i === 0 ? ink : line, 'stroke-width': i === 0 ? 2 : 1 }));
    svg.appendChild(svgEl('text', { x: gx, y: oy + 14, fill: ink, 'font-size': 9.5, 'font-weight': 700, 'text-anchor': 'middle' }, i));
    if (i > 0) {
      svg.appendChild(svgEl('text', { x: ox - 10, y: gy + 3, fill: ink, 'font-size': 9.5, 'font-weight': 700, 'text-anchor': 'end' }, i));
    }
  }

  for (const pt of points) {
    const px = ox + pt.x * step;
    const py = oy - pt.y * step;
    svg.appendChild(svgEl('circle', { cx: px, cy: py, r: 4.2, fill: accent, stroke: 'var(--bg-surface, #ffffff)', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('text', {
      x: px + 7,
      y: py - 5,
      fill: accent,
      'font-size': 11,
      'font-weight': 900
    }, pt.label || ''));
  }
}

export function renderDiagram(spec) {
  if (!spec || typeof spec !== 'object' || !SUPPORTED_DIAGRAM_TYPES.includes(spec.type)) {
    return null;
  }

  const figure = document.createElement('figure');
  figure.className = 'question-diagram';

  const svg = svgEl('svg', {
    viewBox: '0 0 320 120',
    role: 'img',
    'aria-label': spec.alt || 'Question diagram'
  });
  svg.appendChild(svgEl('title', {}, spec.alt || 'Question diagram'));

  switch (spec.type) {
    case 'fraction-grid':
      drawFractionGrid(svg, spec);
      break;
    case 'angle-figure':
      drawAngleFigure(svg, spec);
      break;
    case 'shape-sequence':
      drawShapeSequence(svg, spec);
      break;
    case 'cube-net':
      drawCubeNet(svg, spec);
      break;
    case 'symmetry-shape':
      drawSymmetryShape(svg, spec);
      break;
    case 'coordinate-grid':
      drawCoordinateGrid(svg, spec);
      break;
    default:
      return null;
  }

  figure.appendChild(svg);
  return figure;
}
