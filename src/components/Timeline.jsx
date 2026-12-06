export default function Timeline({ slides, index }) {
  const progress = slides.length > 1 ? index / (slides.length - 1) : 0;

  return (
    <nav
      className="timeline"
      aria-label="Timeline"
    >
      <span
        className="timeline__track"
        aria-hidden="true"
      >
        <span
          className="timeline__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </span>
      <ol className="timeline__stops">
        {slides.map((s, i) => (
          <li
            key={s.id}
            className={`timeline__stop${i < index ? " is-past" : ""}${i === index ? " is-current" : ""}`}
            aria-current={i === index ? "step" : undefined}
          >
            <span
              className="timeline__dot"
              aria-hidden="true"
            />
            <span className="timeline__year">{s.year}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
