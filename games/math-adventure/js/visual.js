(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureVisual = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const assetNames = { apple: '蘋果', pencil: '鉛筆', ball: '小球', cat: '貓咪', dog: '小狗', blocks: '積木', gift: '禮物盒' };
  const image = (asset, className = '') => `<img class="object-image ${className}" src="./assets/objects/${escape(asset)}.webp" alt="${escape(assetNames[asset] || '學習物件')}">`;
  const repeat = (asset, count, crossed = 0) => Array.from({ length: count }, (_, index) => `<span class="object-cell ${index >= count - crossed ? 'object-cell--removed' : ''}">${image(asset)}</span>`).join('');
  const clockSvg = (hour, className = 'clock', label = `${hour}點整`) => {
    const hourAngle = (Number(hour) % 12) * 30;
    return `<svg class="${className}" viewBox="0 0 200 200" role="img" aria-label="${escape(label)}"><circle cx="100" cy="100" r="88"/><g class="clock-numbers">${Array.from({ length: 12 }, (_, index) => { const angle = (index + 1) * Math.PI / 6; const x = 100 + 70 * Math.sin(angle); const y = 106 - 70 * Math.cos(angle); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}">${index + 1}</text>`; }).join('')}</g><line class="minute-hand" x1="100" y1="100" x2="100" y2="35"/><line class="hour-hand" x1="100" y1="100" x2="100" y2="55" transform="rotate(${hourAngle} 100 100)"/><circle class="clock-pin" cx="100" cy="100" r="7"/></svg>`;
  };

  const renderers = {
    'object-groups': (visual) => `<div class="object-equation">${visual.groups.map((group, index) => `${index ? `<span class="math-symbol">${escape(visual.operator || '')}</span>` : ''}<div class="object-group">${repeat(visual.asset, group.count)}</div>`).join('')}</div>`,
    'compare-groups': (visual) => `<div class="compare-groups"><div><b>A</b><div class="object-group">${repeat(visual.asset, visual.left)}</div></div><div><b>B</b><div class="object-group">${repeat(visual.asset, visual.right)}</div></div></div>`,
    'labeled-groups': (visual) => `<div class="compare-groups">${visual.counts.map((count, index) => `<div><b>${visual.labels[index]}</b><div class="object-group">${repeat(visual.asset, count)}</div></div>`).join('')}</div>`,
    'position-row': (visual) => `<div class="position-hint">從${visual.direction === 'right' ? '右' : '左'}邊開始數 ${visual.direction === 'right' ? '←' : '→'}</div><div class="position-row" role="img" aria-label="共有 ${visual.count} 個物品${visual.markedIndex >= 0 ? `，從左邊數第 ${visual.markedIndex + 1} 個有黃色圈圈` : ''}">${Array.from({ length: visual.count }, (_, index) => `<span class="object-cell ${index === visual.markedIndex ? 'object-cell--marked' : ''}">${image(visual.asset)}</span>`).join('')}</div>`,
    'number-line': (visual) => `<div class="number-cards">${visual.values.map((value) => `<span>${escape(value)}</span>`).join('<i>→</i>')}</div>`,
    'number-cards': (visual) => `<div class="number-cards">${visual.values.map((value) => `<span>${escape(value)}</span>`).join('')}</div>`,
    'length-bars': (visual) => `<div class="length-bars" role="img" aria-label="${visual.items.map((item) => `${item.id} 長度 ${item.length}`).join('，')}">${visual.items.map((item, index) => `<div><b>${escape(item.id)}</b><span style="width:${Number(item.length)}px;background:hsl(${195 + index * 55} 78% 57%)"></span></div>`).join('')}</div>`,
    'measurement-bars': (visual) => {
      const noun = visual.measure === 'height' ? '高度' : visual.measure === 'thickness' ? '厚度' : '長度';
      const max = Math.max(...visual.items.map((item) => Number(item.value)));
      return `<div class="measurement-bars measurement-bars--${escape(visual.measure)}${visual.sameStart ? ' measurement-bars--same-start' : ''}" role="img" aria-label="${visual.sameStart ? '共同起點，' : ''}${visual.items.map((item) => `${item.id} ${noun} ${item.value}`).join('，')}">${visual.items.map((item, index) => { const value = Number(item.value); const normalized = Math.round(50 + value / max * 120); const style = visual.measure === 'height' ? `height:${normalized}px` : visual.measure === 'thickness' ? `height:${Math.max(18, Math.round(value / 2))}px;width:150px` : `width:${normalized}px`; return `<div><b>${escape(item.id)}</b><span style="${style};background:hsl(${195 + index * 55} 78% 57%)"></span></div>`; }).join('')}</div>`;
    },
    'number-bond': (visual) => `<div class="number-bond" role="img" aria-label="${visual.missing === 'total' ? `未知總數，由 ${visual.left} 和 ${visual.right} 合成` : `總數 ${visual.total}，一部分 ${visual.left}，另一部分未知`}"><span class="bond-total">${visual.missing === 'total' ? '?' : visual.total}</span><svg viewBox="0 0 260 120" aria-hidden="true"><path d="M130 10 L65 108 M130 10 L195 108"/></svg><span class="bond-part bond-part--left">${visual.left}</span><span class="bond-part bond-part--right">${visual.missing === 'right' ? '?' : visual.right}</span></div>`,
    shape: (visual) => {
      const kinds = visual.shape === 'all' ? ['box', 'can', 'sphere'] : [visual.shape];
      const names = { box: '方盒', can: '圓罐', sphere: '球' };
      return `<div class="shape-row">${kinds.map((kind) => `<div><img src="./assets/objects/${kind === 'box' ? 'gift' : kind}.webp" alt="${names[kind]}"><span>${names[kind]}</span></div>`).join('')}</div>`;
    },
    'shape-set': (visual) => {
      const names = { box: '方盒', can: '圓罐', sphere: '球' };
      return `<div class="shape-row">${visual.shapes.map((kind, index) => `<div><b>${escape(visual.labels[index])}</b><img src="./assets/objects/${kind === 'box' ? 'gift' : kind}.webp" alt="${names[kind]}"></div>`).join('')}</div>`;
    },
    'equation-card': (visual) => `<div class="number-cards" role="img" aria-label="${visual.left} ${visual.operator === '+' ? '加' : '減'} ${visual.right}"><span>${visual.left}</span><i>${escape(visual.operator)}</i><span>${visual.right}</span><i>=</i><span>?</span></div>`,
    'subtraction-group': (visual) => `<div class="object-group object-group--large">${repeat(visual.asset, visual.total, visual.removed)}</div><p class="visual-note">劃掉 ${visual.removed} 個</p>`,
    clock: (visual) => clockSvg(visual.hour),
    'clock-anatomy': (visual) => `<div class="clock-anatomy ${visual.highlight === 'hour' ? 'clock-anatomy--hour' : 'clock-anatomy--minute'}">${clockSvg(visual.hour, 'clock', `${visual.highlight === 'hour' ? '時針' : '分針'}以亮色標示`)}</div>`,
    'clock-options': (visual) => `<div class="clock-options">${visual.hours.map((hour, index) => `<div><b>${escape(visual.labels[index])}</b>${clockSvg(hour, 'clock clock--option', `${visual.labels[index]} 時鐘，${hour}點整`)}</div>`).join('')}</div>`,
  };

  function render(visual) {
    const renderer = visual && renderers[visual.kind];
    return renderer ? renderer(visual) : '<div class="visual-empty">一起想一想！</div>';
  }
  return { renderers, render };
});
