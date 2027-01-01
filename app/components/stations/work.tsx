import { experiences } from "../../lib/data";

export default function Work() {
  return (
    <div>
      <h2 id="work-title" className="headline">
        Work
      </h2>
      <ol className="jobs">
        {experiences.map((job) => (
          <li key={job.company}>
            <div className="job-when">
              <p>{job.duration}</p>
              <p className="soft">{job.type}</p>
            </div>
            <div>
              <h3>{job.role}</h3>
              <p className="job-where">
                <a href={job.website} target="_blank" rel="noopener noreferrer">
                  {job.company}
                </a>
              </p>
              <p>{job.description}</p>
              <ul className="bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className="chips" aria-label="Technologies">
                {job.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
