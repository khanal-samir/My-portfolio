import { experiences } from "../lib/data";
import { Train } from "./art/emblems";
import Matchbox from "./matchbox";
import { TechList } from "./project-box";

const HEADS = ["var(--red)", "var(--teal)", "var(--sun)"];

export default function Experience({ className }: { className?: string }) {
  return (
    <Matchbox
      name="work experience"
      title="The work line"
      summary={
        <>
          {experiences.map((job) => (
            <span key={job.company} className="mt-1 block">
              <strong className="font-bold">{job.company}</strong>, {job.role},{" "}
              {job.duration}
            </span>
          ))}
        </>
      }
      wide
      tilt={0.6}
      ink="var(--teal)"
      className={className}
      art={<Train className="block w-full" />}
    >
      <ol className="grid gap-x-8 gap-y-9 lg:grid-cols-3">
        {experiences.map((job, i) => (
          <li key={job.company}>
            {/* A big match for each job */}
            <span aria-hidden className="job-match">
              <span style={{ background: HEADS[i % HEADS.length] }} />
            </span>
            <h4 className="font-display mt-4 text-[1.35rem] leading-tight text-[var(--teal)]">
              {job.role}
            </h4>
            <p className="mt-1 font-bold">
              <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {job.company}
              </a>
            </p>
            <p>
              {job.duration}, {job.type.toLowerCase()}
            </p>
            <p className="mt-3 leading-6">{job.description}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-6 marker:text-[var(--red)]">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="mt-4">
              <TechList tech={job.tech} />
            </div>
          </li>
        ))}
      </ol>
    </Matchbox>
  );
}
