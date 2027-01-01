import { techStack } from "../../lib/data";

export default function Stack() {
  return (
    <div>
      <h2 id="stack-title" className="headline">
        Stack
      </h2>
      <ul className="tools">
        {techStack.map(({ name, href, icon: Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden />
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
