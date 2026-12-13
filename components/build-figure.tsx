// Project a circular flange and its bolt pattern onto an isometric build plane.
const boltHoles = Array.from({ length: 8 }, (_, index) => {
  const angle = Math.PI * index / 4;
  return [106 * Math.cos(angle), 106 * Math.sin(angle)];
});

export function BuildFigure() {
  return (
    <svg className="build-figure" viewBox="0 0 480 430" role="img"
      aria-label="Illustration of a flanged part built in layers, with a quality check that can send a part back for reprinting">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 0H20M0 0V20" stroke="#174477" opacity=".15" />
        </pattern>
        <mask id="flange">
          <circle r="140" fill="white" />
          <circle r="48" />
          {boltHoles.map(([x,y], i) => <circle key={i} cx={x} cy={y} r="13" />)}
        </mask>
        <g id="slice" transform="scale(1 .52)">
          <circle r="140" mask="url(#flange)" />
          <circle r="140" fill="none" />
          <circle r="48" fill="none" />
          {boltHoles.map(([x,y], i) => <circle key={i} cx={x} cy={y} r="13" fill="none" />)}
        </g>
      </defs>
      <rect width="480" height="340" fill="url(#grid)" />
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M20 220 240 110 460 220 240 330Z" fill="#e2ebf2" />
        <path d="M20 220v7l220 110 220-110v-7M240 330v7" />
        <path d="M240 6V330M20 220H460M100 84V220M380 84V220" strokeDasharray="4 5" />
      </g>
      <g stroke="currentColor" strokeWidth="2" transform="translate(240 220)">
        {[0,-5,-10,-15,-20,-25,-30,-35,-40].map(y =>
          <use key={y} href="#slice" y={y} fill={y === -40 ? "#aac9e4" : "#6994ba"} />)}
        {[-75,-110,-145].map((y, i) => (
          <g key={y} className="layer" style={{animationDelay: i * 320 + "ms"}}>
            <use href="#slice" y={y} fill={i === 1 ? "#ffcfac" : "#f8f6f1"} stroke={i === 1 ? "#aa4316" : undefined} />
          </g>
        ))}
      </g>
      <g fill="none" strokeWidth="2" stroke="currentColor">
        <path d="M84 365H190m72 0h108m-8-5 8 5-8 5M182 360l8 5-8 5" />
        <path className="return-path" stroke="#a44316" d="M223 380v26H48v-25m-5 7 5-7 5 7" />
      </g>
      <g fill="currentColor" fontSize="16" fontWeight="700" textAnchor="middle">
        <text x="48" y="370">Build</text><text x="223" y="370">Inspect</text>
        <text x="419" y="370">Release</text><text x="135" y="398" fill="#a44316">Reprint</text>
      </g>
    </svg>
  );
}
