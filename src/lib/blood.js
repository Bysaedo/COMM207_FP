export const BASE_WIDTH = 1000;

export const BLOOD_START = 1.0;

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

function closedCurve(pts) {
  const n = pts.length;
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${r1(c1x)},${r1(c1y)} ${r1(c2x)},${r1(c2y)} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d + "Z";
}

function splashPath(cx, cy, r, rand, spikes = 5) {
  const n = 26;
  const spikeAt = new Set();
  while (spikeAt.size < spikes) spikeAt.add(Math.floor(rand() * n));
  const p1 = rand() * Math.PI * 2;
  const p2 = rand() * Math.PI * 2;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    let k =
      1 +
      0.12 * Math.sin(a * 3 + p1) +
      0.08 * Math.sin(a * 5 + p2) +
      (rand() - 0.5) * 0.12;
    if (spikeAt.has(i)) k *= 1.35 + rand() * 0.6;
    pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k]);
  }
  return closedCurve(pts);
}

function splatter(s, W, H, rand, delay) {
  const cx = s.x * W;
  const cy = s.y * H;
  const r = s.r * W;
  const drops = [];
  const count = 7 + Math.floor(rand() * 8);
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const dist = r * (1.4 + rand() * 1.9);
    const size = Math.max(
      5,
      r * (0.07 + rand() * 0.16) * (1.6 - dist / (r * 3.3)),
    );
    const stretch = rand() < 0.35 ? 1.6 + rand() * 1.4 : 1;
    drops.push({
      cx: r1(cx + Math.cos(a) * dist),
      cy: r1(cy + Math.sin(a) * dist),
      rx: r1(size * stretch),
      ry: r1(size),
      rot: r1((a * 180) / Math.PI),
    });
  }
  return {
    cx: r1(cx),
    cy: r1(cy),
    d: splashPath(cx, cy, r, rand, 4 + Math.floor(rand() * 3)),
    drops,
    delay,
    dur: 0.55 + rand() * 0.35,
  };
}

function drip(x, y0, len, w, delay, dur) {
  return {
    x: r1(x),
    y0: r1(y0),
    y1: r1(y0 + len),
    w: r1(Math.max(7, w)),
    delay,
    dur,
  };
}

function stopAbove(d, avoid, W, H) {
  for (const a of avoid ?? []) {
    if (d.x >= a.x0 * W && d.x <= a.x1 * W && d.y1 > a.y0 * H) {
      d.y1 = r1(Math.max(d.y0 + d.w, a.y0 * H - d.w * 2.5));
    }
  }
  return d;
}

export function generateBlood(cfg, W, H) {
  const rand = seeded(cfg.seed ?? 1);
  const between = (a, b) => a + (b - a) * rand();
  const t0 = BLOOD_START;
  const out = {
    band: null,
    pool: null,
    flood: null,
    drips: [],
    anchors: [],
    splats: [],
  };

  if (cfg.band) {
    const bh = cfg.band * H;
    const phase = rand() * 10;
    const steps = 48;
    let d = `M-10,-10 L${W + 10},-10`;
    for (let i = steps; i >= 0; i--) {
      const x = (i / steps) * W;
      const y =
        bh *
        (0.72 +
          0.22 * Math.sin(i * 0.9 + phase) +
          0.18 * Math.sin(i * 2.3 + phase * 2) +
          (rand() - 0.5) * 0.25);
      d += ` L${r1(x)},${r1(Math.max(2, y))}`;
    }
    d += " Z";
    out.band = { d, height: bh, delay: t0, dur: 1.1 };
  }

  if (cfg.topDrips) {
    const { count, len, w } = cfg.topDrips;
    for (let i = 0; i < count; i++) {
      const x = ((i + between(0.15, 0.85)) / count) * W;
      const startY = out.band ? out.band.height * 0.5 : -4;
      const length = between(len[0], len[1]) * H;
      const width = between(w[0], w[1]) * W;
      out.drips.push(
        stopAbove(
          drip(
            x,
            startY,
            length,
            width,
            t0 + 0.25 + rand() * 0.9,
            1.5 + rand() * 0.9,
          ),
          cfg.avoid,
          W,
          H,
        ),
      );
      if (rand() < 0.3) {
        const twin = drip(
          x + width * between(1.4, 2.4),
          startY,
          length * between(0.3, 0.6),
          width * 0.6,
          t0 + 0.6 + rand() * 0.8,
          1.2 + rand() * 0.6,
        );
        out.drips.push(stopAbove(twin, cfg.avoid, W, H));
      }
    }
  }

  for (const a of cfg.anchors ?? []) {
    const ax = a.x * W;
    const ay = a.y * H;
    const delay = t0 + 0.1;
    out.anchors.push({
      cx: r1(ax),
      cy: r1(ay),
      d: splashPath(ax, ay, a.r * W, rand, 2),
      delay,
      dur: 0.5,
    });
    for (const dr of a.drips ?? []) {
      out.drips.push(
        drip(ax + (dr.dx ?? 0) * W, ay, dr.len * H, dr.w * W, delay + 0.3, 2.2),
      );
    }
  }

  if (cfg.pool) {
    const ph = cfg.pool.height * H;
    const [from, to] = cfg.pool.x ?? [0, 1];
    const left = from <= 0 ? -10 : from * W;
    const right = to >= 1 ? W + 10 : to * W;
    const blobs = [];
    let x = from <= 0 ? -ph * 0.4 : left;
    while (x < (to >= 1 ? W + ph * 0.4 : right)) {
      const edge = to >= 1 ? 1 : Math.min(1, (right - x) / (ph * 1.5) + 0.25);
      const r = between(0.45, 1.0) * ph * edge;
      blobs.push({
        cx: r1(x),
        cy: r1(H + r * between(0.05, 0.5)),
        r: r1(Math.max(6, r)),
      });
      x += Math.max(8, r * between(0.55, 1.0));
    }
    for (let i = 0; i < (cfg.pool.fingers ?? 0); i++) {
      const fx = left + rand() * (Math.min(right, W) - Math.max(left, 0)) * 0.9;
      let fy = H - ph * between(0.5, 0.8);
      let r = ph * between(0.28, 0.42);
      const steps = 1 + Math.floor(rand() * 3);
      for (let k = 0; k < steps; k++) {
        blobs.push({
          cx: r1(fx + between(-0.3, 0.3) * r),
          cy: r1(fy),
          r: r1(r),
        });
        fy -= r * between(0.9, 1.3);
        r *= between(0.6, 0.8);
      }
    }
    const spots = Math.round((cfg.pool.fingers ?? 0) * 1.5);
    for (let i = 0; i < spots; i++) {
      const sx =
        Math.max(left, 0) + rand() * (Math.min(right, W) - Math.max(left, 0));
      blobs.push({
        cx: r1(sx),
        cy: r1(H - ph * between(1.0, 1.7)),
        r: r1(Math.max(6, ph * between(0.04, 0.1))),
      });
    }
    const baseRight = to >= 1 ? right : right - ph * 0.8;
    out.pool = {
      blobs,
      base: r1(H - ph * 0.3),
      left: r1(left),
      right: r1(baseRight),
      delay: t0 + 0.15,
      dur: 2.4,
    };
  }

  if (cfg.wash) {
    const phase = rand() * 10;
    const edge = H * 1.04;
    const steps = 70;
    let d = `M-10,${r1(-H * 1.2)} L${W + 10},${r1(-H * 1.2)}`;
    for (let i = steps; i >= 0; i--) {
      const u = i / steps;
      const y =
        edge +
        H *
          (0.012 * Math.sin(u * 13 + phase) +
            0.008 * Math.sin(u * 31 + phase * 2));
      d += ` L${r1(u * W)},${r1(y)}`;
    }
    d += " Z";
    const runners = [];
    const n = 18;
    for (let i = 0; i < n; i++) {
      const x = ((i + between(0.1, 0.9)) / n) * W;
      runners.push({
        x: r1(x),
        y0: r1(edge - 4),
        y1: r1(edge + between(0.03, 0.12) * H),
        w: r1(between(0.008, 0.016) * W),
      });
    }
    out.flood = { d, runners, travel: r1(H * 1.2), delay: t0, dur: 2.9 };
  }

  for (const s of cfg.splats ?? []) {
    out.splats.push(splatter(s, W, H, rand, t0 + 0.2 + rand() * 1.5));
  }

  return out;
}

export function slideDuration(cfg) {
  if (!cfg) return 1.2;
  return 3.6;
}
