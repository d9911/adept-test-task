import { memo } from 'react';
import { BASE, FLOOR, hashOf, planBuilding } from './building.js';

const ROOF = 40;
const SKIN = ['#ffd9b8', '#e8b088', '#b97a50', '#7d4b30'];
const HAIR = ['#2b1c17', '#7a3b1d', '#e0a43a', '#c4452f', '#565a75'];

function Roof({ kind, x, width }) {
  const right = x + width;
  const middle = x + width / 2;
  if (kind === 0) return <path className="building__roof" d={`M${x - 6} ${ROOF}L${middle} 6L${right + 6} ${ROOF}Z`} />;
  if (kind === 1) return <path className="building__roof" d={`M${x + 8} ${ROOF}a${width / 2 - 8} 30 0 0 1 ${width - 16} 0ZM${middle - 1.5} 0h3v14h-3Z`} />;
  if (kind === 2) return <path className="building__roof" d={`M${x - 4} ${ROOF}v-8h${width + 8}v8ZM${x + 12} 32v-16h22v16ZM${x + 9} 16l14-9 14 9Z`} />;
  return <path className="building__roof" d={`M${x} ${ROOF}v-10h${width}v10ZM${x + 14} 30v-10h${width - 28}v10ZM${x + 28} 20v-9h${width - 56}v9Z`} />;
}

function Person({ x, y, seed }) {
  return (
    <g>
      <path d={`M${x + 1.5} ${y + 16}a5.5 5 0 0 1 11 0Z`} fill={`var(--wall-${(seed >>> 6) % 6})`} />
      <circle cx={x + 7} cy={y + 7.5} r="3.6" fill={SKIN[seed % 4]} />
      <path d={`M${x + 3.2} ${y + 7.4}a3.8 3.8 0 0 1 7.6 0q-3.8-2.4-7.6 0Z`} fill={HAIR[(seed >>> 3) % 5]} />
    </g>
  );
}

/** Windows are filled from the ground up, so a new employee lights the next window. */
export const Building = memo(function Building({ id, count, isOpen }) {
  const plan = planBuilding({ id, count });
  const x = 14;
  const viewWidth = plan.width + x * 2;
  const bottom = ROOF + plan.height;
  const windows = Array.from({ length: plan.columns * plan.floors }, (_, index) => ({
    x: x + 15 + (index % plan.columns) * 22,
    y: bottom - BASE - FLOOR * (Math.floor(index / plan.columns) + 1) + 5,
    isLit: index < plan.lit,
  }));

  return (
    <svg className="building" width={viewWidth} height={bottom} viewBox={`0 0 ${viewWidth} ${bottom}`} style={{ '--wall': `var(--wall-${plan.colour})`, '--awning': `var(--wall-${plan.awning === plan.colour ? (plan.awning + 2) % 6 : plan.awning})` }}>
      <Roof kind={plan.roof} x={x} width={plan.width} />
      <rect className="building__wall" x={x} y={ROOF} width={plan.width} height={plan.height} />
      <rect className="building__shade" x={x + plan.width - 9} y={ROOF} width="9" height={plan.height} />
      {windows.map((window, index) => (
        <g key={index}>
          <rect className={window.isLit ? 'building__window building__window--lit' : 'building__window'} x={window.x} y={window.y} width="14" height="16" rx="1.5" />
          {isOpen && window.isLit && <Person x={window.x} y={window.y} seed={hashOf(`${id}:${index}`)} />}
        </g>
      ))}
      <rect className="building__shop" x={x + 38} y={bottom - 30} width={plan.width - 48} height="22" rx="1.5" />
      <path className="building__awning" d={`M${x + 38} ${bottom - 38}h${plan.width - 48}l4 12h-${plan.width - 40}Z`} />
      <path className="building__door" d={`M${x + 11} ${bottom}v-25a9 9 0 0 1 18 0v25Z`} />
    </svg>
  );
});
