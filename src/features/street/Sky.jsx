import './sky.css';

// Round puffs on a flat base. The shade is a softer wave inside the same outline, so it never sticks out.
const CLOUDS = {
  big: {
    size: [240, 112],
    puffs: [[44, 78, 30], [84, 52, 38], [134, 42, 40], [178, 62, 32], [206, 84, 24]],
    base: [14, 74, 216, 34],
    shade: 'M0 92q22-16 46-4 22 12 48-3 26-15 54 0 24 12 46-1 22-12 46 2v40H0Z',
  },
  small: {
    size: [140, 70],
    puffs: [[28, 48, 19], [58, 31, 26], [92, 38, 22], [116, 51, 16]],
    base: [9, 45, 123, 22],
    shade: 'M0 57q16-11 34-2 18 8 36-1 18-9 36 0 16 7 34-2v30H0Z',
  },
};

function Cloud({ kind, place }) {
  const { size, puffs, base, shade } = CLOUDS[kind];
  const [x, y, width, height] = base;
  const id = `cloud-${place}`;
  return (
    <svg className={`cloud cloud--${place}`} viewBox={`0 0 ${size[0]} ${size[1]}`}>
      <clipPath id={id}>
        {puffs.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
        <rect x={x} y={y} width={width} height={height} rx={height / 2} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect className="cloud__light" width={size[0]} height={size[1]} />
        <path className="cloud__shade" d={shade} />
      </g>
    </svg>
  );
}

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__orb" />
      <Cloud kind="small" place="far" />
      <Cloud kind="big" place="near" />
      <Cloud kind="small" place="low" />
    </div>
  );
}
