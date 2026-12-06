import { useId, useMemo } from "react";
import { BASE_WIDTH, generateBlood } from "../lib/blood";

export default function Blood({ config, ratio, style }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const W = BASE_WIDTH;
  const H = Math.round(W / ratio);
  const b = useMemo(() => generateBlood(config, W, H), [config, W, H]);
  const fill = `url(#grad-${uid})`;
  const box = `0 0 ${W} ${H}`;

  const timing = (delay, dur, extra = {}) => ({
    "--d": `${delay}s`,
    "--t": `${dur}s`,
    ...extra,
  });

  return (
    <>
      {(b.flood || b.pool) && (
        <svg
          className="blood blood--stain"
          viewBox={box}
          aria-hidden="true"
          focusable="false"
          style={style}
        >
          <defs>
            <filter
              id={`soak-${uid}`}
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="5"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              />
            </filter>
          </defs>
          <g
            filter={`url(#soak-${uid})`}
            fill="#a8090f"
            stroke="#a8090f"
          >
            {b.pool && (
              <g
                className="b-pool"
                style={timing(b.pool.delay, b.pool.dur, { "--oy": `${H}px` })}
              >
                <rect
                  x={b.pool.left}
                  y={b.pool.base}
                  width={Math.max(0, b.pool.right - b.pool.left)}
                  height={H - b.pool.base + 10}
                  stroke="none"
                />
                {b.pool.blobs.map((c, i) => (
                  <circle
                    key={i}
                    cx={c.cx}
                    cy={c.cy}
                    r={c.r}
                    stroke="none"
                  />
                ))}
              </g>
            )}
            {b.flood && (
              <g
                className="b-flood"
                style={timing(b.flood.delay, b.flood.dur, {
                  "--travel": b.flood.travel,
                })}
              >
                <path
                  d={b.flood.d}
                  stroke="none"
                />
                {b.flood.runners.map((r, i) => (
                  <g key={i}>
                    <path
                      d={`M${r.x},${r.y0} L${r.x},${r.y1}`}
                      fill="none"
                      strokeWidth={r.w}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={r.x}
                      cy={r.y1}
                      r={r.w * 0.95}
                      stroke="none"
                    />
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      )}

      <svg
        className="blood"
        viewBox={box}
        aria-hidden="true"
        focusable="false"
        style={style}
      >
        <defs>
          <linearGradient
            id={`grad-${uid}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={H}
          >
            <stop
              offset="0"
              stopColor="#9a0b0e"
            />
            <stop
              offset="0.55"
              stopColor="#7d0508"
            />
            <stop
              offset="1"
              stopColor="#5a0204"
            />
          </linearGradient>
          <filter
            id={`liquid-${uid}`}
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="3.2"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              result="goo"
            />
            <feGaussianBlur
              in="goo"
              stdDeviation="2.4"
              result="bump"
            />
            <feSpecularLighting
              in="bump"
              surfaceScale="3"
              specularConstant="0.55"
              specularExponent="22"
              lightingColor="#ffd9d9"
              result="shine"
            >
              <feDistantLight
                azimuth="225"
                elevation="48"
              />
            </feSpecularLighting>
            <feComposite
              in="shine"
              in2="goo"
              operator="in"
              result="shineIn"
            />
            <feComposite
              in="goo"
              in2="shineIn"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3="0.28"
              k4="0"
            />
          </filter>
        </defs>

        <g
          filter={`url(#liquid-${uid})`}
          fill={fill}
          stroke={fill}
        >
          {b.band && (
            <path
              className="b-band"
              d={b.band.d}
              stroke="none"
              style={timing(b.band.delay, b.band.dur)}
            />
          )}

          {b.anchors.map((a, i) => (
            <path
              key={`a${i}`}
              className="b-splat"
              d={a.d}
              stroke="none"
              style={timing(a.delay, a.dur, {
                "--ox": `${a.cx}px`,
                "--oy": `${a.cy}px`,
              })}
            />
          ))}

          {b.drips.map((d, i) => (
            <g key={`d${i}`}>
              <path
                className="b-drip"
                d={`M${d.x},${d.y0} L${d.x},${d.y1}`}
                fill="none"
                strokeWidth={d.w}
                strokeLinecap="round"
                style={timing(d.delay, d.dur)}
              />
              <path
                className="b-drip"
                d={`M${d.x},${d.y0} L${d.x},${d.y0 + (d.y1 - d.y0) * 0.3}`}
                fill="none"
                strokeWidth={d.w * 1.6}
                strokeLinecap="round"
                style={timing(d.delay, d.dur * 0.5)}
              />
              <circle
                className="b-drop"
                cx={d.x}
                cy={d.y1}
                r={d.w * 0.95}
                stroke="none"
                style={timing(d.delay, d.dur, { "--len": d.y1 - d.y0 })}
              />
            </g>
          ))}

          {b.splats.map((s, i) => (
            <g
              key={`s${i}`}
              className="b-splat"
              style={timing(s.delay, s.dur, {
                "--ox": `${s.cx}px`,
                "--oy": `${s.cy}px`,
              })}
            >
              <path
                d={s.d}
                stroke="none"
              />
              {s.drops.map((p, j) => (
                <ellipse
                  key={j}
                  cx={p.cx}
                  cy={p.cy}
                  rx={p.rx}
                  ry={p.ry}
                  transform={`rotate(${p.rot} ${p.cx} ${p.cy})`}
                  stroke="none"
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
    </>
  );
}
