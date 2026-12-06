import Blood from "./Blood";
function clearMask(clear) {
  if (!clear) return undefined;
  const { x, y, rx, ry, soft = 0.55 } = clear;
  const g = `radial-gradient(ellipse ${rx * 100}% ${ry * 100}% at ${x * 100}% ${y * 100}%, transparent ${soft * 100}%, #000 100%)`;
  return { WebkitMaskImage: g, maskImage: g };
}

function keepStyle(keep) {
  const url = `url(${keep.mask})`;
  return {
    WebkitMaskImage: url,
    maskImage: url,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    filter: keep.filter,
  };
}

export default function Slide({ slide, ratio, state }) {
  const mask = clearMask(slide.clear);

  return (
    <figure
      className={`frame frame--${state}`}
      style={{ "--ratio": ratio }}
    >
      <img
        className={`photo${slide.drain ? " photo--drain" : ""}`}
        src={slide.src}
        alt={slide.alt}
        draggable="false"
      />

      {slide.colorKeep && (
        <img
          className="photo photo--keep"
          src={slide.src}
          alt=""
          aria-hidden="true"
          draggable="false"
          style={keepStyle(slide.colorKeep)}
        />
      )}

      {slide.blood && (
        <Blood
          config={slide.blood}
          ratio={ratio}
          style={mask}
        />
      )}

      <div className="vignette" />
    </figure>
  );
}
