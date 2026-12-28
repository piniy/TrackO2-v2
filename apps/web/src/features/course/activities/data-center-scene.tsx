/** Decorative drawing. The selected part or flow is described in text next to it. */
type Color = `--${string}`;

const color = (name: Color) => ({ fill: `var(${name})` });

function Block({ at: [x, y], size: [w, d, h], colors: [top, front, side] }: {
  at: [number, number];
  size: [number, number, number];
  colors: [Color, Color, Color];
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path style={color(front)} d={`M0 0l${w} ${w / 2}v${h}l-${w} -${w / 2}Z`} />
      <path style={color(side)} d={`M${w} ${w / 2}l${d} -${d / 2}v${h}l-${d} ${d / 2}Z`} />
      <path style={color(top)} d={`M0 0l${w} ${w / 2} ${d} -${d / 2} -${w} -${w / 2}Z`} />
    </g>
  );
}

const range = (length: number) => Array.from({ length }, (_, index) => index);
const wall: [Color, Color, Color] = ["--card", "--secondary", "--night-muted"];
const flows = [
  "M75 280L196 340 322 277 322 200 262 170",
  "M142 220L142 284 267 347 450 255 450 204",
  "M301 166L359 137 465 190 530 157 530 86",
  "M563 308L470 355 470 223 520 198",
];
const points = [[143, 206], [258, 141], [330, 208], [260, 330], [471, 181]];

function Rack({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Block at={[x, y]} size={[43, 41, 104]} colors={["--series-a", "--night", "--primary"]} />
      <g transform={`translate(${x + 4} ${y + 10}) skewY(26.565)`}>
        {range(9).map((row) => (
          <g key={row}>
            <rect y={row * 10} width="35" height="7" rx="1" style={color("--learn-aqua")} />
            <circle cx="30" cy={row * 10 + 3} r="2" style={color(row % 3 ? "--learn-lime" : "--primary")} />
          </g>
        ))}
      </g>
    </>
  );
}

export function DataCenterScene({ part, flow }: { part: number; flow: number }) {
  return (
    <svg viewBox="20 60 600 390" className="mx-auto w-full max-w-lg" aria-hidden>
      <Block at={[36, 270]} size={[282, 282, 20]} colors={wall} />
      <Block at={[49, 213]} size={[11, 269, 56]} colors={wall} />
      <Block at={[318, 78.5]} size={[269, 11, 56]} colors={wall} />
      <Rack x={263} y={125} />
      <Rack x={211} y={151} />
      <Rack x={313} y={150} />
      <Rack x={261} y={176} />
      <Block at={[100, 213]} size={[48, 40, 68]} colors={["--learn-sun", "--learn-lime", "--series-a"]} />
      <path d="M129 234l-13 18h9l-5 18 15-22h-10z" style={color("--night")} />
      <Block at={[405, 185]} size={[64, 60, 80]} colors={wall} />
      <ellipse cx="467" cy="186" rx="34" ry="17" style={color("--primary")} />
      {range(6).map((blade) => (
        <path
          key={blade}
          transform={`translate(467 186) scale(1 .5) rotate(${blade * 60})`}
          d="M0 0Q6 -34 25 -14L0 0"
          style={color("--water")}
        />
      ))}
      <Block at={[195, 313]} size={[85, 38, 29]} colors={["--learn-aqua", "--night", "--primary"]} />
      {range(9).map((port) => (
        <path
          key={port}
          style={{ stroke: "var(--learn-lime)" }}
          strokeWidth="6"
          d={`M${205 + port * 8} ${327 + port * 4}v7`}
        />
      ))}
      {flow >= 0 && (
        <g fill="none">
          <path d={flows[flow]} style={{ stroke: "var(--night)" }} strokeWidth="10" />
          <path
            d={flows[flow]}
            className="study-flow"
            style={{ stroke: "var(--learn-sun)" }}
            strokeWidth="6"
            strokeDasharray="12 8"
          />
        </g>
      )}
      {part >= 0 &&
        points.map(([x, y], index) => (
          <g key={index} transform={`translate(${x} ${y})`}>
            <circle
              r="19"
              strokeWidth="3"
              style={{ stroke: "var(--night)", ...color(index === part ? "--learn-sun" : "--card") }}
            />
            <text textAnchor="middle" y="7" fontSize="20" fontWeight="700" style={color("--night")}>
              {index + 1}
            </text>
          </g>
        ))}
    </svg>
  );
}
