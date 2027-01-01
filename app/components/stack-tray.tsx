import { techStack } from "../lib/data";

const HEADS = ["var(--red)", "var(--teal)", "var(--sun)"];

/** An open tray, full of matches, each with its name on the stick. */
export default function StackTray() {
  return (
    <div className="open-tray">
      <ul className="paper grid grid-cols-2 gap-x-4 gap-y-1 px-4 py-4 sm:grid-cols-3 sm:px-6">
        {techStack.map(({ name, href }, i) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="stack-match group/match"
              data-flip={i % 2 === 1}
            >
              <span className="stack-name">{name}</span>
              <span aria-hidden className="stack-stick">
                <span style={{ background: HEADS[i % HEADS.length] }} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
