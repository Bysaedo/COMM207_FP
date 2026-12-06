import { useEffect, useRef, useState } from "react";

const organizations = [
  {
    name: "UN Women",
    what: "Support for women and girls inside Afghanistan",
    url: "https://donate.unwomen.org/en/help-women-in-afghanistan",
  },
  {
    name: "LEARN Afghan",
    what: "Secondary school for girls banned from class",
    url: "https://www.globalgiving.org/projects/educating-550-girls-through-stem-in-afghanistan/",
  },
  {
    name: "Women for Afghan Women",
    what: "Afghanistan's largest women's rights organization",
    url: "https://www.globalgiving.org/donate/6091/women-for-afghan-women/",
  },
];

export default function Ending({ onRestart }) {
  const [copied, setCopied] = useState(false);
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function share() {
    const data = {
      title: "50 Years of Blood",
      text: "Don't forget the women of Afghanistan.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {}
  }

  return (
    <section
      className="ending"
      aria-labelledby="ending-title"
    >
      <div className="ending__inner">
        <h2
          id="ending-title"
          className="ending__title"
          tabIndex={-1}
          ref={headingRef}
        >
          Don&rsquo;t forget us.
        </h2>
        <p className="ending__text">
          Afghanistan is the only country in the world that bans girls from
          school after sixth grade. The world looked away once. You
          didn&rsquo;t.
        </p>

        <ul className="ending__orgs">
          {organizations.map((o) => (
            <li key={o.name}>
              <a
                href={o.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="ending__org-name">{o.name}</span>
                <span className="ending__org-what">{o.what}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="ending__actions">
          <button
            type="button"
            className="btn btn--solid"
            onClick={share}
          >
            {copied ? "Link copied" : "Share"}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onRestart}
          >
            Watch again
          </button>
        </div>
      </div>
    </section>
  );
}
